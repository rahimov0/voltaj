# Dubai pistinin dokuları. Hepsi burada çizilir, dışarıdan resim alınmaz
import sys,os,math,random,numpy as np,importlib.util as iu
from PIL import Image,ImageDraw,ImageFilter,ImageFont
from scipy.ndimage import gaussian_filter as gf
BU=os.path.dirname(os.path.realpath(__file__));S=iu.module_from_spec(sp:=iu.spec_from_file_location('susadoku',os.path.join(BU,'..','susa','doku.py')));sp.loader.exec_module(S)
nz,resim,karis,isikli,F,rk,yaprakli,rn=S.nz,S.resim,S.karis,S.isikli,S.F,S.rk,S.yaprakli,S.rn
AR=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
# ——— cepheler: 1 karo 24 m genişlik (8 göz), 28,8 m yükseklik (8 kat)
def cam(renk,koyu,cita,kat=.24,dik=0,yatay=0,n=1024,oyn=9,bant=None):
    """camlı kule cephesi: göz göz cam, her gözün tonu hafif ayrı, gökyüzünü üstten yansıtır; kat döşemesi hizasında mat kuşak"""
    w=n//8;h=n//8;a=np.zeros((n,n,3));Y,X=np.mgrid[0:n,0:n];gx,gy=X//(w//2),Y//h;R=np.random.default_rng(int(sum(renk)));t=R.normal(0,oyn,(8,16));pr=R.random((8,16));a+=rk(*renk)
    v=(Y%h)/h;a+=t[gy,gx][...,None]*rk(.8,1,1.1)+((.5-v)*22)[...,None]+nz(n,n,70,26)[...,None]*7;a=np.where((pr[gy,gx]>.94)[...,None],a*.72+rk(60,54,44)*.2,a)
    e=((X%(w//2))/(w//2)+v*.8);a+=(np.exp(-((e-.9)/.10)**2)*9)[...,None] # camda eğik yansıma
    k=v>1-kat;a=np.where(k[...,None],rk(*(bant or koyu))+t[gy,gx][...,None]*.4,a);a=np.where((abs(v-(1-kat))<.02)[...,None],rk(*koyu)*.7,a)
    m=X%(w//2);a=np.where((m<2)[...,None],rk(*cita)*.82,a)
    if dik:m=(X+dik)%w;a=np.where((m<dik*2)[...,None],rk(*cita)*(1-.22*(m/(dik*2)))[...,None],a);a=np.where((abs(m-dik*2-3)<4)[...,None],a*.72,a)
    if yatay:m=Y%h;a=np.where((m<yatay)[...,None],rk(*cita)*1.03,a);a=np.where((abs(m-yatay-5)<6)[...,None],a*.70,a)
    return resim(a+nz(n,n,1)[...,None]*1.6)
def _duvar(n,renk,g=3):return np.zeros((n,n,3))+rk(*renk)+nz(n,n,60,60)[...,None]*3+nz(n,n,1.1)[...,None]*g+nz(n,n,90,5)[...,None]*2
CAMK=[(58,78,92),(72,92,106),(46,62,74),(92,112,122)]
def konut(renk,golge,korkuluk,n=1024,b=0):
    """apartman kulesi: iki gözde bir gömme balkon, arada düz pencere"""
    im=resim(_duvar(n,renk));g=ImageDraw.Draw(im);w=n//8;h=n//8
    for j in range(8):
        for i in range(8):
            x,y=i*w,j*h
            if (i+b)%4 in(0,1):# balkon
                g.rectangle((x+(5 if (i+b)%4==0 else 0),y+16,x+w-(5 if (i+b)%4==1 else 0),y+h-6),fill=tuple(int(q*.52) for q in golge));c=rn.choice(CAMK);g.rectangle((x+16,y+32,x+w-16,y+h-8),fill=c);g.line((x+w//2,y+32,x+w//2,y+h-8),fill=(226,222,214),width=3)
                if korkuluk=='cam':g.rectangle((x+3,y+76,x+w-3,y+h-8),fill=(150,178,186));g.rectangle((x,y+72,x+w,y+77),fill=(236,236,232))
                else:g.rectangle((x,y+80,x+w,y+h-4),fill=tuple(int(q*1.03) if q<240 else q for q in renk));g.rectangle((x,y+76,x+w,y+81),fill=tuple(int(q*.8) for q in renk))
            else:
                c=rn.choice(CAMK);x0=x+(26 if (i+b)%4==2 else 34);g.rectangle((x0-5,y+26,x0+w-55,y+104),fill=tuple(int(q*.82) for q in renk));g.rectangle((x0,y+30,x0+w-60,y+100),fill=c);g.polygon([(x0,y+30),(x0+30,y+30),(x0,y+86)],fill=tuple(min(255,q+26) for q in c));g.line((x0+(w-60)//2,y+30,x0+(w-60)//2,y+100),fill=(220,218,210),width=3)
            g.rectangle((x,y+h-4,x+w,y+h),fill=tuple(int(q*.84) for q in renk))
    return im
def eski(n=1024):# seksenlerin iş hanı: kum rengi beton kafes, içeride kare pencereler
    im=resim(_duvar(n,(212,196,168)));g=ImageDraw.Draw(im);w=n//8
    for j in range(8):
        for i in range(8):x,y=i*w,j*w;c=rn.choice(CAMK);g.rectangle((x+14,y+18,x+w-14,y+w-26),fill=(128,114,96));g.rectangle((x+22,y+28,x+w-14,y+w-26),fill=c);g.polygon([(x+22,y+28),(x+60,y+28),(x+22,y+80)],fill=tuple(min(255,q+24) for q in c));(rn.random()<.25) and g.rectangle((x+30,y+78,x+62,y+w-28),fill=(206,206,200));g.rectangle((x,y+w-8,x+w,y+w-4),fill=(230,216,190))
    return im
def burj(n=1024):
    """Burj Khalifa'nın kabuğu: gümüş çelik düşey çıtalar, yansıtan cam, her katta parlak yatay kuşak. 1 karo 24 x 28,8 m"""
    Y,X=np.mgrid[0:n,0:n];h=n//8;v=(Y%h)/h;a=np.zeros((n,n,3))+rk(126,146,164)+((.5-v)*30)[...,None]+nz(n,n,60,20)[...,None]*8;k=v>.72;a=np.where(k[...,None],rk(176,186,194),a);a=np.where((abs(v-.74)<.03)[...,None],rk(226,230,232),a);m=X%32;a=np.where((m<7)[...,None],rk(208,214,218)*(1-.3*(m/7))[...,None],a);a=np.where(((m>=7)&(m<11))[...,None],a*.7,a);return resim(a+nz(n,n,1)[...,None]*2)
def villa(n=512,carsi=0):# alçak evler: kum sıvası, dar pencere, üstte bezeme. 14 x 7 m
    im=resim(_duvar(n,(226,206,172)));g=ImageDraw.Draw(im);w=n//4
    for f in(0,1):
        for i in range(4):
            x,y=i*w+w//2,f*n//2
            if f==1 and i==1 and not carsi:g.rectangle((x-30,y+60,x+30,n),fill=(104,70,44));g.pieslice((x-30,y+32,x+30,y+92),180,360,fill=(104,70,44));continue
            g.rectangle((x-24,y+64,x+24,y+178),fill=(150,128,100));g.pieslice((x-24,y+40,x+24,y+88),180,360,fill=(150,128,100));g.rectangle((x-18,y+66,x+18,y+174),fill=rn.choice(CAMK));g.line((x,y+60,x,y+174),fill=(232,224,206),width=3)
            if carsi and i%2==f:[g.rectangle((x-34,y+130,x+34,y+190),fill=(118,82,54))]+[g.line((x-34+k*8,y+130,x-34+k*8,y+190),fill=(150,110,76),width=2) for k in range(9)]+[g.rectangle((x-38,y+186,x+38,y+194),fill=(92,62,40))] # ahşap kafesli cumba
        g.rectangle((0,f*n//2,n,f*n//2+12),fill=(240,224,194))
    return im
def giris(n=1024):
    """kulelerin yola bakan zemini: yüksek camekân, mermer ayak, tente, sıcak iç ışık. 24 x 7,2 m (alt yarı)"""
    im=resim(_duvar(n,(206,196,180)));g=ImageDraw.Draw(im);w=n//4
    for r in(0,1):
        o=r*n//2
        for i in range(4):
            x=i*w;c=[(66,60,54),(54,66,74),(70,58,46),(48,58,66)][(i+r)%4];g.rectangle((x+20,o+70,x+w-20,o+n//2-6),fill=c)
            for _ in range(16):a,b=x+rn.uniform(30,w-40),o+rn.uniform(110,400);q=rn.uniform(6,22);g.rectangle((a,b,a+q,b+rn.uniform(8,46)),fill=rn.choice([(232,190,120),(206,150,86),(240,222,180),(130,104,82),(92,110,122)]))
            g.rectangle((x+20,o+84,x+w-20,o+104),fill=(250,226,170))
            for k in(1,2,3):g.line((x+20+(w-40)*k//4,o+70,x+20+(w-40)*k//4,o+n//2),fill=(190,186,178),width=5)
            if (i*3+r)%4!=1:
                t=[(150,54,46),(238,232,220),(44,92,104),(196,150,70)][(i+r*2)%4];g.polygon([(x+12,o+58),(x+w-12,o+58),(x+w-2,o+128),(x+2,o+128)],fill=t);[g.polygon([(x+12+j*30,o+58),(x+27+j*30,o+58),(x+26+j*31,o+128),(x+11+j*31,o+128)],fill=tuple(int(q*.86) for q in t)) for j in range(0,8,2)]
        g.rectangle((0,o,n,o+18),fill=(226,218,204));g.rectangle((0,o+18,n,o+24),fill=(120,112,100))
    return im
def dam(n=512):# düz dam: açık çakıl, klima kutuları, borular. 1 karo 24 m
    im=resim(_duvar(n,(190,182,168),6));g=ImageDraw.Draw(im)
    for _ in range(15):x,y=rn.random()*n*.84,rn.random()*n*.86;w,h=rn.choice([(30,22),(46,30),(24,24)]);g.rectangle((x+7,y+7,x+w+9,y+h+9),fill=(128,120,108));g.rectangle((x,y,x+w,y+h),fill=(214,214,210));g.ellipse((x+5,y+4,x+h-5,y+h-6),fill=(92,94,96))
    for _ in range(4):y=rn.random()*n;g.line((0,y,n,y),fill=(160,152,140),width=4)
    return im
# ——— yollar
def asfalt(n,ton,k=1.):return np.zeros((n,n,3))+rk(ton+2,ton,ton-3)+nz(n,n,60,16)[...,None]*3*k+nz(n,n,9)[...,None]*2+nz(n,n,.9)[...,None]*7
SARI=(236,186,54);BEYAZ=(232,232,226)
def yol(n=1024,gen=26.6):
    """otoyol: altı şerit, iki kenarda sarı düz çizgi, arada beyaz kesik çizgi, kedigözü. boyu 26 m"""
    x=(np.arange(n)+.5)/n*gen-gen/2;y=np.arange(n);a=asfalt(n,84)
    for i in range(6):
        for o in(-.85,.85):a-=(np.exp(-((x-(i-2.5)*3.7-o)/.38)**2)*6)[None,:,None]
    asi=np.clip(.9+.16*nz(n,n,5),0,1)
    for m in(-11.3,11.3):a=karis(a,rk(*SARI),(np.abs(x-m)<.11)[None]*asi)
    for i in(-2,-1,0,1,2):a=karis(a,rk(*BEYAZ),(np.abs(x-i*3.7)<.085)[None]*((y%512)<170)[:,None]*asi);a=np.where(((np.abs(x-i*3.7)<.09)[None]&(((y-330)%512)<7)[:,None])[...,None],rk(246,246,240),a)
    ke=np.clip((np.abs(x)[None]-12.5+nz(n,n,30,12)*.2)/.7,0,1);return resim(karis(a,rk(182,160,126)+nz(n,n,1)[...,None]*9,ke*.55))
def sehir(n=1024,gen=19.8):
    """bulvar: koyu yeni asfalt, dört şerit, iki yanda granit oluk, arada taş yaya geçidi bandı. boyu 26 m"""
    x=(np.arange(n)+.5)/n*gen-gen/2;y=np.arange(n);a=asfalt(n,70,.6)
    for m in(-8.4,8.4):a=karis(a,rk(*SARI),(np.abs(x-m)<.09)[None]*np.ones((n,1)))
    for m in(-4.2,0,4.2):a=karis(a,rk(*BEYAZ),(np.abs(x-m)<.08)[None]*((y%512)<190)[:,None])
    k=(np.abs(x)>8.95)[None]*np.ones((n,1));d=rk(178,168,152)+nz(n,n,2)[...,None]*5-(((y%64)<3)*34)[:,None,None];return resim(karis(a,d,k))
def iz(n=1024,gen=22.4):
    """çöl yolu: güneşten açılmış asfalt, iki kenardan içeri yürüyen kızıl kum dilleri. boyu 26 m"""
    x=(np.arange(n)+.5)/n*gen-gen/2;y=np.arange(n);a=asfalt(n,104)
    for m in(-5.4,-3.4,3.4,5.4):a-=(np.exp(-((x-m)/.45)**2)*7)[None,:,None]
    asi=np.clip(.72+.3*nz(n,n,5),0,1)
    for m in(-9.1,9.1):a=karis(a,rk(*SARI),(np.abs(x-m)<.09)[None]*asi)
    a=karis(a,rk(*BEYAZ),(np.abs(x)<.08)[None]*((y%512)<200)[:,None]*asi)
    ku=np.asarray(kum(n)).astype(float);q=(np.abs(x)[None]-9.9+nz(n,n,70,46)*1.15+nz(n,n,26,10)*.4+nz(n,n,5)*.12)/.9;a=karis(a,ku,np.clip(q,0,1));t=np.clip(nz(n,n,30,60)*.6+nz(n,n,8,14)*.4-.5,0,1);return resim(karis(a,ku,t*.42))
def yanyol(n=512,gen=1.):
    """öteki yollar: u yolun eni, kenarlarda sarı çizgi, ortada kesik çizgiler. boyu 26 m"""
    x=(np.arange(n)+.5)/n;y=np.arange(n);a=asfalt(n,88,.8)
    for m in(.026,.974):a=karis(a,rk(*SARI),(np.abs(x-m)<.007)[None]*np.ones((n,1)))
    for m in(.262,.5,.738):a=karis(a,rk(*BEYAZ),(np.abs(x-m)<.006)[None]*((y%256)<90)[:,None])
    return resim(a)
# ——— zemin
def kum(n=1024):
    """Lahbab'ın kızıl kumu: rüzgârın dizdiği ince dalgalar, geniş ton geçişleri. 1 karo 16 m"""
    Y,X=np.mgrid[0:n,0:n]/n*2*math.pi;w=nz(n,n,90,60)*.9+nz(n,n,34,24)*.45;f=Y*44+X*6+w*3.2;h=np.sin(f)*.62+.25*np.sin(f*2+1)+nz(n,n,5,14)*.22;g=np.clip(nz(n,n,80)*.4+.7,.15,1);a=np.zeros((n,n,3))+rk(216,146,92)+nz(n,n,120)[...,None]*rk(6,7,7)+nz(n,n,30)[...,None]*rk(3,3,3)+(np.clip(isikli(gf(h,1.,mode='wrap'),30),-34,26)*g)[...,None]*rk(1,.9,.7)+nz(n,n,.8)[...,None]*5;return resim(karis(a,rk(188,112,66),np.clip(-h*.35*g,0,.3)))
def toprak(n=512):# şehrin boş arsası: açık bej, tekerlek izi, tek tük ot. 1 karo 12 m
    a=np.zeros((n,n,3))+rk(208,186,150)+nz(n,n,40)[...,None]*rk(7,7,7)+nz(n,n,7,20)[...,None]*4+nz(n,n,1.)[...,None]*7;im=resim(a);g=ImageDraw.Draw(im)
    for _ in range(160):x,y=rn.random()*n,rn.random()*n;r=rn.uniform(.8,2.6);g.ellipse((x-r,y-r,x+r,y+r*.7),fill=rn.choice([(226,208,176),(174,152,120),(190,170,138)]))
    return im
def cim(n=512):# sulanan refüj çimi, biçme izi. 1 karo 10 m
    y=np.arange(n)/n*2*math.pi;a=np.zeros((n,n,3))+rk(98,128,58)+(np.sign(np.sin(y*3))*5)[:,None,None]+nz(n,n,26)[...,None]*rk(7,6,4)+nz(n,n,3)[...,None]*rk(7,8,5)+nz(n,n,.8)[...,None]*11;return resim(a)
def tas(n=512):# kaldırım: açık bej ve gri taş, 40 x 40 cm. 1 karo 6 m
    a=np.zeros((n,n,3));m=n//16
    for j in range(16):
        for i in range(16):a[j*m:(j+1)*m,i*m:(i+1)*m]=rk(*((206,192,168) if (i//4+j//4)%2 else(190,178,158)))*rn.uniform(.95,1.05)
    Y,X=np.mgrid[0:n,0:n];a=np.where(((X%m<2)|(Y%m<2))[...,None],a*.80,a);return resim(a+nz(n,n,1)[...,None]*4+nz(n,n,40)[...,None]*4)
def su(n=512):# gölet: turkuaz, ince ışık ağı. 1 karo 18 m
    h=nz(n,n,16)+nz(n,n,7)*.6;q=np.exp(-(h/.22)**2);return resim(np.zeros((n,n,3))+rk(44,132,150)+nz(n,n,40)[...,None]*rk(5,8,8)+q[...,None]*rk(44,50,44)+nz(n,n,2,5)[...,None]*4)
def beton(n=512):# viyadük betonu: kalıp izi. 1 karo 8 m
    Y,X=np.mgrid[0:n,0:n];a=_duvar(n,(206,198,184),3);a=np.where(((X%128<2)|(Y%256<2))[...,None],a*.84,a);return resim(a-np.clip(nz(n,n,80,5)-.8,0,1)[...,None]*16)
def metal(n=256):# altın renkli metro kabuğu: dilimli
    Y,X=np.mgrid[0:n,0:n];a=np.zeros((n,n,3))+rk(214,178,104)+nz(n,n,30)[...,None]*8+((X%32)/32*16)[...,None]-8;a=np.where(((X%32<2)|(Y%64<2))[...,None],a*.72,a);return resim(a+nz(n,n,1)[...,None]*3)
def yazili(n=1024):
    """Gelecek Müzesi'nin kabuğu: gümüş çelik üstünde kıvrılan yazı biçimli pencereler. Arapça sözü birebir kopyalamaz, yazının akışını andırır. 1 karo 40 m"""
    a=np.zeros((n,n,3))+rk(188,198,206)+nz(n,n,80)[...,None]*8;Y,X=np.mgrid[0:n,0:n];a=np.where(((X%64<1)|(Y%64<1))[...,None],a*.9,a);im=resim(a);g=ImageDraw.Draw(im);k=(40,54,68)
    for j in range(5):
        y0=(j+.55)*n/5
        for o in(-n,0,n):
            r=random.Random(j);x=o+r.uniform(0,60)
            while x<o+n-90:
                l=r.uniform(110,240);d=r.uniform(16,52)*r.choice((-1,1));p=[(x+l*t,y0+math.sin(t*math.pi)*d+math.sin(t*9+j)*5) for t in np.linspace(0,1,16)]
                for i,(u,v) in enumerate(p):q=7+15*math.sin(i/15*math.pi)**.6;g.ellipse((u-q*.8,v-q,u+q*.8,v+q),fill=k)
                g.line(p,fill=k,width=20)
                if r.random()<.7:u=x+l*r.uniform(.1,.9);h=r.uniform(50,96);g.polygon([(u-9,y0+8),(u+9,y0+8),(u+15,y0-h),(u+2,y0-h-10)],fill=k)
                for _ in range(r.choice((1,2,3))):u,v=x+r.uniform(0,l),y0+r.choice((-1,1))*r.uniform(50,74);g.polygon([(u-10,v),(u,v-10),(u+10,v),(u,v+10)],fill=k)
                x+=l+r.uniform(-14,26)
    return im
# ——— bitki
def dal(n=256):# hurma yaprağı: sapı alt kenarda ortada, ucu üstte
    def ciz(g,N):
        for i in range(74):
            t=i/74;y=N*(1-t*.94);l=N*.47*math.sin(min(1,t*1.5+.16)*1.57)*(1-t**3*.75)
            for q in(-1,1):c=tuple(int(v*rn.uniform(.72,1.16)*(1.05-.2*(q>0))) for v in(108,130,62));g.line((N/2,y,N/2+q*l,y-N*rn.uniform(.10,.17)),fill=c+(255,),width=int(N*.011))
        g.line((N/2,N,N/2,N*.05),fill=(150,146,84,255),width=int(N*.016))
    return yaprakli(n,ciz,3)
def hurma(n=512):
    """uzaktan hurma ağacı: ince gövde, yay gibi sarkan yapraklar, altında salkım"""
    def ciz(g,N):
        x0,y0=N*.5,N*.30;g.polygon([(x0-N*.022,N),(x0+N*.022,N),(x0+N*.015,y0),(x0-N*.015,y0)],fill=(134,110,82,255));[g.line((x0-N*.022,y,x0+N*.022,y-N*.006),fill=(98,78,58,255),width=int(N*.005)) for y in np.arange(y0,N,N*.018)]
        for k in range(26):
            a=k/26*2*math.pi+rn.uniform(-.1,.1);R=N*rn.uniform(.30,.42);dx,ky=math.cos(a),math.sin(a);p=[(x0+dx*R*t,y0-ky*R*.5*t-N*.11*math.sin(t*2.2)+N*.26*t*t*(1-.45*max(0,ky))) for t in np.linspace(0,1,15)];s=.72+.4*max(0,ky)+.1*(dx<0)
            for i in range(1,15):
                (u,v),(z,w)=p[i-1],p[i]
                for q in np.linspace(0,1,4):b=N*.085*math.sin(min(1,i/14*1.6+.2)*1.57)*(1-(i/14)**4*.6);X,Y=u+(z-u)*q,v+(w-v)*q;c=tuple(int(c_*s*rn.uniform(.8,1.15)) for c_ in(112,132,66));g.line((X,Y,X+rn.uniform(-.2,.2)*b,Y+b),fill=c+(255,),width=int(N*.005));g.line((X,Y,X+dx*b*.5,Y-b*.5),fill=c+(255,),width=int(N*.005))
        for q in(-1,1):[(lambda u,v:g.ellipse((u-5,v,u+5,v+18),fill=(176,104,44,255)))(x0+q*N*.03+rn.uniform(-16,16),y0+rn.uniform(8,50)) for _ in range(9)]
    return yaprakli(n,ciz,2)
def cit(n=512):# begonvil çiti: yeşil üstünde fuşya öbekler. yatayda tekrar eder
    def ciz(g,N):
        for i in range(5200):
            x=rn.random()*N;y=N*(1-rn.random()**.8*(.80+.12*math.sin(x/N*12.57)));b=N*rn.uniform(.008,.017);m=math.sin(x/N*18.85)+math.sin(x/N*31.4+1)*.6+rn.gauss(0,.6);c=rn.choice([(206,44,118),(224,72,142),(180,32,104)]) if m>.5 and y<N*.75 else rn.choice([(74,104,44),(92,122,54),(58,86,38)]);t=rn.uniform(.75,1.15)*(1.25-.5*y/N)
            for o in(-N,0,N):g.ellipse((x+o-b,y-b*.8,x+o+b,y+b*.8),fill=tuple(int(min(255,q*t)) for q in c)+(255,))
    return yaprakli(n,ciz,1)
def ot(n=512):# çölün kuru otu
    def ciz(g,N):
        for i in range(210):
            x=(i*.618034)%1*N;t=rn.uniform(.75,1.2);h=rn.uniform(.25,.9)*N;e=rn.uniform(-.24,.24)*N;c=tuple(int(q*t) for q in rn.choice([(190,164,104),(168,152,92),(134,136,78)]))
            for o in(-N,0,N):g.line((x+o,N,x+o+e*.4,N-h*.6,x+o+e,N-h),fill=c+(255,),width=int(N*.007))
    return yaprakli(n,ciz,2)
# ——— levhalar: 2048 x 1024, 4 sütun 8 satır (512 x 128); köprü üstü levhalar iki satır
def levhalar():
    im=Image.new('RGB',(2048,1024),(20,24,30));g=ImageDraw.Draw(im);b=(246,248,250);TB=(24,84,150);KA=(112,70,38);YE=(22,104,72);SR=(244,192,40);SI=(24,24,26)
    def yaz(x,y,q,s,f,m,ar=0):
        f_=AR if ar else F
        while g.textlength(q,font=f_(s))>m:s-=2
        g.text((x,y),q,font=f_(s),fill=f,anchor='mm')
    def lv(i,j,ark,ing,arap,z,f=b,alt=None):
        x,y=i*512,j*128;g.rectangle((x,y,x+511,y+255),fill=z);g.rounded_rectangle((x+8,y+8,x+503,y+247),16,outline=f,width=5);yaz(x+256,y+62,arap,62,f,450,1);yaz(x+256,y+140,ing,62,f,460);alt and yaz(x+256,y+206,alt,46,f,440)
    lv(0,0,0,'Sheikh Zayed Rd','شارع الشيخ زايد',TB,alt='E 11');lv(1,0,0,'Downtown','وسط المدينة',TB,alt='↓      ↓');lv(2,0,0,'Burj Khalifa','برج خليفة',KA,alt='↑');lv(3,0,0,'Financial Centre','المركز المالي',TB,alt='D 71')
    lv(0,2,0,'Al Khail Rd','شارع الخيل',TB,alt='E 44');lv(1,2,0,'Al Ain','العين',TB,alt='E 66   ↑');lv(2,2,0,'Lahbab Desert','صحراء لهباب',KA,alt='↑');lv(3,2,0,'Desert Camp','مخيم الصحراء',KA,alt='2 km')
    x,y=0,512;g.rectangle((x,y,x+1023,y+255),fill=(14,18,26));[g.polygon([(x+q,y),(x+q+26,y),(x+q-30,y+255),(x+q-56,y+255)],fill=(198,150,62)) for q in(70,980)];yaz(x+512,y+128,'VOLTAJ  DUBAI',150,(246,214,140),820)
    x=1024;g.rectangle((x,y,x+1023,y+255),fill=(120,20,30));yaz(x+512,y+128,'BİTİŞ',190,b,800);[g.rectangle((x+(i%2+(i//2)*0)*32+k,y+i//2*32,x+(i%2)*32+k+31,y+i//2*32+31),fill=b if (i//2+i%2)%2 else SI) for i in range(16) for k in(0,960)]
    x,y=0,768;g.rectangle((x,y,x+511,y+255),fill=(16,118,128));yaz(x+256,y+96,'دبي',120,b,400,1);yaz(x+256,y+200,'DUBAI',84,(255,224,150),420)
    x=512;g.rectangle((x,y,x+511,y+255),fill=(226,150,74));[g.polygon([(x+a,y+255),(x+a+150,y+h),(x+a+330,y+255)],fill=c) for a,h,c in((-60,120,(196,110,54)),(180,96,(182,96,46)))];yaz(x+256,y+60,'SAHRA  صحراء',62,b,460,1)
    x=1024;g.rectangle((x,y,x+511,y+255),fill=(14,16,20));yaz(x+256,y+128,'VOLTAJ',128,(120,222,255),460)
    x=1536;g.rectangle((x,y,x+255,y+255),fill=(196,176,140));g.polygon([(x+128,y+10),(x+250,y+240),(x+6,y+240)],fill=(206,34,34));g.polygon([(x+128,y+52),(x+212,y+216),(x+44,y+216)],fill=SR)# deve çıkabilir
    d=(x+78,y+150);g.ellipse((d[0]+14,d[1]-4,d[0]+78,d[1]+30),fill=SI);g.ellipse((d[0]+32,d[1]-24,d[0]+60,d[1]+12),fill=SI);[g.line((d[0]+q,d[1]+20,d[0]+q,d[1]+60),fill=SI,width=6) for q in(20,30,64,74)];g.line((d[0]+72,d[1]+12,d[0]+92,d[1]-6,d[0]+92,d[1]-30),fill=SI,width=8);g.ellipse((d[0]+86,d[1]-40,d[0]+108,d[1]-26),fill=SI)
    x=1792;g.rectangle((x,y,x+255,y+255),fill=(196,176,140));g.ellipse((x+8,y+8,x+248,y+248),fill=(206,30,34));g.ellipse((x+36,y+36,x+220,y+220),fill=b);yaz(x+128,y+130,'120',96,SI,170);return im
def yazi(g,x,y,q,s,f,m):# Arapça yazı, sığacak boyda
    while g.textlength(q,font=AR(s))>m and s>8:s-=2
    g.text((x,y),q,font=AR(s),fill=f,anchor='mm')
REKLAM=[((206,120,40),'سفاري الصحراء','DESERT SAFARI',(255,244,214),'piramit'),((16,104,170),'مرسى اليخوت','YACHT MARINA',(244,250,252),'yelken'),((150,112,24),'سوق الذهب','GOLD SOUK',(255,240,180),'ay'),((200,36,60),'مهرجان التسوق','SHOPPING FESTIVAL',(255,240,230),'cizgi'),((14,140,150),'حديقة الماء','AQUA PARK',(250,255,252),'dalga'),((104,60,30),'تمور ممتازة','PREMIUM DATES',(255,222,150),'top'),((24,30,52),'VOLTAJ','GRAND PRIX',(120,222,255),'cizgi'),((90,40,120),'ليالي دبي','DUBAI NIGHTS',(255,214,240),'ay')]
def afis(A=None,n=1024):
    """reklam panoları: marka yok, genel sözler. 2 x 4 göz, göz 512 x 256; hepsinde sade bir çizim"""
    A=A or REKLAM;im=Image.new('RGB',(n,n));g=ImageDraw.Draw(im);w=n//2;h=n//4
    for k,(z,a,u,c,s) in enumerate(A):
        x,y=k%2*w,k//2*h
        for q in range(h):f=1.18-.42*q/h;g.line((x,y+q,x+w,y+q),fill=tuple(min(255,int(v*f)) for v in z))
        d=tuple(min(255,int(v*1.45+22)) for v in z);cx,cy=x+76,y+h//2
        if s=='piramit':[g.polygon([(x+a_,y+h),(x+a_+b,y+h-b_),(x+a_+2*b,y+h)],fill=q) for a_,b,b_,q in((4,74,104,d),(98,46,62,(214,176,96)))]
        elif s=='yelken':g.polygon([(cx-46,cy+54),(cx+42,cy+54),(cx+18,cy-92)],fill=(250,248,240));g.polygon([(cx-62,cy+62),(cx+64,cy+62),(cx+40,cy+88),(cx-40,cy+88)],fill=(140,70,40))
        elif s=='cay':g.rounded_rectangle((cx-34,cy-44,cx+34,cy+56),12,fill=(176,60,20));g.rectangle((cx-34,cy-44,cx+34,cy-22),fill=(250,240,224));g.ellipse((cx-56,cy+48,cx+56,cy+74),fill=d)
        elif s=='top':g.ellipse((cx-52,cy-46,cx+52,cy+58),fill=(255,206,66));g.ellipse((cx-34,cy-30,cx+4,cy+4),fill=(255,232,140));g.polygon([(cx,cy-46),(cx+46,cy-92),(cx+14,cy-38)],fill=(70,140,50))
        elif s=='ay':g.ellipse((cx-50,cy-50,cx+50,cy+50),fill=(255,220,130));g.ellipse((cx-24,cy-60,cx+70,cy+34),fill=tuple(min(255,int(v*1.05)) for v in z))
        elif s=='dalga':[g.arc((x+8+i*44-10,cy-10+j*34,x+8+i*44+44,cy+30+j*34),180,360,fill=(240,252,252),width=8) for i in range(3) for j in range(3)]
        else:[g.polygon([(x+10+i*34,y+h),(x+60+i*34,y),(x+78+i*34,y),(x+28+i*34,y+h)],fill=d) for i in range(3)]
        m=x+w*.63;(yazi(g,m,y+h*.36,a,88,c,w*.66) if a!='VOLTAJ' else g.text((m,y+h*.38),a,font=F(80),fill=c,anchor='mm'));s_=54
        while g.textlength(u,font=F(s_))>w*.62:s_-=2
        g.text((m,y+h*.76),u,font=F(s_),fill=c,anchor='mm');g.rectangle((x,y,x+w-1,y+h-1),outline=(236,236,232),width=6)
    return im
def bayrak(n=256):# yeşil, beyaz, siyah; direk yanında kırmızı
    im=Image.new('RGB',(n,n//2),(0,115,47));g=ImageDraw.Draw(im);h=n//6;g.rectangle((0,h,n,2*h),fill=(246,246,244));g.rectangle((0,2*h,n,3*h+2),fill=(16,16,16));g.rectangle((0,0,n//4,n//2),fill=(206,17,38));return im
def kilim(n=512):
    """çöl kampının halısı: kırmızı zemin, siyah beyaz geometrik kuşak (sadu dokuması)"""
    im=Image.new('RGB',(n,n),(152,30,34));g=ImageDraw.Draw(im)
    for j in range(8):
        y=j*64;c=[(24,20,22),(236,226,206),(196,120,42),(120,20,28)][j%4];g.rectangle((0,y,n,y+22),fill=c)
        for i in range(16):x=i*32;k=[(236,226,206),(24,20,22),(236,226,206),(236,190,96)][j%4];g.polygon([(x+16,y+2),(x+30,y+11),(x+16,y+20),(x+2,y+11)],fill=k);g.polygon([(x,y+62),(x+16,y+34),(x+32,y+62)],fill=(24,20,22) if i%2 else(214,160,70))
    return resim(np.asarray(im).astype(float)+nz(n,n,1,2)[...,None]*6)
def gok(KOK,GN,sis,W=2048,H=512):
    """öğleden sonra: ufukta altın rengi toz, güneşin çevresi sıcak, tepede derin mavi, tek tük tüy bulut"""
    y=(np.arange(H)+.5)/H;el=np.clip(1-y,0,1)[:,None];az=np.arange(W)/W*2*math.pi;s=math.atan2(GN[2],GN[0]);d=np.cos(az-s)[None];q=el**.55
    a=rk(*[v*255 for v in sis])*(1-q[...,None])+rk(58,122,196)*q[...,None];a=a*np.ones((1,W,1));a=a+(np.exp(-(el/.26)**2)*np.clip(d,0,1)**1.4*.6)[...,None]*(rk(255,212,142)-a);a=a+(np.exp(-(el/.10)**2)*np.clip(-d,0,1)*.25)[...,None]*(rk(214,186,178)-a)
    gy=math.asin(GN[1])/(math.pi/2);r=np.hypot((np.angle(np.exp(1j*(az-s))))[None]*np.cos(gy*1.57),(el-gy)*1.57);a=a+(np.exp(-(r/.46)**2)*.5)[...,None]*(rk(255,234,192)-a)+(np.exp(-(r/.13)**2)*.85)[...,None]*(rk(255,248,226)-a);a=np.where((r<.034)[...,None],rk(255,253,244),a)
    b=nz(H,W,4,90)*.6+nz(H,W,2.,34)*.45+nz(H,W,24,170)*.9;m=np.clip((b-.95)*.6,0,1)*np.exp(-((el-.5)/.2)**2);a=a+(m*.5)[...,None]*(rk(255,244,230)-a);e=np.clip((el-.02)/.05,0,1);return resim(rk(*[v*255 for v in sis])*(1-e[...,None])+a*e[...,None])
def cepheler():return dict(cam0=cam((104,148,184),(60,86,110),(206,214,220)),cam1=cam((92,150,152),(206,214,210),(226,230,228),kat=.20,yatay=14),cam2=cam((178,142,88),(112,84,50),(214,188,140),dik=10),cam3=cam((112,134,150),(150,156,160),(222,220,212),dik=20),cam4=cam((70,88,104),(38,48,58),(120,130,138),kat=.16),bej=konut((222,196,158),(176,148,112),'duvar'),beyaz=konut((236,230,218),(186,180,170),'cam',b=1),eski=eski(),burj=burj(),villa=villa(),carsi=villa(carsi=1),giris=giris(),dam=dam(),yazili=yazili(),afis=afis())
if __name__=='__main__':
    C=cepheler();L=[*C.values(),yol(),sehir(),iz(),yanyol(),kum(),toprak(),cim(),tas(),su(),beton(),metal(),kilim(),bayrak(),gok(None,np.array([-.853,.5,-.15]),[.89,.80,.68]),levhalar()]
    for i_,al in(dal(),hurma(),cit(),ot()):b=Image.new('RGB',i_.size,(212,196,166));b.paste(i_,(0,0),al.convert('L').point(lambda v:255 if v>107 else 0));L.append(b)
    T=Image.new('RGB',(7*290,5*290))
    for i,im in enumerate(L):T.paste(im.convert('RGB').resize((286,286),Image.LANCZOS),(i%7*290,i//7*290))
    T.save('/root/dxb/doku.png');levhalar().save('/root/dxb/levha.png')
