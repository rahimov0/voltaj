# Çiftlik pistinin kendi dokuları. Hepsi burada çizilir, dışarıdan resim alınmaz
import numpy as np,random,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import gaussian_filter as gf
R=np.random.default_rng(11);rn=random.Random(11)
def nz(h,w,sy,sx=None):
    a=gf(R.standard_normal((h,w)).astype('f4'),(sy,sx if sx is not None else sy),mode='wrap');return a/a.std()
def resim(a):return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def karis(a,b,m):return a*(1-m[...,None])+b*m[...,None]
rk=lambda *c:np.array(c,float)
def cim(n=512,kuru=0.):
    """çayır: bıçak bıçak ot, yer yer kuru tutam ve küçük çiçek"""
    a=np.zeros((n,n,3))+rk(84,104,42);a+=nz(n,n,40)[...,None]*rk(9,7,3)+nz(n,n,9)[...,None]*rk(7,8,3)
    im=resim(a);g=ImageDraw.Draw(im)
    for i in range(int(n*n/16)):
        x,y=rn.random()*n,rn.random()*n;l=rn.uniform(5,13);e=rn.uniform(-3.5,3.5);t=rn.uniform(.62,1.42);c=(118,140,56) if rn.random()>.2+kuru else (176,160,88)
        c=tuple(int(q*t) for q in c)
        for ox in(0,-n,n):
            if -14<x+ox<n+14:g.line((x+ox,y,x+ox+e,y-l),fill=c)
    for i in range(int(n*n/2600)):
        x,y=rn.random()*n,rn.random()*n;c=rn.choice([(236,232,214),(230,196,60),(236,232,214),(196,120,170)]);g.ellipse((x,y,x+2.2,y+2.2),fill=c)
    return im.filter(ImageFilter.GaussianBlur(.45))
def toprak(h,w,t=rk(170,136,96)):
    a=np.zeros((h,w,3))+t;n=nz(h,w,.7)*8+nz(h,w,2.5)*6+nz(h,w,18)*6+nz(h,w,70)*5;a+=n[...,None]*rk(1,.94,.82)
    c=R.random((h,w));tas=gf((c>.9965).astype('f4'),1.1)*9;gl=np.roll(tas,(2,1),(0,1));a=a*(1-.35*np.clip(gl,0,1))[...,None];a=karis(a,rk(196,180,156)*(1+nz(h,w,3)[...,None]*.08),np.clip(tas*1.4,0,1));return a
def yol(W=1024,H=1024,gen=18.5,boy=26):
    """toprak yarış yolu: sıkışmış tekerlek izleri, ortada ve kenarda gevşek çakıl, uçlarda ot"""
    a=toprak(H,W);x=(np.arange(W)+.5)/W*gen-gen/2;yy=np.arange(H)/H*2*math.pi
    for m,ge,g in((-5.2,.5,1.),(-3.5,.5,1.),(-1.0,.42,.8),(.8,.42,.8),(3.5,.5,1.),(5.2,.5,1.)):
        k=m+.22*np.sin(yy+m)+.12*np.sin(yy*3+m*2);d=x[None]-k[:,None];iz=np.exp(-(d/ge)**2)*g*(.75+.25*np.clip(nz(H,W,30,3),-1,1));a=karis(a,rk(140,108,74)+nz(H,W,5,.8)[...,None]*4,np.clip(iz*.75,0,1))
        tr=(np.abs(d)<.26)&(((np.arange(H)*boy/H)[:,None]+np.abs(d)*.9)%.34<.13);a[tr]-=11
        sirt=np.exp(-((np.abs(d)-.62)/.16)**2);a+=(sirt*11)[...,None]
    c=R.random((H,W));cak=gf((c>.985).astype('f4'),.8)*6;yer=np.exp(-((np.abs(x)-7.3)/1.0)**2)+.45*np.exp(-((x-2.)/.5)**2)+.45*np.exp(-((x+2.6)/.5)**2);a=karis(a,rk(205,190,166)+nz(H,W,1)[...,None]*16,np.clip(cak*yer[None],0,1))
    ot=np.asarray(cim(512).resize((W,H)) if 0 else cim(1024) if W==1024 else cim(W)).astype(float)
    ke=np.clip((np.abs(x)[None]-8.35+nz(H,W,22,14)*.42+nz(H,W,4)*.26)/.4,0,1);or_=np.exp(-((x-2.15)/.42)**2)+np.exp(-((x+2.25)/.42)**2);ke=np.maximum(ke,np.clip((or_[None]*1.25+nz(H,W,34,6)*.5+nz(H,W,3)*.2-1.35)*2.2,0,.85));a=karis(a,ot,ke);return resim(a)
def ekin(ad,n=512):
    """tarla üstü: sıra sıra. 1 karo 8 m"""
    x=np.arange(n)/n
    if ad=='surulmus':
        a=toprak(n,n,rk(118,84,58));s=np.sin(x*2*math.pi*10+nz(n,n,8)*.35)*.5+.5;a*=(.62+.55*s)[...,None];return resim(a)
    if ad=='aniz':# biçilmiş buğday
        a=toprak(n,n,rk(196,164,96));s=(np.sin(x*2*math.pi*16)[None]+nz(n,n,2)*.7)>.1;b=np.zeros((n,n,3))+rk(222,192,116)+nz(n,n,3,.6)[...,None]*22;a=karis(a,b,gf(s.astype('f4'),.8)*.85);return resim(a)
    if ad=='bugday':
        a=np.zeros((n,n,3))+rk(206,168,84)+nz(n,n,2.4,.7)[...,None]*rk(26,24,14)+nz(n,n,30)[...,None]*rk(9,8,4);iz=np.exp(-((x-.5)/.018)**2)+np.exp(-((x-.72)/.018)**2);a*=(1-.35*iz)[None,:,None];return resim(a)
    if ad=='yesil':
        a=toprak(n,n,rk(122,94,62));s=np.sin(x*2*math.pi*12)*.5+.5;b=np.zeros((n,n,3))+rk(96,132,48)+nz(n,n,2)[...,None]*rk(20,22,9);a=karis(a,b,np.clip((s[None]+nz(n,n,3)*.22-.3)*3,0,1));return resim(a)
    if ad=='lavanta':
        a=toprak(n,n,rk(150,122,86));s=np.sin(x*2*math.pi*6)*.5+.5;b=np.zeros((n,n,3))+rk(128,98,170)+nz(n,n,1.6)[...,None]*rk(24,20,26);a=karis(a,b,np.clip((s[None]+nz(n,n,3)*.2-.35)*3.4,0,1));return resim(a)
def tahta(n=512,renk=rk(168,52,40),adet=8,aci=0.):
    """boyalı dikey tahta kaplama"""
    a=np.zeros((n,n,3));w=n//adet
    for i in range(adet):
        t=rn.uniform(.86,1.1);d=nz(n,w,30,.8)*7+nz(n,w,4,.7)*4;a[:,i*w:(i+1)*w]=renk*t+d[...,None]
    e=(np.arange(n)%w);a[:,(e<2)]*=.42;a[:,(e==2)|(e==3)]*=1.14
    s=np.clip(nz(n,n,26,3)-1.15,0,1);a=karis(a,rk(150,136,118)+nz(n,n,8,.7)[...,None]*9,s*.8);return resim(a)
def kalas(n=512):
    im=tahta(n,rk(158,124,84),6).rotate(90);g=ImageDraw.Draw(im)
    for i in range(6):
        for x in(20,n//2,n-20):g.ellipse((x-3,i*n/6+18,x+3,i*n/6+24),fill=(70,60,52))
    return im
def sac(n=256,renk=rk(176,180,182)):
    x=np.arange(n)/n;s=np.sin(x*2*math.pi*10);a=np.zeros((n,n,3))+renk;a*=(.82+.2*s)[None,:,None];pas=np.clip(nz(n,n,24,5)-.8,0,1);a=karis(a,rk(150,92,58)+nz(n,n,2)[...,None]*10,pas*.75);a[:3]*=.6;return resim(a)
def tasduvar(n=512):
    im=Image.new('RGB',(n,n),(92,86,76));g=ImageDraw.Draw(im);h=n//8
    for j in range(8):
        x=-rn.uniform(0,50)
        while x<n:
            w=rn.uniform(38,96);t=rn.uniform(.8,1.16);b=rn.choice([(172,164,148),(160,154,142),(184,172,150),(148,146,140)]);p=[(x+4,j*h+3),(x+w-3,j*h+3+rn.uniform(0,4)),(x+w-2,(j+1)*h-3),(x+3,(j+1)*h-2-rn.uniform(0,4))];g.polygon(p,fill=tuple(int(q*t) for q in b));g.line([p[0],p[1]],fill=tuple(min(255,int(q*t*1.2)) for q in b),width=2);x+=w
    a=np.asarray(im.filter(ImageFilter.GaussianBlur(.9))).astype(float)+nz(n,n,1)[...,None]*7+nz(n,n,8)[...,None]*6;y=np.clip(nz(n,n,16)-.9,0,1);return resim(karis(a,rk(98,112,60),y*.7))
def saman(n=256):
    """saman balyası: sol yarı yuvarlak yüz (sarmal), sağ yarı yan yüz (ipli)"""
    im=Image.new('RGB',(n*2,n),(206,170,92));g=ImageDraw.Draw(im)
    for i in range(9000):
        x,y=rn.random()*n,rn.random()*n;dx,dy=x-n/2,y-n/2;r=math.hypot(dx,dy)+1;l=rn.uniform(6,18);t=rn.uniform(.6,1.25);k=.82+.18*math.sin(r*.42);c=tuple(int(q*t*k) for q in(214,178,98));ux,uy=-dy/r,dx/r;g.line((x-ux*l/2,y-uy*l/2,x+ux*l/2,y+uy*l/2),fill=c)
    for i in range(9000):
        x,y=n+rn.random()*n,rn.random()*n;l=rn.uniform(8,26);t=rn.uniform(.62,1.25);c=tuple(int(q*t) for q in(216,180,100));e=rn.uniform(-3,3);g.line((x,y,min(2*n-1,x+l),y+e),fill=c)
        if x<n+1:continue
    im.paste(im.crop((n*2-6,0,n*2,n)),(n,0))
    for k in(.2,.4,.6,.8):g.line((n+k*n*0,k*n,2*n,k*n),fill=(120,96,58),width=2)
    return im
def yaprakli(n,ciz,ss=2):
    N=n*ss;im=Image.new('RGBA',(N,N),(0,0,0,0));ciz(ImageDraw.Draw(im),N,im);im=im.resize((n,n),Image.LANCZOS)
    a=np.asarray(im).astype('f4');al=a[...,3:]/255;b=gf(a[...,:3]*al,(5,5,0));w=gf(al,(5,5,0));zem=np.where(w>.004,b/np.maximum(w,.004),a[...,:3][al[...,0]>.5].mean(0));rgb=a[...,:3]*al+zem*(1-al)
    return resim(rgb),Image.fromarray(np.clip(a[...,3],0,255).astype('uint8')).convert('RGB')
def agac(renk=(92,122,48),yuv=1.,meyve=None):
    """geniş yapraklı ağaç: ışığı soldan üstten alan yaprak öbekleri"""
    def ciz(g,N,im):
        g.polygon([(N*.465,N),(N*.482,N*.5),(N*.518,N*.5),(N*.54,N)],fill=(86,68,50));
        for a in(-.9,-.45,.3,.8):g.line((N*.5,N*.62,N*(.5+a*.26),N*.36),fill=(80,62,46),width=int(N*.016))
        ob=[]
        for i in range(58):
            a=rn.uniform(0,6.283);r=math.sqrt(rn.random());x=.5+math.cos(a)*r*.37*yuv;y=.37+math.sin(a)*r*.29;ob.append((y+rn.uniform(-.05,.05),x,y))
        ob.sort(reverse=True)
        for _,x,y in ob:
            is_=.60+.62*np.clip(1-(y-.08)/.62,0,1)+.20*(0.5-x)
            for k in range(120):
                a=rn.uniform(0,6.283);r=math.sqrt(rn.random())*.085;px,py=x+math.cos(a)*r,y+math.sin(a)*r*.8;b=rn.uniform(.007,.0135);t=is_*rn.uniform(.72,1.22)*(1.12-.32*(math.sin(a)>.2));c=tuple(int(min(255,q*t)) for q in renk);g.ellipse(((px-b)*N,(py-b*.7)*N,(px+b)*N,(py+b*.7)*N),fill=c+(255,))
            if meyve:
                for k in range(3):px,py=x+rn.uniform(-.07,.07),y+rn.uniform(-.05,.06);g.ellipse(((px-.008)*N,(py-.008)*N,(px+.008)*N,(py+.008)*N),fill=meyve+(255,))
    return yaprakli(512,ciz)
def cam():
    def ciz(g,N,im):
        g.rectangle((N*.485,N*.5,N*.515,N),fill=(78,60,46));
        for i in range(26):
            y=.90-i*.0335;w=.27*(1-i/27)**.86+.018
            for k in range(150):
                u=rn.uniform(-1,1);x=.5+u*w;yy=y+abs(u)*.045+rn.uniform(-.018,.02);l=rn.uniform(.012,.03);t=rn.uniform(.6,1.2)*(.72+.45*i/26)*(1.08-.2*u);c=tuple(int(min(255,q*t)) for q in(66,96,56));g.line((x*N,yy*N,(x+u*l*.7+rn.uniform(-.004,.004))*N,(yy+l)*N),fill=c+(255,),width=max(2,int(N*.0034)))
    return yaprakli(512,ciz)
def sira(ad):
    """yolun yanına sıra sıra dikilen ekin; yatayda tekrar eder"""
    def ciz(g,N,im):
        def tek(f):
            for ox in(-N,0,N):f(ox)
        if ad=='misir':
            for i in range(64):
                x=(i*.618034)%1*N;t=rn.uniform(.62,1.2);h=rn.uniform(.76,.97)*N;e=rn.uniform(-.02,.02)*N;yp=[(rn.uniform(.1,.86),rn.choice((-1,1)),rn.uniform(.05,.1),rn.uniform(.03,.09)) for _ in range(9)];ko=rn.random()<.6
                def f(o,x=x):
                    c=tuple(int(q*t) for q in(104,134,54));g.line((x+o,N,x+o+e,N-h),fill=c+(255,),width=int(N*.011))
                    for u,s,l,d in yp:
                        X,Y=x+o+e*u,N-h*u;c2=tuple(int(min(255,q*t*(.62+.62*u))) for q in(112,146,58));g.polygon([(X,Y),(X+s*l*.5*N,Y-d*.75*N),(X+s*l*N,Y+d*.35*N),(X+s*l*.45*N,Y-d*.42*N)],fill=c2+(255,))
                    for q in range(5):g.line((x+o+e,N-h,x+o+e+(q-2)*N*.012,N-h-N*.04),fill=(206,176,104,255),width=int(N*.005))
                    if ko:g.ellipse((x+o-N*.012,N-h*.5-N*.035,x+o+N*.012,N-h*.5+N*.03),fill=(196,176,84,255))
                tek(f)
        if ad=='bugday':
            for i in range(330):
                x=(i*.618034)%1*N;t=rn.uniform(.68,1.2);h=rn.uniform(.6,.94)*N;e=rn.uniform(-.05,.05)*N
                def f(o,x=x):
                    c=tuple(int(q*t) for q in(200,164,82));g.line((x+o,N,x+o+e,N-h),fill=c+(255,),width=int(N*.005));g.ellipse((x+o+e-N*.0075,N-h-N*.055,x+o+e+N*.0075,N-h+N*.03),fill=tuple(int(min(255,q*t*1.12)) for q in(222,184,98))+(255,))
                    for q in(-1,1):g.line((x+o+e,N-h-N*.03,x+o+e+q*N*.012,N-h-N*.085),fill=c+(255,),width=2)
                tek(f)
        if ad=='aycicek':
            for i in range(17):
                x=(i*.618034)%1*N;t=rn.uniform(.8,1.1);h=rn.uniform(.62,.86)*N;r=rn.uniform(.05,.066)*N
                def f(o,x=x):
                    g.line((x+o,N,x+o,N-h),fill=(92,122,52,255),width=int(N*.013))
                    for u in(.2,.36,.52,.68,.82):
                        for s in(-1,1):Y=N-h*u;g.ellipse((x+o+s*.032*N-N*.034,Y-N*.022,x+o+s*.032*N+N*.034,Y+N*.024),fill=tuple(int(q*t*(.6+.5*u)) for q in(100,136,56))+(255,))
                    for k in range(18):a=k*.349;X,Y=x+o+math.cos(a)*r,N-h+math.sin(a)*r;g.ellipse((X-r*.32,Y-r*.32,X+r*.32,Y+r*.32),fill=tuple(int(q*t) for q in(244,190,34))+(255,))
                    g.ellipse((x+o-r*.72,N-h-r*.72,x+o+r*.72,N-h+r*.72),fill=(92,58,30,255));g.ellipse((x+o-r*.4,N-h-r*.4,x+o+r*.4,N-h+r*.4),fill=(64,42,24,255))
                tek(f)
        if ad=='ot':
            for i in range(420):
                x=(i*.618034)%1*N;t=rn.uniform(.6,1.25);h=rn.uniform(.22,.9)**1.3*N;e=rn.uniform(-.09,.09)*N;c=(118,142,58) if rn.random()<.78 else (190,172,100)
                def f(o,x=x):g.polygon([(x+o-N*.005,N),(x+o+N*.005,N),(x+o+e*.4+N*.003,N-h*.6),(x+o+e,N-h),(x+o+e*.4-N*.003,N-h*.6)],fill=tuple(int(q*t) for q in c)+(255,))
                tek(f)
            for i in range(26):
                x=(i*.618034+.13)%1*N;h=rn.uniform(.3,.75)*N;c=rn.choice([(238,234,220),(240,200,60),(206,70,56),(150,120,200)]);r=N*.013;g.ellipse((x-r,N-h-r,x+r,N-h+r),fill=c+(255,))
        if ad=='bag':
            for o in(0,):
                for i in range(1500):
                    x=rn.random();y=.12+rn.random()**.8*.5;t=rn.uniform(.6,1.25)*(1.15-.6*(y-.1));b=rn.uniform(.012,.024)
                    for ox in(-1,0,1):g.ellipse(((x+ox-b)*N,(y-b*.8)*N,(x+ox+b)*N,(y+b*.8)*N),fill=tuple(int(min(255,q*t)) for q in(104,140,56))+(255,))
                for i in range(18):
                    x=(i*.618)%1;y=rn.uniform(.5,.62)
                    for k in range(14):px,py=x+rn.uniform(-.014,.014)*(1-k/16),y+k*.006;g.ellipse(((px-.009)*N,(py-.009)*N,(px+.009)*N,(py+.009)*N),fill=(86,40,92,255))
                for x in(.08,.58):g.rectangle((x*N,N*.1,(x+.022)*N,N),fill=(112,88,64,255));g.rectangle(((x+.25)*N,N*.55,(x+.262)*N,N),fill=(92,74,56,255))
    return yaprakli(512,ciz)
def levhalar():
    F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',n);im=Image.new('RGB',(1024,512),(150,112,72));t=np.asarray(kalas(512).resize((512,256)));
    for j in range(2):
        for i in range(2):im.paste(Image.fromarray(t),(i*512,j*256))
    g=ImageDraw.Draw(im)
    for k,(a,b) in enumerate((('ÇİFTLİK YOLU','VOLTAJ'),('TAZE YUMURTA','ELMA, KİRAZ, BAL'),('DİKKAT','TRAKTÖR ÇIKABİLİR'),('SAMANLIK','YAVAŞLAMAYIN'))):
        x,y=k%2*512,k//2*256;g.rectangle((x+8,y+8,x+503,y+247),outline=(240,230,206),width=5)
        for q,s,yy in((a,62,72),(b,44,166)):
            f=F(s)
            while g.textlength(q,font=f)>450:s-=2;f=F(s)
            g.text((x+256,y+yy+10),q,font=f,fill=(246,238,216),anchor='mm')
    return im
if __name__=='__main__':# göz denetimi: bütün dokular tek resimde
    L=[yol(),cim(),*(ekin(a) for a in('surulmus','aniz','bugday','yesil','lavanta')),tahta(),kalas(),sac(),tasduvar(),saman()];A=[agac(),agac((104,128,56),.86,(196,44,34)),cam(),*(sira(a) for a in('misir','bugday','aycicek','ot','bag')),(levhalar(),None)]
    for im,al in A:
        if al:b=Image.new('RGB',im.size,(150,180,205));b.paste(im,(0,0),al.convert('L').point(lambda v:255 if v>107 else 0));L.append(b)
        else:L.append(im)
    S=Image.new('RGB',(6*300,4*300))
    for i,im in enumerate(L):S.paste(im.convert('RGB').resize((296,296)),(i%6*300,i//6*300))
    S.save('/tmp/w/doku.jpg',quality=88)
