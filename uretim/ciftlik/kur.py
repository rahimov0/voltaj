# Çiftlik Yolu pistini kurar. Önce: node uretim/ciftlik/hat.mjs > /tmp/ciftlik.json   Sonra: python3 uretim/ciftlik/kur.py
import json,math,random,os,sys,numpy as np,shapely
from collections import defaultdict
from shapely.geometry import Polygon,box,MultiPoint
from scipy.spatial import cKDTree,Voronoi
from scipy.ndimage import gaussian_filter as gf
from PIL import Image,ImageDraw
import cizer as Z,doku as D
from cizer import ekle,dort,kutu,cubuk,donel,kure,isik,Yer,GN,QI
KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','');H0=json.load(open('/tmp/ciftlik.json'));random.seed(5);rng=np.random.default_rng(5);rr=random.uniform
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
N,DS,L=H0['N'],H0['DS'],H0['L'];P=np.c_[H0['x'],H0['z']];Y=np.array(H0['y']);TX=np.array(H0['tx']);TZ=np.array(H0['tz']);WD=np.array(H0['w']);KV=np.array(H0['k']);ag=cKDTree(P)
def at(s,d=0.):
    f=(np.asarray(s,float)%L)/DS;i=np.floor(f).astype(int)%N;j=(i+1)%N;u=f-np.floor(f);q=[a[i]*(1-u)+a[j]*u for a in(P[:,0],P[:,1],Y,TX,TZ)];l=np.hypot(q[3],q[4]);tx,tz=q[3]/l,q[4]/l;d=np.asarray(d,float);return q[0]-tz*d,q[2],q[1]+tx*d,tx,tz
def W(s):f=(np.asarray(s,float)%L)/DS;i=np.floor(f).astype(int)%N;u=f-np.floor(f);return WD[i]*(1-u)+WD[(i+1)%N]*u
kv=lambda s:float(KV[int((s%L)/DS)%N])
YP,YY=P[::3],Y[::3]
# ——— dereler: yolu enine geçen, iki yanda tarlaya uzanan su. Yatak araziye oyulur, su düz bir yüzeydir, kıyıyı ikisinin kesişimi çizer
DERE=[]
for h in H0['hazards']:
    if h['k']!='dere':continue
    w=float(W(h['s']));en=np.linspace(-w-46,w+46,60);x,_,z,tx,tz=at(np.full(60,h['s']),en);u=np.clip((np.abs(en)-w-6)/14,0,1)*7*np.sin(en/15+h['s']);DERE.append(dict(s=h['s'],yol=np.c_[x+tx*u,z+tz*u],t=np.c_[tx,tz],su=float(at(h['s'])[1])+.36))
def dereye(x,z):# en yakın dereye uzaklık ve o derenin su düzeyi
    q=np.c_[np.ravel(x),np.ravel(z)];d=np.stack([cKDTree(e['yol']).query(q)[0] for e in DERE],1);return d.min(1).reshape(np.shape(x)),np.array([e['su'] for e in DERE])[d.argmin(1)].reshape(np.shape(x))
def nz2(x,z):
    h=lambda a,b:(lambda v:v-np.floor(v))(np.sin(a*127.1+b*311.7)*43758.5453);i,j=np.floor(x),np.floor(z);f,g=x-i,z-j;u,w=f*f*(3-2*f),g*g*(3-2*g);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-w)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*w
def kenar(x,z):e,i=ag.query(np.c_[np.ravel(x),np.ravel(z)]);return(e-WD[i]).reshape(np.shape(x)),i.reshape(np.shape(x))
def yukseklik(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));q=np.c_[x.ravel(),z.ravel()];o=np.empty(len(q))
    for a in range(0,len(q),4000):
        p=q[a:a+4000];d2=((p[:,None]-YP[None])**2).sum(2);w=1/(d2+16)**2.4;o[a:a+4000]=(w@YY)/w.sum(1)
    o=o.reshape(x.shape);e,_=kenar(x,z);k=sm(14,150,e);t=nz2(x/130+7,z/130+3)*.65+nz2(x/47,z/47)*.35-.42;o=o-.35+t*30*k+sm(260,620,e)*(24+46*nz2(x/260+1,z/260+5));d,su=dereye(x,z);return np.where(d<30,(su-.75+1.35*sm(5.5,12.5,d))*(1-sm(13,30,d))+o*sm(13,30,d),o)
GZ=12.;x0,z0=P.min(0)-300;x0,z0=math.floor(x0/GZ)*GZ,math.floor(z0/GZ)*GZ;nx=int((P[:,0].max()+300-x0)/GZ)+1;nz=int((P[:,1].max()+300-z0)/GZ)+1
XX,ZZ=np.meshgrid(x0+np.arange(nx+1)*GZ,z0+np.arange(nz+1)*GZ);YG=yukseklik(XX,ZZ)
def yer(x,z):
    fx=(np.asarray(x,float)-x0)/GZ;fz=(np.asarray(z,float)-z0)/GZ;i=np.clip(fx.astype(int),0,nx-1);j=np.clip(fz.astype(int),0,nz-1);u=fx-i;w=fz-j;return(YG[j,i]*(1-u)+YG[j,i+1]*u)*(1-w)+(YG[j+1,i]*(1-u)+YG[j+1,i+1]*u)*w
def zem(x,z):# yol kıyısındaki şerit dahil gerçek zemin
    e,i=kenar(x,z);k=sm(0,9.5,e);return Y[i]*(1-k)+yer(x,z)*k-.04
print('ızgara',nx,nz,'boy',round(L))
# ——— gölge haritası: 1 metrede bir nokta. Ağaç ve yapılar güneşin tersine gölge düşürür
GW,GH=int(nx*GZ),int(nz*GZ);gim=Image.new('L',(GW,GH),0);gd=ImageDraw.Draw(gim);SX,SZ=-GN[0]/GN[1],-GN[2]/GN[1]
def golge_agac(x,z,h,r):
    for u in(.45,.62,.8):X,Q=x+SX*h*u-x0,z+SZ*h*u-z0;q=r*(1.05-.5*abs(u-.6));gd.ellipse((X-q,Q-q,X+q,Q+q),fill=255)
def golge_yapi(kose,h):
    q=[(a-x0,b-z0) for a,b in kose];q+=[(a+SX*h,b+SZ*h) for a,b in q];gd.polygon(list(MultiPoint(q).convex_hull.exterior.coords),fill=255)
def golge(x,z):return GM[np.clip((np.asarray(z)-z0).astype(int),0,GH-1),np.clip((np.asarray(x)-x0).astype(int),0,GW-1)]
# ——— tarlalar: düzensiz parseller, her birinin ekini ve sürüm yönü var
serit_poly=lambda ek:(lambda a,b:Polygon(a).symmetric_difference(Polygon(b)).buffer(0))(*[np.c_[P[:,0]-TZ*q*(WD+ek),P[:,1]+TX*q*(WD+ek)] for q in(-1,1)])
YOLA,YOLT=serit_poly(8.4),serit_poly(11.);sd=[(x0+(i+.5+rr(-.33,.33))*165,z0+(j+.5+rr(-.33,.33))*150) for i in range(-1,int(GW/165)+2) for j in range(-1,int(GH/150)+2)];vo=Voronoi(np.array(sd+[(-9e3,0),(9e3,0),(0,-9e3),(0,9e3)]));SIN=box(x0,z0,x0+GW,z0+GH)
AVLU=(1000,1125)# yolun metresi: ahırın bulunduğu avlu
TAR=[];tur=['bugday','yesil','mera','aycicek','aniz','bag','misir','lavanta','bugday','surulmus','meyve','mera','aniz','misir'];BOLUM=[(300,560,'meyve',1),(300,560,'bag',-1),(620,760,'mera',1),(620,820,'lavanta',-1),(1000,1125,'avlu',0),(1180,1410,'orman',0),(2690,2900,'orman',0),(1840,1980,'mera',1),(3380,3540,'aycicek',1),(20,150,'bugday',-1),(3560,3666,'aycicek',-1),(3560,3666,'mera',1),(0,130,'mera',1),(3290,3376,'misir',0),(1560,1690,'misir',0),(2900,3060,'aniz',0),(3070,3180,'bugday',0)]
for n,p in enumerate(sd):
    r=vo.regions[vo.point_region[n]]
    if -1 in r or not r:continue
    q=Polygon(vo.vertices[r]).intersection(SIN).buffer(-2.6).difference(YOLT)
    if q.geom_type!='Polygon':q=max(q.geoms,key=lambda g:g.area)
    if q.area<700:continue
    e,i=kenar(*p);s=float(i)*DS;yan=1 if (p[0]-P[i,0])*-TZ[i]+(p[1]-P[i,1])*TX[i]>0 else -1;t=tur[(n*5+n//7)%len(tur)]
    if e<140:
        for a,b,c,y_ in BOLUM:
            if a<=s<=b and y_ in(0,yan):t=c;break
    TAR.append((q,t,rr(0,math.pi),n))
shapely.prepare(TAR and [t[0] for t in TAR]);AGT=shapely.STRtree([t[0] for t in TAR])
def tarla(x,z):
    k=AGT.query(shapely.points(float(x),float(z)),predicate='intersects');return TAR[int(k[0])][1] if len(k) else None
def bolum(s,q):
    for a,b,c,y_ in BOLUM:
        if a<=s%L<=b and y_ in(0,q):return c
    x,_,z,*_=at(s,q*(float(W(s))+17));return tarla(x,z) or 'mera'
DOKT=dict(bugday='bugday',yesil='yesil',mera='cim',aycicek='yesil',aniz='aniz',bag='surulmus',misir='yesil',lavanta='lavanta',surulmus='surulmus',meyve='cim',orman='cim',avlu='avlu')
# ——— bitkiler
def agac(tex,x,z,h,w,c=1.,y=None,gol=1,uz=0,**k):
    a=rr(0,3.14);t=c*rr(.88,1.1);yy=(float(zem(x,z)) if y is None else y)-.15;V=[];U=[];C=[];I=[]
    for q in(0,1.5708):o=len(V);X,Q=math.cos(a+q)*w/2,math.sin(a+q)*w/2;V+=[(x-X,yy,z-Q),(x+X,yy,z+Q),(x+X,yy+h,z+Q),(x-X,yy+h,z-Q)];U+=[(.004,.004),(.996,.004),(.996,.996),(.004,.996)];C+=[(.74*t,)*3]*2+[(1.08*t,1.06*t,1.*t)]*2;I+=list(QI+o)
    ekle(tex,ag.query((x,z))[1]*DS,V,U,np.array(C),I,cift=1,al=1,**(dict(uz=1,kose=int(x//500)*50+int(z//500)) if uz else k))
    if gol:golge_agac(x,z,h,w*.42)
DOLU=[]# yapıların çevresi: ağaç ve ekin girmez
for e in DERE:DOLU+=[(float(a),float(b),11.) for a,b in e['yol'][::4]]
kuru=lambda x,z:float(dereye(x,z)[0])>7.5
bos=lambda x,z,m=0:all(math.hypot(x-a,z-b)>r+m for a,b,r in DOLU)
def sira(tex,s0,s1,q,e,h,vs=None,ad=3.,c=1.,renk=(1,1,1),kucuk=1,ok=None):
    """yolun q yanında, kıyıdan e metre açıkta yola koşut bitki sırası"""
    n=max(1,int((s1-s0)/ad));S=np.linspace(s0,s1,n+1);w=W(S);x,_,z,*_=at(S,q*(w+e));y=zem(x,z)-.12;hh=h*(1+.12*np.sin(S*.7+e))
    V=np.stack([np.c_[x,y,z],np.c_[x,y+hh,z]],1);u=(S-s0)/(vs or h);U=np.stack([np.c_[u,u*0+.004],np.c_[u,u*0+.99]],1);C=np.stack([np.full(n+1,.66*c),np.full(n+1,1.1*c)],1)[...,None]*np.array(renk);I=[]
    for i in range(n):
        if ok and not ok(float((x[i]+x[i+1])/2),float((z[i]+z[i+1])/2)):continue
        o=i*2;I+=[o,o+2,o+3,o,o+3,o+1]
    if I:ekle(tex,(s0+s1)/2%L,V,U,C,I,cift=1,al=1,kucuk=kucuk)
# ——— yapılar
KIRMIZI=(1.02,.27,.20);BEYAZ=(1.22,1.2,1.12);KREM=(1.2,1.1,.88);AHSAP=(.95,.74,.52)
def mansart(w,h,cati,duz=False):return[(-w,0),(-w,h),(0,h+cati),(w,h),(w,0)] if duz else[(-w,0),(-w,h),(-w*.66,h+cati*.66),(0,h+cati),(w*.66,h+cati*.66),(w,h),(w,0)]
def yapi(x,z,aci,w,l,h,cati,renk=KIRMIZI,crenk=(1,1,1),duz=False,kapi=1,pencere=2,ad='',y=None,dam='sac'):
    """w yarı en, l boy. Beşik ya da kırma mansart çatılı çiftlik yapısı"""
    s=ag.query((x,z))[1]*DS;ks=[(x+a*-math.cos(aci)+b*math.sin(aci),z+a*math.sin(aci)+b*math.cos(aci)) for a in(-w,w) for b in(-l/2,l/2)];g=[float(zem(*k)) for k in ks];y=min(g) if y is None else y;T=Yer(x,y,z,aci);d=max(g)-min(g);h+=d;DOLU.append((x,z,math.hypot(w,l/2)+1.5))
    pr=mansart(w,h,cati,duz)
    for q in(-1,1):dort('tahta',s,T(q*w,-1,-l/2),T(q*w,-1,l/2),T(q*w,h,l/2),T(q*w,h,-l/2),[(0,0),(l/4,0),(l/4,(h+1)/4),(0,(h+1)/4)],renk,T.yon(q,0,0))
    ku=pr[1:-1]
    for a,b in zip(ku,ku[1:]):
        m=math.hypot(b[0]-a[0],b[1]-a[1]);n=T.yon(-(b[1]-a[1]),b[0]-a[0],0);k=.55;a_,b_=np.array(a),np.array(b);t=(b_-a_)/m
        if a is ku[0]:a_=a_-t*.6
        if b is ku[-1]:b_=b_+t*.6
        dort(dam,s,T(a_[0],a_[1]+.08,-l/2-k),T(a_[0],a_[1]+.08,l/2+k),T(b_[0],b_[1]+.08,l/2+k),T(b_[0],b_[1]+.08,-l/2-k),[(0,0),(l/3,0),(l/3,m/3),(0,m/3)],crenk,n,cift=1)
    for q in(-1,1):
        V=[T(a,b if b else -1,q*l/2) for a,b in pr];I=[]
        for i in range(1,len(pr)-1):I+=[0,i,i+1] if q<0 else[0,i+1,i]
        g=np.cross(V[I[1]]-V[I[0]],V[I[2]]-V[I[0]]);I=I if g@T.yon(0,0,q)>0 else I[::-1];ekle('tahta',s,V,[(a/4,b/4) for a,b in pr],isik(T.yon(0,0,q))*np.array(renk),I)
        def cerceve(xa,xb,ya,yb,ic,kal=.16,carp=False):
            f=q*(l/2+.05);dort('duz',s,T(xa,ya,f),T(xb,ya,f),T(xb,yb,f),T(xa,yb,f),[(0,0),(.1,0),(.1,.1),(0,.1)],ic,T.yon(0,0,q),kucuk=0)
            for A,B in(((xa,ya),(xb,ya)),((xb,ya),(xb,yb)),((xb,yb),(xa,yb)),((xa,yb),(xa,ya)))+((((xa,ya),(xb,yb)),((xb,ya),(xa,yb))) if carp else()):
                A,B=np.array(A,float),np.array(B,float);t=(B-A)/np.linalg.norm(B-A);nn=np.array([-t[1],t[0]])*kal;A,B=A-t*kal*.0,B;f2=q*(l/2+.09);dort('duz',s,T(*(A-nn),f2),T(*(B-nn),f2),T(*(B+nn),f2),T(*(A+nn),f2),[(0,0),(.1,0),(.1,.1),(0,.1)],BEYAZ,T.yon(0,0,q))
        if kapi and(q>0 or kapi>1):
            ev=duz and renk is not AHSAP;kw=.62 if ev else min(2.4,w*.5);cerceve(-kw,kw,d,d+(2.3 if ev else min(4.4,h*.78)),(.62,.17,.13) if renk is KIRMIZI else(.34,.25,.19),.11 if ev else .16,carp=not ev)
            if cati>3 and not ev:cerceve(-1.1,1.1,h+cati*.18,h+cati*.18+2.1,(.13,.1,.09))
        for i in range(pencere):
            u=(i+.5)/pencere*2*w-w
            if abs(u)>(1.4 if duz else 2.9) or not kapi:cerceve(u-.55,u+.55,d+1.5,d+3.0,(.20,.27,.34),.09)
    for q in(-1,1):
        for i in range(int(l/4.5)):
            u=(i+.5)/int(l/4.5)*l-l/2;f=q*(w+.05)
            for f2,m,c in((f,.72,BEYAZ),(f+q*.04,.58,(.20,.27,.34))):dort('duz',s,T(f2,d+1.7-m*.2,u-m),T(f2,d+1.7-m*.2,u+m),T(f2,d+3.0+m*.1,u+m),T(f2,d+3.0+m*.1,u-m),[(0,0),(.1,0),(.1,.1),(0,.1)],c,T.yon(q,0,0))
    golge_yapi(ks,h+cati*.7);return T,h
def silo(x,z,r,h,c=(1.02,1.04,1.06)):
    y=float(zem(x,z))-.6;T=Yer(x,y,z);s=ag.query((x,z))[1]*DS;k=[(0,r),(h,r)]+[(h+r*.62*math.sin(a),r*math.cos(a)+.02) for a in(.4,.8,1.2,1.5)];donel(T,s,'sac',[a for a,_ in k],[b for _,b in k],[c]*8,n=18,uk=round(r*2),m=3);DOLU.append((x,z,r+1.5));cubuk('duz',s,T(r+.25,0,0),T(r+.25,h+.6,0),.07,(.7,.7,.7));golge_yapi([(x-r,z-r),(x+r,z-r),(x+r,z+r),(x-r,z+r)],h)
def ruzgarli(x,z,h=13):# su çeken çok kanatlı çiftlik pervanesi
    y=float(zem(x,z))-.3;T=Yer(x,y,z,rr(-.5,.5)+2.5);s=ag.query((x,z))[1]*DS;c=(.86,.88,.9)
    for a in(-1,1):
        for b in(-1,1):cubuk('duz',s,T(a*1.5,0,b*1.5),T(a*.25,h,b*.25),.07,c)
    for i in range(5):
        u=i/5;e=1.5-1.25*u;f=1.5-1.25*(u+.2)
        for A,B in(((-e,-e),(f,-f)),((e,-e),(f,f)),((e,e),(-f,f)),((-e,e),(-f,-f))):cubuk('duz',s,T(A[0],h*u,A[1]),T(B[0],h*(u+.2),B[1]),.035,c,kucuk=1)
    for i in range(16):
        a=i/16*6.283;b=a+.3;R=2.7;p=lambda q,r,f:T(math.cos(q)*r,h+.4+math.sin(q)*r,.6+f);dort('duz',s,p(a,.6,0),p(b,.6,.12),p(b,R,.3),p(a,R,0),[(0,0),(.1,0),(.1,.1),(0,.1)],(1.05,1.07,1.1) if i%4 else(1.1,.25,.2),T.yon(0,.2,1),cift=1)
    dort('duz',s,T(0,h+.1,-.3),T(0,h+.7,-.3),T(0,h+1.2,-2.6),T(0,h-.4,-2.6),[(0,0),(.1,0),(.1,.1),(0,.1)],(1.1,.25,.2),T.yon(1,0,0),cift=1);DOLU.append((x,z,3))
def degirmen(x,z,aci):# taş gövdeli büyük yel değirmeni
    y=float(zem(x,z))-1;T=Yer(x,y,z,aci);s=ag.query((x,z))[1]*DS;donel(T,s,'tas',[0,3,14],[5.4,5.,3.5],[(1.25,1.22,1.12),(1.45,1.42,1.33)],n=18,uk=8,m=4);donel(T,s,'sac',[14,14.5,17.2],[3.9,3.8,.05],[(.62,.30,.22),(.72,.34,.25)],n=18,uk=6);cubuk('kalas',s,T(0,14.6,2),T(0,14.8,5),.22,(.8,.7,.6))
    for i in range(4):
        a=i*math.pi/2+.5;u=np.array([math.cos(a),math.sin(a)]);v=np.array([-u[1],u[0]]);q=lambda r,e,f=0:T(u[0]*r+v[0]*e,14.8+u[1]*r+v[1]*e,4.7+f);cubuk('duz',s,q(0,0),q(10,0),.13,(.62,.46,.34));dort('duz',s,q(2,.1,.04),q(9.8,.1,.04),q(9.8,2.1,.4),q(2,1.8,.4),[(0,0),(.1,0),(.1,.1),(0,.1)],(1.22,1.18,1.05),T.yon(0,0,1),cift=1)
        for r in range(2,11,2):cubuk('duz',s,q(r,0,.06),q(r,2,.42),.05,(.62,.46,.34),kucuk=1)
    dort('duz',s,T(-.9,.8,5.25),T(.9,.8,5.25),T(.9,3.6,5.05),T(-.9,3.6,5.05),[(0,0),(.1,0),(.1,.1),(0,.1)],(.42,.26,.18),T.yon(0,0,1));DOLU.append((x,z,7));golge_yapi([(x-4,z-4),(x+4,z-4),(x+4,z+4),(x-4,z+4)],15)
def balya(T,s,r=.82,w=1.5,yatik=True,c=(1,1,1),n=14,**k):
    """yuvarlak balya: ekseni yerel x"""
    V=[];U=[];C=[];I=[]
    for i in range(n+1):
        a=i/n*6.28318;N_=T.yon(0,math.sin(a),math.cos(a))
        for q in(-1,1):V.append(T(q*w/2,r+math.sin(a)*r,math.cos(a)*r));U.append((.504+.49*(i/n*3%1.0001),(q+1)/2));C.append(isik(N_)*np.array(c)*(.8 if math.sin(a)<-.5 else 1))
        if i<n:
            o=len(V)-2;I+=[o,o+1,o+2,o+1,o+3,o+2]
    # yan yüzün dokusu tekrar etmez: her dilim kendi parçasını alır
    U=[];
    for i in range(n+1):u=.51+.48*abs((i/n*2)%2-1);U+=[(u,.02),(u,.98)]
    for q in(-1,1):
        o=len(V);V.append(T(q*w/2,r,0));U.append((.25,.5));C.append(isik(T.yon(q,.1,0))*np.array(c))
        for i in range(n+1):a=i/n*6.28318;V.append(T(q*w/2,r+math.sin(a)*r,math.cos(a)*r));U.append((.25+math.cos(a)*.245,.5+math.sin(a)*.49));C.append(isik(T.yon(q,.1,0))*np.array(c))
        for i in range(n):I+=[o,o+1+i,o+2+i]
    if s is None:return V,U,C,I
    ekle('saman',s,V,U,np.array(C),I,cift=1,**k)
def kup(T,s,x,y,z,w=1.8,h=.85,l=.9,c=1.,**k):# köşeli balya
    f=lambda *q:T(*q);u=[(.51,.02),(.99,.02),(.99,.98),(.51,.98)];ren=np.array((1,1,1))*c
    for a,b,cc,d,n in(((x+w/2,y,z-l/2),(x+w/2,y,z+l/2),(x+w/2,y+h,z+l/2),(x+w/2,y+h,z-l/2),(1,0,0)),((x-w/2,y,z-l/2),(x-w/2,y,z+l/2),(x-w/2,y+h,z+l/2),(x-w/2,y+h,z-l/2),(-1,0,0)),((x-w/2,y,z+l/2),(x+w/2,y,z+l/2),(x+w/2,y+h,z+l/2),(x-w/2,y+h,z+l/2),(0,0,1)),((x-w/2,y,z-l/2),(x+w/2,y,z-l/2),(x+w/2,y+h,z-l/2),(x-w/2,y+h,z-l/2),(0,0,-1)),((x-w/2,y+h,z-l/2),(x+w/2,y+h,z-l/2),(x+w/2,y+h,z+l/2),(x-w/2,y+h,z+l/2),(0,1,0))):dort('saman',s,f(*a),f(*b),f(*cc),f(*d),u,ren,T.yon(*n),**k)
def teker(T,s,x,y,z,r,w,c=(.95,.72,.12),**k):
    A=Yer(0,0,0);A.o=T(x,y,z);A.r,A.f=T.r,T.f;donel(A,s,'duz',[-w/2,-w/2+.05,w/2-.05,w/2],[r*.86,r,r,r*.86],[(.13,.13,.14)]*3,n=16,yatay=True,**k)
    for q in(-1,1):donel(A,s,'duz',[q*w/2,q*(w/2-.02)],[r*.86,r*.56],[(.16,.16,.17)],n=16,yatay=True,**k);donel(A,s,'duz',[q*(w/2-.02),q*(w/2-.1),q*(w/2-.1)],[r*.56,r*.5,.01],[c,c],n=14,yatay=True,**k)
def traktor(x,z,aci,renk=(.95,.16,.10),y=None):
    y=float(zem(x,z)) if y is None else y;T=Yer(x,y,z,aci);s=ag.query((x,z))[1]*DS;K=lambda *a,c=renk:kutu(T,s,'duz',*a,c,m=20)
    K(-.42,.42,.95,1.75,.25,2.5);K(-.44,.44,1.0,1.6,2.5,2.56,c=(.12,.12,.13));K(-.6,.6,.8,1.35,-1.1,.35,c=(.2,.2,.21));K(-.78,.78,1.35,1.5,-1.35,.15)
    for q in(-1,1):
        K(q*.98-.3,q*.98+.3,1.78,1.88,-1.5,-.1);teker(T,s,q*.98,.92,-.8,.92,.55);teker(T,s,q*.82,.5,1.85,.5,.34)
        for zz in(-1.25,.2):cubuk('duz',s,T(q*.66,1.5,zz),T(q*.6,2.75,zz*.86-.05),.05,(.14,.14,.15))
        dort('duz',s,T(q*.65,1.55,-1.2),T(q*.65,1.55,.15),T(q*.6,2.7,.08),T(q*.6,2.7,-1.1),[(0,0),(.1,0),(.1,.1),(0,.1)],(.40,.50,.56),T.yon(q,0,0),cift=1)
        dort('duz',s,T(q*.42,1.25,2.57),T(q*.2,1.25,2.57),T(q*.2,1.45,2.57),T(q*.42,1.45,2.57),[(0,0),(.1,0),(.1,.1),(0,.1)],(1.8,1.8,1.6),T.yon(0,0,1),cift=1)
    dort('duz',s,T(-.6,1.55,.18),T(.6,1.55,.18),T(.56,2.7,.1),T(-.56,2.7,.1),[(0,0),(.1,0),(.1,.1),(0,.1)],(.46,.56,.62),T.yon(0,.2,1),cift=1);K(-.72,.72,2.72,2.84,-1.3,.35);cubuk('duz',s,T(.3,1.7,1.5),T(.3,2.6,1.5),.05,(.2,.2,.2));DOLU.append((x,z,2.5));golge_yapi([(x-1.2,z-1.2),(x+1.2,z-1.2),(x+1.2,z+1.2),(x-1.2,z+1.2)],2.4);return T,s
def romork(T,s,yuk=True):# traktörün arkasına bağlı saman römorku
    K=lambda *a,c=(.24,.42,.22),t='kalas':kutu(T,s,t,*a,c,m=3);K(-1.15,1.15,.85,1.0,-7.0,-2.6,c=(1,.95,.85));cubuk('duz',s,T(0,.75,-1.4),T(0,.85,-2.7),.06,(.2,.2,.2))
    for q in(-1,1):
        for zz in(-5.6,-4.4):teker(T,s,q*1.0,.42,zz,.42,.28,(.9,.88,.8))
    if yuk:
        for j in range(3):
            for i in range(4-(j==2)):
                for q in(-.56,.56):kup(T,s,q,1.0+.72*j,-6.4+i*1.06+(j==2)*.5,1.1,.72,1.04,rr(.86,1.06))
def inek(x,z,aci,ben=True):
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=ag.query((x,z))[1]*DS;t=rr(0,9);f=(lambda a,b,c:(1.2,1.18,1.12) if math.sin(a*3.1+t)+math.sin(b*2.7+t*2)+math.sin(c*4.3+t*3)>-.25 else(.13,.11,.10)) if ben else(.62,.36,.2)
    k=dict(kucuk=1);kure(T,s,'duz',(0,1.02,0),(.42,.44,.95),f,10,7,**k);bas=rr(0,1)<.6;hy,hz=(.45,1.35) if bas else(1.45,1.3);kure(T,s,'duz',(0,(hy+1.1)/2,1.05),(.2,.3,.36),f,7,5,**k);kure(T,s,'duz',(0,hy,hz),(.15,.17,.3),(1.1,1.0,.92) if ben else(.55,.32,.18),7,5,**k)
    for a in(-.25,.25):
        for b in(-.65,.65):kutu(T,s,'duz',a-.07,a+.07,0,.75,b-.07,b+.07,(.9,.86,.8) if ben else(.5,.3,.17),9,**k)
    golge_yapi([(x-.4,z-.4),(x+.4,z-.4),(x+.4,z+.4),(x-.4,z+.4)],1.2)
def koyun(x,z,aci):
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=ag.query((x,z))[1]*DS;k=dict(kucuk=1);kure(T,s,'duz',(0,.62,0),(.33,.33,.52),lambda a,b,c:np.array((1.25,1.2,1.08))*(1+.09*math.sin(a*17+c*13)),8,6,**k);kure(T,s,'duz',(0,.72,.58),(.11,.13,.19),(.17,.15,.14),6,4,**k)
    for a in(-.17,.17):
        for b in(-.3,.3):kutu(T,s,'duz',a-.04,a+.04,0,.4,b-.04,b+.04,(.2,.18,.17),9,**k)
GIYSI=[(.95,.2,.16),(.2,.42,.75),(1.1,1.08,1.),(.95,.72,.15),(.25,.55,.3),(.6,.3,.55),(.2,.22,.26),(.95,.5,.2)]
TOHUM=[]
def insan(x,y,z,aci):
    """seyirci haritaya çizilmez: yeri H.tohum ile dosyaya yazılır, uretim/yasam.mjs onu yaşayan kişiye çevirir. Rastgele sayılar yine çekilir ki haritanın kalanı değişmesin"""
    ku,kr,cb,dn=(kutu,kure,cubuk,donel) if 0 else(lambda *a,**k:None,)*4;TOHUM.append([round(float(v),2) for v in(x,y,z,aci)])
    T=Yer(x,y,z,aci);s=ag.query((x,z))[1]*DS;c=random.choice(GIYSI);te=np.array((1.02,.76,.60))*rr(.6,1.08);k=dict(kucuk=1);ku(T,s,'duz',-.17,.17,0,.8,-.1,.1,random.choice([(.2,.25,.4),(.16,.16,.18),(.5,.42,.32)]),9,**k);ku(T,s,'duz',-.22,.22,.8,1.42,-.12,.12,c,9,**k);kr(T,s,'duz',(0,1.6,0),(.115,.15,.125),te,6,5,**k);yu=rr(0,1)<.45
    for q in(-1,1):cb('duz',s,T(q*.24,1.36,0),T(q*(.42 if yu else .3),1.92 if yu else .86,.05),.05,te if yu else c,**k)
    if rr(0,1)<.4:dn(T,s,'duz',[1.68,1.7,1.82],[.24,.13,.1],[(1.15,.95,.55)]*2,n=8,**k)
# ——— ahırın içinden geçen yol
A0,A1=1030.,1074.;AW=12.4;AH=5.9;AC=6.2
def ahir():
    pr=mansart(AW,AH,AC);S=np.linspace(A0,A1,12);sm_=(A0+A1)/2
    def kabuk(ek,tex,renk,ic,yuz,s0=0.):
        q=[(a+(ek if a>0 else -ek if a<0 else 0),b+(ek if b>0 else 0)) for a,b in pr]
        for i,(a,b) in enumerate(zip(q,q[1:])):
            if (yuz=='duvar')!=(i in(0,len(q)-2)):continue
            m=math.hypot(b[0]-a[0],b[1]-a[1]);V=[];U=[];C=[];I=[]
            for k,s in enumerate(S):
                x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));n=T.yon(-(b[1]-a[1]),b[0]-a[0],0)*(-1 if ic else 1)
                ya=lambda p:p[1] if p[1]>.01 else -1.2
                V+=[T(a[0],ya(a),0),T(b[0],ya(b),0)];U+=[((s-A0)/4,0),((s-A0)/4,m/4)];c=(np.array([.34,.33,.31]) if ic else isik(n))*np.array(renk);C+=[c,c*(1.25 if ic else 1)]
                if k:o=k*2-2;I+=[o,o+1,o+2,o+1,o+3,o+2]
            ekle(tex,sm_,V,U,np.array(C),I,cift=1)
    kabuk(.28,'tahta',KIRMIZI,0,'duvar');kabuk(.28,'sac',(1.02,1.02,1.02),0,'cati');kabuk(0,'tahta',(1.35,1.02,.72),1,'duvar');kabuk(0,'tahta',(1.2,.9,.62),1,'cati')
    kap=float(W(A0))+.75;kh=5.4
    for s,q in((A0,-1),(A1,1)):
        x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));dis=Polygon([(a*1.022,b if b else -1.2) for a,b in pr]);aci=Polygon([(-kap,-2),(-kap,kh-1.6),(-kap+1.6,kh),(kap-1.6,kh),(kap,kh-1.6),(kap,-2)]);yz=dis.difference(aci)
        for t in shapely.constrained_delaunay_triangles(yz).geoms:
            v=np.array(t.exterior.coords)[:3];V=[T(a,b,q*.3) for a,b in v];n=T.yon(0,0,q);I=[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])@n>0 else[2,1,0];ekle('tahta',s,V,v/4,isik(n)*np.array(KIRMIZI),I);ekle('tahta',s,[T(a,b,q*.1) for a,b in v],v/4,np.array((.45,.33,.22)),I[::-1])
        def cita(A,B,w=.2,f=.36,c=BEYAZ):
            A,B=np.array(A,float),np.array(B,float);t=(B-A)/np.linalg.norm(B-A);nn=np.array([-t[1],t[0]])*w;dort('duz',s,T(*(A-nn),q*f),T(*(B-nn),q*f),T(*(B+nn),q*f),T(*(A+nn),q*f),[(0,0),(.1,0),(.1,.1),(0,.1)],c,T.yon(0,0,q))
        kk=[(-kap,-.2),(-kap,kh-1.6),(-kap+1.6,kh),(kap-1.6,kh),(kap,kh-1.6),(kap,-.2)]
        for a,b in zip(kk,kk[1:]):cita(a,b,.24)
        for a,b in zip(pr[1:-1],pr[2:-1]):cita((a[0]*1.02,a[1]),(b[0]*1.02,b[1]),.2)
        dort('duz',s,T(-1.5,7.2,q*.34),T(1.5,7.2,q*.34),T(1.5,9.6,q*.34),T(-1.5,9.6,q*.34),[(0,0),(.1,0),(.1,.1),(0,.1)],(.10,.08,.07),T.yon(0,0,q))
        for a,b in(((-1.5,7.2),(1.5,7.2)),((1.5,7.2),(1.5,9.6)),((1.5,9.6),(-1.5,9.6)),((-1.5,9.6),(-1.5,7.2))):cita(a,b,.13,.38)
        for e in(-1,1):# iki yana açık duran sürgülü kapı
            for a,b in(((e*(kap+.4),.3),(e*(AW-.3),.3)),((e*(kap+.4),4.6),(e*(AW-.3),4.6)),((e*(kap+.4),.3),(e*(AW-.3),4.6))):cita(a,b,.11,.36)
        dort('levha',s,T(q*4.6,5.62,q*.4),T(-q*4.6,5.62,q*.4),T(-q*4.6,7.0,q*.4),T(q*4.6,7.0,q*.4),[(.505,.27),(.995,.27),(.995,.49),(.505,.49)],(1.15,1.15,1.15),T.yon(0,0,q))
    for s in np.arange(A0+4,A1,7.2):# içerideki dikme ve makaslar
        x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));c=(.72,.52,.34);b=AW-.5
        for e in(-1,1):cubuk('kalas',s,T(e*b,-.5,0),T(e*b,AH,0),.17,c);cubuk('kalas',s,T(e*b,AH-1.8,0),T(e*(b-2.4),AH+.1,0),.12,c);cubuk('kalas',s,T(e*b,AH,0),T(e*b*.66,AH+AC*.66-.2,0),.13,c);cubuk('kalas',s,T(e*b*.66,AH+AC*.66-.2,0),T(0,AH+AC-.2,0),.13,c)
        cubuk('kalas',s,T(-b,AH+.1,0),T(b,AH+.1,0),.17,c)
        for e in(-1,1):
            for j in range(2):kup(T,s,e*(AW-1.0),j*.8,2.2,1.2,.8,2.6,.62)
        dort('duz',s,T(-.25,AH-.5,.3),T(.25,AH-.5,.3),T(.25,AH-.5,-.3),T(-.25,AH-.5,-.3),[(0,0),(.1,0),(.1,.1),(0,.1)],(2,1.8,1.3),(0,-1,0),cift=1)
    for s in np.arange(A0,A1,4):
        for e in(-1,1):x,_,z,*_=at(s,e*AW*.4);golge_yapi([(float(x)-2.5,float(z)-2.5),(float(x)+2.5,float(z)+2.5),(float(x)-2.5,float(z)+2.5),(float(x)+2.5,float(z)-2.5)],8)
    x,_,z,*_=at(sm_);DOLU.append((float(x),float(z),27))
ahir()
def yanda(s,q,e):x,_,z,tx,tz=[float(v) for v in at(s,q*(float(W(s))+e))];return x,z,math.atan2(tx,tz)
# ——— avlu ve yol boyundaki yapılar
x,z,a=yanda(1104,1,17);yapi(x,z,a+1.35,5.2,12,4.6,3.2,KREM,(.62,.30,.24),duz=True,pencere=3)# ev
x,z,a=yanda(1006,1,22);yapi(x,z,a-.2,6,17,4.8,5.2)
for i,(ds,e,r,h) in enumerate(((1002,14,3.1,15),(1009,16.5,3.1,17),(1016,14.5,2.6,13))):x,z,a=yanda(ds,-1,e);silo(x,z,r,h)
x,z,a=yanda(1092,-1,15);yapi(x,z,a+1.6,4.2,13,3.6,2.,AHSAP,(.9,.92,.9),duz=True)
x,z,a=yanda(1118,-1,14);T,s=traktor(x,z,a+2.4,(.16,.5,.2));x,z,a=yanda(985,1,9);T,s=traktor(x,z,a+.35);romork(T,s)
x,z,a=yanda(1085,1,8);ruzgarli(x,z,14)
x,z,a=yanda(706,-1,20);degirmen(x,z,a+2.0)
x,z,a=yanda(-64,1,20);yapi(x,z,a+.1,7,20,5.2,6);x,z,a=yanda(-100,1,17);silo(x,z,3.2,16);x,z,a=yanda(-108,1,20);silo(x,z,2.8,13)
x,z,a=yanda(170,-1,24);yapi(x,z,a+.6,5,13,4.2,2.6,BEYAZ,(.9,.36,.27),duz=True,pencere=3);x,z,a=yanda(196,-1,14);ruzgarli(x,z)
x,z,a=yanda(1870,-1,19);yapi(x,z,a+.3,5.6,17,4.4,4.6);x,z,a=yanda(1892,-1,16);silo(x,z,2.6,13);x,z,a=yanda(1850,-1,11);T,s=traktor(x,z,a+.2,(.15,.36,.75))
x,z,a=yanda(2250,1,26);yapi(x,z,a+1.1,4.6,12,4.2,2.8,KREM,(.62,.30,.24),duz=True,pencere=3)
x,z,a=yanda(2590,-1,18);yapi(x,z,a+1.5,6,18,4.8,5.);x,z,a=yanda(2612,-1,15);silo(x,z,3,15);x,z,a=yanda(2560,-1,9);T,s=traktor(x,z,a+3.3);romork(T,s)
x,z,a=yanda(3255,-1,24);yapi(x,z,a+.4,6.4,20,5,5.4,KIRMIZI);x,z,a=yanda(3280,-1,15);ruzgarli(x,z,12);x,z,a=yanda(3230,-1,12);T,s=traktor(x,z,a+.5,(.16,.5,.2));romork(T,s)
x,z,a=yanda(3390,-1,15);yapi(x,z,a+1.4,4,10,3.4,2.,AHSAP,duz=True)
# ——— rampalar: kalas döşeli, iki yanı saman balyalı
for r in H0['ramps']:
    n=10;g=lambda u:r['h']*u*u*(1.55-.55*u)
    def q(u,d,yy):x,y,z,*_=[float(v) for v in at(r['s']+u*r['l']*.9999,r['d']+d)];return np.array([x,y+yy,z])
    for i in range(n):
        a,b=i/n,(i+1)/n;w=r['w'];dort('kalas',r['s']+r['l']/2,q(a,-w,g(a)+.02),q(a,w,g(a)+.02),q(b,w,g(b)+.02),q(b,-w,g(b)+.02),[(0,a*r['l']/3.4),(2,a*r['l']/3.4),(2,b*r['l']/3.4),(0,b*r['l']/3.4)],(1.18,1.1,1.0),(0,1,0),cift=1)
        for e in(-1,1):
            dort('kalas',r['s']+r['l']/2,q(a,e*w,-.1),q(b,e*w,-.1),q(b,e*w,g(b)),q(a,e*w,g(a)),[(a*4,0),(b*4,0),(b*4,g(b)/2),(a*4,g(a)/2)],(.8,.7,.6),q(a,e*w,0)-q(a,0,0),cift=1)
            dort('duz',r['s']+r['l']/2,q(a,e*w,g(a)+.04),q(a,e*(w-.32),g(a)+.04),q(b,e*(w-.32),g(b)+.04),q(b,e*w,g(b)+.04),[(0,0),(.1,0),(.1,.1),(0,.1)],(1.3,.86,.12) if i%2 else(.14,.13,.12),(0,1,0),cift=1,dek=1)
    dort('kalas',r['s']+r['l'],q(1,-r['w'],-.1),q(1,r['w'],-.1),q(1,r['w'],g(1)),q(1,-r['w'],g(1)),[(0,0),(2,0),(2,.7),(0,.7)],(.62,.52,.44),None,cift=1)
# ——— başlangıç
def baslangic():
    w=float(W(0));x,y,z,tx,tz=[float(v) for v in at(0)];T=Yer(x,y,z,math.atan2(tx,tz))
    for e in(-1,1):
        cubuk('kalas',2,T(e*(w+1.3),-1,0),T(e*(w+1.3),8.2,0),.34,(.8,.62,.45));cubuk('kalas',2,T(e*(w+1.3),4.6,0),T(e*(w-2),8,0),.2,(.8,.62,.45))
        for j in range(3):
            for i in range(3-j):kup(T,2,e*(w+2.9+i*1.15+j*.5),j*.85,0,1.1,.85,1.5)
    cubuk('kalas',2,T(-w-2.2,8,0),T(w+2.2,8,0),.34,(.8,.62,.45));cubuk('kalas',2,T(-w-1.4,5.9,0),T(w+1.4,5.9,0),.16,(.8,.62,.45))
    for q in(-1,1):dort('levha',2,T(q*6,6.0,q*.3),T(-q*6,6.0,q*.3),T(-q*6,7.75,q*.3),T(q*6,7.75,q*.3),[(.005,.76),(.495,.76),(.495,.985),(.005,.985)],(1.2,1.2,1.2),T.yon(0,0,q))
    n=24
    for i in range(n):
        for j in range(2):u0,u1=-w+2*w*i/n,-w+2*w*(i+1)/n;dort('duz',2,T(u0,.03,j-1),T(u1,.03,j-1),T(u1,.03,j),T(u0,.03,j),[(0,0),(.1,0),(.1,.1),(0,.1)],(1.3,1.28,1.2) if (i+j)%2 else(.16,.15,.14),(0,1,0),dek=1)
baslangic()
def flama(s,q=0):# yolu aşan renkli flama ipi
    w=float(W(s));T=[np.array([float(v) for v in at(s,e*(w+1.4))[:3]]) for e in(-1,1)]
    for t in T:cubuk('kalas',s,t+[0,-1,0],t+[0,8.4,0],.13,(.8,.62,.45))
    n=22;R_=[(1.05,.2,.16),(1.25,1.2,1.1),(.2,.5,.85),(1.2,.8,.15),(.25,.65,.32)]
    for i in range(n):
        f=lambda u:T[0]*(1-u)+T[1]*u+np.array([0,8.3-1.5*4*u*(1-u),0]);a,b=f(i/n),f((i+.8)/n);m=(a+b)/2-[0,.75,0];ekle('duz',s,[a,b,m],[(0,0),(.1,0),(.05,.1)],np.array(R_[i%5])*1.0,[0,1,2],cift=1)
for s in(60,3630,150):flama(s)
# seyirciler: balya tribünlerinde
for a,b,q in((8,58,-1),(8,52,1),(3570,3650,-1),(3615,3650,1),(232,262,-1),(955,975,-1),(2410,2440,1),(3150,3180,-1)):
    for s in np.arange(a,b,1.9):
        for j in range(3):
            e=2.6+j*1.15;x,z,h=yanda(s,q,e);y=float(zem(x,z));T=Yer(x,y,z,h)
            for k in range(j+1):kup(T,s%L,0,k*.55,0,1.1,.55,1.85,rr(.9,1.06),kucuk=1)
            if rr(0,1)<.72:insan(x,y+(j+1)*.55-.35 if rr(0,1)<.0 else y+(j+1)*.55,z,h+(-1.57 if q>0 else 1.57)*-1+rr(-.4,.4))
    x,z,_=yanda((a+b)/2,q,4);DOLU.append((x,z,(b-a)/2+2))
# ——— yol kenarı: çit, taş duvar, viraj dışında balya duvarı
def kenarlik(s,q):
    k=kv(s);u=s%L
    if A0-3<u<A1+3 or any(abs(u-e['s'])<9 for e in DERE):return None
    if abs(k)>.0125 and k*q<0:return'balya'
    if 300<u<560 or 1840<u<2060 or 2240<u<2380:return'tas'
    if u<290 or u>3420 or 960<u<1150:return'beyaz'
    return'cit'
for q in(-1,1):
    S=np.arange(0,L,3.);tip=[kenarlik(s+1.5,q) for s in S];i=0
    while i<len(S):
        j=i
        while j<len(S) and tip[j]==tip[i] and j-i<44:j+=1
        s0,s1,t=S[i],min(S[j] if j<len(S) else L,L),tip[i];sm_=(s0+s1)/2
        if t in('cit','beyaz'):
            c=(1.3,1.28,1.2) if t=='beyaz' else(.84,.66,.48);n=max(1,int((s1-s0)/3));Q=np.linspace(s0,s1,n+1);w=W(Q)
            for yy,h in((.42,.15),(.78,.15),(1.14,.15)):
                for f,nq in((.32,-q),(.40,q)):
                    x,y,z,tx,tz=at(Q,q*(w+f));V=np.stack([np.c_[x,y+yy,z],np.c_[x,y+yy+h,z]],1);nn=np.c_[-tz*nq,tx*0+.25,tx*nq];C=np.repeat(isik(nn)[:,None]*np.array(c),2,1);I=[]
                    for k in range(n):o=k*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
                    ekle('kalas',sm_,V,np.stack([np.c_[(Q-s0)/3,Q*0+.1],np.c_[(Q-s0)/3,Q*0+.2]],1),C,I,cift=1)
            for s in Q[:-1]:x,y,z,tx,tz=[float(v) for v in at(s,q*(float(W(s))+.46))];kutu(Yer(x,y,z,math.atan2(tx,tz)+rr(-.06,.06)),sm_,'kalas',-.09,.09,-.5,1.42+rr(-.05,.07),-.09,.09,np.array(c)*rr(.85,1.05),1.5,kucuk=1)
        elif t=='tas':
            n=max(1,int((s1-s0)/3));Q=np.linspace(s0,s1,n+1);w=W(Q);pr=[(.18,-.1,0),(.28,1.0,1.),(.86,1.0,1.3),(.98,-.4,2.4)];nr=[(-1,.15),(-.9,.3),(0,1),(1,.2)]
            for (a,ya,ua),(b,yb,ub),nn_ in zip(pr,pr[1:],((-1,.2),(0,1),(1,.2))):
                xa=at(Q,q*(w+a));xb=at(Q,q*(w+b));bo=.07*np.sin(Q*1.7);V=np.stack([np.c_[xa[0],xa[1]+ya+(bo if ya>.5 else 0),xa[2]],np.c_[xb[0],xb[1]+yb+(bo if yb>.5 else 0),xb[2]]],1);nn=np.c_[-xa[4]*nn_[0]*q,xa[3]*0+nn_[1],xa[3]*nn_[0]*q];C=np.repeat(isik(nn)[:,None]*np.array((1.08,1.05,.98)),2,1);u=(Q-s0)/2.4;I=[]
                for k in range(n):o=k*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
                ekle('tas',sm_,V,np.stack([np.c_[u,u*0+ua/2.4],np.c_[u,u*0+ub/2.4]],1),C,I,cift=1)
        elif t=='balya':
            for s in np.arange(s0+.95,s1,1.9):
                x,y,z,tx,tz=[float(v) for v in at(s,q*(float(W(s))+.78))];T=Yer(x,y-.05,z,math.atan2(tx,tz)+rr(-.05,.05))
                kup(T,sm_,0,0,0,1.0,.82,1.88,rr(.88,1.06));kup(T,sm_,rr(-.05,.08),.82,rr(-.2,.2),.96,.8,1.8,rr(.92,1.1))
        i=j
# viraj okları: tahta üstüne
for s in np.arange(0,L,9.):
    k=kv(s+6)
    if abs(k)<.0145 or A0-10<s<A1+10:continue
    q=-1 if k>0 else 1;x,y,z,tx,tz=[float(v) for v in at(s,q*(float(W(s))+1.9))];T=Yer(x,y,z,math.atan2(tx,tz)+q*.35);u=[(0,0),(1,0),(1,1),(0,1)];yn=-1 if k>0 else 1
    p=[T(-.75*yn*-1,1.75,0),T(.75*yn*-1,1.75,0),T(.75*yn*-1,3.05,0),T(-.75*yn*-1,3.05,0)];dort('ok',s,*p,u,(1.15,1.1,1.0),T.yon(0,0,-1),cift=1);cubuk('kalas',s,T(0,-.4,.1),T(0,3.1,.1),.08,(.8,.62,.45),kucuk=1)
# elektrik direkleri
dr=[]
for s in np.arange(100,1000,42):dr.append((s,-1))
for s in np.arange(1420,2660,44):dr.append((s,1))
for s in np.arange(2930,3500,42):dr.append((s,-1))
son=None
for s,q in dr:
    x,z,a=yanda(s,q,5.2)
    if not bos(x,z,1):son=None;continue
    y=float(zem(x,z));T=Yer(x,y,z,a);cubuk('kalas',s,T(0,-1,0),T(0,8.6,0),.15,(.62,.5,.4));cubuk('kalas',s,T(-1.2,8,0),T(1.2,8,0),.09,(.62,.5,.4));u=[T(e,8.25,0) for e in(-1.1,0,1.1)]
    if son and abs(s-son[0])<50:
        for a_,b_ in zip(son[1],u):
            for i in range(5):f=lambda t:a_*(1-t)+b_*t-np.array([0,4*t*(1-t)*1.1,0]);p,r=f(i/5),f((i+1)/5);dort('duz',s,p,r,r+[0,.05,0],p+[0,.05,0],[(0,0),(.1,0),(.1,.1),(0,.1)],(.2,.2,.21),(0,1,0),cift=1)
    son=(s,u)
# ——— ekinler ve ağaçlar
for q in(-1,1):
    adim=24.;s=0.
    while s<L-1:
        s1=min(L,s+adim);t=bolum(s+12,q);iyi=lambda x,z:bos(x,z,1.5) and float(kenar(x,z)[0])>2.2
        if not(A0-4<s1 and s<A1+4):
            sira('ot',s,s1,q,1.15,.62,1.5,ok=kuru);sira('ot',s,s1,q,2.7,.85,1.9,c=.95,ok=kuru)
            if t in('mera','orman','meyve','avlu','aniz'):sira('ot',s,s1,q,5.2,.7,1.8,c=1.02,ok=iyi)
            if t in('mera','orman'):sira('ot',s,s1,q,8.6,.8,2.1,c=1.,ok=iyi)
            if t=='misir':
                for e in(3.7,5.,6.5,8.6,12):sira('misir',s,s1,q,e,3.1+rr(-.15,.25),2.9,c=rr(.88,1.08),kucuk=0 if e<7 else 1,ok=iyi)
            elif t=='bugday':
                for e in(6.4,7.5,8.7,10.2,12.4,15.4,19,24):sira('bugdaysira',s,s1,q,e,1.12+rr(-.05,.1),1.5,c=rr(.95,1.12),kucuk=0 if e<7 else 1,ok=iyi)
            elif t=='aycicek':
                for e in(5.4,6.6,8,10,12.6,16,20.5):sira('aycicek',s,s1,q,e,2.0+rr(-.1,.2),2.1,c=rr(.96,1.1),kucuk=0 if e<9 else 1,ok=iyi)
            elif t=='bag':
                for e in(6.5,9.3,12.1,15,18,21.5,25.5):sira('bag',s,s1,q,e,1.75,2.4,c=rr(.95,1.08),kucuk=0 if e<10 else 1,ok=iyi)
            elif t=='yesil':
                for e in(6.5,8,10,13):sira('ot',s,s1,q,e,.8,1.5,c=1.,renk=(.8,1.1,.7),ok=iyi)
        s=s1
AG=[]
def dik(tex,x,z,h,w,ara=3.2,**k):
    if float(kenar(x,z)[0])<3 or not bos(x,z,2) or any(abs(x-a)<ara and abs(z-b)<ara for a,b in AG[-400:]):return
    AG.append((x,z));agac(tex,x,z,h,w,**k)
for q,g in((-1,0),(1,0)):
    s=0.
    while s<L:# bölümün kendi ağaçları
        t=bolum(s,q)
        if t=='orman':
            for _ in range(9):x,z,_a=yanda(s+rr(0,9),q,4+rr(0,1)**1.4*62);c=random.random()<.74;h=rr(9,15) if c else rr(7,10);dik('cam' if c else 'agac',x,z,h,h*(.62 if c else .95),c=rr(.8,1.02),gol=1)
        elif t=='meyve' and int(s/9)%1==0:
            for e in(8,16,24,33,43):x,z,_a=yanda(s+4,q,e);dik('elma',x,z,rr(4.6,5.6),rr(4.8,5.6))
        elif random.random()<.22:x,z,_a=yanda(s+rr(0,9),q,rr(4.2,9) if t in('mera','aniz','avlu','surulmus') else rr(3.3,4.6));h=rr(7,11);dik('agac',x,z,h,h*rr(.95,1.1))
        s+=9
for p,t,aci,n in TAR:# parsel aralarındaki çalı ve ağaç sıraları, tarladaki balyalar
    c=np.array(p.exterior.coords);d=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]
    for u in np.arange(4,d[-1],13):
        if random.random()<.45:continue
        x,z=[float(np.interp(u,d,c[:,k])) for k in(0,1)];e=float(kenar(x,z)[0])
        if e<13 or e>230:continue
        h=rr(5,11);dik('agac' if random.random()<.86 else 'cam',x+rr(-1,1),z+rr(-1,1),h,h*.98,gol=e<60)
    a0,b0,a1,b1=p.bounds
    if t=='aniz':
        for _ in range(int(p.area/520)):
            x,z=rr(a0,a1),rr(b0,b1);e=float(kenar(x,z)[0])
            if p.contains(shapely.Point(x,z)) and 14<e<170 and bos(x,z,2):T=Yer(x,float(zem(x,z))-.06,z,aci+rr(-.2,.2));balya(T,float(ag.query((x,z))[1]*DS),rr(.8,.95),1.5,n=10,kucuk=0);golge_yapi([(x-.8,z-.8),(x+.8,z-.8),(x+.8,z+.8),(x-.8,z+.8)],1.7)
    if t in('mera','avlu'):
        iy=random.random()<.6;m=0
        for _ in range(60):
            x,z=rr(a0,a1),rr(b0,b1);e=float(kenar(x,z)[0])
            if p.contains(shapely.Point(x,z)) and 5<e<70 and bos(x,z,2) and m<9:m+=1;inek(x,z,rr(0,6.28),random.random()<.75) if iy else koyun(x,z,rr(0,6.28))
for q,ss in((1,(12,30,75,95,110,640,660,672,690,1860,1880,1900,1925,1950,3590)),(-1,(1125,1140,820))):# yola yakın hayvanlar
    for s in ss:x,z,a=yanda(s,q,rr(5,13));bos(x,z,1.5) and(inek if (s//60)%2 else koyun)(x,z,rr(0,6.28))
print('ağaç',len(AG))
# ——— zemin: parsel sınırları keskin kesilir, köşe yükseklikleri ızgaradan gelir
GM=np.asarray(gim).astype('f4')/255;GM=gf(GM,1.3)
gy,gx=np.gradient(YG,GZ);NG=np.stack([-gx,np.ones_like(gx),-gy],-1);NG/=np.linalg.norm(NG,axis=-1,keepdims=True)
def norm(x,z):h=3.;return np.stack([(yer(x-h,z)-yer(x+h,z))/(2*h),np.ones(np.shape(x)),(yer(x,z-h)-yer(x,z+h))/(2*h)],-1)
def ton(x,z):n=nz2(x/38,z/38)*.6+nz2(x/13+5,z/13)*.4-.5;return 1+n[...,None]*np.array([.24,.16,.18])
RT=dict(cim=(1.02,1.0,.92),bugday=(1.05,1.02,.95),yesil=(1.,1.,1.),aniz=(1.06,1.04,1.),surulmus=(1.05,1.,.95),lavanta=(1.1,1.05,1.12),avlu=(1.1,1.05,.98))
def yuzey(tex,s,V2,I,aci=0.):
    V2=np.asarray(V2,float);x,z=V2[:,0],V2[:,1];y=yer(x,z);n=norm(x,z);C=isik(n)*ton(x,z)*np.array(RT[tex])*(1-.42*golge(x,z))[...,None];m=8. if tex not in('cim','avlu') else 7.;c,q=math.cos(aci),math.sin(aci);o=np.floor(V2.mean(0)/m/8)*m*8 if aci==0 else V2.mean(0)*0
    u=np.c_[(x*c-z*q)/m,(x*q+z*c)/m];ekle(tex,s,np.c_[x,y,z],u-np.round(u.mean(0)),C,I)
say=0
for j in range(nz):
    for i in range(nx):
        a,b=x0+i*GZ,z0+j*GZ;e,k=kenar(a+GZ/2,b+GZ/2);e=float(e)
        if e>300:continue
        h=box(a,b,a+GZ,b+GZ);s=float(k)*DS
        if e<-1:continue
        ks=AGT.query(h,predicate='intersects');kal=h.difference(YOLA) if e<22 else h;par=[]
        for n in ks:
            p=TAR[n]
            if p[0].contains(h):par=[(h,p)];kal=None;break
            g=h.intersection(p[0]);par.append((g,p)) if g.area>.02 else None;kal=kal.difference(p[0])
        for g,p in par+([(kal,None)] if kal is not None and kal.area>.02 else []):
            tex=DOKT[p[1]] if p else 'cim';ac=p[2] if p and tex not in('cim','avlu') else 0.
            if g is h:q=[(a,b),(a,b+GZ),(a+GZ,b+GZ),(a+GZ,b)];yuzey(tex,s,q,[0,1,2,0,2,3],ac);say+=2;continue
            for pl in(g.geoms if hasattr(g,'geoms') else[g]):
                if pl.geom_type!='Polygon' or pl.area<.02:continue
                for t in shapely.constrained_delaunay_triangles(pl).geoms:v=np.array(t.exterior.coords)[:3];cr=(v[1,0]-v[0,0])*(v[2,1]-v[0,1])-(v[1,1]-v[0,1])*(v[2,0]-v[0,0]);yuzey(tex,s,v,[0,1,2] if cr<0 else[0,2,1],ac);say+=1
print('zemin üçgen',say)
def serit(tex,s0,s1,ad,D,yf,U,vs,renk,nrm=None,dek=0,biçim=None):
    for a in np.arange(s0,s1-.01,126.):
        b=min(s1,a+126.);n=max(1,int(math.ceil((b-a)/ad)));S=np.linspace(a,b,n+1);d=np.array([D(s) for s in S]);m=d.shape[1];x,y,z,tx,tz=at(np.repeat(S[:,None],m,1),d);y=yf(x,y,z,d,S);de,dr=biçim(S,d) if biçim else (0.,1.);y=y+de;V=np.stack([x,y,z],-1);nn=norm(x,z);C=isik(nn)*np.array(renk)*(1+(ton(x,z)-1)*.6)*(1-.42*golge(x,z))[...,None];C=C*(dr[...,None] if biçim else 1.);u=np.broadcast_to(np.asarray(U,float),d.shape) if not callable(U) else U(x,z)[0];v=np.repeat(((S-a)/vs+(a/vs)%1)[:,None],m,1) if not callable(U) else U(x,z)[1];I=[]
        for i in range(n):
            for k in range(m-1):o=i*m+k;I+=[o,o+1,o+m,o+1,o+m+1,o+m]
        ekle(tex,a+.1,V,np.stack([u,v],-1),C,I,dek=dek)
K7=np.linspace(-1,1,9);boy=L/round(L/26);YR=(1.12,1.08,1.02)
def dalga(z):# bozuk yolun fizikteki dalgası ve ona göre ışık
    a,h=z['a'],np.array(z['h']);gs=np.gradient(h,axis=0)
    def f(S,d):
        i=np.clip(S-a,0,len(h)-1.001)[:,None];j=np.clip(d+10,0,19.999);i0,j0=i.astype(int),j.astype(int);u,w=i-i0,j-j0;al=lambda q:(q[i0,j0]*(1-w)+q[i0,j0+1]*w)*(1-u)+(q[i0+1,j0]*(1-w)+q[i0+1,j0+1]*w)*u;e=al(h);return e,np.clip(1+e*2.1-al(gs)*2.6,.42,1.5)
    return f
s0=0.;D17=np.linspace(-1,1,17)
for z in H0['engebe']+[None]:
    serit('yol',s0,z['a'] if z else L,2.,lambda s:K7*(float(W(s))+.25),lambda x,y,z,d,S:y,(K7+1)/2,boy,YR)
    if z:serit('yol',z['a'],z['b'],1.,lambda s:D17*(float(W(s))+.25),lambda x,y,z,d,S:y,(D17+1)/2,boy,YR,biçim=dalga(z));s0=z['b']
# ahır tabanı ve kıyı
for q in(-1,1):
    of=[.2,1.6,3.4,5.6,8.,10.6];of=of if q>0 else[-o for o in of[::-1]]
    def yf(x,y,z,d,S,q=q):e=np.abs(d)-W(S)[:,None];k=sm(0,9,e);h=y*(1-k)+yer(x,z)*k-.05-np.where(e>10,.3,0);return h
    serit('cim',0,L,2.,lambda s,of=of,q=q:[q*float(W(s))+o for o in of],yf,lambda x,z:((x/7-np.round(x.mean()/7)),(z/7-np.round(z.mean()/7))),7,RT['cim'])
# bozuk yolda yüzey aşağı iner: çim kenarının altı boş kalıp gökyüzü görünmesin diye yarım metrelik etek
    for z in H0['engebe']:
        o=[.14,.2] if q>0 else[-.2,-.14]
        serit('cim',z['a']-1,z['b']+1,2.,lambda s,o=o,q=q:[q*float(W(s))+v for v in o],lambda x,y,z,d,S:y-np.where(np.abs(d)-W(S)[:,None]<.17,.55,.04),lambda x,z:((x/7-np.round(x.mean()/7)),(z/7-np.round(z.mean()/7))),7,RT['cim'])
# çamur ve su birikintileri
for h in H0['hazards']:
    if h['k']=='dere':continue
    x,y,z,tx,tz=[float(v) for v in at(h['s'],h['d'])];n=44;V=[(x,y+.035,z)];U=[(.5,.5)]
    for i in range(n):a=i/n*6.283;f=h['r']*(.86+.14*math.sin(a*3+h['s'])+.08*math.sin(a*5)+.035*math.sin(a*11+h['s'])+.02*math.sin(a*19));X,Q=x+math.cos(a)*f,z+math.sin(a)*f;_,ii=ag.query((X,Q));V.append((X,float(Y[ii]+((X-P[ii,0])*TX[ii]+(Q-P[ii,1])*TZ[ii])*(Y[(ii+1)%N]-Y[ii-1])/(2*DS))+.035,Q));U.append((.5+math.cos(a)*.415,.5+math.sin(a)*.415))
    ekle('camur' if h['k']=='camur' else 'suluk',h['s'],V,U,np.array([1.,1.,1.]),sum([[0,(i+1)%n+1,i+1] for i in range(n)],[]),dek=1)
# dere yüzeyi ve kıyı taşları
def kaya(x,y,z,r,s,**k):
    T=Yer(x,y,z,rr(0,6.28));t=rr(0,9);g=rr(.8,1.1);kure(T,s,'duz',(0,r*.25,0),(r,r*.72,r*.86),lambda a,b,c:np.array((.62,.59,.53))*g*(1+.16*math.sin(a*5+t)+.12*math.sin(c*7+t*2)+.1*b),8,6,**k)
for e in DERE:
    n=len(e['yol']);V=[];U=[];I=[]
    for i,((x,z),(tx,tz)) in enumerate(zip(e['yol'],e['t'])):
        for j,q in enumerate(np.linspace(-11.5,11.5,5)):V.append((x+tx*q,e['su'],z+tz*q));U.append((q/9,i*1.9/9))
        if i:
            for j in range(4):o=(i-1)*5+j;I+=[o,o+1,o+5,o+1,o+6,o+5]
    U=np.array(U);ekle('dere',e['s'],V,U-np.round(U.mean(0)),np.array([1.,1.,1.]),I,cift=1)
    for q in(-1,1):# geçidin iki ucunda çit yerine iri kıyı taşları
        for ds in np.arange(-9.5,10,1.55):x,y,z,*_=[float(v) for v in at(e['s']+ds+rr(-.3,.3),q*(float(W(e['s']))+.75+rr(-.1,.25)))];kaya(x,y-.12,z,rr(.55,.85),e['s'])
    for (x,z),(tx,tz) in zip(e['yol'][::2],e['t'][::2]):
        if float(kenar(x,z)[0])<3.5:continue
        for q in(-1,1):
            if rr(0,1)<.75:X,Q=x+tx*q*rr(7,10.5),z+tz*q*rr(7,10.5);kaya(X,float(yer(X,Q))-.1,Q,rr(.25,.8),e['s'],kucuk=1)
            X,Q=x+tx*q*rr(9,11.5),z+tz*q*rr(9,11.5);a=rr(.9,1.5);agac('ot',X,Q,a,a*2.2,gol=0,kucuk=1)
# ——— uzaklar: tepeler, orman lekeleri, rüzgâr türbinleri
def uzak(h,R,ic):
    xs=np.arange(P[:,0].min()-R,P[:,0].max()+R+h,h);zs=np.arange(P[:,1].min()-R,P[:,1].max()+R+h,h);X,Q=np.meshgrid(xs,zs);e,_=kenar(X,Q);Yy=yukseklik(X,Q)+sm(700,2300,e)*(60+190*nz2(X/700+3,Q/700))-4.*(e<330);a,b=np.gradient(Yy,h);n=np.stack([-b,np.ones_like(a),-a],-1)
    hx,hz=np.floor(X/190+.3*np.sin(Q/210)),np.floor(Q/170+.3*np.sin(X/230));r=(np.sin(hx*12.9+hz*78.2)*43758.5)%1;pal=np.array([(.92,.98,.62),(1.28,1.08,.62),(.80,.95,.58),(1.18,1.02,.66),(.70,.86,.52),(1.0,.80,.58),(.86,1.02,.60)]);c=pal[(r*7).astype(int)];o=sm(900,1700,e)[...,None];c=c*(1-o)+np.array([.55,.70,.52])*o;C=isik(n)*c*ton(X/3,Q/3);hh=defaultdict(list)
    for j in range(len(zs)-1):
        for i in range(len(xs)-1):
            if e[j:j+2,i:i+2].max()<ic or e[j,i]>R:continue
            hh[int(X[j,i]//900)*60+int(Q[j,i]//900)].append([(j,i),(j+1,i),(j+1,i+1),(j,i+1)])
    for ks,Lq in hh.items():
        ix={};V=[];U=[];Cc=[];I=[]
        for q in Lq:
            f=[]
            for a in q:
                if a not in ix:ix[a]=len(V);V.append((X[a],Yy[a],Q[a]));U.append((X[a]/40,Q[a]/40));Cc.append(C[a])
                f.append(ix[a])
            I+=[f[0],f[1],f[2],f[0],f[2],f[3]]
        U=np.array(U);U-=np.floor(U.mean(0));ekle('cim',0,V,U,np.array(Cc),I,uz=1,kose=ks)
    return xs,zs,Yy,e
xs,zs,Yu,Eu=uzak(70.,2500,215)
from scipy.interpolate import RegularGridInterpolator as RI
yu=RI((zs,xs),Yu)
for _ in range(900):# uzak ağaç kümeleri
    i=random.randrange(N);a=rr(0,6.283);d=rr(240,900);x,z=P[i,0]+math.cos(a)*d,P[i,1]+math.sin(a)*d;e=float(kenar(x,z)[0])
    if e<235:continue
    for _k in range(random.choice((1,2,4))):X,Q=x+rr(-14,14),z+rr(-14,14);h=rr(10,17);agac('agac' if random.random()<.6 else 'cam',X,Q,h,h*1.15,c=rr(.7,.9),y=float(yu((Q,X)))-.8,gol=0,uz=1)
for k in range(6):
    a=.4+k*.23;x,z=80+math.cos(a)*(1150+60*k),60+math.sin(a)*(1150+90*k);y=float(yu((z,x)))-3;T=Yer(x,y,z,-a-1.57);kk=dict(uz=1,kose=9000);donel(T,0,'duz',[0,62],[2.6,1.4],[(1.25,1.27,1.3)],n=8,uk=.1,m=900,**kk);kutu(T,0,'duz',-1.5,1.5,61,64.5,-2,4,(1.25,1.27,1.3),90,**kk)
    for i in range(3):
        b=k*1.1+i*2.0944;u=np.array([math.cos(b),math.sin(b)]);v=np.array([-u[1],u[0]]);q=lambda r,e:T(u[0]*r+v[0]*e,62.6+u[1]*r+v[1]*e,4.6);dort('duz',0,q(0,-.6),q(32,-.15),q(32,.15),q(0,1.6),[(0,0),(.1,0),(.1,.1),(0,.1)],(1.3,1.32,1.35),T.yon(0,0,1),cift=1,**kk)
# ——— dokular ve paket
jp=Z.jpg;J=lambda im,q=82,r=1:(jp(im,q),None,r);AL=lambda t,r=0:(jp(t[0],80),jp(t[1],80)[0],r);H1,b1=Z.eski(KOK+'public/v/h/p1.bin');h1=lambda i:((b1(H1['tex'][i]['d']),(H1['tex'][i]['w'],H1['tex'][i]['h'])),None,1)
av=Image.fromarray(np.clip(D.toprak(512,512,np.array([176,146,106.])),0,255).astype('uint8'))
def camurla():
    n=256;y,x=np.mgrid[0:n,0:n]/n-.5;r=np.hypot(x,y)*2;a=np.zeros((n,n,3))+np.array([84,61,41.])+D.nz(n,n,5)[...,None]*5;iz=np.sin((x+.012*np.sin(y*17))*2*math.pi*7);a*=(1+.16*iz)[...,None];w=np.clip((D.nz(n,n,13)*.8-.55-iz*.5)*2.5,0,1)*(r<.8);a=a*(1-w[...,None]*.8)+(np.array([150,164,178.])*(.8+.25*y[...,None]))*w[...,None]*.8;a+=D.nz(n,n,1)[...,None]*4;k=np.clip((r-.72+D.nz(n,n,6)*.06)/.2,0,1)[...,None];return Image.fromarray(np.clip(a*(1-k)+np.array([160,127,90.])*k,0,255).astype('uint8'))
def suluk(n=256):# birikinti: çamurlu kıyı, içinde göğü yansıtan su
    y,x=np.mgrid[0:n,0:n]/n-.5;r=np.hypot(x,y)*2+D.nz(n,n,14)*.05;su=np.array([118,142,160.])*(1.02-.35*y[...,None])+D.nz(n,n,7,20)[...,None]*4;ca=np.array([92,68,46.])+D.nz(n,n,2)[...,None]*6;k=np.clip((r-.70)/.05,0,1)[...,None];a=su*(1-k)+ca*k;k=np.clip((r-.80)/.16,0,1)[...,None];return Image.fromarray(np.clip(a*(1-k)+np.array([160,127,90.])*k,0,255).astype('uint8'))
def dere(n=512):# akan su: taşlı dip, ince dalga çizgileri
    a=np.zeros((n,n,3))+np.array([72,104,112.]);a+=D.nz(n,n,30)[...,None]*np.array([9,8,5.])+D.nz(n,n,5,16)[...,None]*np.array([7,9,10.]);t=np.clip(D.nz(n,n,3,11)-1.35,0,1);a+=t[...,None]*np.array([70,74,74.]);return Image.fromarray(np.clip(a,0,255).astype('uint8'))
tahta=D.tahta(512,np.array([206,200,192.]))
DOKU=dict(duz=h1(0),ok=h1(13),yol=J(D.yol(),86),cim=J(D.cim(),84),avlu=J(av,80),bugday=J(D.ekin('bugday'),80),yesil=J(D.ekin('yesil'),80),aniz=J(D.ekin('aniz'),80),surulmus=J(D.ekin('surulmus'),80),lavanta=J(D.ekin('lavanta'),80),tahta=J(tahta),kalas=J(D.kalas()),sac=J(D.sac()),tas=J(D.tasduvar()),saman=J(D.saman(),84),camur=J(camurla(),84),suluk=J(suluk(),86),dere=J(dere(),84),levha=J(D.levhalar(),84),agac=AL(D.agac()),elma=AL(D.agac((104,128,56),.86,(196,44,34))),cam=AL(D.cam()),misir=AL(D.sira('misir'),1),bugdaysira=AL(D.sira('bugday'),1),aycicek=AL(D.sira('aycicek'),1),ot=AL(D.sira('ot'),1),bag=AL(D.sira('bag'),1))
from io import BytesIO
gk=np.asarray(Image.open(BytesIO(b1(H1['tex'][-1]['d']))).convert('RGB'));sa=H1['sun'];ac=(math.atan2(GN[2],GN[0])-math.atan2(sa[2],sa[0]))/6.283185;gk=np.roll(gk,int(round(ac*gk.shape[1])),axis=1)
va=[]
for i,o in enumerate(H0['solids']):x,y,z,tx,tz=[float(v) for v in at(o['s'],o['d'])];va.append([i,round(x,2),round(y,2),round(z,2),round(math.atan2(tx,tz)+rr(-.35,.35),2)])
V,U,C,I=balya(Yer(0,0,0,0),None,.86,1.7,n=20);C=np.array(C)*.5
# yoldaki taş: köşeli, yanık gri
def tas_ag(n=9,m=6):
    V=[];I=[]
    for j in range(m+1):
        h=(j/m-.5)*math.pi
        for i in range(n+1):
            a=(i%n)/n*6.28318;d=np.array([math.cos(h)*math.cos(a),math.sin(h),math.cos(h)*math.sin(a)]);f=1+.16*math.sin(d[0]*4.1+1)+.13*math.sin(d[2]*5.3+d[1]*3)+.1*math.sin(d[1]*6+2);p=d*f*np.array([.78,.56,.66])+[0,.3,0];nn=d/np.array([.78,.56,.66]);V.append(np.r_[p,(i/n*2,j/m),isik(nn)*np.array((1.,.97,.9))*(.32+.12*(d[1]+1)),1.])
            if j<m and i<n:o=j*(n+1)+i;I+=[o,o+n+1,o+1,o+1,o+n+1,o+n+2]
    return np.array(V),I,jp(Image.fromarray(np.clip(np.array([150,144,132.])+D.nz(128,128,1.2)[...,None]*13+D.nz(128,128,9)[...,None]*12,0,255).astype('uint8')),84)[0]
sis=[.72,.79,.82]
Z.paketle(KOK+'public/v/h/p4.bin',DOKU,dict(ad='ciftlik',sis=sis,sisK=.00062,sisU=.00026,uzak=5200,deniz=None,lamps=[],reds=[],smoke=[],varil=va,tohum=TOHUM,isik=dict(sun=[1.2,1.04,.82],ust=H1['isik']['ust'],alt=[.25,.2,.11],exp=.72)),(jp(Image.fromarray(gk),86)[0],(2048,512)),(np.c_[np.array(V),np.array(U),C,np.ones(len(V))],I,jp(D.saman(),84)[0]),tas_ag())
