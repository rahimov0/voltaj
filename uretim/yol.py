# Yol yüzeyi dokuları (public/v/y): çakıllı pürüz, çatlak ve leke, bütün pistlerin asfaltı, bordür, beton.
# Çalıştırma: python3 uretim/yol.py [public/v/y]   (numpy, scipy, pillow). Hepsi burada hesaplanır, dışarıdan resim alınmaz.
# Pist dosyalarına (public/v/h) dokunmaz: oyun bu resimleri pistin içindeki eskilerin yerine takar (src/kaplama.js).
# Bir asfaltın ortalama parlaklığı eskisiyle aynı tutulur, çünkü pistin ışığı eski ortalamaya göre pişirilmiştir.
import sys,os,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,map_coordinates
from scipy.fft import rfft2,irfft2
C=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'../public/v/y');os.makedirs(C,exist_ok=True)
R=np.random.default_rng(33);rk=lambda *c:np.array(c,float)
def nz(h,w,sy,sx=None):# yumuşatılmış gürültü, kenarları birleşir (büyük yarıçapta da hızlı olsun diye Fourier ile)
    sx=sy if sx is None else sx;f=rfft2(R.standard_normal((h,w)).astype('f4'),workers=4);f*=np.exp(-2*(np.pi*sy*np.fft.fftfreq(h))**2)[:,None]*np.exp(-2*(np.pi*sx*np.fft.rfftfreq(w))**2)[None];a=irfft2(f.astype('c8'),(h,w),workers=4);return a/a.std()
def ss(a,b,x):x=np.clip((x-a)/(b-a),0,1);return x*x*(3-2*x)
def karis(a,b,m):return a*(1-m[...,None])+b*m[...,None]
def yaz(a,ad,q=84,alt=2):im=Image.fromarray(np.clip(a,0,255).astype('uint8'));im.save(f'{C}/{ad}.jpg',quality=q,subsampling=alt,optimize=True);print(ad,im.size,os.path.getsize(f'{C}/{ad}.jpg')//1024,'KB')
def huc(n,k,oy=.42):
    """n×n karoda k×k düzensiz hücre (kenarları birleşir): en yakın uzaklık, ikinci uzaklık, hücre rastgelesi"""
    P=np.stack(np.meshgrid(np.arange(k),np.arange(k),indexing='ij'),-1)+.5+R.uniform(-oy,oy,(k,k,2));H=R.random((k,k));y,x=np.mgrid[0:n,0:n]*k/n;i,j=y.astype(int),x.astype(int);A=np.full((n,n),9.);B=A.copy();I=np.zeros((n,n))
    for a in(-1,0,1):
        for b in(-1,0,1):
            q=P[(i+a)%k,(j+b)%k];d=np.hypot(q[...,0]+((i+a)//k)*k-y,q[...,1]+((j+b)//k)*k-x);m=d<A;B=np.where(m,A,np.minimum(B,d));I=np.where(m,H[(i+a)%k,(j+b)%k],I);A=np.where(m,d,A)
    return A,B,I
# ——— pürüz: 512 nokta = 2,4 m. R,G: yüzeyin eğimi; B: taş ve zift tonu (ortası 128)
def puruz(n=512):
    A,B,I=huc(n,104);a2,b2,i2=huc(n,60);tas=np.clip((B-A)*1.9,0,1)**.6*(.45+.55*I);iri=np.clip((b2-a2)*1.7,0,1)*(i2>.62)
    h=tas*1.+iri*.9+nz(n,n,1.2)*.10+nz(n,n,14)*.28;h=gf(h,.6,mode='wrap');gx=np.roll(h,-1,1)-np.roll(h,1,1);gy=np.roll(h,-1,0)-np.roll(h,1,0)
    t=(tas-tas.mean())*62+(I-.5)*tas*70+iri*(i2-.70)*150+nz(n,n,.7)*6+nz(n,n,22)*3;ac=(I>.955)*tas;t+=ac*70;t-=t.mean()
    yaz(np.stack([128+gx*118,128+gy*118,128+t],-1),'puruz',80,0)
# ——— leke: 1024 nokta = 24 m. R: çatlak (koyu) ve dolgu; G: geniş ton; B: su birikme yerleri
def leke(n=1024):
    A,B,I=huc(n,7,.46);w=nz(n,n,26)*9+nz(n,n,7)*2.6+nz(n,n,2.)*1.5;w2=nz(n,n,26)*9+nz(n,n,7)*2.6+nz(n,n,2.)*1.5;y,x=np.mgrid[0:n,0:n]
    e=B-A;e=map_coordinates(e,[(y+w)%n,(x+w2)%n],order=1,mode='wrap');ana=1-ss(.004,.024,e);ana*=ss(-.35,.35,nz(n,n,64))# uzun çatlaklar, yer yer kapanır
    A,B,I=huc(n,44,.45);e=map_coordinates(B-A,[(y+w*.6)%n,(x+w2*.6)%n],order=1,mode='wrap');tim=(1-ss(.02,.11,e))*ss(1.0,1.55,nz(n,n,46))# timsah sırtı
    A,B,I=huc(n,4,.46);e=map_coordinates(B-A,[(y+w*1.6)%n,(x+w2*1.6)%n],order=1,mode='wrap');dol=(1-ss(.012,.026,e))*ss(.1,.5,nz(n,n,80))# zift dolgu şeridi
    c=np.maximum(np.maximum(ana*.95,tim*.8),dol*.62);c=gf(c,.55,mode='wrap')
    yag=ss(1.5,2.4,nz(n,n,11))*.34;t=nz(n,n,70)*15+nz(n,n,24)*11+nz(n,n,7)*5-yag*90
    b=nz(n,n,52,52)*.75+nz(n,n,18)*.42+nz(n,n,6)*.13;b=b/b.std()*42
    yaz(np.stack([255-c*235,128+t-t.mean(),128+b],-1),'leke',80,0)
# ——— asfalt. gen, boy: metre. serit: şerit ortaları; cizgi: [(yer m, en m, renk, dolu metre, dönem metre)] dönem 0 düz çizgi
BEYAZ=(228,227,220);SARI=(232,178,46)
def asfalt(W,H,gen,boy,ton,orta,serit=(),cizgi=(),en=None,iz=1.,asin=.18,sicak=0.,ek=(),toz=None,ozel=None):
    x=(np.arange(W)+.5)/W*gen-gen/2;y=(np.arange(H)+.5)/H*boy;px,py=W/gen,H/boy;N=lambda m,k=None:nz(H,W,m*py,(m if k is None else k)*px)
    a=ton+N(3.2,1.2)*3.2+N(.7,.35)*2.6+N(5.,.10)*1.7+nz(H,W,.55)*7.5+nz(H,W,1.5)*3.6;ta=R.random((H,W));a=np.where(ta>.985,a+22,a);a=np.where(ta<.02,a-15,a)
    izk=.72+.28*np.clip(N(6.,1.)*.6+.5,0,1.4)# teker izleri: ziftle parlayıp koyulmuş iki şerit, arası yağ damlalı ve açık
    for m in serit:
        for o in(-.82,.82):a-=(np.exp(-((x-m-o)/.30)**2)*10*iz)[None]*izk
        a-=(np.exp(-((x-m)/.26)**2)*5*iz)[None]*np.clip(N(1.4,.3)*.5+.6,0,1.5);a+=(np.exp(-((np.abs(x-m)-.44)/.16)**2)*2.4*iz)[None]
    # serme makinesinin ek yeri: şerit sınırında ince koyu dikiş
    for m in ek:a-=(np.exp(-((x[None]-m-N(4.,99)*.012)/.022)**2)*20)*(.45+.55*ss(-.5,.7,N(1.6,99)))
    im=np.stack([a+1.2+sicak,a,a-1.2-sicak],-1)
    # boya: kalınlığı olan, teker geçtikçe taşların tepesinden aşınan, kenarı hafif titrek
    kir=np.clip(N(.5,.2)*.07+1,0,1.15)[...,None]
    for m,e,renk,dolu,don in cizgi:
        d=np.abs(x[None]-m-nz(H,W,3,99)*.004)-e/2;mk=np.clip(.5-d*px,0,1)
        if don:u=(y[:,None]+N(.05,.03)*.012)%don;mk=mk*np.clip(u*py+.5,0,1)*np.clip((dolu-u)*py+.5,0,1)
        as_=ss(1.35-asin*2.6,3.1-asin*2.2,nz(H,W,.8)*.95+N(.5,.16)*.8);im-=(np.clip(1-np.abs(d+.0)*px*.6,0,1)*(mk<.5)*9*(1 if not don else (u<dolu)))[...,None];im=karis(im,rk(*renk)*kir+nz(H,W,.8)[...,None]*4,mk*(1-as_*.9)*.96)
    if toz:# kenarda biriken toz ve çakıl
        ic,rn_,g=toz;k=ss(0,1,(np.abs(x)[None]-ic+N(2.6,.5)*.10+N(.5,.2)*.09+N(.12)*.10)/.75)*g*(.72+.28*np.clip(N(.3)+.4,0,1));im=karis(im,rk(*rn_)+(nz(H,W,1.)*11+nz(H,W,3)*6)[...,None],k)
    if ozel:im=ozel(im,x,y,N)
    m=im.mean();return im*(orta/m)
def drenaj(kenar,cakil):# beton oluk: kenar taşı, derz, içinde kir
    def f(im,x,y,N):
        k=np.clip((np.abs(x)-kenar)/.03,0,1)[None]*np.ones((len(y),1));d=(y%1.0<.03)[:,None]*1.;t=rk(*cakil)+(nz(len(y),len(x),1)*6+N(1.,.3)*6)[...,None]-(d*46)[...,None];s=np.exp(-((np.abs(x)-kenar)/.05)**2)[None]
        return karis(im,t,k)-(s*34*np.ones((len(y),1)))[...,None]
    return f
def bordurtas(ic,dis):# siyah beyaz boyalı bordür taşı (Kahire): 1 m taş, derzli, boyası dökük
    def f(im,x,y,N):
        k=((np.abs(x)>ic)&(np.abs(x)<dis))[None]*np.ones((len(y),1));q=((y//1.)%2)[:,None]*np.ones((1,len(x)));dk=ss(.9,1.7,nz(len(y),len(x),1.6)+N(.3)*.5);t=np.where(q[...,None]>0,rk(208,204,192),rk(52,51,50))+(N(.4)*7)[...,None];t=karis(t,rk(138,130,116),dk*.75);t-=((y%1.<.035)[:,None]*60)[...,None]
        return karis(im,t,k)-(np.exp(-((np.abs(x)-ic)/.04)**2)[None]*30*np.ones((len(y),1)))[...,None]
    return f
def yan(ton,orta,renk,kes,ic=.026,n=512,toz=None):# öteki yollar: u yolun eni (0-1), 14,6 m sayılır
    g=14.6;return asfalt(n,n,g,26,ton,orta,[g*(q-.5) for q in(.144,.381,.619,.856)] if len(kes)>1 else [-g/4,g/4],[(g*(ic-.5),.17,renk,0,0),(g*(.5-ic),.17,renk,0,0)]+[(g*(q-.5),.15,BEYAZ,4.6,13) for q in kes],toz=toz)
def yaris(im,x,y,N):# Bakü: yarış lastiğinin ortada bıraktığı koyu bant, iki ince kaynak izi
    return im-((np.exp(-(x/3.4)**2)*11)[None]*(.8+.2*np.clip(N(7,1.),-1,1)))[...,None]
def yollar():
    e=22.5/2;tur=[-7.3,0,7.3];yaz(asfalt(1024,2048,22.5,44,93,94.6,tur,[(m,.15,BEYAZ,3.96,11) for m in(-3.667,3.667)]+[(m,.17,BEYAZ,0,0) for m in(-10.38,10.38)],ek=(-3.45,3.9),toz=(10.62,(122,116,104),.5)),'tur',82)
    o=23.5/2;yaz(asfalt(1024,1024,23.5,36,99,102,[q-o for q in(3.5,8.1,12.7,17.3,21.6)],[(q-o,.17,BEYAZ,4.6,12) for q in(5.8,10.4,15.)]+[(q-o,.22,BEYAZ,0,0) for q in(1.2,19.6)],ek=(-1.15,7.62),sicak=-.6,toz=(11.0,(136,130,120),.5)),'e5')
    o=18.9/2;yaz(asfalt(1024,1024,18.9,36,98,105,[q-o for q in(2.8,7.2,11.7,16.1)],[(q-o,.16,BEYAZ,4.6,12) for q in(5.,9.45,13.9)]+[(q-o,.18,BEYAZ,0,0) for q in(.62,18.28)],ek=(-4.2,.3,4.7),sicak=-.4,ozel=drenaj(9.02,(158,154,146))),'cadde')
    yaz(asfalt(1024,1024,18,30,84,86,[],[(m,.2,BEYAZ,0,0) for m in(-8.5,8.5)],ek=(-4.4,.15,4.5),sicak=-.8,ozel=yaris),'yaris')
    yaz(asfalt(1024,1024,17,26,91,93.5,[-4.15,4.15],[(m,.16,BEYAZ,0,0) for m in(-7.35,7.35)]+[(0,.15,BEYAZ,5.8,13)],asin=.27,ek=(.35,),toz=(7.85,(158,146,122),.92)),'dag')
    yaz(asfalt(1024,1024,26.6,26,85,85.5,[(i-2.5)*3.7 for i in range(6)],[(m,.2,SARI,0,0) for m in(-11.3,11.3)]+[(i*3.7,.16,BEYAZ,4.3,13) for i in(-2,-1,0,1,2)],ek=(-3.55,3.9),sicak=1.2,toz=(12.35,(188,166,130),.62),ozel=kedi([i*3.7 for i in(-2,-1,0,1,2)])),'otoyol')
    yaz(asfalt(1024,1024,19.8,26,71,81,[-6.3,-2.1,2.1,6.3],[(m,.17,SARI,0,0) for m in(-8.4,8.4)]+[(m,.15,BEYAZ,4.8,13) for m in(-4.2,0,4.2)],iz=.7,asin=.1,ek=(.2,),sicak=.8,ozel=drenaj(8.95,(178,168,152))),'bulvar')
    yaz(asfalt(1024,1024,21.8,26,92,93,[(i-2)*3.9 for i in range(5)],[(m,.17,BEYAZ,0,0) for m in(-9.75,9.75)]+[(i*3.9,.15,BEYAZ,5.,13) for i in(-1.5,-.5,.5,1.5)],asin=.42,iz=1.25,ek=(-3.7,4.1),sicak=2.,toz=(9.75,(182,162,130),.6),ozel=bordurtas(10.55,10.9)),'kahire')
    yaz(yan(88,89,BEYAZ,(.5,),.066,toz=(6.75,(158,146,122),.9)),'yandag');yaz(yan(89,94,SARI,(.262,.5,.738)),'yansari')
def kedi(L):# şerit aralarında kedigözü
    def f(im,x,y,N):
        for m in L:
            for o in(8.6,21.6):
                k=(np.clip(1-((x-m)/.075)**4,0,1)[None]*np.clip(1-((y-o)/.075)**4,0,1)[:,None])**.4;im=karis(im,rk(246,244,232),k)
        return im
    return f
# ——— bordür ve engel boyaları: beton üstüne boya, dökülme, derz, lastik sürtmesi
def beton_(H,W,ton,m):return ton+(nz(H,W,.7)*3+nz(H,W,2.2)*2.5+nz(H,W,m)*5)[...,None]*rk(1,.99,.95)
def boyali(H,W,renk,dok=.35,surt=.5):
    b=beton_(H,W,rk(152,148,140),18);d=ss(1.35-dok,2.2-dok,nz(H,W,1.4)*.8+nz(H,W,7)*.75);a=karis(renk+(nz(H,W,1.)*3.5+nz(H,W,12)*5)[...,None],b,d)
    s=ss(.7,2.1,nz(H,W,1.6,34)*1.0)*surt;return karis(a,rk(40,38,38),s*.55),d
def bordur():
    KI,BE=rk(186,34,30),rk(226,222,212)
    # Metropol, Sahil, Sanayi: 1 karo yolda bir kırmızı bir beyaz taş (v boyunca)
    H,W=256,128;y=np.arange(H);r=np.where((y<H//2)[:,None,None],KI,BE)*np.ones((H,W,1));a,_=boyali(H,W,r,.12,.5);dz=np.minimum(y%(H//2),(H//2)-y%(H//2));a-=(np.exp(-(dz/1.6)**2)*62)[:,None,None];yaz(a,'bordur',84,0)
    H,W=128,256;x=np.arange(W);r=np.where((x<W//2)[None,:,None],rk(200,32,34),BE)*np.ones((H,W,1));a,_=boyali(H,W,r,.05,.75);dz=np.minimum(x%128,128-x%128);a-=(np.exp(-(dz/1.4)**2)*54)[None,:,None];yaz(a,'kerb',84,0)
    # beton engel: çapraz kırmızı beyaz uyarı boyası (eski resimle aynı eğim ve sıra)
    H,W=128,512;yy,xx=np.mgrid[0:H,0:W];u=(xx-(H-yy)*.5)%128;k=np.clip(np.minimum(u,64-u)*.9+.5,0,1);r=karis(BE*np.ones((H,W,3)),KI*np.ones((H,W,3)),k);a,_=boyali(H,W,r,.1,.5);a*=(1-.28*ss(H*.72,H,yy+nz(H,W,5)*5))[...,None];yaz(a,'engel',84,0)
# ——— beton: kalıp izi yok, gözenek, su akıntısı, ince kılcal
def beton():
    n=512;a=beton_(n,n,rk(141,139,133),40)+(nz(n,n,60,3)*3.4+nz(n,n,26,1.6)*2.)[...,None];g=ss(2.3,3.1,nz(n,n,1.3));a-=(g*46)[...,None];a+=(np.roll(g,1,0)*18)[...,None]
    A,B,_=huc(n,3,.46);y,x=np.mgrid[0:n,0:n];w=nz(n,n,8)*7;e=map_coordinates(B-A,[(y+w)%n,(x+w[::-1])%n],order=1,mode='wrap');a-=((1-ss(.002,.011,e))*ss(.2,.8,nz(n,n,40))*38)[...,None];a*=138.2/a.mean();yaz(a,'beton',84)
if __name__=='__main__':puruz();leke();yollar();bordur();beton()
