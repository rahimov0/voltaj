# Şuşa pistini kurar. hat.py'nin başındaki veri klasöründe:
#   node uretim/susa/veri.mjs > /tmp/susa.json && python3 uretim/susa/kur.py
import shapely.affinity
import json,math,random,os,sys,time,numpy as np,shapely
from collections import defaultdict
from shapely.geometry import Polygon,LineString,Point,box,MultiPoint
from shapely.geometry.polygon import orient
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf,map_coordinates
from PIL import Image,ImageDraw
BU=os.path.dirname(os.path.realpath(__file__));sys.path.insert(1,os.path.join(BU,'..','ciftlik'))
import cizer as Z,importlib.util as iu
from hat import dem,xy,KOT,KIR
def yukle(ad,*y):m=iu.module_from_spec(sp:=iu.spec_from_file_location(ad,os.path.join(BU,*y)));sp.loader.exec_module(m);return m
D=yukle('susadoku','doku.py');CD=yukle('ciftdoku','..','ciftlik','doku.py')
from cizer import ekle,dort,kutu,cubuk,donel,kure,Yer,GN,QI,isik
KOK=os.path.join(BU,'..','..','');H0=json.load(open('/tmp/susa.json'));random.seed(28);rng=np.random.default_rng(28);rr=random.uniform
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
# yolun metresi: Gəncə qapısından Cıdır düzüne kadar şehir, düzlükten sonra şehrin batısı; taş döşeli eski mahalle. OTLAK düzlükteki toprak iz
KENTLER=((104,1860),(3420,5000));DOSEME=(104,1500);OTLAK=KIR;kentmi=lambda s,p=0:any(a-p<s<b+p for a,b in KENTLER);otmu=lambda s,p=0:OTLAK[0]-p<s<OTLAK[1]+p

# ——— yol: açık bir çizgi. s=-ON başlangıcın gerisi, BITIS yarışın bittiği yer. Oyunun kapalı hattındaki dönüş parçası burada yok
DS=H0['DS'];NT=H0['N'];BITIS=H0['bitis'];ON=264;SON=BITIS+300;sec=np.arange(-ON//2,SON//2+1)%NT;al=lambda k:np.array(H0[k])[sec]
P=np.c_[al('x'),al('z')];Y=al('y');TX,TZ,WD,KV=al('tx'),al('tz'),al('w'),al('k');N=len(P);SS=np.arange(N)*2.-ON;ag=cKDTree(P)
def at(s,d=0.):
    f=np.clip((np.asarray(s,float)+ON)/2,0,N-1.001);i=np.floor(f).astype(int);u=f-i;q=[a[i]*(1-u)+a[i+1]*u for a in(P[:,0],P[:,1],Y,TX,TZ)];l=np.hypot(q[3],q[4]);tx,tz=q[3]/l,q[4]/l;d=np.asarray(d,float);return q[0]-tz*d,q[2],q[1]+tx*d,tx,tz
W=lambda s:np.interp(np.asarray(s,float),SS,WD)
kv=lambda s:float(np.interp(s,SS,KV))
def nz2(x,z):
    h=lambda a,b:(lambda v:v-np.floor(v))(np.sin(a*127.1+b*311.7)*43758.5453);i,j=np.floor(x),np.floor(z);f,g=x-i,z-j;u,w=f*f*(3-2*f),g*g*(3-2*g);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-w)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*w
def kenar(x,z):e,i=ag.query(np.c_[np.ravel(x),np.ravel(z)]);return(e-WD[i]).reshape(np.shape(x)),i.reshape(np.shape(x))
YP,YY=P[::4],Y[::4]

dm=lambda x,z:dem(x,z)-KOT
def egim(x,z,h=14.):return np.hypot(dm(x+h,z)-dm(x-h,z),dm(x,z+h)-dm(x,z-h))/(2*h)
def engin(x,z):
    """yoldan uzak arazi: uydu yüksekliği. Uydu verisi sarp kayalığı yumuşatır; dik yerde yükseklik tabaka tabaka basamaklanır ki duvar gibi dursun"""
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));w=np.clip(sm(.55,1.05,egim(x,z)),0,1);X=x+(nz2(x/31+5,z/31)-.5)*15*w;Q=z+(nz2(x/31,z/31+9)-.5)*15*w;y=dm(X,Q);p=27.+7*np.sin(x/310)+5*np.sin(z/240);f=y/p-np.floor(y/p);b=(np.floor(y/p)+sm(.30,.70,f))*p
    return y+(b-y)*w*.9+(nz2(x/47+3,z/47)-.5)*2.6+(nz2(x/17,z/17+7)-.5)*(.7+3.*w)

def yukseklik(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));q=np.c_[x.ravel(),z.ravel()];o=np.empty(len(q))
    for a in range(0,len(q),3000):
        p=q[a:a+3000];d2=((p[:,None]-YP[None])**2).sum(2);w=1/(d2+16)**2.6;o[a:a+3000]=(w@YY)/w.sum(1)
    e,_=kenar(x,z);k=sm(5,46,e);return(o.reshape(x.shape)-.25)*(1-k)+engin(x,z)*k
# bariyersiz uçurum: kenardan hemen sonra dik iner, aşağıda gerçek yamaca karışır
UCR=H0['ucurum'];UCG={q:np.max([np.zeros(N)]+[sm(a-4,a+9,SS)*(1-sm(b-9,b+4,SS)) for a,b,k,_ in UCR if k==q],0) for q in(-1,1)}
UCD_={q:np.max([np.full(N,1.5)]+[np.where((SS>a-14)&(SS<b+14),d,0) for a,b,k,d in UCR if k==q],0) for q in(-1,1)}
def ucd(i,q):return np.where(q<0,UCD_[-1][i],UCD_[1][i])
def ucw(i,q):return np.where(q<0,UCG[-1][i],UCG[1][i])
def yan(x,z,i):return np.sign((x-P[i,0])*-TZ[i]+(z-P[i,1])*TX[i])
yuk0=yukseklik
def yukseklik(x,z):
    y=yuk0(x,z);x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));e,i=kenar(x,z);q=yan(x,z,i);w=ucw(i,q)*(e<160);d=Y[i]-np.minimum(ucd(i,q)*np.maximum(0,e-1),34+.05*e)+(nz2(x/9,z/9)-.5)*2.6;return y*(1-w)+np.minimum(y,d)*w

GZ=12.;x0,z0=P.min(0)-330;x0,z0=math.floor(x0/GZ)*GZ,math.floor(z0/GZ)*GZ;nx=int((P[:,0].max()+330-x0)/GZ)+1;nz=int((P[:,1].max()+330-z0)/GZ)+1
XX,ZZ=np.meshgrid(x0+np.arange(nx+1)*GZ,z0+np.arange(nz+1)*GZ);YG=yukseklik(XX,ZZ);EG,IG=kenar(XX,ZZ)
def yer(x,z):
    fx=(np.asarray(x,float)-x0)/GZ;fz=(np.asarray(z,float)-z0)/GZ;i=np.clip(fx.astype(int),0,nx-1);j=np.clip(fz.astype(int),0,nz-1);u=np.clip(fx-i,0,1);w=np.clip(fz-j,0,1);return(YG[j,i]*(1-u)+YG[j,i+1]*u)*(1-w)+(YG[j+1,i]*(1-u)+YG[j+1,i+1]*u)*w

kentte=lambda i:np.any([(SS[i]>a)&(SS[i]<b) for a,b in KENTLER],0)
def zem(x,z):
    e,i=kenar(x,z);q=yan(x,z,i);w=ucw(i,q);k=sm(0,9.5,e);k=k*(1-w)+sm(1,8,e)*w;return (Y[i]-ucd(i,q)*np.maximum(0,e-1)*w)*(1-k)+yer(x,z)*k-.04+np.where(kentte(i),.16,0)*sm(.02,.12,e)*(1-w)
print('ızgara',nx,nz,'boy',SON+ON)

# ——— gölge haritası
GW,GH=int(nx*GZ),int(nz*GZ);gim=Image.new('L',(GW,GH),0);gd=ImageDraw.Draw(gim);SX,SZ=-GN[0]/GN[1],-GN[2]/GN[1]
def golge_agac(x,z,h,r):
    for u in(.3,.55,.8):X,Q=x+SX*h*u-x0,z+SZ*h*u-z0;q=r*(1.15-u);gd.ellipse((X-q,Q-q,X+q,Q+q),fill=255)
def golge_yapi(kose,h):q=[(a-x0,b-z0) for a,b in kose];q+=[(a+SX*h,b+SZ*h) for a,b in q];gd.polygon(list(MultiPoint(q).convex_hull.exterior.coords),fill=255)
def golge(x,z):return GM[np.clip((np.asarray(z)-z0).astype(int),0,GH-1),np.clip((np.asarray(x)-x0).astype(int),0,GW-1)]
sy=lambda x,z:float(SS[ag.query((x,z))[1]]+ON)
# gerçek yan sokaklar: üstüne ağaç, araç, levha, duvar konmaz (serbest gezintide oralara girilir, uretim/yan.mjs)
YANGEN={'trunk':6.,'primary':4.6,'secondary':4.,'tertiary':3.4,'residential':2.6,'living_street':2.4,'unclassified':2.8,'service':2.1,'pedestrian':2.6,'track':1.8}
SOK=[]
def sokakta(x,z,m=0.):
    if not SOK:
        K=[];G=[]
        for s in json.load(open('segment.json')):
            if s['subtype']!='road' or s['class'] not in YANGEN:continue
            q=noktalar(s['g']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];t=np.arange(0,d[-1]+.1,1.5);K.append(np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])]);G+=[YANGEN[s['class']]]*len(t)
        SOK.extend((cKDTree(np.concatenate(K)),np.array(G)))
    d,i=SOK[0].query((x,z));return d<SOK[1][i]+m
DOLU=[];bos=lambda x,z,m=0:(m<0 or not sokakta(x,z,.2+min(m,1.2))) and all(math.hypot(x-a,z-b)>r+m for a,b,r in DOLU)
def yanda(s,q,e):x,_,z,tx,tz=[float(v) for v in at(s,q*(float(W(s))+e))];return x,z,math.atan2(tx,tz)

def agac(tex,x,z,h,w,c=1.,y=None,gol=1,uz=0,**k):
    if sokakta(x,z,min(1.1,w*.3)):return
    a=rr(0,3.14);t=np.asarray(c,float)*rr(.88,1.08)*np.ones(3);yy=(float(zem(x,z)) if y is None else y)-.25;V=[];U=[];C=[];I=[]
    for q in(0,1.5708):o=len(V);X,Q=math.cos(a+q)*w/2,math.sin(a+q)*w/2;V+=[(x-X,yy,z-Q),(x+X,yy,z+Q),(x+X,yy+h,z+Q),(x-X,yy+h,z-Q)];U+=[(.004,.004),(.996,.004),(.996,.996),(.004,.996)];C+=[t*(.74,.76,.72)]*2+[t*(1.16,1.13,1.0)]*2;I+=list(QI+o)
    ekle(tex,sy(x,z),V,U,np.array(C),I,cift=1,al=1,**(dict(uz=1,kose=int(x//700)*50+int(z//700)) if uz else k))
    if gol:golge_agac(x,z,h,w*.40)
u4=[(0,0),(.1,0),(.1,.1),(0,.1)]
def uclu(p):return[np.array(t.exterior.coords)[:3] for t in shapely.constrained_delaunay_triangles(p).geoms]
def noktalar(g):
    c=g['coordinates'];t=g['type'];return np.array([xy(q) for q in([c] if t=='Point' else c if t=='LineString' else c[0] if t=='Polygon' else c[0][0] if t=='MultiPolygon' else sum(c,[]))])
# ——— yapılar: taban çizgileri haritadan, cephe ve yükseklikler tahmini
CATI=[(.86,.40,.31),(.80,.36,.28),(.74,.33,.27),(.92,.50,.38),(.52,.40,.34),(.46,.56,.48),(.78,.79,.80)]
CEP={'ev0':(2,7.),'ev1':(2,7.),'ev2':(3,10.2),'ev3':(2,7.)}
def yapi(po,kat,tex,renk,cat,uzak=0):
    po=orient(po,1.);c=po.centroid;s=sy(c.x,c.y);ko=np.array(po.exterior.coords)[:-1];g=zem(ko[:,0],ko[:,1]) if not uzak else yer(ko[:,0],ko[:,1]);y0=float(g.min())-.5;tab=float(np.median(g))+.1;n_,boy=CEP[tex];h=kat*boy/n_;T=tab+h;kay=random.randrange(4)
    if tab-y0>.3 or tex=='ev2':# yokuşta taş kaide
        for a,b in zip(ko,np.roll(ko,-1,0)):l=float(np.hypot(*(b-a)));dort('sur',s,(a[0],y0,a[1]),(b[0],y0,b[1]),(b[0],tab,b[1]),(a[0],tab,a[1]),[(0,0),(l/6,0),(l/6,(tab-y0)/6),(0,(tab-y0)/6)],np.array(renk)*.92,np.array([b[1]-a[1],0,-(b[0]-a[0])])) if l>.3 else None
    for a,b in zip(ko,np.roll(ko,-1,0)):
        l=float(np.hypot(*(b-a)))
        if l<.3:continue
        n=np.array([b[1]-a[1],0,-(b[0]-a[0])]);k=max(1,round(l/3.5)) if l>2 else .12;u0=kay/4 if k>=1 else .02;u=k/4 if k>=1 else .03;v=kat/n_;dort(tex,s,(a[0],tab,a[1]),(b[0],tab,b[1]),(b[0],T,b[1]),(a[0],T,a[1]),[(u0,0),(u0+u,0),(u0+u,v),(u0,v)],renk,n);kay=(kay+1)%4
    r=po.minimum_rotated_rectangle;k=np.array(orient(r,1.).exterior.coords)[:4]
    if po.area/r.area>.80:# kırma çatı, saçaklı
        a=k[1]-k[0];b=k[2]-k[1]
        if np.hypot(*a)>np.hypot(*b):k=np.roll(k,-1,0);a,b=b,-a
        w=float(np.hypot(*a))/2;l=float(np.hypot(*b))/2;m=k.mean(0);C=Yer(m[0],T,m[1],math.atan2(b[0],b[1]));e=.55;yk=min(3.6,w*.52);w+=e;l+=e;tp=max(0,l-w);q=[C(-w,-.12,-l),C(w,-.12,-l),C(w,-.12,l),C(-w,-.12,l)];t0,t1=C(0,yk,-tp),C(0,yk,tp);m_=4.;ey=math.hypot(w,yk)/m_
        for A,B_,U_,V_,nn in((q[1],q[2],t1,t0,(yk,w,0)),(q[3],q[0],t0,t1,(-yk,w,0))):dort('cati',s,A,B_,U_,V_,[(0,0),(2*l/m_,0),((l+tp)/m_,ey),((l-tp)/m_,ey)],cat,C.yon(*nn))
        for A,B_,U_,sg in((q[2],q[3],t1,1),(q[0],q[1],t0,-1)):V=np.array([A,B_,U_]);nn=C.yon(0,w,yk*sg);I=[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])@nn>0 else[2,1,0];ekle('cati',s,V,[(0,0),(2*w/m_,0),(w/m_,ey)],isik([nn]*3)*np.array(cat),I)
        for A,B_ in zip(q,q[1:]+q[:1]):d=np.array(B_)-A;dort('duz',s,A,B_,B_+[0,.16,0],A+[0,.16,0],u4,np.array(cat)*.5,np.array([d[2],0,-d[0]]),kucuk=1)
        dort('duz',s,*q,u4,(.30,.24,.19),(0,-1,0),kucuk=1)
        if rr(0,1)<.5 and not uzak:o=C(rr(-w*.3,w*.3),0,rr(-l*.5,l*.5));P_=Yer(*o,C_aci(b));kutu(P_,s,'sur',-.35,.35,0,yk+.9,-.35,.35,(.95,.9,.85),6)
    else:
        for a,b in zip(ko,np.roll(ko,-1,0)):n=np.array([b[1]-a[1],0,-(b[0]-a[0])]);l=float(np.hypot(*(b-a)));dort('camitas',s,(a[0],T-.05,a[1]),(b[0],T-.05,b[1]),(b[0],T+.7,b[1]),(a[0],T+.7,a[1]),[(0,0),(l/7,0),(l/7,.1),(0,.1)],(1.06,1.04,1.),n)
        for t in uclu(po):V=np.c_[t[:,0],[T+.4]*3,t[:,1]];ekle('duz',s,V,[(0,0),(.1,0),(0,.1)],isik([[0,1,0]]*3)*np.array((.56,.53,.49)),[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])[1]>0 else[2,1,0])
    DOLU.append((c.x,c.y,float(np.hypot(*(ko-[c.x,c.y]).T).max())+.6));golge_yapi([tuple(q) for q in ko],h+1.5)
C_aci=lambda b:math.atan2(b[0],b[1])
# ——— iki minareli cami: taş gövde, kuzeyde üç kemerli revak, cephenin iki köşesinde kuşak kuşak tuğla minare
def kemer(T,s,x0,x1,h,z,renk,ic,d=1.6,n=10,ust=None):
    """duvarda sivri kemerli açıklık: arkası koyu, kemerin çevresi taş"""
    w=(x1-x0)/2;m=(x0+x1)/2;k=h-w*1.15;o=[(x0,0),(x0,k)]+[(m-w*math.cos(i/n*math.pi/1)*1.,k+w*1.15*math.sin(i/n*math.pi)**.86) for i in range(1,n)]+[(x1,k),(x1,0)];ust=ust or h+.8
    V=[T(a,b,z) for a,b in o];W_=[T(a,b,z-d) for a,b in o];nn=T.yon(0,0,1)
    for i in range(len(o)-1):(a,b),(c,e)=o[i],o[i+1];dort('camitas',s,V[i],V[i+1],W_[i+1],W_[i],[(0,b/7),(0,e/7),(d/7,e/7),(d/7,b/7)],np.array(renk)*.8,T.yon(m-(a+c)/2,k-(b+e)/2,0),cift=1)
    for i in range(1,len(o)-2):(a,b),(c,e)=o[i],o[i+1];dort('camitas',s,T(a,b,z),T(c,e,z),T(c,ust,z),T(a,ust,z),[(a/7,b/7),(c/7,e/7),(c/7,ust/7),(a/7,ust/7)],renk,nn)
    c=np.mean([W_[0],W_[-1]],0)+[0,h*.4,0]
    for i in range(len(o)-1):V3=np.array([c,W_[i],W_[i+1]]);ekle('duz',s,V3,[(0,0),(.1,0),(0,.1)],np.array(ic)*np.ones((3,1)),[0,1,2],cift=1)
def minare(T,s,x,z,h,r,taban):
    M=Yer(*T(x,0,z),0);kutu(Yer(*T(x,0,z),math.atan2(T.f[0],T.f[2])),s,'camitas',-r*1.25,r*1.25,-1.5,taban,-r*1.25,r*1.25,(1.04,1.02,.98),7);g=h-taban;n=9
    Yk=[taban+g*i/n for i in range(n+1)];Rk=[r*(1-.16*i/n) for i in range(n+1)];nk=24;V=[];U=[];C=[];I=[]
    for y,q in zip(Yk,Rk):
        for i in range(nk+1):a=i/nk*6.28319;N_=(math.cos(a),.02,math.sin(a));V.append(M(-math.cos(a)*q,y,math.sin(a)*q));U.append((i/nk*2,(y-taban)/11));C.append(isik(M.yon(-N_[0],N_[1],N_[2])))
    for j in range(n):
        for i in range(nk):o=j*(nk+1)+i;I+=[o,o+nk+1,o+1,o+1,o+nk+1,o+nk+2]
    ekle('minare',s,V,U,np.array(C),I,cift=1);q=Rk[-1];ta=(1.05,1.,.92);donel(M,s,'camitas',[h-.5,h,h+.35,h+.9,h+1.,h+1.],[q,q*1.28,q*1.42,q*1.42,q*1.42,q*.6],[ta]*5,n=20,uk=2,m=7)
    for i in range(8):a=i/8*6.283;cubuk('duz',s,M(math.cos(a)*q*1.0,h+1.,math.sin(a)*q*1.0),M(math.cos(a)*q*1.0,h+3.3,math.sin(a)*q*1.0),.09,(1.0,.92,.78))
    donel(M,s,'duz',[h+1.,h+3.3],[q*.46,q*.46],[(.66,.46,.34)],n=12);donel(M,s,'cati',[h+3.2,h+3.45,h+3.9,h+4.7,h+5.3,h+5.6],[q*1.3,q*1.34,q*1.15,q*.62,q*.12,.03],[(.62,.70,.72),(.58,.66,.68),(.56,.65,.68),(.55,.64,.67),(.8,.7,.4)],n=16,uk=2,m=4);cubuk('duz',s,M(0,h+5.4,0),M(0,h+6.5,0),.05,(1.1,.86,.36))
    golge_yapi([(M.o[0]+math.cos(a)*r,M.o[2]+math.sin(a)*r) for a in np.arange(0,6.2,.8)],h+3)
def cami(po,yon,h=9.2,mh=23.,cift=True):
    r=po.minimum_rotated_rectangle;k=np.array(r.exterior.coords)[:4];m=k.mean(0);best=max(range(4),key=lambda i:((k[i]+k[(i+1)%4])/2-m)@yon/np.hypot(*((k[i]+k[(i+1)%4])/2-m)));a,b=k[best],k[(best+1)%4];on=(a+b)/2-m;w=float(np.hypot(*(b-a)))/2;l=float(np.hypot(*on));x,z=m;y=float(np.median(zem(k[:,0],k[:,1])));T=Yer(x,y,z,math.atan2(on[0],on[1]));s=sy(x,z);ta=(1.05,1.03,.98)
    kutu(T,s,'sur',-w-.5,w+.5,-3,.35,-l-.5,l+2.2,(1.,1.,1.),6);d=3.6 # kaide, son cemaat yeri derinliği d
    for q in(-1,1):
        dort('camitas',s,T(q*w,.3,-l),T(q*w,.3,l),T(q*w,h,l),T(q*w,h,-l),[(0,0),(2*l/7,0),(2*l/7,h/7),(0,h/7)],ta,T.yon(q,0,0))
        for i in range(4):# iki sıra pencere
            zz=-l+(i+.6)*2*l/4.6
            for y0,hh in((1.2,2.6),(5.2,2.2)):f=q*(w+.04);dort('duz',s,T(f,y0,zz-.62),T(f,y0,zz+.62),T(f,y0+hh*.72,zz+.62),T(f,y0+hh*.72,zz-.62),u4,(.20,.25,.30),T.yon(q,0,0));V=np.array([T(f,y0+hh*.72,zz-.62),T(f,y0+hh*.72,zz+.62),T(f,y0+hh,zz)]);ekle('duz',s,V,[(0,0),(.1,0),(0,.1)],np.array([.20,.25,.30])*np.ones((3,1)),[0,1,2],cift=1)
    dort('camitas',s,T(-w,.3,-l),T(w,.3,-l),T(w,h,-l),T(-w,h,-l),[(0,0),(2*w/7,0),(2*w/7,h/7),(0,h/7)],ta,T.yon(0,0,-1));mw=2.3 if cift else 0;g=(2*w-2*mw)/3
    for q in(-1,1):dort('camitas',s,T(q*w,.3,l),T(q*(w-mw),.3,l),T(q*(w-mw),h,l),T(q*w,h,l),[(0,0),(mw/7,0),(mw/7,h/7),(0,h/7)],ta,T.yon(0,0,1)) if cift else None
    for i in range(3):
        a0=-w+mw+i*g;T2=Yer(*T(0,.3,0),0);T2.r,T2.f=T.r,T.f;kemer(T2,s,a0+.55,a0+g-.55,6.4 if i==1 else 5.9,l,ta,(.16,.14,.13),d,ust=h-.3)
        for e0,e1 in((a0,a0+.55),(a0+g-.55,a0+g)):dort('camitas',s,T(e0,.3,l),T(e1,.3,l),T(e1,h,l),T(e0,h,l),[(e0/7,0),(e1/7,0),(e1/7,h/7),(e0/7,h/7)],ta,T.yon(0,0,1))
        kp=(a0+g/2);dort('duz',s,T(kp-.85,.4,l-d+.1),T(kp+.85,.4,l-d+.1),T(kp+.85,3.2,l-d+.1),T(kp-.85,3.2,l-d+.1),u4,(.42,.27,.17),T.yon(0,0,1),cift=1)
    kutu(T,s,'camitas',-w-.35,w+.35,h,h+.55,-l-.35,l+.35,(1.1,1.07,1.),7);kutu(T,s,'cati',-w+.6,w-.6,h+.55,h+.9,-l+.6,l-.6,(.62,.60,.56),4)
    for zz in(-l*.42,l*.18):donel(Yer(*T(0,0,zz)),s,'cati',[h+.8,h+1.9]+[h+1.9+2.5*math.sin(i/6*1.571) for i in range(1,7)],[2.9,2.9]+[2.9*math.cos(i/6*1.571)+.02 for i in range(1,7)],[(.95,.90,.80)]+[(.60,.68,.70)]*6,n=20,uk=3,m=4)
    if cift:[minare(T,s,q*(w-1.0),l-1.0,mh,1.25,h+.5) for q in(-1,1)]
    else:minare(T,s,w+1.6,l-1.6,mh,1.2,3.)
    DOLU.append((x,z,math.hypot(w,l)+2.5));golge_yapi([tuple(q) for q in k],h)
# ——— haritadaki bütün binalar
YOLB=shapely.union_all([LineString(P[i:i+7]).buffer(float(WD[i:i+7].mean())+1.9) for i in range(0,N-1,5)]);shapely.prepare(YOLB);EVLER=[];say=0;Bn=json.load(open('building.json'))
def ozel(ad):
    for b in Bn:
        if b['names'] and b['names'].get('primary')==ad:return Polygon(noktalar(b['g']))
KATB=[(Polygon(noktalar(b['g'])),int(b['num_floors'] or max(1,round(b['height']/3.2)))) for b in Bn if b['num_floors'] or b['height']];KATA=np.array([[p.centroid.x,p.centroid.y,p.area] for p,_ in KATB]);KATF=np.array([f for _,f in KATB]);KATS=[0,0,0]
def katlar(b,x,z,A):
    """kat sayısı: haritada yazılıysa o; değilse 130 m içindeki benzer büyüklükte, katı bilinen en az üç evin ortancası; o da yoksa None (tahmin aşağıda)"""
    if b['num_floors'] or b['height']:KATS[0]+=1;return int(b['num_floors'] or max(1,round(b['height']/3.2)))
    k=(np.hypot(KATA[:,0]-x,KATA[:,1]-z)<130)&(KATA[:,2]>A*.55)&(KATA[:,2]<A*1.8)
    if k.sum()>2:KATS[1]+=1;return int(np.median(KATF[k]))
    KATS[2]+=1;return None
CAMI={'Yuxarı Gövhər ağa məscidi':((0,-1.),9.4,24.,True),'Aşağı Gövhər ağa məscidi':((0,-1.),8.8,21.,True),'Saatlı Məscidi':((0,-1.),7.2,17.,False)}
for b in Bn:
    ad=(b['names'] or {}).get('primary') if b['names'] else None;po=Polygon(noktalar(b['g'])).buffer(0)
    if po.geom_type!='Polygon':po=max(po.geoms,key=lambda q:q.area)
    if po.is_empty or po.area<14:continue
    ko=np.array(po.exterior.coords);e,i=kenar(ko[:,0],ko[:,1]);en=float(e.min());c=po.centroid;x,z=c.x,c.y
    if en>560:continue
    if ad in CAMI:# yol gerçeğinden geniş: cami yola değiyorsa kıyıya kadar geri çekilir
        y_,h,mh,cf=CAMI[ad]
        for _ in range(60):
            q=np.array(po.minimum_rotated_rectangle.buffer(2.4).exterior.coords);e=kenar(q[:,0],q[:,1])[0]
            if e.min()>1.:break
            j=int(e.argmin());v=np.array([po.centroid.x,po.centroid.y])-q[j];v/=np.hypot(*v);po=shapely.affinity.translate(po,v[0]*.3,v[1]*.3)
        cami(po,np.array(y_),h,mh,cf);say+=1;EVLER.append((x,z));continue
    if ad=='Vagif Mausoleum':VAGIF=(x,z);continue
    if en<2.2:
        po=po.difference(YOLB)
        if po.is_empty:continue
        po=max(po.geoms,key=lambda q:q.area) if po.geom_type!='Polygon' else po
        if po.area<45 or po.area/po.minimum_rotated_rectangle.area<.5 or po.minimum_rotated_rectangle.buffer(.7).intersects(YOLB.buffer(-1.7)):continue
    if en<3.6 and float(kenar(*np.array(po.exterior.coords).T)[0].min())<1.6:# saçak yola sarkmasın
        po=po.difference(YOLB.buffer(1.4));po=max(po.geoms,key=lambda q:q.area) if po.geom_type!='Polygon' else po
        if po.is_empty or po.area<30 or po.minimum_rotated_rectangle.buffer(.7).intersects(YOLB.buffer(-1.6)):continue
    if any(math.hypot(x-a,z-q)<3.5 for a,q,r in DOLU[-400:]):continue
    if len(po.exterior.coords)>14:po=po.simplify(.8)
    A=po.area;koy=z>1000;eski=x>-520 and not koy;f=katlar(b,x,z,A);u=rr(0,1);t=rr(.94,1.07)*np.array((1.,rr(.97,1.01),rr(.93,1.)))
    if A>330 or (f or 0)>=3:kat=min(int(f or (3 if A>420 else 2)),9);tex='ev2'
    elif f:kat=int(f);tex=('ev3' if u<.6 else 'ev1') if kat<2 else 'ev0' if eski and u<.46 else 'ev1' if u<.78 else 'ev2'
    elif koy:kat=1 if A<130 or u<.4 else 2;tex='ev3' if u<.6 else('ev1' if u<.85 or kat<2 else 'ev0')
    elif A<58:kat=1;tex='ev3' if u<.6 else 'ev1'
    else:kat=2;tex=('ev0' if u<.46 else 'ev1' if u<.76 else 'ev3' if u<.86 else 'ev2') if eski else('ev1' if u<.5 else 'ev2' if u<.72 else 'ev0')
    if tex=='ev0' and kat!=2:kat=2
    yapi(po,kat,tex,t,np.array(random.choice(CATI[:5] if eski or koy else CATI))*rr(.9,1.08),uzak=en>200);say+=1;EVLER.append((x,z))
EVA=cKDTree(EVLER);evden=lambda x,z:EVA.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x));print('yapı',say,'katı haritadan',KATS[0],'komşudan',KATS[1],'tahmin',KATS[2])

# ——— kale duvarları ve Gəncə qapısı: yerleri haritadan
GENCE=(-144.,-877.);ACIK=[(-128.,-893.,26.),(-112.,-912.,24.),(-160.,-962.,20.)]# kapının ve ŞUŞA yazısının önünü ağaç kapatmaz
def surduvar(q,h=6.6,k=1.5):
    son=None
    for a,b in zip(q,q[1:]):
        l=float(np.hypot(*(b-a)));n=max(1,int(l/9));t=(b-a)/max(l,.1);nn=np.array([-t[1],t[0]])
        for i in range(n):
            u,v=a+(b-a)*i/n,a+(b-a)*(i+1)/n;m=(u+v)/2
            if float(kenar(*m)[0])<4 or math.dist(m,GENCE)<8:continue
            y0,y1=[float(yer(*w)) if float(kenar(*w)[0])<300 else float(engin(*w)) for w in(u,v)];s=sy(*m);L=l/n
            for o in(-k/2,k/2):A,B_=u+nn*o,v+nn*o;N_=np.array([nn[0],0,nn[1]])*np.sign(o);dort('sur',s,(A[0],y0-2,A[1]),(B_[0],y1-2,B_[1]),(B_[0],y1+h,B_[1]),(A[0],y0+h,A[1]),[(0,0),(L/6,0),(L/6,(h+2)/6),(0,(h+2)/6)],(1.,1.,1.),N_)
            A,B_=u-nn*k/2,v-nn*k/2;E,F_=u+nn*k/2,v+nn*k/2;dort('sur',s,(A[0],y0+h,A[1]),(B_[0],y1+h,B_[1]),(F_[0],y1+h,F_[1]),(E[0],y0+h,E[1]),[(0,0),(L/6,0),(L/6,.2),(0,.2)],(1.04,1.03,1.),(0,1,0))
            for j in range(int(L/2.2)):w=(j+.5)/max(1,int(L/2.2));p=u+(v-u)*w+nn*k*.32;kutu(Yer(p[0],y0+(y1-y0)*w+h,p[1],math.atan2(t[0],t[1])),s,'sur',-.35,.35,0,.95,-.6,.6,(1.,1.,1.),6)
            if (son is None or math.dist(son,u)>34) and math.dist(u,GENCE)>17 and float(kenar(*u)[0])>5.8:burc(u[0],u[1],h+1.4);son=u
def burc(x,z,h,r=3.4):
    y=float(yer(x,z)) if float(kenar(x,z)[0])<300 else float(engin(x,z));T=Yer(x,y,z,0);s=sy(x,z);donel(T,s,'sur',[-3,h-.3,h,h+.9,h+.9],[r*1.12,r,r*1.07,r*1.07,.1],[(1.,1.,1.)]*4,n=16,uk=4,m=6);DOLU.append((x,z,r+1))
INF=json.load(open('infrastructure.json'))
for a in INF:
    if a['class']=='city_wall':
        q=noktalar(a['g']);e,_=kenar(q[:,0],q[:,1])
        if e.min()<900:surduvar(q)
def gence(x,z,ac):
    """Gəncə qapısı: kemerin çevresi satranç ve köknar düzeninde ak ve kara taş, üstünde kör pencereler, yanında üç kademeli burç (tarif: Shusha fortress maddesi)"""
    y=min(float(engin(x+a,z+b)) for a,b in((0,0),(3,-3),(-3,3)));T=Yer(x,y,z,ac);s=sy(x,z);c1=(1.02,1.,.97);AK=(1.0,.97,.90);KARA=(.24,.23,.24);EN=6.6;H=11.6;r0=2.1;d0=3.1;D0=2.4;TAS=(.98,.94,.86)
    def ic(X,Y,p=0.):return abs(X)<r0+p and Y<d0+math.sqrt(max(0,(r0+p)**2-X*X))
    kutu(T,s,'sur',-EN,-r0,-4,d0,-D0,D0,c1,6);kutu(T,s,'sur',r0,EN,-4,d0,-D0,D0,c1,6);n=12;K_=[(math.cos(math.pi*i/n)*r0,d0+math.sin(math.pi*i/n)*r0) for i in range(n+1)]
    for q in(-1,1):# kemerin üstü: önde ve arkada yüz, içeride tonoz
        N_=T.yon(0,0,q)
        for (a,b),(c,d) in zip(K_,K_[1:]):dort('sur',s,T(a,b,q*D0),T(c,d,q*D0),T(c,H,q*D0),T(a,H,q*D0),[(a/6,b/6),(c/6,d/6),(c/6,H/6),(a/6,H/6)],c1,N_)
        for w in(-1,1):dort('sur',s,T(w*r0,d0,q*D0),T(w*EN,d0,q*D0),T(w*EN,H,q*D0),T(w*r0,H,q*D0),[(w*r0/6,d0/6),(w*EN/6,d0/6),(w*EN/6,H/6),(w*r0/6,H/6)],c1,N_);dort('sur',s,T(w*EN,d0,-D0),T(w*EN,d0,D0),T(w*EN,H,D0),T(w*EN,H,-D0),[(0,0),(.8,0),(.8,1.4),(0,1.4)],c1,T.yon(w,0,0))
        u=q*(D0+.05)
        # satranç: kemerin iki yanı ve üstü
        b=.575
        for i in range(16):
            for j in range(15):
                X,Y=-4.6+i*b,j*b
                if ic(X+b/2,Y+b/2,.72):continue
                dort('duz',s,T(X,Y,u),T(X+b,Y,u),T(X+b,Y+b,u),T(X,Y+b,u),u4,np.array(AK if (i+j)%2 else KARA)*rr(.93,1.06),N_)
        # kemer taşları: bir ak bir kara
        m=17;R1=r0+.78;u2=q*(D0+.10)
        for i in range(m):
            a,b_=math.pi*i/m,math.pi*(i+1)/m;f=lambda t,R:T(math.cos(t)*R,d0+math.sin(t)*R,u2);dort('duz',s,f(a,r0),f(a,R1),f(b_,R1),f(b_,r0),u4,AK if i%2 else KARA,N_)
        for w in(-1,1):
            for k in range(5):dort('duz',s,T(w*r0,k*.62,u2),T(w*R1,k*.62,u2),T(w*R1,k*.62+.62,u2),T(w*r0,k*.62+.62,u2),u4,AK if k%2 else KARA,N_)
        # köknar kuşağı: ters V dizisi
        for i in range(16):
            X=-4.6+i*.575
            for k in range(3):
                Y=8.72+k*.32;e=.2875;dort('duz',s,T(X,Y,u),T(X+e,Y+.28,u),T(X+e,Y+.60,u),T(X,Y+.32,u),u4,AK if k%2 else KARA,N_);dort('duz',s,T(X+e,Y+.28,u),T(X+2*e,Y,u),T(X+2*e,Y+.32,u),T(X+e,Y+.60,u),u4,AK if k%2 else KARA,N_)
        kutu(T,s,'camitas',-4.9,4.9,8.55,8.75,min(q*D0,q*(D0+.2)),max(q*D0,q*(D0+.2)),TAS,7);[kutu(T,s,'camitas',w*4.75-.16,w*4.75+.16,-.5,10.2,min(q*D0,q*(D0+.18)),max(q*D0,q*(D0+.18)),TAS,7) for w in(-1,1)]
        for X in(-3.1,0,3.1):# kör pencereler
            dort('duz',s,T(X-.42,9.95,u2),T(X+.42,9.95,u2),T(X+.42,10.75,u2),T(X-.42,10.75,u2),u4,(.20,.19,.19),N_)
            for i in range(5):
                a,b_=math.pi*i/5,math.pi*(i+1)/5;dort('duz',s,T(X,10.75,u2),T(X+math.cos(a)*.42,10.75+math.sin(a)*.42,u2),T(X+math.cos(b_)*.42,10.75+math.sin(b_)*.42,u2),T(X,10.75,u2),u4,(.20,.19,.19),N_)
    for (a,b),(c,d) in zip(K_,K_[1:]):dort('sur',s,T(a,b,-D0),T(a,b,D0),T(c,d,D0),T(c,d,-D0),[(0,0),(.8,0),(.8,.1),(0,.1)],(.60,.58,.55),T.yon(-(a+c)/2,-((b+d)/2-d0),0))
    dort('sur',s,T(-EN,H,-D0),T(EN,H,-D0),T(EN,H,D0),T(-EN,H,D0),[(0,0),(2,0),(2,.8),(0,.8)],c1,(0,1,0))
    for i in range(6):kutu(T,s,'sur',-6.3+i*2.3,-5.2+i*2.3,H,H+1.,D0-.75,D0,c1,6)
    dort('sokak',s,T(-r0,.12,-D0-3),T(r0,.12,-D0-3),T(r0,.12,D0+3),T(-r0,.12,D0+3),[(0,0),(.4,0),(.4,.8),(0,.8)],(1.,1.,1.),(0,1,0))
    # üç kademeli burç ve sade burç
    M=Yer(*T(-11.,0,.6),ac);donel(M,s,'sur',[-5,5.2,5.5,5.9,5.9,10.4,10.7,11.1,11.1,14.6,15.,15.8,15.8],[5.3,4.9,5.1,5.1,4.6,4.4,4.6,4.6,4.1,3.9,4.2,4.2,.1],[c1]*12,n=20,uk=5,m=6)
    for h_,R in((3.2,4.96),(8.,4.53),(12.6,4.03)):
        for a in np.arange(.2,2.95,.55):n_=T.yon(math.cos(a),0,math.sin(a));o=M(math.cos(a)*(R+.03),h_,math.sin(a)*(R+.03));t=T.yon(-math.sin(a),0,math.cos(a))*.16;dort('duz',s,o-t,o+t,o+t+[0,1.1,0],o-t+[0,1.1,0],u4,(.15,.14,.14),n_,cift=1)
    M=Yer(*T(10.4,0,.4),ac);donel(M,s,'sur',[-5,7.6,8.,8.8,8.8],[4.6,4.1,4.4,4.4,.1],[c1]*4,n=18,uk=5,m=6);DOLU.extend([(x,z,8.),(*T(-11,0,0)[[0,2]],6.),(*T(10.4,0,0)[[0,2]],5.5)])
gence(*GENCE,2.38)
# ——— Vaqif türbesi, bayrak direği, çan kulesi yüksekliğindeki yapılar, telefon kulesi
def vaqif(x,z):
    y=float(zem(x,z));T=Yer(x,y,z,.5);s=sy(x,z);w=(1.12,1.10,1.05);kutu(T,s,'camitas',-7,7,-2,.8,-7,7,w,7);kutu(T,s,'camitas',-4.4,4.4,.8,17,-4.4,4.4,w,7)
    for ac in range(4):
        R_=Yer(*T.o,.5+ac*1.5708)
        for q in(-2.9,-1.,1.,2.9):kutu(R_,s,'camitas',q-.28,q+.28,.8,17.8,4.3,4.9,w,7)
        for q in(-1.95,0,1.95):dort('duz',s,R_(q-.55,2.,4.45),R_(q+.55,2.,4.45),R_(q+.55,14.5,4.45),R_(q-.55,14.5,4.45),u4,(.30,.34,.38),R_.yon(0,0,1));V=np.array([R_(q-.55,14.5,4.45),R_(q+.55,14.5,4.45),R_(q,15.7,4.45)]);ekle('duz',s,V,[(0,0),(.1,0),(0,.1)],np.array([.30,.34,.38])*np.ones((3,1)),[0,1,2],cift=1)
    kutu(T,s,'camitas',-5.1,5.1,17,18.4,-5.1,5.1,w,7);DOLU.append((x,z,9));golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-5,-5),(5,-5),(5,5),(-5,5))],18)
vaqif(*VAGIF)
def bayrakdiregi(x,z,h,en):
    y=float(yer(x,z));T=Yer(x,y,z,0);s=sy(x,z);donel(T,s,'camitas',[-1,.6,.6],[7,7,.1],[(1.05,1.03,.98)]*2,n=20,uk=6,m=7);donel(T,s,'duz',[.5,h],[.5,.22],[(.86,.88,.9)],n=10);n=9;b=en*.55
    for i in range(n):
        f=lambda k:T(.3+en*k/n,h-1-.9*(k/n)**2,math.sin(k*.95)*.9*k/n*1.6);p,r=f(i),f(i+1);dort('bayrak',s,p-[0,b,0],r-[0,b,0],r,p,[(i/n,0),((i+1)/n,0),((i+1)/n,1),(i/n,1)],(1.04+.12*math.cos(i*.95),)*3,(0,.6,1),cift=1)
    DOLU.append((x,z,8))
bayrakdiregi(-744.,92.,46.,17.)
def kule(x,z,h):# kırmızı beyaz kafes verici kulesi
    y=float(yer(x,z)) if float(kenar(x,z)[0])<300 else float(engin(x,z));T=Yer(x,y-1,z,.4);s=sy(x,z);n=9
    for i in range(n):
        a,b=i/n,(i+1)/n;r0,r1=4.2*(1-a)**1.3+.5,4.2*(1-b)**1.3+.5;c=(1.0,.20,.15) if i%2==0 else(1.1,1.1,1.1)
        for k in range(4):
            f=lambda k,r,u:T(math.cos(k*1.5708)*r,h*u,math.sin(k*1.5708)*r);cubuk('duz',s,f(k,r0,a),f(k,r1,b),.16,c);cubuk('duz',s,f(k,r0,a),f(k+1,r1,b),.08,c);cubuk('duz',s,f(k+1,r0,a),f(k,r1,b),.08,c)
    cubuk('duz',s,T(0,h,0),T(0,h+9,0),.12,(1.1,1.1,1.1));[kutu(T,s,'duz',-1.1,1.1,h*u,h*u+1.4,-1.1,1.1,(.95,.96,.98),9) for u in(.62,.78,.9)];DOLU.append((x,z,6))
for a in INF:
    if a['class']=='communication_tower':
        x,z=noktalar(a['g'])[0]
        if float(kenar(x,z)[0])<1300:kule(x,z,58.)

def kafes(x,z,h,ac):
    y=float(engin(x,z))-.5;T=Yer(x,y,z,ac);s=sy(x,z);c=(.55,.58,.62);b=2.6
    for a in(-1,1):
        for q in(-1,1):cubuk('duz',s,T(a*b,0,q*b),T(a*.5,h,q*.5),.11,c)
    for i in range(5):
        u,v=i/5,(i+1)/5;r0,r1=b+(.5-b)*u,b+(.5-b)*v
        for A,B in(((-r0,-r0),(r1,-r1)),((r0,-r0),(r1,r1)),((r0,r0),(-r1,r1)),((-r0,r0),(-r1,-r1))):cubuk('duz',s,T(A[0],h*u,A[1]),T(B[0],h*v,B[1]),.06,c)
    for i in(.78,.88,.98):cubuk('duz',s,T(-4.2,h*i,0),T(4.2,h*i,0),.12,c)
    DOLU.append((x,z,4));return[T(q,h*i-1.2,0) for i in(.78,.88,.98) for q in(-4,4)]
for a in INF:
    if a.get('class')!='power_line' or a['g']['type']!='LineString':continue
    q=noktalar(a['g']);son=None
    for i,(x,z) in enumerate(q):
        e=float(kenar(x,z)[0])
        if e>1100 or e<6:son=None;continue
        t=q[min(i+1,len(q)-1)]-q[max(i-1,0)];u=kafes(x,z,26,math.atan2(t[0],t[1]))
        if son:
            for A,B in zip(son,u):
                for j in range(8):f=lambda w:A*(1-w)+B*w-np.array([0,4*w*(1-w)*5,0]);p,r=f(j/8),f((j+1)/8);dort('duz',sy(p[0],p[2]),p,r,r+[0,.08,0],p+[0,.08,0],u4,(.2,.2,.22),(0,1,0),cift=1)
        son=u

# ——— Əhmədbəyli-Füzuli-Şuşa yolunun köprüleri: gerçek yeri ve uzunluğu haritadan, ayaklar vadiye iner
KOPRU=0;ANA=[]
for sg_ in json.load(open('segment.json')):
    if sg_['subtype']!='road' or sg_['class']!='trunk':continue
    q=noktalar(sg_['g']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];al=lambda u:np.array([np.interp(u*d[-1],d,q[:,0]),np.interp(u*d[-1],d,q[:,1])]);tun=[f['between'] for f in(sg_['road_flags'] or []) if 'is_tunnel' in f['values']];kop=[f['between'] for f in(sg_['road_flags'] or []) if 'is_bridge' in f['values']]
    for u0,u1 in kop:
        n=max(2,int((u1-u0)*d[-1]/8));K=np.array([al(u) for u in np.linspace(u0,u1,n+1)]);e,_=kenar(K[:,0],K[:,1])
        if e.min()>1500:continue
        KOPRU+=1;h0,h1=[float(dm(*al(u))) for u in(u0-.002,u1+.002)];h=np.linspace(h0,h1,n+1)+1.;t=np.gradient(K,axis=0);t/=np.hypot(*t.T)[:,None];nn=np.c_[-t[:,1],t[:,0]];w=6.2;BT=(.84,.83,.80)
        for i in range(n):
            s=sy(*K[i]);A=[(K[j]+nn[j]*q_*w,h[j]) for j,q_ in((i,-1),(i,1),(i+1,1),(i+1,-1))];A=[np.array([p[0],y,p[1]]) for p,y in A];k_=dict(uz=1,kose=9100000+int(K[i][0]//400)*50+int(K[i][1]//400));dort('duz',s,*A,u4,(.36,.36,.37),(0,1,0),**k_);dort('duz',s,*[p-[0,2.4,0] for p in A],u4,np.array(BT)*.55,(0,-1,0),**k_)
            for (p,r),q_ in(((A[0],A[3]),-1),((A[1],A[2]),1)):dort('duz',s,p-[0,2.4,0],r-[0,2.4,0],r+[0,1.,0],p+[0,1.,0],u4,BT,(nn[i][0]*q_,0,nn[i][1]*q_),cift=1,**k_)
            if i%5==2:
                x,z=K[i];y=float(dm(x,z))-3
                if h[i]-y>7 and float(kenar(x,z)[0])>3:
                    for q_ in(-3.4,3.4):kutu(Yer(x+nn[i][0]*q_,y,z+nn[i][1]*q_,math.atan2(t[i][0],t[i][1])),s,'duz',-1.,1.,0,h[i]-y-2.4,-.9,.9,BT,9,**k_)
    if q[:,0].size:ANA.append((q,d,tun+kop))
print('köprü',KOPRU)
# yan yollar ve sokaklar: gerçek yerlerinde, araziye serilmiş şerit
def yanyol():# çizim uretim/sokak.py'de; araziyle aynı boya gerektiği için zemin kurulduktan sonra çağrılır
    def doku(sinif,K):kent=(K[:,0]>-520)&(K[:,1]<700)&(evden(K[:,0],K[:,1])<60);return['iz' if sinif=='track' or(K[i,1]>1000 and sinif in('service','residential')) else 'sokak' if kent[i] else 'yanyol' for i in range(len(K))]
    def kenarlik(k,V,uv,n):V=np.array(V);U=V[:,[0,2]]/9.;dort('cim',k,*V,U-np.floor(U.mean(0)/8)*8,boya(np.array([n]*4,float),V[:,0],V[:,2])/isik(np.array([n]*4,float)),n)
    return yukle('sokak','..','sokak.py').ser({**globals(),'kenarlik':kenarlik},doku)
# ——— insanlar, atlar, çadırlar, park etmiş araçlar
GIYSI=[(.90,.20,.16),(.18,.40,.78),(1.1,1.08,1.02),(1.0,.66,.16),(.22,.56,.38),(.56,.26,.54),(.18,.19,.24),(.86,.80,.66)]

INSAN=[];PARK=[]
def insan(x,y,z,aci):
    """haritaya çizilmez: yeri dosyaya yazılır, oyunda yürüyen, el sallayan, arabadan kaçan kişi olur (src/canli.js)"""
    INSAN.append((float(x),float(z),aci))
def araba(x,z,aci):
    """park etmiş araç: gölgesi haritaya pişer, aracın kendisi oyunda gerçek araç modeliyle çizilir"""
    y=float(zem(x,z));PARK.append([round(float(v),2) for v in(x,y,z,aci)]);T=Yer(x,y,z,aci);DOLU.append((x,z,2.3));golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-.9,-2.1),(.9,-2.1),(.9,2.1),(-.9,2.1))],1.2)
def yasam():
    """her kişi için: yer, bakış, yol boyunca geri ve ileri boş kaldırım, arkasındaki boşluk ve o çizginin yola göre yüksekliği. Bütün eşyalar konduktan sonra çalışır"""
    O=[]
    for x,z,aci in INSAN:
        i=int(kenar(x,z)[1]);q=float(yan(x,z,i));f=(x-P[i,0])*TX[i]+(z-P[i,1])*TZ[i];s=float(SS[i]+f);e=float(kenar(x,z)[0]);y=float(zem(x,z))
        YAK=[d_ for d_ in DOLU if abs(d_[0]-x)<34+d_[2] and abs(d_[1]-z)<34+d_[2]]
        def yol(e_,s_,m=.32):
            a,b,_=yanda(s_,q,e_)
            if any(math.hypot(a-X,b-Q)<=r+m for X,Q,r in YAK) or float(kenar(a,b)[0])<=.5:return None
            return a,b,float(zem(a,b))
        L=[]
        for yo in(-1,1):
            k=0;o=y;D=[]
            while k<14 and -ON+20<s+yo*2*(k+1)<SON-20:
                v=yol(e,s+yo*2*(k+1));m=yol(e,s+yo*(2*k+1))
                if v is None or m is None or abs(v[2]-o)>.42:break
                D.append(v[2]-float(at(s+yo*2*(k+1))[1]));o=v[2];k+=1
            L.append(D)
        g=0.
        while g<2.2:
            v=yol(e+g+.4,s,.3)
            if v is None or abs(v[2]-y)>.12+.3*(g+.4) or kentte(i) and e+g>2.3:break
            g+=.4
        O.append([round(x,2),round(y,2),round(z,2),round(float(aci)%6.2832,2),2*len(L[0]),2*len(L[1]),round(g,1),2]+[round(v,2) for v in(*L[0][::-1],y-float(at(s)[1]),*L[1])])
    print('yaşayan insan',len(O),'yürüyebilen',sum(a[4]+a[5]>9 for a in O),'park etmiş araç',len(PARK));return O
def at_(x,z,aci,binici=0,otla=0):
    """Qarabağ atı: altın kızılı donlu, koyu yeleli"""
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=sy(x,z);c=np.array(random.choice([(.80,.47,.20),(.74,.40,.16),(.86,.54,.26),(.52,.29,.15),(.30,.19,.13)]));ko=c*.42;k=dict(kucuk=0);kure(T,s,'duz',(0,1.18,0),(.30,.34,.78),c,10,7,**k);kure(T,s,'duz',(0,1.24,-.55),(.31,.34,.38),c,9,6,**k);kure(T,s,'duz',(0,1.22,.52),(.28,.36,.36),c,9,6,**k)
    b0=T(0,1.32,.68);b1=T(0,.72,1.35) if otla else T(0,2.0,1.12);bas=T(0,.30,1.62) if otla else T(0,1.92,1.52);cubuk('duz',s,b0,b1,.17,c,**k);cubuk('duz',s,(b0+b1)/2+T.yon(0,.02,-.0),b1,.14,c,**k);cubuk('duz',s,b1,bas,.105,c*.96,**k);up=T.yon(0,.17,-.08);dort('duz',s,b0+up*.4,b1+up*.3,b1+up*1.25,b0+up*1.4,u4,ko,T.yon(1,0,0),cift=1,**k)
    for q in(-1,1):cubuk('duz',s,b1+T.yon(q*.07,.08,-.02),b1+T.yon(q*.09,.25,-.02),.03,c,**k)
    for q in(-1,1):
        for zz,e_ in((.58,.06*q),(-.62,-.08*q)):m=T(q*.17,.62,zz+e_);cubuk('duz',s,T(q*.17,1.12,zz),m,.095,c,**k);cubuk('duz',s,m,T(q*.17,.04,zz-e_*.6),.055,ko if rr(0,1)<.7 else(.9,.88,.84),**k)
    cubuk('duz',s,T(0,1.36,-.86),T(0,.62,-1.14),.085,ko,**k)
    if binici:
        g=random.choice(GIYSI);kutu(T,s,'duz',-.24,.24,1.5,1.58,-.28,.28,(.5,.1,.1),9);kutu(T,s,'duz',-.2,.2,1.56,2.2,-.14,.14,g,9);kure(T,s,'duz',(0,2.38,0),(.13,.15,.14),(1.,.76,.62),6,5);donel(T,s,'duz',[2.42,2.62,2.66],[.17,.15,.02],[(.16,.13,.12)]*2,n=8)
        for q in(-1,1):cubuk('duz',s,T(q*.2,1.6,.04),T(q*.36,.95,.14),.085,(.16,.17,.22));cubuk('duz',s,T(q*.24,2.1,.02),T(q*.12,1.72,.42),.055,g)
    DOLU.append((x,z,1.8));golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-.3,-1),(.3,-1),(.3,1),(-.3,1))],1.4)
def cadir(x,z,aci,w=2.6):
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=sy(x,z);b=(1.12,1.11,1.07);h=2.5;t=T(0,h+1.9,0);q=[T(a*w,h,c*w) for a,c in((-1,-1),(1,-1),(1,1),(-1,1))]
    for i in range(4):A,B_=q[i],q[(i+1)%4];m=(A+B_)/2-T(0,h,0);V=np.array([A,B_,t]);n=m/np.linalg.norm(m)+[0,.9,0];I=[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])@n>0 else[2,1,0];ekle('duz',s,V,[(0,0),(.1,0),(0,.1)],isik([n]*3)*np.array(b),I,cift=1);dort('duz',s,A-[0,.4,0],B_-[0,.4,0],B_,A,u4,random.choice(((.86,.16,.16),(.10,.50,.62),(.16,.52,.30))),n*[1,0,1],cift=1);cubuk('duz',s,[A[0],y-.3,A[2]],A,.05,(.8,.82,.84))
    kutu(T,s,'duz',-w+.4,w-.4,.72,.8,-.5,.5,(.94,.92,.88),9,kucuk=1);DOLU.append((x,z,w+.8));golge_yapi([tuple(p[[0,2]]) for p in q],h+.8)
CELIK=(.62,.66,.70)
def fener(s,q,e=1.15):# eski şehir feneri
    x,z,a=yanda(s,q,e)
    if not bos(x,z,.1):return
    y=float(zem(x,z));T=Yer(x,y,z,a);k=s+ON;d=(.10,.11,.12);donel(T,k,'duz',[-.2,.35,.5,3.7],[.17,.15,.07,.05],[d]*3,n=8);cubuk('duz',k,T(0,3.6,0),T(-q*.75,3.8,0),.035,d);L_=T(-q*.75,0,0);M=Yer(L_[0],y,L_[2],a);donel(M,k,'duz',[3.15,3.2,3.65,3.7,3.95],[.10,.13,.2,.26,.02],[d,(1.25,1.18,.92),d,d],n=8);DOLU.append((x,z,.3))
# ——— şehir: kaldırımda fener, park etmiş araç, insan, bahçe duvarı
for a_,b_ in KENTLER:
    for i,s in enumerate(np.arange(a_+10,b_-20,27.)):fener(float(s),1 if i%2 else -1)
for a_,b_ in KENTLER:
    for q in(-1,1):
        s=a_+30.
        while s<b_-40:
            x,z,a=yanda(s,q,2.2)
            if rr(0,1)<.34 and bos(x,z,2.4) and abs(kv(s))<1/50:araba(x,z,a+(0 if q>0 else math.pi)+rr(-.03,.03));s+=rr(6,9)
            s+=rr(5,12)
n=0
for s in np.concatenate([np.arange(a,b,2.6) for a,b in KENTLER]):
    for q in(-1,1):
        if rr(0,1)<(.34 if DOSEME[0]<s<DOSEME[1] else .16):
            x,z,h=yanda(float(s),q,rr(1.,2.6))
            if bos(x,z,.45):insan(x,float(zem(x,z)),z,h+rr(-3,3));n+=1
print('şehirde insan',n)
def duvarcik(s0,s1,q,e,h,tex='sur',c=(1.,1.,1.)):
    S=np.arange(s0,s1+.1,2.);x,_,z,*_=at(S,q*(W(S)+e));y=zem(x,z);xb,_,zb,*_=at(S,q*(W(S)+e+.45));u=(S-s0)/6
    for i in range(len(S)-1):
        p=lambda X,Q,j,hh:(X[j],y[j]+hh,Q[j]);n_=np.array([x[i]-xb[i],0,z[i]-zb[i]]);k=S[i]+ON
        for X,Q,nn in((x,z,n_),(xb,zb,-n_)):dort(tex,k,p(X,Q,i,-.6),p(X,Q,i+1,-.6),p(X,Q,i+1,h),p(X,Q,i,h),[(u[i],0),(u[i+1],0),(u[i+1],(h+.6)/6),(u[i],(h+.6)/6)],np.array(c),nn)
        dort('camitas',k,p(x,z,i,h),p(x,z,i+1,h),p(xb,zb,i+1,h),p(xb,zb,i,h),[(u[i],0),(u[i+1],0),(u[i+1],.1),(u[i],.1)],np.array(c)*1.05,(0,1,0))
YANYOLN=np.concatenate([noktalar(s_['g']) for s_ in json.load(open('segment.json')) if s_['subtype']=='road' and s_['class'] in YANGEN]);YA=cKDTree(YANYOLN)
for a_,b_ in KENTLER:
    for q in(-1,1):# evlerin arasını kapatan taş bahçe duvarı; yan sokak ağızları açık kalır
        S=np.arange(a_+(4 if a_>999 else 40),b_-40,4.);dl=[]
        for s in S:
            x,z,_=yanda(float(s)+2,q,3.4);dl.append(bos(x,z,.4) and abs(kv(s))<1/16)
        i=0
        while i<len(S):
            if not dl[i]:i+=1;continue
            j=i
            while j+1<len(S) and dl[j+1] and j-i<7:j+=1
            x,z,_=yanda(float(S[i]+S[j])/2+2,q,6.)
            if not any(sokakta(*yanda(float(v_),q,3.3)[:2],.5) for v_ in np.arange(S[i],S[j]+4.1,1.5)):duvarcik(float(S[i]),float(S[j])+4,q,3.2,rr(1.2,2.1),c=np.array((1.,1.,1.))*rr(.9,1.05))
            i=j+1
# ——— köy çiti, yol kenarı taş duvar: Daşaltı
for s0,s1,q in((8680,8750,1),(8570,8660,-1),(8480,8520,1),(8210,8300,-1),(8200,8270,1)):duvarcik(s0,s1,q,2.6,1.05)
# ——— ŞUŞA yazısı: şehrin girişinde taş kaide üstünde beyaz harfler
def yazi_susa(s,q,e,boy=4.6,kal=.9,bak=46.):
    """gerçek yazı tipinin çizgilerinden kabartma harfler, taş kaidenin üstünde, başlangıçtan gelene dönük"""
    from fontTools.ttLib import TTFont
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    F=TTFont('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf');GS=F.getGlyphSet();CM=F.getBestCmap();BU_=1493;ol=boy/BU_;har=[];ilk=0.
    for h in 'ŞUŞA':
        g=GS[CM[ord(h)]];p=DecomposingRecordingPen(GS);g.draw(p);R=[];o=None
        for op,a in p.value:
            if op=='moveTo':R.append([a[0]]);o=a[0]
            elif op=='lineTo':R[-1].append(a[0]);o=a[0]
            elif op=='qCurveTo':
                a=list(a);N_=[(a[m],((a[m][0]+a[m+1][0])/2,(a[m][1]+a[m+1][1])/2) if m<len(a)-2 else a[-1]) for m in range(len(a)-1)]
                for c,e_ in N_:R[-1]+=[((1-t)**2*o[0]+2*t*(1-t)*c[0]+t*t*e_[0],(1-t)**2*o[1]+2*t*(1-t)*c[1]+t*t*e_[1]) for t in(.34,.67,1.)];o=e_
        po=None
        for r in R:r=Polygon(r).buffer(0);po=r if po is None else po.symmetric_difference(r)
        har.append(shapely.affinity.affine_transform(po,[ol,0,0,ol,ilk*ol,0]));ilk+=g.width+90
    en=ilk*ol;x,z,a=yanda(s,q,e);v=at(s-bak);T=Yer(x,0,z,math.atan2(float(v[0])-x,float(v[2])-z));T.o[1]=max(float(zem(*T(o,0,0)[[0,2]])) for o in np.linspace(-en/2,en/2,9));k=s+ON;kutu(T,k,'sur',-en/2-.5,en/2+.5,-6,.9,-.9,.9,(1.,1.,1.),6)
    alt=min(p.bounds[1] for p in har);tb=.9-alt
    for p in har:
        for g in(p.geoms if hasattr(p,'geoms') else[p]):
            for t in uclu(g):
                for yz,n in((kal/2,1),(-kal/2,-1)):V=np.array([T(en/2-a_,tb+b_,yz) for a_,b_ in t]);nn=T.yon(0,0,n);ekle('duz',k,V,[(0,0),(.1,0),(0,.1)],isik([nn]*3)*np.array((1.62,1.64,1.66)),[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])@nn>0 else[2,1,0])
            for h_ in[g.exterior,*g.interiors]:
                c=np.array(orient(Polygon(h_),1.).exterior.coords);sg_=1 if h_ is g.exterior else -1
                for(a_,b_),(c_,d_) in zip(c,c[1:]):
                    l=math.hypot(c_-a_,d_-b_)
                    if l>.01:dort('duz',k,T(en/2-a_,tb+b_,-kal/2),T(en/2-c_,tb+d_,-kal/2),T(en/2-c_,tb+d_,kal/2),T(en/2-a_,tb+b_,kal/2),u4,(.92,.93,.95),T.yon(-(d_-b_)/l*sg_,-(c_-a_)/l*sg_,0))
    for o in np.arange(-en/2,en/2+.1,2.4):p=T(float(o),0,0);DOLU.append((float(p[0]),float(p[2]),1.6))
# ——— Cıdır düzü: otlakta Qarabağ atları, atlılar, çadırlar
for s,q,e,b,o in[(2010,1,16,0,1),(2060,1,26,0,0),(2120,1,12,1,0),(2126,1,16,1,0),(2210,1,20,0,1),(2290,1,13,0,1),(2335,1,22,0,0),(2400,1,15,0,1),(2470,1,12,1,0),(2476,1,15.5,1,0),(2560,1,18,0,1),(2620,1,26,0,0),(2690,1,15,0,1),(2800,1,13,1,0),(2806,1,16.5,1,0),(2814,1,13.5,1,0),(2930,1,24,0,1),(3010,1,14,0,0),(3110,1,19,0,1),(3220,1,15,0,1)]:
    x,z,a=yanda(float(s),q,e)
    if float(kenar(x,z)[0])>6 and bos(x,z,2):at_(x,z,a+(rr(-.25,.25) if b else rr(0,6.28)),b,o)
for s in np.arange(2700,2790,9.5):
    x,z,a=yanda(float(s),1,7.5);bos(x,z,2) and cadir(x,z,a)
# çövkən: Qarabağ atlarıyla oynanan at oyunu, düzlüğün ortasında iki takım
for s,e in((2560,30),(2568,36),(2577,27),(2586,40),(2592,31),(2601,37),(2611,28),(2618,43)):
    x,z,a=yanda(float(s),1,float(e));bos(x,z,2) and at_(x,z,a+rr(0,6.28),1,0)
for s in(2150,2163,2171,2390,2399,2412,2880,2893,3050,3061,3074):
    x,z,a=yanda(float(s),1,rr(17,40));bos(x,z,2) and at_(x,z,rr(0,6.28),0,rr(0,1)<.6)
def bayrak(s,q,e,c=None):
    x,z,a=yanda(s,q,e);y=float(zem(x,z));T=Yer(x,y,z,a);k=s+ON;cubuk('duz',k,T(0,-.6,0),T(0,5.2,0),.05,CELIK)
    for i in range(3):p=[T(.05*q+math.sin(j*1.3)*.08,h_,-j*.62) for j,h_ in((i,3.9),(i+1,3.9),(i+1,5.1),(i,5.1))];dort('bayrak' if c is None else 'duz',k,*p,[(i/3,0),((i+1)/3,0),((i+1)/3,1),(i/3,1)] if c is None else u4,np.array(c or (1,1,1))*(1+.12*math.sin(i*1.3)),T.yon(1,0,0),cift=1)
for a,b in((8,88),(2690,2800),(BITIS-150,BITIS+90)):
    for i,s in enumerate(np.arange(a,b,11)):
        for q in(-1,1):(q>0 or not otmu(a)) and not(q>0 and a==8 and s<58) and bayrak(float(s),q,1.9,None if i%3==0 else GIYSI[(i+(q>0)*3)%5])
for a,b,q in((6,90,1),(6,86,-1),(BITIS-100,BITIS+60,1),(BITIS-60,BITIS+40,-1),(500,560,1),(770,840,-1),(1150,1210,1),(2690,2800,1),(3560,3610,-1)):
    for s in np.arange(a,b,1.1):
        if rr(0,1)<.66:
            x,z,h=yanda(float(s),q,rr(1.,2.7) if kentmi(s) else rr(2.2,5.0))
            if bos(x,z,.45):insan(x,float(zem(x,z)),z,h+(1.57 if q>0 else -1.57)+rr(-.4,.4))

def kapi(s,v0,v1,renk):
    w=float(W(s));x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));k=s+ON
    for e in(-1,1):
        a=e*(w+1.5)
        for o in(-.5,.5):cubuk('duz',k,T(a+o,-1,-.5),T(a+o,9.6,-.5),.09,CELIK);cubuk('duz',k,T(a+o,-1,.5),T(a+o,9.6,.5),.09,CELIK)
        for i in range(8):cubuk('duz',k,T(a-.5,i*1.2,-.5 if i%2 else .5),T(a+.5,i*1.2+1.2,-.5 if i%2 else .5),.05,CELIK)
    kutu(T,k,'duz',-w-2.2,w+2.2,6.9,9.5,-.35,.35,renk,9,alt=True)
    for q in(-1,1):dort('levha',k,T(q*2.3*2,7.05,q*.4),T(-q*2.3*2,7.05,q*.4),T(-q*2.3*2,9.35,q*.4),T(q*2.3*2,9.35,q*.4),[(v0,v1),(v0+.49,v1),(v0+.49,v1+.1175),(v0,v1+.1175)],(1.2,1.2,1.2),T.yon(0,0,q))
    for j in range(2):
        for i in range(22):a,b=-w+2*w*i/22,-w+2*w*(i+1)/22;dort('duz',k,T(a,.035,j-1),T(b,.035,j-1),T(b,.035,j),T(a,.035,j),u4,(.78,.8,.84) if (i+j)%2 else(.16,.17,.2),(0,1,0),dek=1)
kapi(0,.505,.5025,(.40,.24,.12));kapi(BITIS,.005,.8775,(.08,.36,.44))

yazi_susa(40.,1,12.)
def levha(s,q,i,e=3.1,w=3.4):
    x,z,a=yanda(s,q,e);y=float(zem(x,z));T=Yer(x,y,z,a+q*.12);k=s+ON;u,v=i%2*.5,1-(i//2+1)*.125
    for o in(-w*.33,w*.33):cubuk('duz',k,T(o,-.6,.06),T(o,2.9,.06),.06,CELIK)
    p=[T(w/2,1.5,0),T(-w/2,1.5,0),T(-w/2,1.5+w/2,0),T(w/2,1.5+w/2,0)];dort('levha',k,*p,[(u+.496,v+.002),(u+.004,v+.002),(u+.004,v+.123),(u+.496,v+.123)],(1.1,1.1,1.1),T.yon(0,0,-1));dort('duz',k,*[r+T.yon(0,0,.03) for r in p],u4,(.4,.42,.45),T.yon(0,0,1));DOLU.append((x,z,1.5))

for s,q,i in((16,-1,7),(470,1,8),(610,-1,14),(775,1,10),(1240,-1,13),(1328,-1,15),(1705,-1,9),(2050,1,12),(1870,-1,11),(1640,1,1),(730,-1,5),(1990,-1,3),(5060,1,3),(5250,1,6),(5700,-1,2),(6350,1,6),(7120,1,3),(7780,-1,2),(8380,1,6),(8800,-1,0),(9200,1,0)):levha(s,q,i)
for s in np.arange(-100,SON-10,9.):# viraj okları
    k=kv(s+6)
    if abs(k)<.0165 or otmu(s) or(kentmi(s) and abs(k)<.03):continue
    q=-1 if k>0 else 1;x,z,a=yanda(s,q,2.0)
    if sokakta(x,z,.9):continue
    y=float(zem(x,z));T=Yer(x,y,z,a+q*.35);yn=-1 if k>0 else 1;p=[T(.75*yn,1.0,0),T(-.75*yn,1.0,0),T(-.75*yn,2.4,0),T(.75*yn,2.4,0)];dort('ok',s+ON,*p,[(0,0),(1,0),(1,1),(0,1)],(1.15,1.12,1.05),T.yon(0,0,-1),cift=1);cubuk('duz',s+ON,T(0,-.7,.08),T(0,2.4,.08),.06,CELIK,kucuk=1)
# ——— korkuluk: yolun dışı uçurumsa çelik bariyer; yığın orada alçaktır
KORK={};ucur=lambda s,q:float(yer(*yanda(s,q,20)[:2]))-float(np.interp(s,SS,Y))
for q in(-1,1):
    t=np.array([ucur(s,q)<-3.0 and not otmu(s) and not kentmi(s) for s in SS[::4]]);t=(gf(t.astype(float),4)>.42)|(np.array([any(k==q and a-26<s<b+26 and not otmu(s) for a,b,k,_ in UCR) for s in SS[::4]]));t&=UCG[q][::4]<.02;KORK[q]=np.interp(SS,SS[::4],gf(t.astype(float),1.2));i=0;S4=SS[::4]
    while i<len(S4):
        if not t[i]:i+=1;continue
        j=i
        while j+1<len(S4) and t[j+1] and j-i<16:j+=1
        if j>i:
            Q=np.arange(S4[i],S4[j]+.1,4.);w=W(Q)
            for ya,yb,f,nn in((.52,.68,.30,(1,-.5)),(.68,.84,.38,(1,.5)),(.84,.92,.30,(.4,1))):
                g=f if ya<.8 else .38;xa=at(Q,q*(w+(.38 if ya>.6 else .30)));xb=at(Q,q*(w+(.30 if ya>.6 else .38)));V=np.stack([np.c_[xa[0],xa[1]+ya,xa[2]],np.c_[xb[0],xb[1]+yb,xb[2]]],1);n_=np.c_[xa[4]*nn[0]*q,xa[3]*0+nn[1],-xa[3]*nn[0]*q];C=np.repeat(isik(n_)[:,None]*np.array((.82,.86,.9)),2,1);I=[]
                for k in range(len(Q)-1):o=k*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
                ekle('duz',Q[0]+ON,V,np.tile([(0,0),(0,.1)],(len(Q),1)),C,I,cift=1)
            for s in Q:x,z,a=yanda(float(s),q,.48);kutu(Yer(x,float(at(s)[1]),z,a),Q[0]+ON,'duz',-.07,.07,-.8,.9,-.07,.07,(.6,.63,.66),9,kucuk=1)
        i=j+1 if j>i else i+1
print('korkuluk m',int(sum(KORK[q].sum()*2 for q in KORK)))

# kenar direkleri: beyaz, siyah şeritli, kırmızı kedigözlü
for s in np.concatenate([np.arange(-240,96,26.),np.arange(KENTLER[1][1]+6,SON-10,26.)]):
    for q in(-1,1):
        x,z,a=yanda(float(s),q,.75);y=float(zem(x,z));T=Yer(x,y,z,a)
        if not bos(x,z,0) or float(np.interp(s,SS,UCG[q]))>.2 or KORK[q][int((s+ON)/2)]>.3:continue
        kutu(T,s+ON,'duz',-.06,.06,-.3,.98,-.03,.09,(1.1,1.1,1.08),9,kucuk=1);kutu(T,s+ON,'duz',-.065,.065,.66,.84,-.035,.095,(.12,.12,.13),9,kucuk=1);dort('duz',s+ON,T(-.04,.70,-.04),T(.04,.70,-.04),T(.04,.80,-.04),T(-.04,.80,-.04),u4,(1.5,.2,.12),T.yon(0,0,-1),kucuk=1)
# otlakta yolun kıyısını taş öbekleri belli eder (uçurumda yalnız bu taşlar var)
def kaya(x,y,z,r,s,**k):
    T=Yer(x,y,z,rr(0,6.28));t=rr(0,9);g=rr(.80,1.12);kure(T,s,'tas0',(0,r*.2,0),(r,r*.8,r*.86),lambda a,b,c:np.array((1.0,.97,.90))*g*(1+.20*math.sin(a*5+t)+.15*math.sin(c*7+t*2))*(1.05+.30*max(0,b)),7,5,**k)
for s in np.arange(OTLAK[0]+20,OTLAK[1]-10,13.):
    for q in(-1,1):
        x,z,_a=yanda(float(s),q,rr(.5,.8));kaya(x,float(zem(x,z))-.1,z,rr(.22,.42),s+ON,kucuk=1)
# ——— orman, çalı, kaya
AG=[]
def ucda(x,z,m):e,i=kenar(x,z);return float(e)<m and float(ucw(i,yan(x,z,i)))>.05
DUZ=Polygon([(330,250),(760,250),(800,430),(700,640),(640,800),(480,960),(260,1010),(-200,1010),(-200,560),(330,470)]);shapely.prepare(DUZ)
def ormanlik(x,z):
    """0-1: orası orman mı. Dere yatakları, dik yamaçlar ve karşıdaki Topxana ormanı sık; düzlük ve şehir açık"""
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));m=nz2(x/210+3,z/210)*.62+nz2(x/62,z/62+5)*.38;k=dm(x,z);t=np.clip(egim(x,z,20.)*1.1,0,.62);v=m+t*.55-np.clip((k-60)/500,-.12,.3)+.16*sm(900,1300,x);v=v-1.2*shapely.contains_xy(DUZ,x,z)-np.clip(1.1-evden(x,z)/70,0,1);return sm(.46,.60,v)
AGT=[('agac',(1.,1.,1.)),('agac',(1.12,1.04,.84)),('agac3',(1.,1.,1.)),('agac3',(.90,.96,.92)),('agac2',(1.,1.,1.)),('agac2',(.94,1.,.90))]
def dik(x,z,h,ara=3.0,tex=None,en=None,**k):
    if any(math.hypot(x-a,z-b)<c for a,b,c in ACIK) or float(kenar(x,z)[0])<(3.2 if h<5 else 4.6) or ucda(x,z,15) or not bos(x,z,2) or any(abs(x-a)<ara and abs(z-b)<ara for a,b in AG[-400:]):return
    AG.append((x,z));t,c=random.choice(AGT) if tex is None else(tex,(1.,1.,1.));agac(t,x,z,h,h*(en or rr(.82,1.02)),c=c,**k)
for s in np.arange(-240,SON,3.6):
    if kentmi(s,15):continue
    for q in(-1,1):
        X=[yanda(s+rr(0,4),q,4.8+rr(0,1)**1.4*105)[:2] for _ in range(4)];o=ormanlik(*np.array(X).T)
        for (x,z),m in zip(X,o):
            if rr(0,1)<m*.62+(.004 if otmu(s) else .015):dik(x,z,rr(6.5,12.5))
for x,z in EVLER:# bahçe ağaçları
    for _ in range(4):
        X,Q=x+rr(-17,17),z+rr(-17,17)
        if rr(0,1)<.62 and float(kenar(X,Q)[0])<230 and evden(X,Q)>7:dik(X,Q,rr(4.5,9.5),tex='kavak' if rr(0,1)<.16 else None,en=.34 if 0 else None)
for i,s in enumerate(np.concatenate([np.arange(1010,1400,17.),np.arange(4180,5350,17.)])):# şehrin batı yolunda iki yanda kavak dizisi
    for q in(-1,1):x,z,_a=yanda(float(s),q,5.6);dik(x,z,rr(8,11),tex='kavak',en=.9)
nk=0
for _ in range(6500):
    i=random.randrange(N);x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),4.8+rr(0,1)**1.7*120);e=float(kenar(x,z)[0]);m=float(nz2(np.array(x/60),np.array(z/60)))+min(.3,float(egim(x,z))*.35)
    if e<4.6 or m<.66 or not bos(x,z,1.5) or ucda(x,z,9) or kentmi(SS[i]):continue
    nk+=1;kaya(x,float(yer(x,z))-.1,z,rr(.4,1.4)*(1.7 if e>25 else 1.),sy(x,z),kucuk=0 if e>14 else 1)
    if nk>850:break

def sira(tex,s0,s1,q,e,h,vs=None,ad=3.,c=1.):
    n=max(1,int((s1-s0)/ad));S=np.linspace(s0,s1,n+1);x,_,z,*_=at(S,q*(W(S)+e));y=zem(x,z)-.1;hh=h*(1+.25*np.sin(S*.7+e));V=np.stack([np.c_[x,y,z],np.c_[x,y+hh,z]],1);u=(S-s0)/(vs or h);U=np.stack([np.c_[u,u*0+.004],np.c_[u,u*0+.99]],1);C=np.stack([np.full(n+1,.85*c),np.full(n+1,1.1*c)],1)[...,None]*np.array((1,1,1.02));I=[]
    for i in range(n):
        if float(kenar(x[i],z[i])[0])>2.2 and not ucda(x[i],z[i],15) and bos(float(x[i]),float(z[i]),1):o=i*2;I+=[o,o+2,o+3,o,o+3,o+1]
    if I:ekle(tex,(s0+s1)/2+ON,V,U,C,I,cift=1,al=1,kucuk=1)

for q in(-1,1):
    for s in np.arange(-240,SON-20,12.):
        if kentmi(s,5):continue
        kir=otmu(s,60)
        for _ in range(7 if kir else 4):
            o=s+rr(0,12);sira('cicek',o,o+rr(2.,4.5),q,rr(1.1,9.) if kir else rr(1.6,9.5),rr(.35,.85),2.1,ad=2.,c=rr(.85,1.05))
        for _ in range(3):
            x,z,_a=yanda(s+rr(0,12),q,rr(3.2,34));o=float(ormanlik(x,z))
            if rr(0,1)<.2+.5*o and not kir and not ucda(x,z,15) and bos(x,z,1.2):agac('cali',x,z,rr(1.3,3.),rr(2.,4.2),c=rr(.85,1.1),gol=0,kucuk=1)
print('ağaç',len(AG),'kaya',nk)
# ——— rampalar: sıkışmış toprak, kenarı turuncu kütük

for r in H0['ramps']:
    n=10;g=lambda u:r['h']*u*u*(1.55-.55*u);k=r['s']+r['l']/2+ON
    def q(u,d,yy):x,y,z,*_=[float(v) for v in at(r['s']+u*r['l']*.9999,r['d']+d)];return np.array([x,y+yy,z])
    for i in range(n):
        a,b=i/n,(i+1)/n;w=r['w'];dort('toprak',k,q(a,-w,g(a)+.02),q(a,w,g(a)+.02),q(b,w,g(b)+.02),q(b,-w,g(b)+.02),[(0,a*r['l']/9),(w/4.5,a*r['l']/9),(w/4.5,b*r['l']/9),(0,b*r['l']/9)],(1.05,1.02,.98),(0,1,-.12),cift=1)
        for e in(-1,1):dort('toprak',k,q(a,e*w,g(a)),q(b,e*w,g(b)),q(b,e*(w+.5),-.15),q(a,e*(w+.5),-.15),[(a*2,0),(b*2,0),(b*2,.2),(a*2,.2)],(.86,.82,.76),q(a,e*w,0)-q(a,0,0)+[0,.5,0],cift=1);dort('duz',k,q(a,e*w,g(a)+.05),q(a,e*(w-.26),g(a)+.05),q(b,e*(w-.26),g(b)+.05),q(b,e*w,g(b)+.05),u4,(1.35,.42,.08) if i%2 else(1.1,1.12,1.15),(0,1,0),cift=1,dek=1)
    dort('toprak',k,q(1,-r['w'],-.1),q(1,r['w'],-.1),q(1,r['w'],g(1)),q(1,-r['w'],g(1)),[(0,0),(1,0),(1,.25),(0,.25)],(.7,.64,.56),None,cift=1)
    for e in(-1,1):x_=q(1,e*(r['w']+.3),0);cubuk('duz',k,x_,x_+[0,r['h']+1.5,0],.06,(1.3,.36,.08))

# ——— zemin
GM=gf(np.asarray(gim).astype('f4')/255,1.3)
# dağın kendi gölgesi: güneşe doğru yürünür
GD=24.;gx=np.arange(x0-700,x0+GW+701,GD);gz_=np.arange(z0-700,z0+GH+701,GD);GX,GZ_=np.meshgrid(gx,gz_);GY=dm(GX,GZ_);HD=math.hypot(GN[0],GN[2]);EL=GN[1]/HD;DG=np.zeros_like(GY)
for u in np.arange(30.,900.,24.):
    X=(GX+GN[0]/HD*u-gx[0])/GD;Q=(GZ_+GN[2]/HD*u-gz_[0])/GD;DG=np.maximum(DG,np.clip((map_coordinates(GY,[Q,X],order=1,mode='nearest')-GY-u*EL-3)/14.,0,1))
def daggolge(x,z):return map_coordinates(DG,[(np.asarray(z,float)-gz_[0])/GD,(np.asarray(x,float)-gx[0])/GD],order=1,mode='constant')
def norm(x,z,h=4.):return np.stack([(yer(x-h,z)-yer(x+h,z))/(2*h),np.ones(np.shape(x)),(yer(x,z-h)-yer(x,z+h))/(2*h)],-1)
def ton(x,z):n=nz2(x/41,z/41)*.6+nz2(x/14+5,z/14)*.4-.5;return 1+n[...,None]*np.array([.26,.20,.12])
def boya(n,x,z):g=np.maximum(golge(x,z),daggolge(x,z)*.92);return isik(n)*ton(x,z)*(1-g[...,None]*np.array([.50,.45,.36]))
serit_=shapely.union_all([LineString(P[i:i+7]).buffer(float(WD[i:i+7].mean())+8.4) for i in range(0,N-1,5)]);YOLT=serit_
for i,q in((0,-1),(N-1,1)):# yolun iki ucunun ötesinde yol şeridi yok: arazi orada açık kalmasın
    t=np.array([TX[i],TZ[i]])*q;n_=np.array([-t[1],t[0]]);YOLT=YOLT.difference(Polygon([P[i]+n_*24,P[i]+t*24+n_*24,P[i]+t*24-n_*24,P[i]-n_*24]))
shapely.prepare(YOLT)
KARO=dict(cim=9.,cayir=9.,yamac=27.,orman=60.,kayalik=46.,avlu=9.)
def tur(n,x,z,yakin=1):
    """o parçanın dokusu: dik yer kayalık, yarı dik otlu taş, kalanı orman, çayır, bahçe"""
    t=DIKS[hucre(x,z)]
    if t>1:return 'kayalik'
    if t>0:return 'yamac'
    if shapely.contains_xy(DUZ,x,z):return 'cayir'
    if float(ormanlik(x,z))>.5 and not(yakin and float(kenar(x,z)[0])<26):return 'orman'
    return 'avlu' if float(evden(np.array(x),np.array(z)))<26 else 'cim'
def uvle(tex,V,n):
    m=KARO[tex]
    if tex=='kayalik':U=np.c_[(V[:,2] if EKS[hucre(float(V[:,0].mean()),float(V[:,2].mean()))] else V[:,0])/m,V[:,1]/m]
    else:U=np.c_[V[:,0]/m,V[:,2]/m]
    return U-np.floor(U.mean(0)/8)*8 if tex!='kayalik' else U-np.round(U.mean(0))
def cogunluk(A,n=2):
    A=A.copy()
    for _ in range(n):
        k=max(A.max()+1,1);S=np.stack([gf((A==c).astype(float),.85,mode='nearest')+(A==c)*.02 for c in range(k)]);A=S.argmax(0)
    return A
GY,GX=np.gradient(YG,GZ);GSX,GSZ=gf(GX,.9),gf(GY,.9);GHX,GHZ=(lambda f:(f(GX)[:-1,:-1]+f(GX)[1:,1:]+f(GX)[:-1,1:]+f(GX)[1:,:-1],f(GY)[:-1,:-1]+f(GY)[1:,1:]+f(GY)[:-1,1:]+f(GY)[1:,:-1]))(lambda a:a/4)
_t=np.hypot(GHX,GHZ);_ts=np.hypot(GSX,GSZ);_ts=(_ts[:-1,:-1]+_ts[1:,1:]+_ts[:-1,1:]+_ts[1:,:-1])/4;_xc,_zc=XX[:-1,:-1]+GZ/2,ZZ[:-1,:-1]+GZ/2;_v=.45*_t+.55*_ts+.22*(nz2(_xc/37,_zc/37)-.5)
DIKS=cogunluk((_v>.52).astype(int)+(_v>.84));EKS=cogunluk((np.abs(gf(GX,1.6))>np.abs(gf(GY,1.6))).astype(int)[:-1,:-1],3)
def hucre(x,z):return min(max(int((z-z0)/GZ),0),nz-1),min(max(int((x-x0)/GZ),0),nx-1)
def yuzey(V2,I):
    V2=np.asarray(V2,float);x,z=V2[:,0],V2[:,1];y=yer(x,z);n=norm(x,z);V=np.c_[x,y,z];g=np.cross(V[I[1]]-V[I[0]],V[I[2]]-V[I[0]]);g=g/np.linalg.norm(g);tex=tur(g if g[1]>0 else -g,float(x.mean()),float(z.mean()));ekle(tex,sy(x.mean(),z.mean()),V,uvle(tex,V,g),boya(n,x,z)*RENK_[tex],I)
RENK_=dict(cim=np.array((1.,1.,1.)),cayir=np.array((1.02,1.,.96)),yamac=np.array((1.,1.,.98)),orman=np.array((1.18,1.16,1.05)),kayalik=np.array((1.12,1.10,1.06)),avlu=np.array((1.,.99,.96)))

yanyol()
say=0;EM=EG<215
for j in range(nz):
    for i in range(nx):
        if not EM[j:j+2,i:i+2].any():continue
        a,b=x0+i*GZ,z0+j*GZ;e=float(EG[j:j+2,i:i+2].min())
        if e>24:yuzey([(a,b),(a,b+GZ),(a+GZ,b+GZ)],[0,1,2]);yuzey([(a,b),(a+GZ,b+GZ),(a+GZ,b)],[0,1,2]);say+=2;continue
        g=box(a,b,a+GZ,b+GZ).difference(YOLT)
        if g.area<.02:continue
        for pl in(g.geoms if hasattr(g,'geoms') else[g]):
            if pl.geom_type!='Polygon' or pl.area<.02:continue
            for v in uclu(pl):cr=(v[1,0]-v[0,0])*(v[2,1]-v[0,1])-(v[1,1]-v[0,1])*(v[2,0]-v[0,0]);yuzey(v,[0,1,2] if cr<0 else[0,2,1]);say+=1
print('zemin üçgen',say)
def serit(tex,S,D,yf,U,vs,renk,dek=0,bicim=None,nf=None,kaya=None):# kaya: dik inen parçalar bu dokuyla, düşey kaplanır
    S=np.asarray(S,float);bol=[0]
    for i in range(1,len(S)):
        if S[i]-S[bol[-1]]>=118 or i==len(S)-1:bol.append(i)
    for a,b in zip(bol,bol[1:]):
        Q=S[a:b+1];d=np.array([D(s) for s in Q]);m=d.shape[1];x,y,z,tx,tz=at(np.repeat(Q[:,None],m,1),d);y=yf(x,y,z,d,Q);de,dr=bicim(Q,d) if bicim else(0.,1.);y=y+de;V=np.stack([x,y,z],-1)
        # ışık yüzeyin kendi eğiminden
        gs=np.gradient(V,axis=0) if len(Q)>1 else np.zeros_like(V);gd_=np.gradient(V,axis=1);nn=np.cross(gd_,gs);nn=nn*np.sign(nn[...,1:2]+1e-9);C=boya(nn,x,z)*np.array(renk);C=C*(dr[...,None] if bicim else 1.);u=np.broadcast_to(np.asarray(U,float),d.shape) if not callable(U) else U(x,z)[0];v=np.repeat((Q/vs-math.floor(Q[0]/vs))[:,None],m,1) if not callable(U) else U(x,z)[1];I=[];J=[];nu=nn/np.maximum(np.linalg.norm(nn,axis=-1,keepdims=True),1e-9);dk=(nu[:-1,:-1,1]+nu[1:,:-1,1]+nu[:-1,1:,1]+nu[1:,1:,1])/4<.80
        for i in range(len(Q)-1):
            for k in range(m-1):o=i*m+k;(J if kaya and dk[i,k] else I).extend([o,o+1,o+m,o+1,o+m+1,o+m])
        if I:ekle(tex,Q[0]+ON+.1,V,np.stack([u,v],-1),C,I,dek=dek)
        if J:km,kr=kaya[1:];ekle(kaya[0],Q[0]+ON+.1,V,np.stack([np.repeat((Q/km-math.floor(Q[0]/km))[:,None],m,1),(y-y.mean())/km+.5],-1),C/np.array(renk)*np.array(kr),J)
def adimlar(a,b):# kıvrım ve tümsekte sık, düzde seyrek kesit
    o=[a];s=a
    while s<b-.01:
        tum=any(abs(s+2-c)<l/2+3 for c,l,h in H0['kabart']);s=min(b,s+(2. if tum or abs(kv(s))>1/70 or abs(kv(s+4))>1/70 else 4.));o.append(s)
    return o

K7=np.linspace(-1,1,7);boy=26.
for tex,a,b in(('yol',-ON,DOSEME[0]),('sokak',*DOSEME),('yol',DOSEME[1],OTLAK[0]),('iz',*OTLAK),('yol',OTLAK[1],SON)):serit(tex,adimlar(float(a),float(b)),lambda s:K7*(float(W(s))+(.3 if tex!='iz' else 1.2)),lambda x,y,z,d,S:y-(0 if tex!='iz' else np.maximum(0,np.abs(d)-W(S)[:,None])*.03),(K7+1)/2,boy,(1.,1.,1.))
KE=[.0,.12,.9,1.6,2.6,4.2,7.2,10.8]
for q in(-1,1):
    of=[q*e for e in(KE if q>0 else KE[::-1])]
    for tex,a,b,kal in(('cim',-ON,KENTLER[0][0]+4,0),('zemin',*KENTLER[0],1),('cayir',KENTLER[0][1]-4,KENTLER[1][0]+4,0),('zemin',*KENTLER[1],1),('cim',KENTLER[1][1]-4,SON,0)):
        def yf(x,y,z,d,S,q=q,kal=kal):e=np.abs(d)-W(S)[:,None];u=np.interp(S,SS,UCG[q])[:,None];k=sm(0,9,e)*(1-u)+sm(1,8,e)*u;return (y-np.interp(S,SS,UCD_[q])[:,None]*np.maximum(0,e-1)*u)*(1-k)+yer(x,z)*k-.05-np.where(e>10,.35,0)+(.17*sm(.01,.11,e) if kal else 0)
        m_=4. if kal else 9.;serit(tex,adimlar(float(a),float(b)),lambda s,of=of,q=q:[q*float(W(s))+o for o in of],yf,lambda x,z,m_=m_:(x/m_-np.round(x.mean()/m_),z/m_-np.round(z.mean()/m_)),9,(1.02,1.02,1.) if not kal else(.98,.97,.94),kaya=None if kal else('kayalik',46.,(1.12,1.10,1.06)))
# uçurumun yola bakan yüzü kaya: çimen şeridinin altına iner
# yolun iki ucu: taş yığını ve bariyer
for s in(-ON+1.,SON-1.):
    x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz))
    for i in range(-5,6):kaya(*T(i*2.1,-.2,rr(-.4,.4)),rr(1.1,1.6),s+ON)
# ——— Daşaltı deresi: yola yakın kısmı
for a in json.load(open('water.json')):
    if a['class'] not in('river','stream') or a['g']['type']!='LineString':continue
    q=noktalar(a['g']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
    if d[-1]<8:continue
    t=np.arange(0,d[-1],7.);K_=np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])];e=kenar(K_[:,0],K_[:,1])[0]
    if e.min()>700:continue
    T_=np.gradient(K_,axis=0);T_/=np.maximum(np.hypot(*T_.T),1e-6)[:,None];w=3.2 if a['class']=='river' else .9;nn=np.c_[-T_[:,1],T_[:,0]]*w;L_,R_=K_-nn,K_+nn;g=lambda V:np.where(kenar(V[:,0],V[:,1])[0]<200,yer(V[:,0],V[:,1]),engin(V[:,0],V[:,1]));y=np.maximum(np.maximum(g(K_),g(L_)),g(R_))+.12
    gL,gR=g(L_),g(R_)
    for i in range(len(t)-1):
        if min(e[i],e[i+1])<200 and(abs(y[i+1]-y[i])>2. or max(y[j]-min(gL[j],gR[j]) for j in(i,i+1))>.55):continue# dik ya da yan yatan yerde su şeridi arazinin içinden parça parça çıkar
        if 2<min(e[i],e[i+1])<700:v0,v1=t[i]/12%1,t[i]/12%1+7/12;dort('dere',sy(*K_[i]),(L_[i,0],y[i],L_[i,1]),(R_[i,0],y[i],R_[i,1]),(R_[i+1,0],y[i+1],R_[i+1,1]),(L_[i+1,0],y[i+1],L_[i+1,1]),[(0,v0),(1,v0),(1,v1),(0,v1)],(.66,.80,.82),(0,1,0),**(dict(uz=1,kose=9300000+int(K_[i,0]//700)*50+int(K_[i,1]//700)) if e[i]>200 else {}))
# ——— uzaklar: karşı yamaçlar, Topxana ormanı, Qarabağ sıradağları
MX,MZ=(P[:,0].min()+P[:,0].max())/2,(P[:,1].min()+P[:,1].max())/2
def uzak(h,ic,dis,R,cok,ink):
    xs=np.arange(MX-R,MX+R+h,h);zs=np.arange(MZ-R,MZ+R+h*.5,h);X,Q=np.meshgrid(xs,zs);e,_=kenar(X,Q);Yy=engin(X,Q) if h<100 else dm(X,Q);a,b=np.gradient(Yy,h);n=np.stack([-b,np.ones_like(a),-a],-1);t=np.hypot(b,a);C=np.minimum(boya(n,X,Q) if h<30 else isik(n)*ton(X/4,Q/4)*(1-daggolge(X,Q)[...,None]*np.array([.46,.41,.33])),1.4);orm=ormanlik(X,Q);ev=evden(X,Q);duz=shapely.contains_xy(DUZ,X,Q);tn=t+.22*(nz2(X/37,Q/37)-.5);hh=defaultdict(list);kk=.84 if h<100 else .62;_o=lambda A:(A[:-1,:-1]+A[1:,1:]+A[:-1,1:]+A[1:,:-1])/4;_v=.45*_o(t)+.55*_o(np.hypot(gf(a,.9),gf(b,.9)))+.22*(_o(nz2(X/37,Q/37))-.5);DK=cogunluk((_v>.52).astype(int)+(_v>kk));OR=cogunluk((_o(orm)>.42).astype(int));EK=cogunluk((np.abs(gf(b,1.6))>np.abs(gf(a,1.6))).astype(int)[:-1,:-1],3)
    for j in range(len(zs)-1):
        for i in range(len(xs)-1):
            E=e[j:j+2,i:i+2]
            if E.max()<ic or E.min()>dis:continue
            for tr_ in(((j,i),(j+1,i),(j+1,i+1)),((j,i),(j+1,i+1),(j,i+1))):
                ix_=tuple(np.array(tr_).T);tm=float(tn[ix_].max()*.5+tn[ix_].mean()*.5);tex='kayalik' if DK[j,i]>1 else 'yamac' if DK[j,i]>0 else 'cayir' if duz[ix_].all() else 'orman' if OR[j,i] else 'avlu' if ev[ix_].min()<26 else 'cim';eks=int(EK[j,i]) if tex=='kayalik' else 0
                hh[(int((X[j,i]+20000)//cok)*97+int((Q[j,i]+20000)//cok)+int(h)*70000,tex,eks)].append(tr_)
    dus=ink*(1-sm(ic+h*.7,ic+h*2.2,e));bk=1. if h<30 else 1.6 if h<200 else 4.
    for (ks,tex,eks),Lq in hh.items():
        ix={};V=[];U=[];Cc=[];I=[];m=KARO[tex]*bk*(1 if h<30 or tex in('kayalik','orman','yamac') else 3)
        for q in Lq:
            f=[]
            for a_ in q:
                if a_ not in ix:ix[a_]=len(V);V.append((X[a_],Yy[a_]-dus[a_],Q[a_]));U.append(((Q[a_] if eks else X[a_])/m,Yy[a_]/m) if tex=='kayalik' else(X[a_]/m,Q[a_]/m));Cc.append(C[a_]*RENK_[tex])
                f.append(ix[a_])
            I+=f
        U=np.array(U);U-=np.round((U.max(0)+U.min(0))/2);ekle(tex,0,V,U,np.array(Cc),I,uz=1,kose=ks)
uzak(24.,190,940,3300,480,2.5);uzak(96.,860,3700,6200,1900,12.);uzak(384.,3400,99999,9000,6000,50.)
n=0
for _ in range(5200):# uzak orman kıyısı ve tek ağaçlar
    i=random.randrange(N);x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),rr(110,620));e=float(kenar(x,z)[0])
    if e<100 or float(ormanlik(x,z))<.35 or evden(np.array(x),np.array(z))<14:continue
    n+=1;h=rr(8,14);t,c=random.choice(AGT);agac(t,x,z,h,h*rr(.95,1.2),c=np.array(c)*.92,y=(float(engin(x,z)) if e>200 else float(yer(x,z)))-.8,gol=0,uz=1)
    if n>=2600:break
m_=0
for _ in range(60000):
    i=random.randrange(N);x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),rr(60,560));t=float(egim(x,z))
    if not .52<t<1.02 or shapely.contains_xy(DUZ,x,z):continue
    e=float(kenar(x,z)[0])
    if e<55 or evden(np.array(x),np.array(z))<14:continue
    m_+=1;h=rr(3.5,8.5);tx_,c=random.choice(AGT);agac(tx_,x,z,h,h*rr(1.,1.25),c=np.array(c)*.95,y=(float(engin(x,z)) if e>200 else float(yer(x,z)))-.9,gol=0,uz=1)
    if m_>=2200:break
print('uzak ağaç',n,'kaya dibi',m_)
# ——— dokular ve paket
jp=Z.jpg;J=lambda im,q=82,r=1:(jp(im,q),None,r);AL=lambda t,r=0:(jp(t[0],82),jp(t[1],80)[0],r)
def eskiden(f,ad=None,i=None):H,b=Z.eski(KOK+'public/v/h/'+f);t=H['tex'][i] if ad is None else next(t for t in H['tex'] if t['ad']==ad);return((b(t['d']),(t['w'],t['h'])),b(t['a']) if t['a'] else None,1)
cm=np.asarray(CD.cim(512,.12)).astype(float)
av=np.asarray(CD.toprak(512,512)).astype(float);mk=np.clip(D.nz(512,512,26)*.6+D.nz(512,512,5)*.3+.55,0,1);av=Image.fromarray(np.clip(cm*mk[...,None]+av*(1-mk[...,None]),0,255).astype('uint8'))
yy_=D.yol(512);DOKU=dict(duz=eskiden('p1.bin',i=0),ok=eskiden('p1.bin',i=13),zemin=eskiden('p5.bin','zemin'),bayrak=eskiden('p5.bin','bayrak'),dere=eskiden('p4.bin','dere'),kayalik=J(D.kayalik(),84),tas0=J(D.kayalik().crop((200,200,456,456)),82),yamac=J(D.yamac(),82),orman=J(D.orman(),82),cayir=J(D.cayir(),82),cim=J(Image.fromarray(np.clip(cm,0,255).astype('uint8')),82),avlu=J(av,80),yol=J(D.yol(),88),yanyol=J(yy_,80),sokak=J(D.sokak(),86),iz=J(D.iz(CD),84),toprak=J(Image.fromarray(np.clip(CD.toprak(512,512),0,255).astype('uint8')),80),sur=J(D.sur(),82),camitas=J(D.camitas(),82),cati=J(D.kiremit(),84),minare=J(D.minare(),88),ev0=J(D.cephe(0),84),ev1=J(D.cephe(1),82),ev2=J(D.cephe(2),82),ev3=J(D.cephe(3),82),levha=J(D.levhalar(),86),agac=AL(D.agac()),agac2=AL(D.agac((92,104,46),.31,.46,tohum=5)),agac3=AL(D.agac((70,92,44),.43,.38,tohum=9)),kavak=AL(D.kavak()),cali=AL(D.cali()),cicek=AL(D.cicek(),1))
from io import BytesIO
H1,b1=Z.eski(KOK+'public/v/h/p1.bin');gk=np.asarray(Image.open(BytesIO(b1(H1['tex'][-1]['d']))).convert('RGB')).astype(float);sa=H1['sun'];ac=(math.atan2(GN[2],GN[0])-math.atan2(sa[2],sa[0]))/6.283185;gk=np.roll(gk,int(round(ac*gk.shape[1])),axis=1)
sis=[.68,.78,.87];h_=np.linspace(1,0,gk.shape[0])[:,None,None];uf=np.clip((h_-.06)/.22,0,1);gk=np.array(sis)*255*(1-uf)**2.2+gk*(1-(1-uf)**2.2)# ufuk sisin rengine erir
va=[]
for i,o in enumerate(H0['solids']):
    if o['k']=='koni':continue
    x,y,z,tx,tz=[float(v) for v in at(o['s'],o['d'])];va.append([i,round(x,2),round(y,2),round(z,2),round(math.atan2(tx,tz)+(rr(-.4,.4) if o['k']=='saman' else rr(0,6)),2)])
H4,b4=Z.eski(KOK+'public/v/h/p4.bin');vr_=[(np.frombuffer(b4(H4[k]['v']),'<f4'),np.frombuffer(b4(H4[k]['i']),'<u2'),b4(H4[k]['d'])) for k in('vr','vt')]# saman balyası ve taş Çiftlik pistinden
Z.paketle(KOK+'public/v/h/p7.bin',DOKU,dict(ad='susa',sis=sis,sisK=.00017,sisU=.00011,uzak=14500,deniz=None,lamps=[],reds=[],smoke=[],varil=va,insan=yasam(),park=PARK,isik=H4.get('isik')),(jp(Image.fromarray(np.clip(gk,0,255).astype('uint8')),86)[0],(2048,512)),*vr_)
