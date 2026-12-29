# Erzurum kar pistini kurar. Boş veri klasöründe (hat.py'nin başındaki adımlardan sonra, KUTU=41.12,39.74,41.30,39.86 ile building, KUTU=41.08,39.68,41.48,39.94 ile infrastructure):
#   node uretim/erzurum/veri.mjs > /tmp/erzurum.json && python3 uretim/erzurum/kur.py
import json,math,random,os,sys,time,numpy as np,shapely
from collections import defaultdict
from shapely.geometry import Polygon,LineString,box,MultiPoint
from shapely.geometry.polygon import orient
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf
from PIL import Image,ImageDraw
BU=os.path.dirname(os.path.realpath(__file__));sys.path.insert(1,os.path.join(BU,'..','ciftlik'))
import cizer as Z,importlib.util as iu
from hat import dem,xy
D=iu.module_from_spec(sp:=iu.spec_from_file_location('kardoku',os.path.join(BU,'doku.py')));sp.loader.exec_module(D);CD=iu.module_from_spec(sp:=iu.spec_from_file_location('ciftdoku',os.path.join(BU,'..','ciftlik','doku.py')));sp.loader.exec_module(CD)
from cizer import ekle,dort,kutu,cubuk,donel,kure,Yer,GN,QI
def isik(n):# kış ışığı: güneş ılık, gölge mavi
    n=np.asarray(n,float);n=n/np.maximum(1e-9,np.linalg.norm(n,axis=-1,keepdims=True));d=np.maximum(0,n@GN)[...,None];return np.array([.47,.55,.69])*(.82+.18*n[...,1:2])+d*np.array([.76,.69,.56])
Z.isik=isik
KOK=os.path.join(BU,'..','..','');H0=json.load(open('/tmp/erzurum.json'));random.seed(25);rng=np.random.default_rng(25);rr=random.uniform
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
# ——— yol: açık bir çizgi. s=-ON tepedeki uç, BITIS yarışın bittiği yer. Oyunun kapalı hattındaki dönüş parçası burada yok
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
dm=lambda x,z:dem(x,z)-2300
def engin(x,z):# yoldan uzak arazi: uydu yüksekliği, üstüne rüzgârın yığdığı kar ve kaya sırtları
    return dm(x,z)+(nz2(x/55+3,z/55)-.5)*3.2+(nz2(x/19,z/19+7)-.5)*1.1
def yukseklik(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));q=np.c_[x.ravel(),z.ravel()];o=np.empty(len(q))
    for a in range(0,len(q),3000):
        p=q[a:a+3000];d2=((p[:,None]-YP[None])**2).sum(2);w=1/(d2+16)**2.6;o[a:a+3000]=(w@YY)/w.sum(1)
    e,_=kenar(x,z);k=sm(5,46,e);return(o.reshape(x.shape)-.3)*(1-k)+engin(x,z)*k
# bariyersiz uçurum: kenardan hemen sonra dik iner, aşağıda gerçek yamaca karışır
UCR=H0['ucurum'];UCG={q:np.max([np.zeros(N)]+[sm(a-4,a+9,SS)*(1-sm(b-9,b+4,SS)) for a,b,k,_ in UCR if k==q],0) for q in(-1,1)};UCD=max([u[3] for u in UCR]+[1.5])
def ucw(i,q):return np.where(q<0,UCG[-1][i],UCG[1][i])
def yan(x,z,i):return np.sign((x-P[i,0])*-TZ[i]+(z-P[i,1])*TX[i])
yuk0=yukseklik
def yukseklik(x,z):
    y=yuk0(x,z);x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));e,i=kenar(x,z);w=ucw(i,yan(x,z,i))*(e<160);d=Y[i]-np.minimum(UCD*np.maximum(0,e-1),30+.05*e)+(nz2(x/9,z/9)-.5)*2.6;return y*(1-w)+np.minimum(y,d)*w
GZ=12.;x0,z0=P.min(0)-330;x0,z0=math.floor(x0/GZ)*GZ,math.floor(z0/GZ)*GZ;nx=int((P[:,0].max()+330-x0)/GZ)+1;nz=int((P[:,1].max()+330-z0)/GZ)+1
XX,ZZ=np.meshgrid(x0+np.arange(nx+1)*GZ,z0+np.arange(nz+1)*GZ);YG=yukseklik(XX,ZZ);EG,IG=kenar(XX,ZZ)
def yer(x,z):
    fx=(np.asarray(x,float)-x0)/GZ;fz=(np.asarray(z,float)-z0)/GZ;i=np.clip(fx.astype(int),0,nx-1);j=np.clip(fz.astype(int),0,nz-1);u=np.clip(fx-i,0,1);w=np.clip(fz-j,0,1);return(YG[j,i]*(1-u)+YG[j,i+1]*u)*(1-w)+(YG[j+1,i]*(1-u)+YG[j+1,i+1]*u)*w
# küreme yığını: yolun iki yanında, boyu yer yer değişir. e kıyıdan uzaklık
BOY=lambda s,q:.92+.30*np.sin(np.asarray(s,float)/31+q)+.22*np.sin(np.asarray(s,float)/9.7+q*2.1)
def yigin(e,s,q):return BOY(s,q)*sm(.05,1.05,e)*(1-sm(1.9,5.4,e))
def zem(x,z):
    e,i=kenar(x,z);q=yan(x,z,i);w=ucw(i,q);k=sm(0,9.5,e);k=k*(1-w)+sm(1,8,e)*w;return (Y[i]-UCD*np.maximum(0,e-1)*w)*(1-k)+yer(x,z)*k-.04+yigin(e,SS[i],q)*(1-w)
print('ızgara',nx,nz,'boy',SON+ON)
# ——— gölge haritası
GW,GH=int(nx*GZ),int(nz*GZ);gim=Image.new('L',(GW,GH),0);gd=ImageDraw.Draw(gim);SX,SZ=-GN[0]/GN[1],-GN[2]/GN[1]
def golge_agac(x,z,h,r):
    for u in(.3,.55,.8):X,Q=x+SX*h*u-x0,z+SZ*h*u-z0;q=r*(1.15-u);gd.ellipse((X-q,Q-q,X+q,Q+q),fill=255)
def golge_yapi(kose,h):q=[(a-x0,b-z0) for a,b in kose];q+=[(a+SX*h,b+SZ*h) for a,b in q];gd.polygon(list(MultiPoint(q).convex_hull.exterior.coords),fill=255)
def golge(x,z):return GM[np.clip((np.asarray(z)-z0).astype(int),0,GH-1),np.clip((np.asarray(x)-x0).astype(int),0,GW-1)]
sy=lambda x,z:float(SS[ag.query((x,z))[1]]+ON)
DOLU=[];bos=lambda x,z,m=0:all(math.hypot(x-a,z-b)>r+m for a,b,r in DOLU)
def yanda(s,q,e):x,_,z,tx,tz=[float(v) for v in at(s,q*(float(W(s))+e))];return x,z,math.atan2(tx,tz)
def agac(tex,x,z,h,w,c=1.,y=None,gol=1,uz=0,**k):
    a=rr(0,3.14);t=c*rr(.9,1.08);yy=(float(zem(x,z)) if y is None else y)-.2;V=[];U=[];C=[];I=[]
    for q in(0,1.5708):o=len(V);X,Q=math.cos(a+q)*w/2,math.sin(a+q)*w/2;V+=[(x-X,yy,z-Q),(x+X,yy,z+Q),(x+X,yy+h,z+Q),(x-X,yy+h,z-Q)];U+=[(.004,.004),(.996,.004),(.996,.996),(.004,.996)];C+=[(.78*t,.84*t,.94*t)]*2+[(1.12*t,1.1*t,1.05*t)]*2;I+=list(QI+o)
    ekle(tex,sy(x,z),V,U,np.array(C),I,cift=1,al=1,**(dict(uz=1,kose=int(x//700)*50+int(z//700)) if uz else k))
    if gol:golge_agac(x,z,h,w*.42)
KARR=(1.04,1.05,1.06);u4=[(0,0),(.1,0),(.1,.1),(0,.1)]
# ——— gerçek yapılar: taban çizgileri haritadan, yükseklikler tahmini
def uclu(p):return[np.array(t.exterior.coords)[:3] for t in shapely.constrained_delaunay_triangles(p).geoms]
def yapi(po,h,tex,renk,m=4.,sacak=.7,ad=''):
    """çokgen tabanlı yapı: duvarlar, üstünde kalın kar örtülü çatı"""
    po=orient(po,1.);c=po.centroid;s=sy(c.x,c.y);ko=np.array(po.exterior.coords)[:-1];g=zem(ko[:,0],ko[:,1]);y=float(g.min())-.4;T=float(np.median(g))+h
    for a,b in zip(ko,np.roll(ko,-1,0)):
        l=float(np.hypot(*(b-a)))
        if l<.3:continue
        n=np.array([b[1]-a[1],0,-(b[0]-a[0])]);k=max(1,round(l/m)) if tex=='cephe' else l/m;kh=max(1,round((T-y)/m)) if tex=='cephe' else (T-y)/m;u=k/4 if tex=='cephe' else k;v=kh/4 if tex=='cephe' else kh
        dort(tex,s,(a[0],y,a[1]),(b[0],y,b[1]),(b[0],T,b[1]),(a[0],T,a[1]),[(0,0),(u,0),(u,v),(0,v)],renk,n)
    d=po.buffer(sacak,join_style=2);d=max(d.geoms,key=lambda q:q.area) if d.geom_type!='Polygon' else d;dk=np.array(orient(d,1.).exterior.coords)[:-1]
    for a,b in zip(dk,np.roll(dk,-1,0)):n=np.array([b[1]-a[1],.3,-(b[0]-a[0])]);dort('kar',s,(a[0],T-.25,a[1]),(b[0],T-.25,b[1]),(b[0],T+.45,b[1]),(a[0],T+.45,a[1]),[(0,0),(1,0),(1,.08),(0,.08)],KARR,n);
    for t in uclu(d):
        V=np.c_[t[:,0],[T+.45]*3,t[:,1]];ekle('kar',s,V,(t-t.mean(0))/9,isik([[0,1,0]]*3)*np.array(KARR),[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])[1]>0 else[2,1,0])
        ekle('duz',s,V-[0,.72,0],[(0,0),(.1,0),(0,.1)],np.array([.2,.17,.15]),[2,1,0] if np.cross(V[1]-V[0],V[2]-V[0])[1]>0 else[0,1,2])
    x,z=c.x,c.y;DOLU.append((x,z,float(np.hypot(*(ko-[x,z]).T).max())+1.5));golge_yapi([tuple(k) for k in ko],h);return y,T
def besik(po,h,tex,renk,cati=2.2):
    """küçük ev: dikdörtgene oturtulur, beşik çatısı karla kaplı"""
    r=po.minimum_rotated_rectangle;k=np.array(r.exterior.coords)[:4];a=k[1]-k[0];b=k[2]-k[1]
    if np.hypot(*a)>np.hypot(*b):k=np.roll(k,-1,0);a,b=b,-a
    c=k.mean(0);w=float(np.hypot(*a))/2;l=float(np.hypot(*b))/2;ac=math.atan2(b[0],b[1]);g=zem(k[:,0],k[:,1]);T=Yer(c[0],float(g.min())-.3,c[1],ac);d=float(g.max()-g.min())+.3;h+=d;s=sy(*c)
    for q in(-1,1):
        dort(tex,s,T(q*w,0,-l),T(q*w,0,l),T(q*w,h,l),T(q*w,h,-l),[(0,0),(l/2,0),(l/2,h/4),(0,h/4)],renk,T.yon(q,0,0));V=[T(-w,0,q*l),T(w,0,q*l),T(w,h,q*l),T(0,h+cati,q*l),T(-w,h,q*l)];n=T.yon(0,0,q);I=[0,1,2,0,2,3,0,3,4];I=I if np.cross(V[1]-V[0],V[2]-V[0])@n>0 else I[::-1];ekle(tex,s,V,[(-w/4,0),(w/4,0),(w/4,h/4),(0,(h+cati)/4),(-w/4,h/4)],isik(n)*np.array(renk),I)
        e=.55;n=T.yon(q*cati,w,0);A=[T(q*(w+e),h-cati*e/w,-l-e),T(q*(w+e),h-cati*e/w,l+e),T(0,h+cati,l+e),T(0,h+cati,-l-e)];up=np.array([0,.42,0]);dort('kar',s,*[p+up for p in A],[(0,0),(l/4,0),(l/4,.6),(0,.6)],KARR,n);dort('kalas',s,*A,[(0,0),(l/2,0),(l/2,1),(0,1)],(.5,.42,.36),-n);dort('kar',s,A[0],A[1],A[1]+up,A[0]+up,[(0,0),(l/4,0),(l/4,.05),(0,.05)],KARR,T.yon(q,.3,0))
        for i,j in((0,3),(1,2)):dort('kar',s,A[i],A[j],A[j]+up,A[i]+up,[(0,0),(.6,0),(.6,.05),(0,.05)],KARR,T.yon(0,0,-1 if i==0 else 1))
        for zz in np.arange(-l+1.3,l-.8,2.6):f=q*(w+.05);dort('duz',s,T(f,d+1.,zz-.5),T(f,d+1.,zz+.5),T(f,d+2.1,zz+.5),T(f,d+2.1,zz-.5),u4,(1.5,1.15,.62) if rr(0,1)<.4 else(.18,.24,.32),T.yon(q,0,0),kucuk=0)
    f=l+.05;dort('duz',s,T(-.55,d-.1,f),T(.55,d-.1,f),T(.55,d+2.1,f),T(-.55,d+2.1,f),u4,(.42,.22,.14),T.yon(0,0,1));DOLU.append((c[0],c[1],math.hypot(w,l)+1.5));golge_yapi([tuple(q) for q in k],h+cati*.6)
def gozlemevi(x,z,r=10.5):
    """Doğu Anadolu Gözlemevi: silindir gövde, üstünde yarığı olan gümüş kubbe"""
    y=float(zem(x,z))-1;T=Yer(x,y,z,.8);s=sy(x,z);G=(.98,1.0,1.04);h=11.5;donel(T,s,'sac',[0,h],[r*.93,r*.93],[(1.,1.02,1.05)],n=28,uk=22,m=5);donel(T,s,'duz',[h,h+.5,h+1.1,h+1.1],[r*.93,r*1.04,r*1.04,r],[(.35,.42,.5),(.8,.84,.9),G],n=28)
    n=10;Yk=[h+1.1+r*.98*math.sin(i/n*1.5708) for i in range(n+1)];Rk=[r*math.cos(i/n*1.5708)+.02 for i in range(n+1)];donel(T,s,'sac',Yk,Rk,[tuple(q*(.92 if i%2 else 1.02) for q in G) for i in range(n)],n=28,uk=16,m=6)
    for i in range(9):# gözlem yarığı
        a,b=[.25+j*1.32/9 for j in(i,i+1)];p=lambda t,w:T(w,h+1.1+(r+.12)*math.sin(t),(r+.12)*math.cos(t));dort('duz',s,p(a,-1.7),p(a,1.7),p(b,1.7),p(b,-1.7),u4,(.12,.14,.18),T.yon(0,math.sin((a+b)/2),math.cos((a+b)/2)),cift=1)
        for q in(-1,1):cubuk('duz',s,p(a,q*1.9),p(b,q*1.9),.22,(1.1,1.12,1.15))
    DOLU.append((x,z,r+3));golge_yapi([(x+math.cos(a)*r,z+math.sin(a)*r) for a in np.linspace(0,6.28,16)],h+r*.8)
def cokgen(b):
    g=b['g'];o=[]
    for pl in([g['coordinates']] if g['type']=='Polygon' else g['coordinates'] if g['type']=='MultiPolygon' else []):
        p=Polygon([xy(q) for q in pl[0]]).buffer(0)
        if p.geom_type=='MultiPolygon':p=max(p.geoms,key=lambda q:q.area)
        if not p.is_empty:o.append(p)
    return o
say=0
for b in json.load(open('building.json')):
    for po in cokgen(b):
        c=po.centroid;x,z=c.x,c.y;ko=np.array(po.exterior.coords);e,_=kenar(ko[:,0],ko[:,1]);en=float(e.min())
        if en>720 or en<4.5 or any(math.hypot(x-a,z-q)<4 for a,q,r in DOLU):continue
        ad=(b['names'] or {}).get('primary') if b['names'] else None;A=po.area;h=b['height'] or(b['num_floors'] or 0)*3.2;say+=1
        if ad=='Doğu Anadolu Gözlemevi':gozlemevi(x,z);continue
        if A>1500:yapi(po,h or 12.8,'cephe',(1.06,1.03,1.),4.2)
        elif A>280:yapi(po,h or 9.6,'cephe',rr(.92,1.08)*np.array((1,.99,.97)),3.8)
        elif A>110:yapi(po,h or 6.,'cephe',rr(.95,1.1)*np.array((1,1,.98)),3.6)
        else:besik(po,h or rr(2.7,3.2),random.choice(('tas','kalas','kalas')),random.choice([(1.1,.86,.66),(1.,1.,1.),(.9,.7,.56)]),1.6)
print('yapı',say)
# ——— teleferikler: hat, direk ve istasyon yerleri haritadan
def nokt(g):
    c=g['coordinates'];return np.array([xy(q) for q in(c if g['type']=='LineString' else c[0] if g['type']=='Polygon' else[c])])
INF=json.load(open('infrastructure.json'));DIR=[nokt(a['g']).mean(0) for a in INF if a.get('subtype')=='aerialway' and a['class']=='pylon'];DIR=np.array([d for d in DIR if float(kenar(*d)[0])<1500])
CELIK=(.62,.66,.72);HATLAR=0
def koltuk(T,s,dolu,**k):# iki kişilik açık koltuk; T askı noktası
    cubuk('duz',s,T(0,0,0),T(0,-2.1,0),.05,CELIK,**k);kutu(T,s,'duz',-.85,.85,-2.95,-2.85,-.1,.42,(.14,.16,.2),9,**k);kutu(T,s,'duz',-.85,.85,-2.9,-2.15,-.16,-.1,(.8,.14,.12),9,**k)
    if dolu:
        for q in(-.4,.4):
            c=random.choice(GIYSI);kutu(T,s,'duz',q-.2,q+.2,-2.85,-2.15,-.1,.2,c,9,**k);kure(T,s,'duz',(q,-1.98,.05),(.13,.15,.14),random.choice(GIYSI),6,4,**k);kutu(T,s,'duz',q-.17,q+.17,-3.4,-2.8,.3,.46,(.16,.17,.22),9,**k);kutu(T,s,'duz',q-.07,q+.07,-3.5,-3.45,-.35,1.15,random.choice(GIYSI),9,**k)
GIYSI=[(.95,.16,.14),(.16,.42,.85),(1.1,1.08,1.02),(1.05,.62,.1),(.2,.6,.4),(.6,.25,.6),(.16,.17,.22),(.95,.3,.55)]
for a in INF:
    if a.get('subtype')!='aerialway' or a['class'] not in('chair_lift','gondola','drag_lift'):continue
    q=nokt(a['g']);u,v=q[0],q[-1];l=float(np.hypot(*(v-u)));t=(v-u)/max(l,1);e,_=kenar(np.linspace(u[0],v[0],60),np.linspace(u[1],v[1],60))
    if e.min()>420 or l<120:continue
    HATLAR+=1;d=DIR-u;m=d@t;y_=abs(d@np.array([-t[1],t[0]]));ds=sorted([float(k) for k,g in zip(m,y_) if g<9 and 12<k<l-12]);ds=[k for i,k in enumerate(ds) if not i or k-ds[i-1]>25];ac=math.atan2(t[0],t[1]);tel=[]
    for k in[0.]+ds+[l]:
        x,z=u+t*k;uc=k in(0.,l);e1=float(kenar(x,z)[0])
        if not uc and e1<3:# direk yola düşüyorsa kenara alınır
            for o in(8,-8,14,-14,20,-20):
                if float(kenar(*(u+t*(k+o)))[0])>3.2:x,z=u+t*(k+o);k+=o;break
        yy=float(zem(x,z)) if e1<330 else float(yukseklik(x,z));H=yy+(4.6 if uc else 12.5);T=Yer(x,yy,z,ac);s=sy(x,z);tel.append((x,H,z,k))
        if uc:kutu(T,s,'sac',-3.2,3.2,3.2,5.6,-4,4,(.9,.2,.16),3);kutu(T,s,'kar',-3.4,3.4,5.6,6.1,-4.2,4.2,KARR,9);[cubuk('duz',s,T(q,-.5,w),T(q,3.2,w),.28,CELIK) for q in(-2,2) for w in(-2.6,2.6)];besik(Polygon([(x+math.cos(ac)*(6+i)+math.sin(ac)*j,z-math.sin(ac)*(6+i)+math.cos(ac)*j) for i,j in((0,-2),(4,-2),(4,2),(0,2))]),2.6,'kalas',(1.,.8,.62),1.3) if e1>12 else None
        else:
            donel(T,s,'duz',[-1,12.2],[.5,.32],[CELIK],n=8);cubuk('duz',s,T(-2.9,12.3,0),T(2.9,12.3,0),.22,CELIK);DOLU.append((x,z,1.4));golge_yapi([(x-.4,z-.4),(x+.4,z-.4),(x+.4,z+.4),(x-.4,z+.4)],12)
            for q in(-2.7,2.7):kutu(T,s,'duz',q-.12,q+.12,12.3,12.7,-1.3,1.3,(.2,.22,.26),9)
    R=np.array([math.cos(ac)*-1,0,math.sin(ac)])
    for (xa,ya,za,ka),(xb,yb,zb,kb) in zip(tel,tel[1:]):
        A,B=np.array([xa,ya,za]),np.array([xb,yb,zb]);L_=kb-ka;sag=L_*.022;f=lambda w:A*(1-w)+B*w-np.array([0,4*w*(1-w)*sag,0]);n=max(3,int(L_/22))
        for q in(-2.7,2.7):
            for i in range(n):p,r=f(i/n)+R*q,f((i+1)/n)+R*q;s=sy(*((p+r)/2)[[0,2]]);[dort('duz',s,p-o,r-o,r+o,p+o,u4,(.16,.18,.2),nn,cift=1) for o,nn in((np.array([0,.045,0]),(0,0,1)),(R*.045,(0,1,0)))]
            for w in np.arange(rr(6,14),L_-6,19.):
                p=f(w/L_)+R*q;T=Yer(*p,ac if q>0 else ac+math.pi)
                if float(kenar(p[0],p[2])[0])<340:koltuk(T,sy(p[0],p[2]),rr(0,1)<(.75 if q>0 else .08),kucuk=0 if float(kenar(p[0],p[2])[0])<40 else 1)
print('teleferik',HATLAR,'direk',len(DIR))
# ——— enerji hattı direkleri
def kafes(x,z,h,ac):
    y=float(yukseklik(x,z))-.5;T=Yer(x,y,z,ac);s=sy(x,z);c=(.55,.58,.62);b=2.6
    for a in(-1,1):
        for q in(-1,1):cubuk('duz',s,T(a*b,0,q*b),T(a*.5,h,q*.5),.11,c)
    for i in range(5):
        u,v=i/5,(i+1)/5;r0,r1=b+(.5-b)*u,b+(.5-b)*v
        for A,B in(((-r0,-r0),(r1,-r1)),((r0,-r0),(r1,r1)),((r0,r0),(-r1,r1)),((-r0,r0),(-r1,-r1))):cubuk('duz',s,T(A[0],h*u,A[1]),T(B[0],h*v,B[1]),.06,c)
    for i in(.78,.88,.98):cubuk('duz',s,T(-4.2,h*i,0),T(4.2,h*i,0),.12,c)
    DOLU.append((x,z,4));return[T(q,h*i-1.2,0) for i in(.78,.88,.98) for q in(-4,4)]
for a in INF:
    if a.get('class')!='power_line' or a['g']['type']!='LineString':continue
    q=nokt(a['g']);son=None
    for i,(x,z) in enumerate(q):
        e=float(kenar(x,z)[0])
        if e>900 or e<4:son=None;continue
        t=q[min(i+1,len(q)-1)]-q[max(i-1,0)];u=kafes(x,z,26,math.atan2(t[0],t[1]))
        if son:
            for A,B in zip(son,u):
                for j in range(8):f=lambda w:A*(1-w)+B*w-np.array([0,4*w*(1-w)*5,0]);p,r=f(j/8),f((j+1)/8);dort('duz',sy(p[0],p[2]),p,r,r+[0,.08,0],p+[0,.08,0],u4,(.2,.2,.22),(0,1,0),cift=1)
        son=u
# ——— insanlar, kayakçılar, araçlar
TOHUM=[]
def insan(x,y,z,aci,kayak=0):
    """seyirci haritaya çizilmez: yeri H.tohum ile dosyaya yazılır, uretim/yasam.mjs onu yaşayan kişiye çevirir (kayakçılar çizilir). Rastgele sayılar yine çekilir ki haritanın kalanı değişmesin"""
    ku,kr,cb,dn=(kutu,kure,cubuk,donel) if kayak else(lambda *a,**k:None,)*4;kayak or TOHUM.append([round(float(v),2) for v in(x,y,z,aci)])
    T=Yer(x,y,z,aci);s=sy(x,z);c=random.choice(GIYSI);k=dict(kucuk=1);ku(T,s,'duz',-.17,.17,.05,.8,-.1,.1,random.choice([(.16,.18,.26),(.14,.14,.16),(.3,.32,.4)]),9,**k);ku(T,s,'duz',-.25,.25,.8,1.42,-.15,.15,c,9,**k);kr(T,s,'duz',(0,1.6,0),(.13,.15,.14),(1.,.76,.62),6,5,**k);dn(T,s,'duz',[1.64,1.72,1.84],[.15,.14,.03],[random.choice(GIYSI)]*2,n=8,**k);yu=rr(0,1)<.45 and not kayak
    for q in(-1,1):cb('duz',s,T(q*.27,1.36,0),T(q*(.42 if yu else .32),1.92 if yu else .9,.05 if not kayak else .3),.06,c,**k)
    if kayak:
        for q in(-.16,.16):ku(T,s,'duz',q-.06,q+.06,0,.05,-.8,1.05,random.choice(GIYSI),9,**k)
        for q in(-1,1):cb('duz',s,T(q*.32,1.,.3),T(q*.45,0,.1),.02,(.2,.2,.22),**k)
def karli_araba(x,z,aci):
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=sy(x,z);c=random.choice([(.6,.1,.1),(.14,.28,.5),(.75,.76,.78),(.2,.22,.24),(.3,.42,.3)]);kutu(T,s,'duz',-.86,.86,.3,.95,-2.1,2.1,c,9);kutu(T,s,'duz',-.74,.74,.95,1.42,-1.35,.85,(.12,.16,.2),9);kure(T,s,'kar',(0,1.42,-.25),(.84,.26,1.3),KARR,10,6);kure(T,s,'kar',(0,.95,1.45),(.84,.18,.75),KARR,8,5);kure(T,s,'kar',(0,.1,0),(1.3,.34,2.5),KARR,10,5)
    DOLU.append((x,z,2.6));golge_yapi([(x-1,z-1),(x+1,z-1),(x+1,z+1),(x-1,z+1)],1.3)
def kureme(x,z,aci):
    """sarı kar küreme kamyonu"""
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=sy(x,z);S_=(1.15,.68,.06);K=lambda *a,c=S_:kutu(T,s,'duz',*a,c,9);K(-1.15,1.15,.6,1.0,-3.6,3.0,c=(.15,.15,.17));K(-1.2,1.2,1.0,2.9,1.2,3.0);K(-1.08,1.08,1.9,2.7,2.98,3.04,c=(.14,.2,.27));K(-1.25,1.25,1.1,2.3,-3.6,.9,c=(1.02,.56,.05));kure(T,s,'kar',(0,2.3,-1.35),(1.15,.5,2.1),KARR,10,5);K(-.5,.5,2.9,3.08,1.9,2.2,c=(1.6,.75,.1))
    for q in(-1,1):
        for zz in(-2.4,1.9):A=Yer(0,0,0);A.o=T(q*1.1,.5,zz);A.r,A.f=T.r,T.f;donel(A,s,'duz',[-.2,.2],[.55,.55],[(.09,.09,.1)],n=14,yatay=True);donel(A,s,'duz',[q*.21,q*.2],[.55,.02],[(.4,.4,.42)],n=14,yatay=True)
        for w in(.72,):kure(T,s,'duz',(q*w,1.35,3.05),(.16,.16,.06),(1.8,1.7,1.4),8,5)
    for i in range(6):
        a,b=i/6,(i+1)/6;p=lambda u,v:T(-1.9+3.8*u,.12+v*1.15,3.7+.55*u+.28*(1-(v*2-1)**2)*-1);dort('duz',s,p(a,0),p(b,0),p(b,1),p(a,1),u4,(1.1,.3,.08) if i%2 else(1.15,1.12,1.05),T.yon(-.1,.1,1),cift=1)
    DOLU.append((x,z,4.6));golge_yapi([(x-1.6,z-2),(x+1.6,z-2),(x+1.6,z+2),(x-1.6,z+2)],2.6)
for s,q,e in((322,1,5.2),(5130,-1,5.4),(9660,1,6.5)):
    x,z,a=yanda(s,q,e)
    if bos(x,z,4):kureme(x,z,a+(0 if q>0 else math.pi))
def orta_(s):x,z,_=yanda(s,1,0);return x,z
for x,z,m,r in((-560.,265.,16,46.),(-800.,-440.,14,60.),(1835.,505.,5,26.)):# kayak merkezi, köy başı ve gözlemevi park yerleri
    n=0
    for _ in range(900):
        X,Q=x+rr(-r,r),z+rr(-r,r)
        if n<m and float(kenar(X,Q)[0])>8 and bos(X,Q,3.4) and abs(float(yer(X+3,Q)-yer(X-3,Q)))+abs(float(yer(X,Q+3)-yer(X,Q-3)))<2.2:n+=1;karli_araba(X,Q,.35+rr(-.08,.08)+(1.57 if n%7==0 else 0))
# ——— başlangıç, bitiş, bayraklar, seyirciler
def kapi(s,v0,v1,renk):
    w=float(W(s));x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));k=s+ON
    for e in(-1,1):
        a=e*(w+1.5)
        for o in(-.5,.5):cubuk('duz',k,T(a+o,-1,-.5),T(a+o,9.6,-.5),.09,CELIK);cubuk('duz',k,T(a+o,-1,.5),T(a+o,9.6,.5),.09,CELIK)
        for i in range(8):cubuk('duz',k,T(a-.5,i*1.2,-.5 if i%2 else .5),T(a+.5,i*1.2+1.2,-.5 if i%2 else .5),.05,CELIK)
    kutu(T,k,'duz',-w-2.2,w+2.2,6.9,9.5,-.35,.35,renk,9,alt=True);kutu(T,k,'kar',-w-2.3,w+2.3,9.5,9.85,-.45,.45,KARR,9)
    for q in(-1,1):dort('levha',k,T(q*2.3*2,7.05,q*.4),T(-q*2.3*2,7.05,q*.4),T(-q*2.3*2,9.35,q*.4),T(q*2.3*2,9.35,q*.4),[(v0,v1),(v0+.49,v1),(v0+.49,v1+.24),(v0,v1+.24)],(1.2,1.2,1.2),T.yon(0,0,q))
    for j in range(2):
        for i in range(22):a,b=-w+2*w*i/22,-w+2*w*(i+1)/22;dort('duz',k,T(a,.035,j-1),T(b,.035,j-1),T(b,.035,j),T(a,.035,j),u4,(.78,.8,.84) if (i+j)%2 else(.16,.17,.2),(0,1,0),dek=1)
kapi(0,.005,.755,(.10,.24,.46));kapi(BITIS,.505,.755,(.62,.09,.11))
def bayrak(s,q,e,c):x,z,a=yanda(s,q,e);y=float(zem(x,z));T=Yer(x,y,z,a);k=s+ON;cubuk('duz',k,T(0,-.6,0),T(0,5.2,0),.05,CELIK);[dort('duz',k,T(.05*q+math.sin(i*1.3)*.06,2.2,-i*.32),T(.05*q+math.sin(i*1.3+1.3)*.06,2.2,-(i+1)*.32),T(.05*q+math.sin(i*1.3+1.3)*.06,5.1,-(i+1)*.32),T(.05*q+math.sin(i*1.3)*.06,5.1,-i*.32),u4,np.array(c)*(1+.12*math.sin(i*1.3)),T.yon(1,0,0),cift=1) for i in range(3)]
for a,b in((8,96),(BITIS-150,BITIS+90)):
    for i,s in enumerate(np.arange(a,b,11)):
        for q in(-1,1):bayrak(s,q,1.9,GIYSI[(i+(q>0)*3)%5])
for a,b,q in((6,70,1),(6,60,-1),(BITIS-70,BITIS+40,1),(BITIS-60,BITIS+30,-1),(8370,8440,1),(8520,8590,-1),(4085,4125,-1),(7690,7750,-1)):
    for s in np.arange(a,b,1.25):
        if rr(0,1)<.62:
            x,z,h=yanda(s,q,rr(2.4,5.4))
            if bos(x,z,.5):insan(x,float(zem(x,z)),z,h+(1.57 if q>0 else -1.57)*1+rr(-.4,.4))
n=0
for _ in range(2600):# yamaçtaki kayakçılar: teleferik hatlarının çevresinde
    i=random.randrange(int((6300+ON)/2),int((9100+ON)/2));x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),rr(8,95))
    if n<150 and float(kenar(x,z)[0])>7 and bos(x,z,3):n+=1;g=(float(yer(x+4,z)-yer(x-4,z)),float(yer(x,z+4)-yer(x,z-4)));insan(x,float(zem(x,z)),z,math.atan2(-g[0],-g[1])+rr(-.9,.9),1)
# ——— levhalar
def levha(s,q,i,e=3.1,w=3.4):
    x,z,a=yanda(s,q,e);y=float(zem(x,z));T=Yer(x,y,z,a+q*.12);k=s+ON;u,v=i%2*.5,1-(i//2+1)*.25
    for o in(-w*.33,w*.33):cubuk('duz',k,T(o,-.6,.06),T(o,2.9,.06),.06,CELIK)
    p=[T(w/2,1.5,0),T(-w/2,1.5,0),T(-w/2,1.5+w/2,0),T(w/2,1.5+w/2,0)];dort('levha',k,*p,[(u+.496,v+.004),(u+.004,v+.004),(u+.004,v+.246),(u+.496,v+.246)],(1.1,1.1,1.1),T.yon(0,0,-1));dort('duz',k,*[r+T.yon(0,0,.03) for r in p],u4,(.4,.42,.45),T.yon(0,0,1));kutu(T,k,'kar',-w/2-.05,w/2+.05,1.5+w/2,1.5+w/2+.16,-.1,.16,KARR,9);DOLU.append((x,z,1.5))
kot=lambda m:float(SS[np.argmin(abs(Y+2300-m))])
for s,q,i in((60,-1,5),(H0['buz'][0][0]-60,1,2),(kot(2900),1,3),(kot(2600),-1,4),(H0['buz'][5][0]-55,-1,2),(3990,1,5),(H0['buz'][11][0]-55,1,2),(6980,-1,6),(7560,1,6),(H0['buz'][17][0]-55,-1,2),(7600,-1,5),(8330,1,1),(9240,1,5)):levha(s,q,i)
for s in np.arange(-100,SON-10,9.):# viraj okları
    k=kv(s+6)
    if abs(k)<.0165:continue
    q=-1 if k>0 else 1;x,z,a=yanda(s,q,2.0);y=float(zem(x,z));T=Yer(x,y,z,a+q*.35);yn=-1 if k>0 else 1;p=[T(.75*yn,1.0,0),T(-.75*yn,1.0,0),T(-.75*yn,2.4,0),T(.75*yn,2.4,0)];dort('ok',s+ON,*p,[(0,0),(1,0),(1,1),(0,1)],(1.15,1.12,1.05),T.yon(0,0,-1),cift=1);cubuk('duz',s+ON,T(0,-.7,.08),T(0,2.4,.08),.06,CELIK,kucuk=1)
# ——— korkuluk: yolun dışı uçurumsa çelik bariyer; yığın orada alçaktır
KORK={};ucur=lambda s,q:float(yer(*yanda(s,q,20)[:2]))-float(np.interp(s,SS,Y))
for q in(-1,1):
    t=np.array([ucur(s,q)<-3.2 and s<SON-20 for s in SS[::4]]);t=(gf(t.astype(float),4)>.42)|(np.array([any(k==q and a-26<s<b+26 for a,b,k,_ in UCR) for s in SS[::4]]));t&=UCG[q][::4]<.02;KORK[q]=np.interp(SS,SS[::4],gf(t.astype(float),1.2));i=0;S4=SS[::4]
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
# kar direkleri: kırmızı beyaz, yolun yerini karda belli eder
for s in np.arange(-240,SON-10,24.):
    for q in(-1,1):
        x,z,a=yanda(s,q,1.35);y=float(zem(x,z));T=Yer(x,y,z,a)
        if not bos(x,z,0) or float(np.interp(s,SS,UCG[q]))>.2:continue
        for i,(a_,b_) in enumerate(((-.5,.7),(.7,1.25),(1.25,1.8),(1.8,2.35),(2.35,2.9))):cubuk('duz',s+ON,T(0,a_,0),T(0,b_,0),.055,(1.15,.16,.12) if i%2==0 else(1.2,1.2,1.22),kucuk=1 if i in(0,) else 0)
# ——— ağaç, çalı, kaya
AG=[]
def ucda(x,z,m):e,i=kenar(x,z);return float(e)<m and float(ucw(i,yan(x,z,i)))>.05
def dik(x,z,h,ara=3.4,**k):
    if float(kenar(x,z)[0])<4.4 or ucda(x,z,15) or not bos(x,z,2) or any(abs(x-a)<ara and abs(z-b)<ara for a,b in AG[-500:]):return
    AG.append((x,z));agac('cam',x,z,h,h*.62,c=rr(.86,1.04),**k)
KORU=[(a,rr(0,6.28)) for a in range(200)]
for s in np.arange(-200,SON,7.):# dağın üstü çıplak; aşağı indikçe çam kümeleri sıklaşır
    k=float(np.interp(s,SS,Y))
    for q in(-1,1):
        m=float(nz2(np.array(s/150+q*9.),np.array(q*3.3)));o=np.clip((640-k)/330,0,1)*(m>.42)+.06*(k<700)
        for _ in range(4):
            if rr(0,1)<o:x,z,_a=yanda(s+rr(0,7),q,4.6+rr(0,1)**1.5*90);dik(x,z,rr(5.5,12.5),gol=1)
def kaya(x,y,z,r,s,**k):
    T=Yer(x,y,z,rr(0,6.28));t=rr(0,9);g=rr(.75,1.1);kure(T,s,'duz',(0,r*.2,0),(r,r*.8,r*.86),lambda a,b,c:(np.array((1.1,1.13,1.18)) if b>.42+.18*math.sin(a*4+t) else np.array((.46,.43,.41))*g*(1+.22*math.sin(a*5+t)+.16*math.sin(c*7+t*2))),9,7,**k)
nk=0
for _ in range(5200):
    i=random.randrange(N);x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),4.8+rr(0,1)**1.7*120);e=float(kenar(x,z)[0]);m=float(nz2(np.array(x/60),np.array(z/60)))
    if e<4.6 or m<.56 or not bos(x,z,1.5) or ucda(x,z,9):continue
    nk+=1;kaya(x,float(yer(x,z))-.1,z,rr(.5,1.5)*(1.6 if e>25 else 1.),sy(x,z),kucuk=0 if e>14 else 1)
    if nk>900:break
def sira(tex,s0,s1,q,e,h,vs=None,ad=3.,c=1.):
    n=max(1,int((s1-s0)/ad));S=np.linspace(s0,s1,n+1);x,_,z,*_=at(S,q*(W(S)+e));y=zem(x,z)-.1;hh=h*(1+.25*np.sin(S*.7+e));V=np.stack([np.c_[x,y,z],np.c_[x,y+hh,z]],1);u=(S-s0)/(vs or h);U=np.stack([np.c_[u,u*0+.004],np.c_[u,u*0+.99]],1);C=np.stack([np.full(n+1,.85*c),np.full(n+1,1.1*c)],1)[...,None]*np.array((1,1,1.02));I=[]
    for i in range(n):
        if float(kenar(x[i],z[i])[0])>2.2 and not ucda(x[i],z[i],15) and bos(float(x[i]),float(z[i]),1):o=i*2;I+=[o,o+2,o+3,o,o+3,o+1]
    if I:ekle(tex,(s0+s1)/2+ON,V,U,C,I,cift=1,al=1,kucuk=1)
for q in(-1,1):
    for s in np.arange(-200,SON-20,16.):
        if float(nz2(np.array(s/70+q*5),np.array(1.7*q)))>.55:sira('cali',s,s+16,q,rr(4.8,6.5),rr(.6,1.),2.2);rr(0,1)<.5 and sira('cali',s,s+16,q,rr(8,14),rr(.6,1.),2.4)
print('ağaç',len(AG),'kaya',nk)
# ——— rampalar: sıkıştırılmış kar, kenarı turuncu çubuklu
for r in H0['ramps']:
    n=10;g=lambda u:r['h']*u*u*(1.55-.55*u);k=r['s']+r['l']/2+ON
    def q(u,d,yy):x,y,z,*_=[float(v) for v in at(r['s']+u*r['l']*.9999,r['d']+d)];return np.array([x,y+yy,z])
    for i in range(n):
        a,b=i/n,(i+1)/n;w=r['w'];dort('kar',k,q(a,-w,g(a)+.02),q(a,w,g(a)+.02),q(b,w,g(b)+.02),q(b,-w,g(b)+.02),[(0,a*r['l']/9),(w/4.5,a*r['l']/9),(w/4.5,b*r['l']/9),(0,b*r['l']/9)],(1.02,1.04,1.07),(0,1,-.12),cift=1)
        for e in(-1,1):dort('kar',k,q(a,e*w,g(a)),q(b,e*w,g(b)),q(b,e*(w+.5),-.15),q(a,e*(w+.5),-.15),[(a*2,0),(b*2,0),(b*2,.2),(a*2,.2)],(.86,.92,1.02),q(a,e*w,0)-q(a,0,0)+[0,.5,0],cift=1);dort('duz',k,q(a,e*w,g(a)+.05),q(a,e*(w-.26),g(a)+.05),q(b,e*(w-.26),g(b)+.05),q(b,e*w,g(b)+.05),u4,(1.35,.42,.08) if i%2 else(1.1,1.12,1.15),(0,1,0),cift=1,dek=1)
    dort('kar',k,q(1,-r['w'],-.1),q(1,r['w'],-.1),q(1,r['w'],g(1)),q(1,-r['w'],g(1)),[(0,0),(1,0),(1,.25),(0,.25)],(.7,.78,.92),None,cift=1)
    for e in(-1,1):x_=q(1,e*(r['w']+.3),0);cubuk('duz',k,x_,x_+[0,r['h']+1.5,0],.06,(1.3,.36,.08))
# ——— zemin
GM=gf(np.asarray(gim).astype('f4')/255,1.3)
def norm(x,z,h=4.):return np.stack([(yer(x-h,z)-yer(x+h,z))/(2*h),np.ones(np.shape(x)),(yer(x,z-h)-yer(x,z+h))/(2*h)],-1)
def ton(x,z):n=nz2(x/41,z/41)*.6+nz2(x/14+5,z/14)*.4-.5;return 1+n[...,None]*np.array([.16,.12,.07])
def yumus(c):return np.where(c>.78,.78+(c-.78)*.60,c)# güneşe bakan kar düz beyaza patlamasın, dokusu görünsün
def boya(n,x,z):return yumus(isik(n)*ton(x,z))*(1-golge(x,z)[...,None]*np.array([.42,.36,.24]))
dik_=lambda n,x,z:(np.hypot(n[...,0],n[...,2])>.50+.5*nz2(x/33,z/33)-.12)
serit_=shapely.union_all([LineString(P[i:i+7]).buffer(float(WD[i:i+7].mean())+8.4) for i in range(0,N-1,5)]);YOLT=serit_
for i,q in((0,-1),(N-1,1)):# yolun iki ucunun ötesinde yol şeridi yok: arazi orada açık kalmasın
    t=np.array([TX[i],TZ[i]])*q;n_=np.array([-t[1],t[0]]);YOLT=YOLT.difference(Polygon([P[i]+n_*24,P[i]+t*24+n_*24,P[i]+t*24-n_*24,P[i]-n_*24]))
shapely.prepare(YOLT);print('şerit',serit_.geom_type,len(getattr(serit_,'interiors',[])))
def yuzey(V2,I):
    V2=np.asarray(V2,float);x,z=V2[:,0],V2[:,1];y=yer(x,z);n=norm(x,z);tex='karkaya' if dik_(n.mean(0),x.mean(),z.mean()) else 'kar';o=np.floor(V2.mean(0)/9/8)*8;ekle(tex,sy(x.mean(),z.mean()),np.c_[x,y,z],(V2/9-o if tex=='kar' else V2/27-np.round(V2.mean(0)/27)),np.minimum(boya(n,x,z)*1.02,1.3),I)
say=0;EM=EG<215
for j in range(nz):
    for i in range(nx):
        if not EM[j:j+2,i:i+2].any():continue
        a,b=x0+i*GZ,z0+j*GZ;e=float(EG[j:j+2,i:i+2].min())
        if e>24:yuzey([(a,b),(a,b+GZ),(a+GZ,b+GZ),(a+GZ,b)],[0,1,2,0,2,3]);say+=2;continue
        g=box(a,b,a+GZ,b+GZ).difference(YOLT)
        if g.area<.02:continue
        for pl in(g.geoms if hasattr(g,'geoms') else[g]):
            if pl.geom_type!='Polygon' or pl.area<.02:continue
            for v in uclu(pl):cr=(v[1,0]-v[0,0])*(v[2,1]-v[0,1])-(v[1,1]-v[0,1])*(v[2,0]-v[0,0]);yuzey(v,[0,1,2] if cr<0 else[0,2,1]);say+=1
print('zemin üçgen',say)
def serit(tex,S,D,yf,U,vs,renk,dek=0,bicim=None,nf=None):
    S=np.asarray(S,float);bol=[0]
    for i in range(1,len(S)):
        if S[i]-S[bol[-1]]>=118 or i==len(S)-1:bol.append(i)
    for a,b in zip(bol,bol[1:]):
        Q=S[a:b+1];d=np.array([D(s) for s in Q]);m=d.shape[1];x,y,z,tx,tz=at(np.repeat(Q[:,None],m,1),d);y=yf(x,y,z,d,Q);de,dr=bicim(Q,d) if bicim else(0.,1.);y=y+de;V=np.stack([x,y,z],-1)
        # ışık yüzeyin kendi eğiminden
        gs=np.gradient(V,axis=0) if len(Q)>1 else np.zeros_like(V);gd_=np.gradient(V,axis=1);nn=np.cross(gd_,gs);nn=nn*np.sign(nn[...,1:2]+1e-9);C=boya(nn,x,z)*np.array(renk);C=C*(dr[...,None] if bicim else 1.);u=np.broadcast_to(np.asarray(U,float),d.shape) if not callable(U) else U(x,z)[0];v=np.repeat((Q/vs-math.floor(Q[0]/vs))[:,None],m,1) if not callable(U) else U(x,z)[1];I=[]
        for i in range(len(Q)-1):
            for k in range(m-1):o=i*m+k;I+=[o,o+1,o+m,o+1,o+m+1,o+m]
        ekle(tex,Q[0]+ON+.1,V,np.stack([u,v],-1),C,I,dek=dek)
def adimlar(a,b):# kıvrım ve tümsekte sık, düzde seyrek kesit
    o=[a];s=a
    while s<b-.01:
        tum=any(abs(s+2-c)<l/2+3 for c,l,h in H0['kabart']);s=min(b,s+(2. if tum or abs(kv(s))>1/70 or abs(kv(s+4))>1/70 else 4.));o.append(s)
    return o
K7=np.linspace(-1,1,7);D17=np.linspace(-1,1,17);YR=(1.,1.,1.);boy=26.
def dalga(z):
    a,h=z['a'],np.array(z['h']);gs=np.gradient(h,axis=0)
    def f(S,d):
        i=np.clip(S-a,0,len(h)-1.001)[:,None];j=np.clip(d+10,0,19.999);i0,j0=i.astype(int),j.astype(int);u,w=i-i0,j-j0;al=lambda q:(q[i0,j0]*(1-w)+q[i0,j0+1]*w)*(1-u)+(q[i0+1,j0]*(1-w)+q[i0+1,j0+1]*w)*u;e=al(h);return e,np.clip(1+e*1.5,.7,1.2)
    return f
s0=float(-ON)
DK=.30;kabar=lambda d,S:DK*np.clip((np.abs(d)-W(S)[:,None]+2.9)/2.9,0,1)# yol kenarındaki derin kar: teker içine gömülü görünür
for z in H0['engebe']+[None]:
    serit('yol',adimlar(s0,float(z['a']) if z else SON),lambda s:K7*(float(W(s))+.3),lambda x,y,z,d,S:y+kabar(d,S),(K7+1)/2,boy,YR)
    if z:serit('yol',np.arange(z['a'],z['b']+.1,1.),lambda s:D17*(float(W(s))+.3),lambda x,y,z,d,S:y+kabar(d,S),(D17+1)/2,boy,YR,bicim=dalga(z));s0=float(z['b'])
KE=[.0,.35,.9,1.6,2.6,4.2,7.2,10.8]
for q in(-1,1):
    of=[q*e for e in(KE if q>0 else KE[::-1])]
    def yf(x,y,z,d,S,q=q):e=np.abs(d)-W(S)[:,None];u=np.interp(S,SS,UCG[q])[:,None];k=sm(0,9,e)*(1-u)+sm(1,8,e)*u;kk=(1-.62*np.interp(S,SS,KORK[q])[:,None])*(1-u);return (y-UCD*np.maximum(0,e-1)*u)*(1-k)+yer(x,z)*k-.05+DK*(1-sm(0,2.2,e))-np.where(e>10,.35,0)+yigin(e,S[:,None],q)*kk+(nz2(x/1.7,z/1.7)-.5)*.34*sm(.2,1.2,e)*(1-sm(2,6,e))
    serit('kar',adimlar(-float(ON),SON),lambda s,of=of,q=q:[q*float(W(s))+o for o in of],yf,lambda x,z:(x/9-np.round(x.mean()/9),z/9-np.round(z.mean()/9)),9,(1.02,1.02,1.02))
# yolun tepedeki ve aşağıdaki ucunu kar yığını kapatır
for s in(-ON+1.,SON-1.):
    x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz))
    for i in range(-5,6):kure(T,s+ON,'kar',(i*2.1,.1,rr(-.4,.4)),(1.9,rr(1.3,2.),1.7),KARR,9,6)
# ——— buz, kar yığını: yola serilen parçalar
for a,b,l,r in H0['buz']:
    n=max(4,int((b-a)/2.5));m=6;S=np.linspace(a-1.2,b+1.2,n+1);O=np.linspace(l-.7,r+.7,m+1);w=W(S)[:,None];d=np.clip(np.repeat(O[None],n+1,0),-w-.1,w+.1);x,y,z,*_=at(np.repeat(S[:,None],m+1,1),d);V=np.stack([x,y+.03,z],-1);I=[]
    k=max(1,round((b-a)/14));ug=np.linspace(0,1,m+1);U=np.stack([np.repeat(ug[None],n+1,0),np.repeat(np.linspace(0,1,n+1)[:,None],m+1,1)],-1)
    for i in range(n):
        for j in range(m):o=i*(m+1)+j;I+=[o,o+1,o+m+1,o+1,o+m+2,o+m+1]
    ekle('buz',(a+b)/2+ON,V,U,boya(np.broadcast_to([0,1,0],V.shape),x,z)*np.array([1.,1.,1.]),I,dek=1)
for h in H0['hazards']:
    if h['k']!='kum':continue
    n=30;V=[];U=[];C=[];I=[]
    for j in range(5):
        for i in range(n+1):
            a=i/n*6.2832;f=h['r']*1.18*j/4*(1+.07*math.sin(a*3+h['s'])+.04*math.sin(a*7));x,y,z,*_=[float(v) for v in at(h['s']+math.sin(a)*f,h['d']+math.cos(a)*f)];V.append((x,y+.03+.34*(1-(j/4)**2)**1.4*(1+.25*math.sin(a*4+j)),z));U.append((.5+math.cos(a)*.49*j/4,.5+math.sin(a)*.49*j/4));C.append(isik([math.cos(a)*-.12*j,1,math.sin(a)*.12*j]))
            if j<4 and i<n:o=j*(n+1)+i;I+=[o,o+n+1,o+1,o+1,o+n+1,o+n+2]
    ekle('yigin',h['s']+ON,V,U,np.array(C),I,dek=1,cift=1)
# ——— uzaklar: Palandöken sırtları, Erzurum ovası ve şehir
def uzak(h,ic,dis,R,cok,ad,ink):
    xs=np.arange(-R+700,R+700+h,h);zs=np.arange(-R,R+h*.5,h)+ad;X,Q=np.meshgrid(xs,zs);e,_=kenar(X,Q);Yy=engin(X,Q)+(nz2(X/90,Q/90)-.5)*4;a,b=np.gradient(Yy,h);n=np.stack([-b,np.ones_like(a),-a],-1);t=np.hypot(n[...,0],n[...,2]);C=yumus(isik(n*[1.35,1,1.35])*ton(X/4,Q/4))
    ov=(1-sm(-420,-220,Yy))[...,None];C=C*(1-ov)+ov*C*np.array([.93,.92,.90])*(1+.10*(nz2(np.floor(X/330+.2*np.sin(Q/300)),np.floor(Q/260))-.5)[...,None]);kay=t>.42+.45*nz2(X/140,Q/140);hh=defaultdict(list)
    for j in range(len(zs)-1):
        for i in range(len(xs)-1):
            E=e[j:j+2,i:i+2]
            if E.max()<ic or E.min()>dis:continue
            hh[(int(X[j,i]//cok)*97+int(Q[j,i]//cok)+int(h)*7000,bool(kay[j:j+2,i:i+2].mean()>.5))].append([(j,i),(j+1,i),(j+1,i+1),(j,i+1)])
    dus=ink*(1-sm(ic+h*.7,ic+h*2.2,e));m=320. if h>400 else 90.
    for (ks,ky),Lq in hh.items():
        ix={};V=[];U=[];Cc=[];I=[]
        for q in Lq:
            f=[]
            for a in q:
                if a not in ix:ix[a]=len(V);V.append((X[a],Yy[a]-dus[a],Q[a]));U.append((X[a]/m,Q[a]/m));Cc.append(C[a])
                f.append(ix[a])
            I+=[f[0],f[1],f[2],f[0],f[2],f[3]]
        U=np.array(U);U-=np.round((U.max(0)+U.min(0))/2);ekle('karkaya' if ky else 'kar',0,V,U,np.array(Cc),I,uz=1,kose=ks)
uzak(48.,190,1000,3300,700,1000,3.);uzak(190.,930,4300,7000,2400,0,14.);uzak(560.,4000,99999,15000,9000,-1000,60.)
for _ in range(900):# uzak çam kümeleri
    i=random.randrange(int((5200+ON)/2),N);x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),rr(210,900));e=float(kenar(x,z)[0]);y=float(engin(x,z))
    if e<205 or y>560:continue
    for _k in range(random.choice((2,3,5))):X,Q=x+rr(-22,22),z+rr(-22,22);h=rr(8,14);agac('cam',X,Q,h,h*.66,c=rr(.8,.95),y=float(engin(X,Q))-.8,gol=0,uz=1)
# şehir: gerçek sokak noktalarına oturan küçük yapılar
seg=[s for s in json.load(open('segment.json')) if s['subtype']=='road' and s['class'] in('residential','tertiary','secondary')];pt=[];[pt.extend(s['g']['coordinates'][::2]) for s in seg];pt=np.array([xy(p) for p in pt]);d_=np.hypot(*(pt-P.mean(0)).T);pt=pt[(d_>5200)&(d_<14500)];random.shuffle(idx_:=list(range(len(pt))));kon=0;kul=set()
for i in idx_:
    x,z=pt[i];h_=(int(x//45),int(z//45))
    if h_ in kul:continue
    kul.add(h_);kon+=1;y=float(dm(x,z))-2;T=Yer(x+12,y,z+9,rr(-.1,.1)+.3);a,b=rr(8,16),rr(6,10);h=rr(8,24)+2;c=np.array(random.choice([(.80,.74,.66),(.72,.60,.52),(.86,.84,.80),(.66,.66,.68)]));k=dict(uz=1,kose=8800000+int(x//2600)*50+int(z//2600))
    dort('duz',0,T(-a,0,b),T(a,0,b),T(a,h,b),T(-a,h,b),u4,c,T.yon(0,0,1),cift=1,**k);dort('duz',0,T(-a,0,-b),T(-a,0,b),T(-a,h,b),T(-a,h,-b),u4,c*.9,T.yon(-1,0,0),cift=1,**k);dort('duz',0,T(a,0,-b),T(a,0,b),T(a,h,b),T(a,h,-b),u4,c*.9,T.yon(1,0,0),cift=1,**k);dort('duz',0,T(-a,h,-b),T(a,h,-b),T(a,h,b),T(-a,h,b),u4,(.95,.97,1.),(0,1,0),cift=1,**k)
    if kon>=2600:break
print('şehir',kon)
# ——— dokular ve paket
jp=Z.jpg;J=lambda im,q=82,r=1:(jp(im,q),None,r);AL=lambda t,r=0:(jp(t[0],82),jp(t[1],80)[0],r);H1,b1=Z.eski(KOK+'public/v/h/p1.bin');h1=lambda i:((b1(H1['tex'][i]['d']),(H1['tex'][i]['w'],H1['tex'][i]['h'])),None,1)
sac=CD.sac(256,np.array([196,202,208.]))
DOKU=dict(duz=h1(0),ok=h1(13),kar=J(D.kar(),86),karkaya=J(D.karkaya(),82),yol=J(D.yol(),88),buz=J(D.buz(),88),yigin=J(D.yigin(),86),cephe=J(D.cephe(),84),sac=J(sac),kalas=J(CD.kalas()),tas=J(CD.tasduvar()),levha=J(D.levhalar(),86),cam=AL(D.cam()),cali=AL(D.cali(),1))
from io import BytesIO
gk=np.asarray(Image.open(BytesIO(b1(H1['tex'][-1]['d']))).convert('RGB')).astype(float);sa=H1['sun'];ac=(math.atan2(GN[2],GN[0])-math.atan2(sa[2],sa[0]))/6.283185;gk=np.roll(gk,int(round(ac*gk.shape[1])),axis=1)
sis=[.80,.86,.92];h_=np.linspace(1,0,gk.shape[0])[:,None,None];gk=gk*np.array([.97,.99,1.02]);uf=np.clip((h_-.085)/.30,0,1);gk=np.array(sis)*255*(1-uf)**2.2+gk*(1-(1-uf)**2.2)# ufuk sisin rengine erir
va=[]
for i,o in enumerate(H0['solids']):
    if o['k']=='koni':continue
    x,y,z,tx,tz=[float(v) for v in at(o['s'],o['d'])];va.append([i,round(x,2),round(y,2),round(z,2),round(math.atan2(tx,tz)+(math.pi+rr(-.3,.3) if o['k']=='saman' else rr(0,6)),2)])
def tek():# çizilen tek nesneyi ağ olarak alır
    k=[k for k in Z.G if k[6]==97];V=[];I=[];n=0
    for q in k:g=Z.G.pop(q);v=np.concatenate(g.v);V.append(np.c_[v[:,:5],v[:,5:8]*.5,np.ones(len(v))]);I+=list(np.concatenate(g.i)+n);n+=len(v)
    return np.concatenate(V),I
def kardanadam():# yolun ortasına yapılmış kardan adam: çarpınca dağılır
    T=Yer(0,0,0,0);s=97*130+1;w=(1.06,1.07,1.09);kure(T,s,'duz',(0,.55,0),(.78,.68,.78),w,14,9);kure(T,s,'duz',(0,1.42,0),(.55,.5,.55),w,12,8);kure(T,s,'duz',(0,2.08,0),(.36,.36,.36),w,12,8);donel(T,s,'duz',[2.32,2.36,2.37,2.8,2.8],[.46,.46,.29,.29,.01],[(.12,.12,.14),(.12,.12,.14),(.62,.10,.10),(.12,.12,.14)],n=12);A=Yer(0,0,0);A.o=T(0,2.06,.34);A.r,A.f=T.f,-T.r;donel(A,s,'duz',[0,.42],[.07,.005],[(1.25,.5,.08)],n=7,yatay=True)
    for q in(-.13,.13):kure(T,s,'duz',(q,2.2,.33),(.05,.05,.04),(.06,.06,.07),6,4)
    for h in(1.25,1.5):kure(T,s,'duz',(0,h,.52),(.05,.05,.05),(.06,.06,.07),6,4)
    donel(T,s,'duz',[1.74,1.79,1.9],[.40,.43,.36],[(.85,.12,.12)]*2,n=12)
    for q in(-1,1):cubuk('duz',s,T(q*.45,1.5,0),T(q*1.12,1.95,.1),.035,(.34,.24,.16));cubuk('duz',s,T(q*.92,1.82,.07),T(q*1.05,2.12,.0),.025,(.34,.24,.16))
    return tek()
def buzkaya(n=9,m=6):
    V=[];I=[]
    for j in range(m+1):
        h=(j/m-.5)*math.pi
        for i in range(n+1):
            a=(i%n)/n*6.28318;d=np.array([math.cos(h)*math.cos(a),math.sin(h),math.cos(h)*math.sin(a)]);p=d*(1+.18*math.sin(d[0]*4.1+1)+.15*math.sin(d[2]*5.3+d[1]*3)+.1*math.sin(d[1]*6+2))*np.array([.78,.6,.66])+[0,.3,0];V.append(np.r_[p,(i/n*2,j/m),isik(d/np.array([.78,.56,.66]))*(.44 if d[1]<.35 else .56),1.])
            if j<m and i<n:o=j*(n+1)+i;I+=[o,o+n+1,o+1,o+1,o+n+1,o+n+2]
    return np.array(V),I,jp(Image.fromarray(np.clip(np.array([150,176,198.])+D.nz(128,128,1.4)[...,None]*13+D.nz(128,128,9)[...,None]*16,0,255).astype('uint8')),84)[0]
V,I=kardanadam();beyaz=jp(Image.new('RGB',(16,16),(250,250,250)),90)[0]
Z.paketle(KOK+'public/v/h/p6.bin',DOKU,dict(ad='erzurum',sis=sis,sisK=.00034,sisU=.000105,uzak=14500,deniz=None,lamps=[],reds=[],smoke=[],varil=va,tohum=TOHUM,isik=dict(sun=[1.14,1.02,.86],ust=[.62,.76,1.0],alt=[.62,.68,.76],exp=.72)),(jp(Image.fromarray(np.clip(gk,0,255).astype('uint8')),86)[0],(2048,512)),(V,I,beyaz),buzkaya())
