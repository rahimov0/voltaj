# Kahire ve Giza pistinin dokuları. Hepsi burada çizilir, dışarıdan resim alınmaz. Ortak olanlar Dubai'nin doku dosyasından gelir
import sys,os,math,random,numpy as np,importlib.util as iu
from PIL import Image,ImageDraw,ImageFilter,ImageFont
from scipy.ndimage import gaussian_filter as gf
BU=os.path.dirname(os.path.realpath(__file__));B=iu.module_from_spec(sp:=iu.spec_from_file_location('dubaidoku',os.path.join(BU,'..','dubai','doku.py')));sp.loader.exec_module(B)
S=B.S;nz,resim,karis,isikli,F,rk,yaprakli,AR,_duvar,asfalt,cam=B.nz,B.resim,B.karis,B.isikli,B.F,B.rk,B.yaprakli,B.AR,B._duvar,B.asfalt,B.cam
rn=random.Random(1799);B.rn=rn
CAMK=[(52,60,66),(64,74,78),(40,46,52),(84,92,94)];PANJ=[(96,122,104),(128,104,78),(104,116,128),(150,132,104)]
def yazi(g,x,y,q,s,f,m):# Arapça tabela yazısı, sığacak boyda
    while g.textlength(q,font=AR(s))>m and s>8:s-=2
    g.text((x,y),q,font=AR(s),fill=f,anchor='mm')
# ——— cepheler: 1 karo 24 m genişlik (8 göz), 25,6 m yükseklik (8 kat, kat 3,2 m)
def apartman(renk,kolon,n=1024,tugla=0,klima=.3,camasir=.12):
    """Kahire apartmanı. tugla: sıvasız kırmızı tuğla, aradan geçen beton kolon ve döşeme (Giza'nın her yerinde)"""
    w=h=n//8;Y,X=np.mgrid[0:n,0:n];a=_duvar(n,renk,4)
    if tugla:
        k=(Y//8)%2;d=((Y%8<1)|((X+k*8)%16<1));t=np.random.default_rng(5).normal(0,9,(n//8,n//16+1));a+=t[Y//8,np.minimum((X+k*8)//16,n//16)][...,None]*rk(1,.8,.7);a=np.where(d[...,None],a*.80+rk(30,28,26)*.4,a);a=np.where(((X%(2*w)<16)|(Y%h>h-15))[...,None],rk(*kolon)+nz(n,n,3)[...,None]*6,a)
    a-=np.clip(nz(n,n,120,7)-.3,0,2)[...,None]*rk(13,14,14);im=resim(a);g=ImageDraw.Draw(im)
    for j in range(8):
        for i in range(8):
            x,y=i*w,j*h;c=rn.choice(CAMK)
            if i%4 in(1,2):# balkon
                g.rectangle((x+(8 if i%4==1 else 0),y+20,x+w-(8 if i%4==2 else 0),y+h-14),fill=tuple(int(q*.42) for q in renk));p=rn.choice(PANJ);g.rectangle((x+30,y+34,x+w-30,y+h-16),fill=p if rn.random()<.5 else c);g.line((x+w//2,y+34,x+w//2,y+h-16),fill=tuple(int(q*.6) for q in p),width=3)
                if rn.random()<.14:g.rectangle((x,y+18,x+w,y+h-12),fill=rn.choice([(172,178,176),(148,126,96)]));[g.line((x+q,y+18,x+q,y+h-12),fill=(110,112,110),width=2) for q in range(0,w,32)]# kapatılmış balkon
                r=tuple(int(q*(1.04 if not tugla else .98)) for q in(renk if not tugla else kolon));g.rectangle((x,y+82,x+w,y+h-10),fill=r);g.rectangle((x,y+78,x+w,y+83),fill=tuple(int(q*.74) for q in r))
                if rn.random()<camasir:[g.rectangle((x+q,y+84,x+q+rn.randint(9,14),y+84+rn.randint(16,30)),fill=rn.choice([(228,226,218),(172,62,54),(64,92,140),(212,176,84),(96,132,112)])) for q in range(8,w-18,17)]
            else:
                x0=x+38;g.rectangle((x0-5,y+30,x0+57,y+94),fill=tuple(int(q*.74) for q in renk));g.rectangle((x0,y+34,x0+52,y+90),fill=c)
                if rn.random()<.55:p=rn.choice(PANJ);[g.rectangle((x0+(0 if q else 27),y+34,x0+(25 if q else 52),y+90),fill=p) for q in((0,1) if rn.random()<.6 else(0,))];[g.line((x0,y+34+q,x0+52,y+34+q),fill=tuple(int(v*.82) for v in p)) for q in range(4,56,6)]
                if rn.random()<klima:g.rectangle((x0+8,y+96,x0+42,y+116),fill=(206,206,200));g.ellipse((x0+12,y+98,x0+28,y+114),fill=(120,122,122));g.line((x0+25,y+116,x0+23+rn.randint(-3,3),y+h),fill=tuple(int(q*.72) for q in renk),width=5)
            if not tugla:g.rectangle((x,y+h-5,x+w,y+h),fill=tuple(int(q*.84) for q in renk))
    return im
def hidiv(n=1024):
    """Hidiv dönemi cephesi: krem taş, uzun panjurlu pencere, silme, ferforje balkon. 24 x 25,6 m"""
    im=resim(_duvar(n,(222,206,176),3)-np.clip(nz(n,n,110,8)-.2,0,2)[...,None]*13);g=ImageDraw.Draw(im);w=n//8;h=n//5
    for j in range(5):
        y=j*h
        for i in range(8):
            x=i*w+w//2;p=rn.choice(PANJ[:2]);g.rectangle((x-34,y+44,x+34,y+h-34),fill=(240,228,202));g.rectangle((x-26,y+54,x+26,y+h-36),fill=(58,60,60));[g.rectangle((x+q,y+54,x+q+23,y+h-36),fill=p) for q in(-26,3)];[g.line((x-26,y+54+q,x+26,y+54+q),fill=tuple(int(v*.8) for v in p)) for q in range(4,h-92,6)]
            g.polygon([(x-40,y+42),(x+40,y+42),(x,y+22)],fill=(238,226,200)) if j%2 else g.rectangle((x-40,y+34,x+40,y+42),fill=(238,226,200))
            if (i+j)%3!=1:g.rectangle((x-46,y+h-36,x+46,y+h-30),fill=(196,180,150));[g.line((x-44+q*8,y+h-66,x-44+q*8,y+h-34),fill=(44,44,44),width=2) for q in range(12)];g.line((x-46,y+h-66,x+46,y+h-66),fill=(40,40,40),width=4)
        g.rectangle((0,y+h-24,n,y+h-14),fill=(244,232,206));g.rectangle((0,y+h-14,n,y+h-8),fill=(166,150,122))
    return im
DUK=[('صيدلية',(24,120,72)),('كشري',(188,40,34)),('مطعم فول وطعمية',(212,150,24)),('قهوة',(92,56,34)),('مخبز',(196,120,40)),('عصير قصب',(70,140,40)),('ملابس',(120,44,110)),('موبايلات',(26,92,168)),('سوبر ماركت',(200,52,40)),('حلويات',(214,92,130)),('بازار',(156,112,40)),('عطور',(60,60,120)),('ذهب',(150,110,20)),('مكتبة',(30,110,120)),('خضار وفاكهة',(52,128,52)),('فندق',(40,60,90))]
def dukkan(n=1024):
    """zemin kat dükkânları: renkli Arapça tabela, açık kepenk, tezgâh. 24 x 12,8 m, iki sıra"""
    im=resim(_duvar(n,(186,172,150),4));g=ImageDraw.Draw(im);w=n//4;D=DUK[:];rn.shuffle(D);L=n//2
    for r in(0,1):
        for i in range(4):
            x,y=i*w,r*L;ad,c=D[r*4+i];g.rectangle((x+8,y+34,x+w-8,y+148),fill=c);g.rectangle((x+14,y+40,x+w-14,y+142),outline=(250,240,214),width=3);yazi(g,x+w//2,y+92,ad,74,(255,250,232),w-46)
            if rn.random()<.18:g.rectangle((x+16,y+168,x+w-16,y+L),fill=(134,140,142));[g.line((x+16,y+168+q,x+w-16,y+168+q),fill=(104,110,112),width=3) for q in range(0,L-168,12)];continue
            g.rectangle((x+16,y+160,x+w-16,y+L),fill=(44,38,34));g.rectangle((x+16,y+160,x+w-16,y+182),fill=(250,232,180))
            for k in range(4):
                yy=y+216+k*66;g.rectangle((x+22,yy+42,x+w-22,yy+48),fill=(120,98,72));q=x+26
                while q<x+w-38:b=rn.randint(9,24);hh=rn.randint(14,38);g.rectangle((q,yy+42-hh,q+b,yy+42),fill=rn.choice([(206,60,44),(232,186,70),(74,132,70),(220,214,200),(58,98,154),(176,110,58),(208,128,160)]));q+=b+rn.randint(1,5)
            if rn.random()<.6:t=rn.choice([(178,40,36),(38,96,72),(40,72,130),(206,160,70)]);g.polygon([(x+10,y+150),(x+w-10,y+150),(x+w,y+206),(x,y+206)],fill=t);[g.polygon([(x+10+q*30,y+150),(x+25+q*30,y+150),(x+24+q*32,y+206),(x+8+q*32,y+206)],fill=(236,230,214)) for q in range(8)]
        g.rectangle((0,r*L,n,r*L+16),fill=(150,140,124))
    return im.transpose(Image.FLIP_LEFT_RIGHT) # duvarda doku ters yönde akar: yazı düz okunsun
def muze(n=1024):
    """Mısır Müzesi: gül kurusu sıva, beyaz taş çerçeve, uzun kemerli nişler. 24 x 14 m"""
    im=resim(_duvar(n,(196,104,84),4));g=ImageDraw.Draw(im);w=n//4;b=(232,214,188)
    for i in range(4):
        x=i*w;g.rectangle((x+58,190,x+w-58,n-150),fill=b);g.pieslice((x+58,120,x+w-58,260),180,360,fill=b);g.rectangle((x+78,200,x+w-78,n-170),fill=(84,64,58));g.pieslice((x+78,140,x+w-78,262),180,360,fill=(84,64,58));[g.rectangle((x+78,q,x+w-78,q+9),fill=b) for q in(400,620)];g.rectangle((x-13,90,x+13,n-90),fill=(216,190,160))
    g.rectangle((0,0,n,26),fill=b);g.rectangle((0,26,n,40),fill=(150,120,98));g.rectangle((0,74,n,92),fill=b);g.rectangle((0,n-96,n,n),fill=(214,196,168));[g.line((0,n-q,n,n-q),fill=(176,156,130),width=3) for q in(32,64,94)];return im
def dam(n=512):# düz dam: toz, moloz, çanak anten, su deposu. 1 karo 24 m
    im=resim(_duvar(n,(176,160,136),8)-np.clip(nz(n,n,40),0,2)[...,None]*10);g=ImageDraw.Draw(im)
    for _ in range(26):
        x,y=rn.random()*n*.92,rn.random()*n*.92;q=rn.random()
        if q<.5:r=rn.randint(8,15);g.ellipse((x+4,y+5,x+r+5,y+r+6),fill=(112,100,84));g.ellipse((x,y,x+r,y+r),fill=(222,220,214))
        elif q<.7:g.rectangle((x+5,y+5,x+27,y+25),fill=(112,100,84));g.rectangle((x,y,x+22,y+20),fill=(90,122,150))
        else:g.rectangle((x,y,x+rn.randint(12,50),y+rn.randint(8,30)),fill=rn.choice([(150,104,78),(196,184,160),(128,116,98)]))
    return im
# ——— yollar: boyu 26 m
BEYAZ=(222,220,210)
def _tas(a,x,ic,dis):# siyah beyaz boyalı bordür taşı: Kahire'nin her caddesinde
    n=len(a);k=((np.arange(n)//(n//26))%2)[:,None]*np.ones((1,len(x)));m=((np.abs(x)>ic)&(np.abs(x)<dis))[None]*np.ones((n,1));return karis(a,np.where(k[...,None]>0,rk(214,210,198),rk(48,48,48))+nz(n,n,2)[...,None]*6,m)
def yol(n=1024,gen=21.8):
    """cadde: tozlu eski asfalt, beş şerit, silinmeye yüz tutmuş beyaz çizgi, yama, lastik izi"""
    x=(np.arange(n)+.5)/n*gen-gen/2;y=np.arange(n);a=asfalt(n,92,1.4)
    for i in range(5):
        for o in(-.8,.8):a-=(np.exp(-((x-(i-2)*3.9-o)/.4)**2)*7)[None,:,None]
    for _ in range(5):u,v,p,q=rn.randint(120,n-320),rn.randint(40,n-260),rn.randint(60,170),rn.randint(60,200);a[v:v+q,u:u+p]=a[v:v+q,u:u+p]*.84+rk(4,4,4)
    asi=np.clip(.62+.42*nz(n,n,5),0,1)
    for m in(-9.75,9.75):a=karis(a,rk(*BEYAZ),(np.abs(x-m)<.09)[None]*asi)
    for i in(-1.5,-.5,.5,1.5):a=karis(a,rk(*BEYAZ),(np.abs(x-i*3.9)<.08)[None]*((y%512)<200)[:,None]*asi)
    ke=np.clip((np.abs(x)[None]-9.6+nz(n,n,40,14)*.35)/.9,0,1);a=karis(a,rk(180,160,128)+nz(n,n,1)[...,None]*8,ke*.5);return resim(_tas(a,x,10.55,10.9))
def plato(n=1024,gen=17.4):
    """platonun yolu: güneşte ağarmış asfalt, kenardan giren bej kum, at arabası izi"""
    x=(np.arange(n)+.5)/n*gen-gen/2;y=np.arange(n);a=asfalt(n,122,1.2)+rk(8,3,-6);ku=np.asarray(kum(n)).astype(float)
    for m in(-3.6,-1.9,1.9,3.6):a-=(np.exp(-((x-m)/.4)**2)*8)[None,:,None]
    a=karis(a,rk(*BEYAZ),(np.abs(x)<.07)[None]*((y%512)<180)[:,None]*np.clip(.35+.4*nz(n,n,5),0,1));q=(np.abs(x)[None]-7.3+nz(n,n,70,46)*.9+nz(n,n,26,10)*.35+nz(n,n,5)*.12)/.8;a=karis(a,ku,np.clip(q,0,1));t=np.clip(nz(n,n,30,70)*.6+nz(n,n,8,16)*.4-.35,0,1);return resim(karis(a,ku,t*.55))
def izkum(n=1024,gen=19.):
    """çöl yolu: basılıp sertleşmiş kum ve çakıl, iki derin tekerlek izi, toynak izleri"""
    x=(np.arange(n)+.5)/n*gen-gen/2;a=np.asarray(kum(n)).astype(float)*.955-rk(6,7,8);w=nz(n,n,120,30)*.35
    for m in(-4.6,-2.7,2.7,4.6):d=(x[None]-m+w)/.42;a-=(np.exp(-d**2)*20)[...,None]*rk(1,1.05,1.1);a+=(np.exp(-((np.abs(d)-1.7)/.5)**2)*10)[...,None]
    a+=((np.abs(x)[None]<7.6)*nz(n,n,1.2))[...,None]*7;im=resim(a);g=ImageDraw.Draw(im)
    for _ in range(420):u=n/2+rn.gauss(0,n*.16);v=rn.random()*n;r=rn.uniform(1.5,4);g.ellipse((u-r,v-r,u+r,v+r*.7),fill=rn.choice([(186,160,120),(158,134,98),(214,192,152)]))
    return im
# ——— zemin
def kum(n=1024):
    """Giza platosu: soluk bej kum, ince çakıl, rüzgâr izi belli belirsiz. 1 karo 16 m"""
    r=np.random.default_rng(3);h=nz(n,n,14,22)*.5+nz(n,n,5)*.5+nz(n,n,40);a=np.zeros((n,n,3))+rk(203,184,150)+nz(n,n,110)[...,None]*rk(9,9,9)-np.clip(nz(n,n,60,60)-.35,0,1.4)[...,None]*rk(20,19,16)+(np.clip(isikli(gf(h,1.,mode='wrap'),16),-26,20))[...,None]*rk(1,.95,.82)+nz(n,n,.8)[...,None]*6;p=gf((r.random((n,n))>.9935).astype(float),1.3,mode='wrap')*9;q=gf((r.random((n,n))>.998).astype(float),1.6,mode='wrap')*11;a=karis(a,rk(158,132,98),np.clip(p,0,.8));return resim(karis(a,rk(238,220,186),np.clip(q,0,.8)))
def toprak(n=512):# şehrin tozlu boşluğu: gri bej toprak, moloz, çöp. 1 karo 12 m
    im=resim(np.zeros((n,n,3))+rk(150,138,118)+nz(n,n,40)[...,None]*9+nz(n,n,7,20)[...,None]*5+nz(n,n,1.)[...,None]*8);g=ImageDraw.Draw(im)
    for _ in range(260):x,y=rn.random()*n,rn.random()*n;r=rn.uniform(.8,3);g.ellipse((x-r,y-r,x+r,y+r*.7),fill=rn.choice([(204,186,154),(142,120,94),(164,110,84),(190,186,176)]))
    return im
def cim(n=512):return resim(np.zeros((n,n,3))+rk(96,116,52)+nz(n,n,30)[...,None]*rk(9,7,4)+nz(n,n,5)[...,None]*rk(9,8,5)+nz(n,n,.8)[...,None]*12)
def tas(n=512):# kaldırım: altıgene yakın küçük beton parke, tozlu. 1 karo 6 m
    a=np.zeros((n,n,3));m=n//24
    for j in range(25):
        for i in range(26):o=(j%2)*m//2;a[j*m:(j+1)*m,max(0,i*m-o):(i+1)*m-o]=rk(*((184,168,142) if (i+j)%5 else(166,112,88)))*rn.uniform(.92,1.06)
    Y,X=np.mgrid[0:n,0:n];a=np.where((((X+(Y//m%2)*(m//2))%m<2)|(Y%m<2))[...,None],a*.76,a);return resim(a+nz(n,n,1)[...,None]*5+nz(n,n,40)[...,None]*8)
def su(n=512):h=nz(n,n,16)+nz(n,n,7)*.6;q=np.exp(-(h/.22)**2);return resim(np.zeros((n,n,3))+rk(70,104,98)+nz(n,n,40)[...,None]*6+q[...,None]*rk(20,24,22))
def beton(n=512):Y,X=np.mgrid[0:n,0:n];a=_duvar(n,(192,180,158),4);a=np.where(((X%128<2)|(Y%256<2))[...,None],a*.82,a);return resim(a-np.clip(nz(n,n,80,5)-.4,0,1.5)[...,None]*18)
# ——— eski Mısır
def blok(n=1024,sira=14,renk=(206,176,130),koyu=1.):
    """piramit taşı: sıra sıra kireçtaşı blok, araları derin gölgeli, köşeleri aşınmış. 1 karo 16 m, sıra yaklaşık 1,15 m"""
    r=np.random.default_rng(9);a=np.zeros((n,n,3));h=np.linspace(0,n,sira+1).astype(int);G=np.zeros((n,n))
    for j in range(sira):
        x=-r.integers(0,90)
        while x<n:
            w=int(r.integers(70,190));t=r.normal(1,.075);c=rk(*renk)*t+rk(1,.6,.1)*r.normal(0,5);x0,x1=max(0,x),min(n,x+w)
            if x1>x0:a[h[j]:h[j+1],x0:x1]=c;G[h[j]:h[j+1],x0:min(n,x0+int(r.integers(3,7)))]=1;d=int(r.integers(0,12));G[h[j]:h[j]+d,x0:x1]=.6
            x+=w
    Y=np.arange(n)
    for j in range(sira):v=(Y-h[j])/(h[j+1]-h[j]);m=(v>=0)&(v<1);a[m]*=(1.13-.30*v[m]**1.6)[:,None,None]# üstü güneşli, altı gölgeli
    for j in h[1:]:G[max(0,j-9):j]=np.maximum(G[max(0,j-9):j],.85)
    G=gf(G*np.clip(.75+nz(n,n,8)*.5,.2,1.2),1.3);a=karis(a,rk(96,72,46)*koyu,np.clip(G,0,.85));a+=(nz(n,n,3)*9+nz(n,n,.9)*8+nz(n,n,60)*7)[...,None]*rk(1,.95,.8);return resim(a)
def kaplama(n=512):# Kefren'in tepesinde kalan düzgün kaplama taşı
    Y,X=np.mgrid[0:n,0:n];k=(Y//40)%2;a=np.zeros((n,n,3))+rk(222,202,166)+nz(n,n,50)[...,None]*8+nz(n,n,8,3)[...,None]*8+nz(n,n,1)[...,None]*5;return resim(np.where(((Y%40<2)|((X+k*47)%94<2))[...,None],a*.84,a))
def kaya(n=1024):
    """Sfenks'in ve platonun ana kayası: yatay katmanlar, yumuşak katman içe aşınmış. 1 karo 16 m"""
    y=np.arange(n)/n*2*math.pi;w=nz(n,n,90,14)*.5;f=np.sin(y[:,None]*7+w*2)+.6*np.sin(y[:,None]*17+w*3+1)+.4*np.sin(y[:,None]*31+w*4);h=f*.7+nz(n,n,18,5)*.7+nz(n,n,4)*.3;return resim(np.zeros((n,n,3))+rk(202,170,122)+(f*8)[...,None]*rk(1,1,.8)+np.clip(isikli(gf(h,1.,mode='wrap'),20),-46,30)[...,None]*rk(1,.93,.8)+nz(n,n,1)[...,None]*6)
def kumtas(n=512):
    """Sfenks'in yüzeyi: pürüzlü, ince çatlaklı, yatay damarlı sert kireçtaşı; rengi ağın kendi boyasından gelir"""
    y=np.arange(n)/n*2*math.pi;w=nz(n,n,60,16)*.6;f=.6*np.sin(y[:,None]*9+w*3)+.5*np.sin(y[:,None]*23+w*5);h=f*.35+nz(n,n,9)*.55+nz(n,n,3)*.45;c=np.abs(nz(n,n,34,40));a=np.zeros((n,n,3))+rk(214,198,172)+(f*4)[...,None]+np.clip(isikli(gf(h,.8,mode='wrap'),16),-40,28)[...,None]+nz(n,n,.8)[...,None]*6;return resim(a*(1-.07*np.exp(-(c/.05)**2))[...,None])
def isim(n=1024):
    """cepheden dışarı taşan ışıklı dükkân tabelaları: 4 x 4 göz, göz 256 x 128"""
    im=Image.new('RGB',(n,n//2));g=ImageDraw.Draw(im);w,h=n//4,n//8
    for k in range(16):
        x,y=k%4*w,k//4*h;ad,c=DUK[k%len(DUK)];ac=k%3==1;z=(246,240,222) if ac else tuple(min(255,int(v*1.15)) for v in c);g.rectangle((x,y,x+w,y+h),fill=z);g.rectangle((x+6,y+6,x+w-7,y+h-7),outline=c if ac else (255,226,140),width=5);yazi(g,x+w//2,y+h//2-2,ad,64,c if ac else (255,252,238),w-40)
    return im
def dukkan2(n=1024):
    """ikinci dükkân dizisi: meyve sebze tezgâhı, kahve, eczane, telefoncu, fırın. 24 x 9,2 m karonun iki sırası"""
    im=resim(_duvar(n,(206,190,164),4));g=ImageDraw.Draw(im);w=n//4;L=n//2;S_=[('خضار وفاكهة',(40,122,54),'meyve'),('قهوة',(96,54,30),'kahve'),('صيدلية',(20,130,84),'cam'),('مخبز',(206,132,44),'ekmek'),('موبايلات',(24,96,186),'cam'),('عصير قصب',(92,158,40),'meyve'),('كشري',(200,40,34),'kahve'),('ذهب',(168,122,24),'cam')]
    for k,(ad,c,t) in enumerate(S_):
        x,y=k%4*w,k//4*L;ic=(62,50,40) if t!='cam' else (196,214,220);g.rectangle((x+8,y+30,x+w-8,y+136),fill=c);g.rectangle((x+13,y+35,x+w-14,y+131),outline=(255,236,170),width=4);yazi(g,x+w//2,y+82,ad,76,(255,252,236),w-44);g.rectangle((x+14,y+146,x+w-14,y+L),fill=ic)
        if t=='meyve':
            for r in range(5):
                yy=y+270+r*48;q=x+18
                while q<x+w-60:
                    f=rn.choice([(226,60,40),(246,150,30),(250,206,50),(104,168,52),(150,40,70),(236,110,40),(70,130,50)]);b=rn.randint(36,56);g.rectangle((q,yy,q+b,yy+44),fill=(120,84,48));[g.ellipse((q+2+i*9,yy-6+j*10,q+13+i*9,yy+5+j*10),fill=tuple(int(v*rn.uniform(.82,1.12))%256 if v*1.12<255 else v for v in f)) for j in range(3) for i in range(max(1,b//9-1))];q+=b+3
            [g.line((x+30+i*40,y+150,x+30+i*40,y+176+rn.randint(0,40)),fill=(230,200,60),width=10) for i in range(5)]
        elif t=='kahve':
            g.rectangle((x+14,y+146,x+w-14,y+230),fill=(252,206,120));[g.ellipse((x+30+i*62,y+160,x+56+i*62,y+190),fill=(255,246,206)) for i in range(4)]
            for i in range(3):q=x+30+i*74;g.rectangle((q,y+L-86,q+50,y+L-78),fill=(200,170,110));g.line((q+25,y+L-78,q+25,y+L-10),fill=(170,140,90),width=6);g.ellipse((q+8,y+L-190,q+42,y+L-150),fill=(150,108,76));g.rectangle((q+4,y+L-150,q+46,y+L-88),fill=rn.choice([(226,226,220),(70,96,140),(150,60,50),(90,120,90)]))
        elif t=='ekmek':
            for r in range(4):
                yy=y+200+r*72;g.rectangle((x+20,yy+46,x+w-20,yy+52),fill=(170,130,80));[g.ellipse((x+24+i*34,yy+18,x+56+i*34,yy+46),fill=(214+rn.randint(-14,14),156,84)) for i in range(6)]
        else:
            g.rectangle((x+20,y+152,x+w-20,y+172),fill=(255,255,250))
            for r in range(4):yy=y+196+r*74;g.rectangle((x+24,yy+50,x+w-24,yy+56),fill=(150,170,176));[g.rectangle((x+28+i*26,yy+50-rn.randint(18,42),x+48+i*26,yy+50),fill=rn.choice([(255,255,255),c,(236,190,70),(90,110,130),(214,80,80)])) for i in range(7)]
            g.line((x+w//2,y+172,x+w//2,y+L),fill=(120,130,136),width=6)
        t2=[(200,44,38),(30,110,80),(36,84,150),(226,150,40)][k%4]
        if k%2==0:[g.polygon([(x+4+q*31,y+136),(x+4+(q+1)*31,y+136),(x+(q+1)*32,y+196),(x+q*32,y+196)],fill=t2 if q%2 else (244,238,220)) for q in range(8)]
    return im.transpose(Image.FLIP_LEFT_RIGHT)
def kabartma(n=512):# tapınak duvarı: büyük kesme taş, tek tük kabartma
    im=resim(np.asarray(kaplama(n)).astype(float)*.96);g=ImageDraw.Draw(im);k=(158,130,92)
    for j in range(2):
        for i in range(5):
            x,y=24+i*100,60+j*250;t=rn.randint(0,4)
            if t==0:g.ellipse((x+10,y,x+44,y+40),outline=k,width=6);g.line((x+27,y+40,x+27,y+110),fill=k,width=7);g.line((x+4,y+58,x+50,y+58),fill=k,width=7)
            elif t==1:g.ellipse((x,y+20,x+60,y+52),outline=k,width=6);g.ellipse((x+22,y+26,x+40,y+44),fill=k);g.line((x+30,y+52,x+18,y+90),fill=k,width=6)
            elif t==2:g.line((x+20,y,x+20,y+110),fill=k,width=7);g.arc((x+4,y-14,x+50,y+30),180,360,fill=k,width=7)
            elif t==3:g.polygon([(x,y+50),(x+36,y+20),(x+62,y+30),(x+40,y+60),(x+44,y+100),(x+20,y+100)],outline=k,width=5)
            else:[g.line((x,y+20+q*20,x+60,y+20+q*20),fill=k,width=5) for q in range(3)]
    return im
# ——— levhalar: 2048 x 1024. Yerleşim Dubai'ninkiyle aynı: 512 x 256 kareler
def levhalar():
    im=Image.new('RGB',(2048,1024),(20,24,30));g=ImageDraw.Draw(im);b=(246,248,250);TB=(20,72,140);KA=(116,72,38);SI=(24,24,26)
    def yaz(x,y,q,s,f,m,ar=0):
        f_=AR if ar else F
        while g.textlength(q,font=f_(s))>m:s-=2
        g.text((x,y),q,font=f_(s),fill=f,anchor='mm')
    def lv(i,j,ing,arap,z,alt=None,f=b):
        x,y=i*512,j*128;g.rectangle((x,y,x+511,y+255),fill=z);g.rounded_rectangle((x+8,y+8,x+503,y+247),16,outline=f,width=5);yaz(x+256,y+66,arap,66,f,450,1);yaz(x+256,y+144,ing,56,f,460);alt and yaz(x+256,y+208,alt,44,f,440)
    lv(0,0,'Tahrir Sq.','ميدان التحرير',TB,'↑');lv(1,0,'Qasr El Nil Bridge','كوبري قصر النيل',TB,'↑');lv(2,0,'Nile Corniche','كورنيش النيل',TB,'↑');lv(3,0,'Giza','الجيزة',TB,'↑')
    lv(0,2,'Al Haram St.','شارع الهرم',TB,'↑');lv(1,2,'Pyramids','الأهرامات',KA,'↑');lv(2,2,'Panorama','بانوراما الأهرامات',KA,'↑');lv(3,2,'Great Sphinx','أبو الهول',KA,'↑')
    x,y=0,512;g.rectangle((x,y,x+1023,y+255),fill=(26,30,44));[g.polygon([(x+q,y+248),(x+q+70,y+128),(x+q+140,y+248)],fill=(204,164,92)) for q in(24,860)];yaz(x+512,y+128,'VOLTAJ  MISIR',150,(248,222,160),660)
    x=1024;g.rectangle((x,y,x+1023,y+255),fill=(120,20,30));yaz(x+512,y+128,'BİTİŞ',190,b,800);[g.rectangle((x+(i%2)*32+k,y+i//2*32,x+(i%2)*32+k+31,y+i//2*32+31),fill=b if (i//2+i%2)%2 else SI) for i in range(16) for k in(0,960)]
    x,y=0,768;g.rectangle((x,y,x+511,y+255),fill=(178,44,38));yaz(x+256,y+96,'القاهرة',116,b,440,1);yaz(x+256,y+200,'CAIRO',84,(255,224,150),420)
    x=512;g.rectangle((x,y,x+511,y+255),fill=(222,192,140));[g.polygon([(x+a,y+255),(x+a+w/2,y+h),(x+a+w,y+255)],fill=c) for a,w,h,c in((20,230,86,(190,150,92)),(210,210,104,(172,132,78)),(400,110,186,(190,150,92)))];yaz(x+256,y+48,'الجيزة  GIZA',62,(86,52,24),460,1)
    x=1024;g.rectangle((x,y,x+511,y+255),fill=(14,16,20));yaz(x+256,y+128,'VOLTAJ',128,(120,222,255),460)
    x=1536;g.rectangle((x,y,x+255,y+255),fill=(196,176,140));g.polygon([(x+128,y+10),(x+250,y+240),(x+6,y+240)],fill=(206,34,34));g.polygon([(x+128,y+52),(x+212,y+216),(x+44,y+216)],fill=b)
    d=(x+78,y+150);g.ellipse((d[0]+14,d[1]-4,d[0]+78,d[1]+30),fill=SI);g.ellipse((d[0]+32,d[1]-24,d[0]+60,d[1]+12),fill=SI);[g.line((d[0]+q,d[1]+20,d[0]+q,d[1]+60),fill=SI,width=6) for q in(20,30,64,74)];g.line((d[0]+72,d[1]+12,d[0]+92,d[1]-6,d[0]+92,d[1]-30),fill=SI,width=8);g.ellipse((d[0]+86,d[1]-40,d[0]+108,d[1]-26),fill=SI)
    x=1792;g.rectangle((x,y,x+255,y+255),fill=(150,140,120));g.ellipse((x+8,y+8,x+248,y+248),fill=(206,30,34));g.ellipse((x+36,y+36,x+220,y+220),fill=b);yaz(x+128,y+130,'60',110,SI,170);return im
def afis():# panolar Dubai'ninkiyle aynı düzende, sözleri başka
    return B.afis([((198,40,36),'شاي مصري','EGYPTIAN TEA',(255,232,170),'cay'),((18,92,158),'رحلات النيل','NILE CRUISE',(244,250,252),'yelken'),((244,168,30),'عصير مانجو','FRESH MANGO',(120,40,16),'top'),((30,112,76),'أرض الأهرامات','GIZA TOURS',(252,240,196),'piramit'),((92,38,112),'ليالي القاهرة','CAIRO NIGHTS',(255,214,120),'ay'),((14,150,160),'شواطئ البحر الأحمر','RED SEA',(255,252,236),'dalga'),((228,92,40),'مطعم أبو الهول','GRILL & KOSHARI',(255,244,214),'piramit'),((24,30,52),'VOLTAJ','GRAND PRIX',(120,222,255),'cizgi')])
def bayrak(n=256):# kırmızı, beyaz, siyah; ortada altın kartal
    im=Image.new('RGB',(n,n//2),(206,17,38));g=ImageDraw.Draw(im);h=n//6;g.rectangle((0,h,n,2*h),fill=(246,246,244));g.rectangle((0,2*h,n,3*h+2),fill=(16,16,16));x,y=n//2,n//4;G_=(192,147,0);g.polygon([(x-15,y-14),(x-5,y-8),(x,y-17),(x+5,y-8),(x+15,y-14),(x+11,y+8),(x,y+16),(x-11,y+8)],fill=G_);return im
def yelken(n=256):# feluka yelkeni: kirli beyaz, dikişli
    Y,X=np.mgrid[0:n,0:n];a=np.zeros((n,n,3))+rk(238,230,212)+nz(n,n,40)[...,None]*7;return resim(np.where((X%42<2)[...,None],a*.88,a))
def kafes(n=256):# Kahire Kulesi'nin lotus örgüsü: çapraz beton kafes, arası koyu
    Y,X=np.mgrid[0:n,0:n]/n;u,v=(X*4+Y*4)%1,(X*4-Y*4)%1;m=np.minimum(np.minimum(u,1-u),np.minimum(v,1-v))<.13;return resim(np.where(m[...,None],rk(208,184,152),rk(92,76,62))+nz(n,n,1)[...,None]*4)
def gok(GN,sis,W=2048,H=512):
    """Kahire sabahı: ufukta soluk bej pus, üstü süt mavisi, seyrek ince bulut"""
    y=(np.arange(H)+.5)/H;el=np.clip(1-y,0,1)[:,None];az=np.arange(W)/W*2*math.pi;s=math.atan2(GN[2],GN[0]);d=np.cos(az-s)[None];q=el**.62
    a=rk(*[v*255 for v in sis])*(1-q[...,None])+rk(84,142,204)*q[...,None];a=a*np.ones((1,W,1));a=a+(np.exp(-(el/.22)**2)*np.clip(d,0,1)**1.4*.5)[...,None]*(rk(255,236,196)-a)
    gy=math.asin(GN[1])/(math.pi/2);r=np.hypot((np.angle(np.exp(1j*(az-s))))[None]*np.cos(gy*1.57),(el-gy)*1.57);a=a+(np.exp(-(r/.44)**2)*.5)[...,None]*(rk(255,244,216)-a)+(np.exp(-(r/.12)**2)*.85)[...,None]*(rk(255,252,238)-a);a=np.where((r<.034)[...,None],rk(255,254,248),a)
    b=nz(H,W,7,60)*.8+nz(H,W,3,26)*.5+nz(H,W,26,150)*.9;m=np.clip((b-.7)*.55,0,1)*np.exp(-((el-.42)/.24)**2);a=a+(m*.6)[...,None]*(rk(255,252,246)-a);e=np.clip((el-.02)/.05,0,1);return resim(rk(*[v*255 for v in sis])*(1-e[...,None])+a*e[...,None])
def cepheler():return dict(tugla=apartman((166,96,70),(168,158,142),tugla=1,klima=.16,camasir=.2),sivali=apartman((206,184,150),(180,164,140)),gri=apartman((186,176,160),(160,150,136),klima=.45),hidiv=hidiv(),otel=cam((120,112,92),(196,182,156),(214,200,174),kat=.42,yatay=20),gul=apartman((214,150,124),(236,214,190),klima=.2,camasir=.16),mavi=apartman((142,176,184),(232,230,220),klima=.25),camli=cam((92,122,136),(60,78,88),(196,200,196)),dukkan=dukkan(),dukkan2=dukkan2(),muze=muze(),dam=dam(),blok=blok(),kaplama=kaplama(),kaya=kaya(),kabartma=kabartma(),afis=afis())
if __name__=='__main__':
    L=[*cepheler().values(),yol(),plato(),izkum(),kum(),toprak(),cim(),tas(),su(),beton(),bayrak(),yelken(),kafes(),gok(np.array([.7,.55,.4]),[.85,.82,.76]),levhalar()]
    T=Image.new('RGB',(7*330,4*330))
    for i,im in enumerate(L):T.paste(im.convert('RGB').resize((326,326),Image.LANCZOS),(i%7*330,i//7*330))
    T.save('/root/misir/doku.png');levhalar().save('/root/misir/levha.png')
