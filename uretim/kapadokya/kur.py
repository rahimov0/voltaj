# Kapadokya pistini kurar. hat.py'nin başındaki veri klasöründe:
#   node uretim/kapadokya/veri.mjs > /tmp/kapadokya.json && python3 uretim/kapadokya/kur.py
import json,math,random,os,sys,ast,numpy as np,shapely
from collections import defaultdict
from shapely.geometry import Polygon,LineString,Point,box,MultiPoint
from shapely.geometry.polygon import orient
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf,map_coordinates
from PIL import Image,ImageDraw
BU=os.path.dirname(os.path.realpath(__file__));sys.path.insert(1,os.path.join(BU,'..','ciftlik'))
import cizer as Z,importlib.util as iu
# gün doğumundan az sonra: güneş doğu güneydoğuda alçak ve sıcak, gölgede gökyüzünün mavisi
Z.GN=np.array([.62,.44,.52]);Z.GN/=np.linalg.norm(Z.GN)
def isik(n):
    n=np.asarray(n,float);n=n/np.maximum(1e-9,np.linalg.norm(n,axis=-1,keepdims=True));d=np.maximum(0,n@Z.GN)[...,None];return (.60+.12*n[...,1:2])*np.array([.93,.98,1.10])+.68*d*np.array([1.16,.97,.74])
Z.isik=isik
from hat import dem,xy,KOT,kayalar
def yukle(ad,*y):m=iu.module_from_spec(sp:=iu.spec_from_file_location(ad,os.path.join(BU,*y)));sp.loader.exec_module(m);return m
D=yukle('kapadoku','doku.py');SD=D.S;CD=yukle('ciftdoku','..','ciftlik','doku.py')
from cizer import ekle,dort,kutu,cubuk,donel,kure,Yer,GN,QI
KOK=os.path.join(BU,'..','..','');H0=json.load(open('/tmp/kapadokya.json'));random.seed(50);rng=np.random.default_rng(50);rr=random.uniform
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
_SA=ast.parse(open(os.path.join(BU,'..','susa','kur.py')).read())
def susadan(*ad):
    """Şuşa kurucusundaki ortak parçalar (yol, gölge, insan, araba, çit, şerit) oradan alınır: aynı ad, burada tanımlı arazinin üstünde çalışır"""
    ad=set(ad);g=[];yok=set(ad)
    for n in _SA.body:
        h=[n.name] if isinstance(n,ast.FunctionDef) else[e.id for t in n.targets for e in(t.elts if isinstance(t,ast.Tuple) else[t]) if isinstance(e,ast.Name)] if isinstance(n,ast.Assign) else[]
        if ad&set(h):g.append(n);yok-=set(h)
    if yok:raise SystemExit(('susa/kur.py içinde yok',yok))
    exec(compile(ast.Module(g,[]),'susa/kur.py','exec'),globals())
YR=H0['yer'];KENTLER=[(YR['cavusin']-30,YR['toprak']-20),(YR['goreme']-120,YR['cikis']+10),(YR['uchisar']+150,H0['bitis']+400)];TOP=(YR['toprak'],YR['asfalt'])
DS=H0['DS'];NT=H0['N'];BITIS=H0['bitis'];ON=264;SON=BITIS+300;sec=np.arange(-ON//2,SON//2+1)%NT
susadan('al','P','Y','TX','N','SS','ag','at','W','kv','nz2','kenar','YP','dm','egim');GOL_=None
KIR=1e9;KAYA=kayalar();U_=json.load(open('land_use.json'));L_AND=json.load(open('land.json'))
susadan('uclu','noktalar')
def alan(*s):o=shapely.union_all([Polygon(noktalar(r['g'])).buffer(0) for r in U_ if r['class'] in s and 'Polygon' in r['g']['type']]);shapely.prepare(o);return o
BAG=alan('vineyard','orchard')
def engin(x,z):
    """yoldan uzak arazi: uydu yüksekliği. Çıplak tüf yamaçlarda yağmurun açtığı sırtlar eklenir"""
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));y=dm(x,z);k=np.clip(sm(.16,.5,egim(x,z,20.)),0,1);h=dm(x+30,z)-dm(x-30,z);v=dm(x,z+30)-dm(x,z-30);l=np.hypot(h,v)+1e-6;u=(x*-v+z*h)/l;s=1-np.abs(np.sin(u/9.5+(nz2(x/60,z/60)-.5)*5))
    return y+k*(s-.4)*6.5+(nz2(x/47+3,z/47)-.5)*2.2+(nz2(x/17,z/17+7)-.5)*.7
def yukseklik(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));q=np.c_[x.ravel(),z.ravel()];o=np.empty(len(q))
    for a in range(0,len(q),3000):
        p=q[a:a+3000];d2=((p[:,None]-YP[None])**2).sum(2);w=1/(d2+16)**2.6;o[a:a+3000]=(w@YY)/w.sum(1)
    e,_=kenar(x,z);k=sm(5,40,e);return(o.reshape(x.shape)-.25)*(1-k)+engin(x,z)*k
susadan('UCR','UCG','UCD_','ucd','ucw','yan');yuk0=yukseklik
def yukseklik(x,z):
    y=yuk0(x,z);x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));e,i=kenar(x,z);q=yan(x,z,i);w=ucw(i,q)*(1-sm(70,150,e));d=Y[i]-np.minimum(ucd(i,q)*np.maximum(0,e-1),26+.03*e)+(nz2(x/9,z/9)-.5)*2.6;return y*(1-w)+np.minimum(y,d)*w
susadan('GZ','x0','nx','nz','XX','yer');YG=yukseklik(XX,ZZ);EG,IG=kenar(XX,ZZ)
kentte=lambda i:np.any([(SS[i]>a)&(SS[i]<b) for a,b in KENTLER],0)
YANGEN={'trunk':6.,'secondary':4.,'tertiary':3.4,'residential':2.6,'living_street':2.4,'unclassified':2.6,'service':2.1,'track':1.6}
SOK=[]
susadan('sokakta');susadan('zem','GW','gim','gd','SX','golge_agac','golge_yapi','golge','sy','DOLU','bos','yanda','agac','u4');print('ızgara',nx,nz,'boy',SON+ON)
kentmi=lambda s:any(a<s<b for a,b in KENTLER);topmu=lambda s:TOP[0]-20<s<TOP[1]+20
def pembe(x,z):# Gül Vadisi'nin pembesi, Aşk Vadisi'nin beyazı
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));p=sm(300,900,x)*sm(-1500,-700,z)*(1-sm(900,1700,z));b=sm(-700,-1100,x);return 1+p[...,None]*np.array([.06,-.055,-.10])+b[...,None]*np.array([.05,.06,.09])

# ——— haritadaki binalar: kesme taş konaklar, sıvalı kasaba evleri, dükkânlar
susadan('YOLB');CEP={'ev0':(2,7.),'ev1':(2,7.),'ev2':(2,7.),'ev3':(2,7.)}
C_aci=lambda b:math.atan2(b[0],b[1])
def gunes(C,s,w,l):# damdaki güneş enerjisi: cam panel ve beyaz depo
    a=rr(-w*.4,w*.4);b=rr(-l*.4,l*.4);T=Yer(*C(a,0,b),math.pi*.15);p=[T(-1,.35,.7),T(1,.35,.7),T(1,1.25,-.5),T(-1,1.25,-.5)];dort('duz',s,*p,u4,(.16,.22,.34),T.yon(0,1,.8),cift=1,kucuk=1);kutu(T,s,'duz',-1.05,1.05,1.25,1.8,-1.05,-.5,(1.05,1.06,1.08),9,kucuk=1)
def yapi(po,kat,tex,renk,cati,uzak=0):
    po=orient(po,1.);c=po.centroid;s=sy(c.x,c.y);ko=np.array(po.exterior.coords)[:-1];g=zem(ko[:,0],ko[:,1]) if not uzak else yer(ko[:,0],ko[:,1]);y0=float(g.min())-.5;tab=float(np.median(g))+.1;n_,boy=CEP[tex];h=kat*boy/n_;T=tab+h;kay=random.randrange(4);k_=dict(uz=1,kose=8000000+int(c.x//260)*60+int(c.y//260)) if uzak else {}
    for a,b in zip(ko,np.roll(ko,-1,0)):
        l=float(np.hypot(*(b-a)))
        if l<.3:continue
        n=np.array([b[1]-a[1],0,-(b[0]-a[0])])
        if tab-y0>.3:dort('sur',s,(a[0],y0,a[1]),(b[0],y0,b[1]),(b[0],tab,b[1]),(a[0],tab,a[1]),[(0,0),(l/6,0),(l/6,(tab-y0)/6),(0,(tab-y0)/6)],np.array(renk)*.95,n,**k_)
        k=max(1,round(l/3.5)) if l>2 else .12;u0=kay/4 if k>=1 else .02;u=k/4 if k>=1 else .03;v=kat/n_;dort(tex,s,(a[0],tab,a[1]),(b[0],tab,b[1]),(b[0],T,b[1]),(a[0],T,a[1]),[(u0,0),(u0+u,0),(u0+u,v),(u0,v)],renk,n,**k_);kay=(kay+1)%4
    r=po.minimum_rotated_rectangle;k=np.array(orient(r,1.).exterior.coords)[:4];a=k[1]-k[0];b=k[2]-k[1]
    if np.hypot(*a)>np.hypot(*b):k=np.roll(k,-1,0);a,b=b,-a
    w=float(np.hypot(*a))/2;l=float(np.hypot(*b))/2;m=k.mean(0);C=Yer(m[0],T,m[1],math.atan2(b[0],b[1]))
    if cati is not None and po.area/r.area>.80:# alaturka kiremitli kırma çatı
        e=.5;yk=min(3.,w*.44);w+=e;l+=e;tp=max(0,l-w);q=[C(-w,-.1,-l),C(w,-.1,-l),C(w,-.1,l),C(-w,-.1,l)];t0,t1=C(0,yk,-tp),C(0,yk,tp);m_=4.;ey=math.hypot(w,yk)/m_
        for A,B_,U_,V_,nn in((q[1],q[2],t1,t0,(yk,w,0)),(q[3],q[0],t0,t1,(-yk,w,0))):dort('cati',s,A,B_,U_,V_,[(0,0),(2*l/m_,0),((l+tp)/m_,ey),((l-tp)/m_,ey)],cati,C.yon(*nn),**k_)
        for A,B_,U_,sg in((q[2],q[3],t1,1),(q[0],q[1],t0,-1)):V=np.array([A,B_,U_]);nn=C.yon(0,w,yk*sg);I=[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])@nn>0 else[2,1,0];ekle('cati',s,V,[(0,0),(2*w/m_,0),(w/m_,ey)],isik([nn]*3)*np.array(cati),I,**k_)
        if not uzak:dort('duz',s,*q,u4,(.40,.32,.24),(0,-1,0),kucuk=1)
    else:# düz dam, taş korkuluk
        for a,b in zip(ko,np.roll(ko,-1,0)):
            n=np.array([b[1]-a[1],0,-(b[0]-a[0])]);l_=float(np.hypot(*(b-a)));dort('camitas',s,(a[0],T-.05,a[1]),(b[0],T-.05,b[1]),(b[0],T+.75,b[1]),(a[0],T+.75,a[1]),[(0,0),(l_/7,0),(l_/7,.11),(0,.11)],np.array(renk)*1.04,n,cift=1,**k_)
        for t in uclu(po):V=np.c_[t[:,0],[T+.15]*3,t[:,1]];ekle('sur',s,V,t[:,[0,1]]/6-np.round(t.mean(0)/6),isik([[0,1,0]]*3)*np.array((.92,.90,.86)),[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])[1]>0 else[2,1,0],**k_)
        if not uzak and w>2.5 and rr(0,1)<.6:gunes(C,s,w,l)
    if not uzak and rr(0,1)<.5:o=C(rr(-w*.3,w*.3),0,rr(-l*.5,l*.5));kutu(Yer(*o,C_aci(b)),s,'sur',-.3,.3,0,1.9,-.3,.3,(.95,.9,.85),6)
    DOLU.append((c.x,c.y,float(np.hypot(*(ko-[c.x,c.y]).T).max())+.6));golge_yapi([tuple(q) for q in ko],h+1.)
def minare(x,z,y,h,r):
    T=Yer(x,y,z,0);s=sy(x,z);ta=(1.05,1.03,.98);kutu(T,s,'camitas',-r*1.3,r*1.3,-2,h*.26,-r*1.3,r*1.3,ta,7);donel(T,s,'camitas',[h*.26,h*.31,h*.70],[r*1.3,r,r*.92],[ta]*2,n=14,uk=1,m=7);donel(T,s,'camitas',[h*.68,h*.70,h*.715,h*.75,h*.75],[r*.92,r*1.5,r*1.6,r*1.6,r*.7],[ta]*4,n=14,uk=2,m=7);donel(T,s,'camitas',[h*.72,h*.85],[r*.72,r*.70],[ta],n=12,uk=1,m=7);donel(T,s,'duz',[h*.845,h*.855,h],[r*.72,r*.95,.04],[(.46,.52,.56),(.48,.54,.58)],n=12);cubuk('duz',s,T(0,h-.1,0),T(0,h+1.1,0),.05,(1.2,.95,.4));golge_yapi([(x-r,z-r),(x+r,z-r),(x+r,z+r),(x-r,z+r)],h)
def cami(po,h=6.4):
    r=po.minimum_rotated_rectangle;k=np.array(orient(r,1.).exterior.coords)[:4];a=k[1]-k[0];b=k[2]-k[1];w,l=float(np.hypot(*a))/2,float(np.hypot(*b))/2;x,z=k.mean(0);y=float(np.median(zem(k[:,0],k[:,1])));T=Yer(x,y,z,C_aci(b));s=sy(x,z);ta=(1.04,1.02,.97);R_=min(w,l)*.62;kutu(T,s,'camitas',-w,w,-2,h,-l,l,ta,7);kutu(T,s,'camitas',-w-.3,w+.3,h,h+.4,-l-.3,l+.3,(1.12,1.09,1.),7)
    donel(T,s,'camitas',[h+.3,h+1.5],[R_*1.04,R_*1.04],[ta],n=18,uk=3,m=7);donel(T,s,'duz',[h+1.5+R_*.86*math.sin(i/7*1.571) for i in range(8)],[R_*1.04*math.cos(i/7*1.571)+.02 for i in range(8)],[(.52,.58,.62)]*7,n=18);cubuk('duz',s,T(0,h+1.4+R_*.86,0),T(0,h+2.8+R_*.86,0),.06,(1.2,.95,.4))
    for q in(-1,1):
        for i in range(3):
            c=-l+(i+.5)*2*l/3;f=q*(w+.05);dort('oyma',s,T(f,1.,c-q*.9),T(f,1.,c+q*.9),T(f,4.2,c+q*.9),T(f,4.2,c-q*.9),oy(0),(1.1,1.08,1.),T.yon(q,0,0),al=1,dek=1)
    e=[T(q*(w+1.8),0,l-1.6) for q in(-1,1)];e=max(e,key=lambda p:float(kenar(p[0],p[2])[0]));minare(e[0],e[2],y,h+17,1.05);DOLU.append((x,z,math.hypot(w,l)+3));golge_yapi([tuple(q) for q in k],h+3)
def oy(i,p=.004):u,v=i%4/4,1-(i//4+1)/2;return[(u+p,v+p),(u+.25-p,v+p),(u+.25-p,v+.5-p),(u+p,v+.5-p)]
EVLER=[];say=0;TON=[(1.,.97,.90),(1.04,.98,.86),(.98,.96,.94),(1.06,1.,.90),(1.,.93,.84)];KALE=(-2560.,2738.)
for b in json.load(open('building.json')):
    po=Polygon(noktalar(b['g'])).buffer(0)
    if po.geom_type!='Polygon':po=max(po.geoms,key=lambda q:q.area)
    if po.is_empty or po.area<16:continue
    ko=np.array(po.exterior.coords);en=float(kenar(ko[:,0],ko[:,1])[0].min());c=po.centroid;x,z=c.x,c.y
    if en>620 or math.hypot(x-KALE[0],z-KALE[1])<52:continue
    if b['class']=='mosque':
        for _ in range(60):
            q=np.array(po.minimum_rotated_rectangle.buffer(2.4).exterior.coords);e=kenar(q[:,0],q[:,1])[0]
            if e.min()>1.:break
            j=int(e.argmin());v=np.array([po.centroid.x,po.centroid.y])-q[j];v/=np.hypot(*v);po=shapely.transform(po,lambda p:p+v*.3)
        if po.area>60:cami(po);EVLER.append((x,z));continue
    if en<2.2:
        po=po.difference(YOLB)
        if po.is_empty:continue
        po=max(po.geoms,key=lambda q:q.area) if po.geom_type!='Polygon' else po
        if po.area<40 or po.area/po.minimum_rotated_rectangle.area<.5 or po.minimum_rotated_rectangle.buffer(.7).intersects(YOLB.buffer(-1.7)):continue
    if en<3.6 and float(kenar(*np.array(po.exterior.coords).T)[0].min())<1.6:
        po=po.difference(YOLB.buffer(1.4));po=max(po.geoms,key=lambda q:q.area) if po.geom_type!='Polygon' else po
        if po.is_empty or po.area<30 or po.minimum_rotated_rectangle.buffer(.7).intersects(YOLB.buffer(-1.6)):continue
    if any(math.hypot(x-a,z-q)<3.5 for a,q,r in DOLU[-400:]):continue
    if len(po.exterior.coords)>14:po=po.simplify(.8)
    A=po.area;s=sy(x,z)-ON;eski=(-1050<x<-330 and z>1330) or(x<-2300 and z>2300) or(x>540 and -1480<z<-1150);u=rr(0,1);t=np.array(random.choice(TON))*rr(.95,1.05);on_=en<11 and kentmi(s)
    if on_ and A>70 and u<(.5 if YR['goreme']-120<s<YR['goreme']+420 else .22):tex='ev3';kat=2
    elif eski:tex='ev0' if u<.55 else 'ev1';kat=2 if A>60 else 1
    else:tex='ev2' if u<.48 else 'ev1' if u<.78 else 'ev0';kat=(3 if A>420 and u<.5 else 2) if A>75 else 1;t=t if tex!='ev2' else np.array(random.choice([(1.,1.,1.),(1.03,.98,.88),(1.02,.92,.82),(.96,.99,1.)]))
    yapi(po,kat,tex,t,None if rr(0,1)<(.8 if eski else .5) or tex=='ev3' else np.array((1.,1.,1.))*rr(.86,1.08),uzak=en>200);say+=1;EVLER.append((x,z))
EVA=cKDTree(EVLER);evden=lambda x,z:EVA.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x));print('yapı',say)

# ——— peribacaları
def egir(V,U,tex,s,renk,golge_=None,**k):
    """[kat, açı] düzenli yüzeyi ışıklandırıp ekler; normal dışa bakar"""
    m,n=V.shape[:2];gt=np.gradient(V,axis=0);ga=np.empty_like(V);ga[:,1:-1]=(V[:,2:]-V[:,:-2]);ga[:,0]=ga[:,-1]=V[:,1]-V[:,-2];N=np.cross(gt,ga);N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-6);mer=V.mean(1,keepdims=True);d=((V-mer)*N)[...,[0,2]].sum(-1).sum();N=N if d>0 else -N;C=isik(N)*renk*(golge_ if golge_ is not None else 1.);i,j=np.mgrid[0:m-1,0:n-1];o=(i*n+j).ravel();I=np.stack([o,o+n,o+1,o+1,o+n,o+n+1],1).ravel()
    t=V.reshape(-1,3)
    ornek=[(I[q:q+3]) for q in range(0,len(I),max(3,len(I)//60//3*3))];top_=sum(float(np.cross(t[b]-t[a],t[c]-t[a])@(N.reshape(-1,3)[a])) for a,b,c in ornek)
    if top_<0:I=I.reshape(-1,3)[:,::-1].ravel()
    U=U-np.floor(np.array([U[...,0].mean(),U[...,1].mean()]));ekle(tex,s,V,U,C.reshape(-1,3),I,**k);return N
PROF={# (yükseklik, yarıçap) taban=1
 'sapka':[(0,1.22),(.05,1.04),(.16,.86),(.34,.70),(.52,.57),(.66,.47),(.76,.40),(.80,.38)],
 'koni':[(0,1.38),(.06,1.12),(.18,.93),(.36,.78),(.55,.60),(.72,.41),(.86,.25),(.95,.13),(1,.02)],
 'omuz':[(0,1.42),(.07,1.14),(.22,.97),(.42,.88),(.52,.70),(.66,.50),(.80,.36),(.92,.23),(1,.03)],
 'kule':[(0,1.35),(.06,1.05),(.2,.86),(.42,.74),(.62,.66),(.78,.55),(.90,.36),(.97,.18),(1,.02)],
 'sutun':[(0,1.55),(.05,1.18),(.14,.96),(.3,.84),(.5,.76),(.66,.74),(.76,.82),(.84,.86),(.92,.62),(.97,.34),(1,.02)],
 'dalga':[(0,1.3),(.2,1.0),(.45,.74),(.7,.47),(.88,.24),(1,.02)]}
def peri(x,z,h,r,tip,renk=(1,1,1),n=15,y=None,uz=0,oda=0,bas=None,kap=None,kose=None,gol=1):
    """tek gövde: profil + açıya göre yivler + katmanlarda küçük basamaklar. sapka tipinde üstünde bazalt blok durur"""
    if n>10 and float(kenar(x,z)[0])>70:n=10 # yoldan uzak gövde
    s=sy(x,z);a=np.linspace(0,2*math.pi,n+1);p=np.array(PROF[tip],float);p=p if tip!='dalga' or uz<2 else p[[0,2,5]] if uz>2 else p[[0,1,3,5]];dy=1.55 if tip in('koni','omuz','kule') and not uz else 1.;th=np.interp(np.linspace(0,1,len(p) if uz or tip=='dalga' else len(p)+3),np.linspace(0,1,len(p)),p[:,0]);R0=np.interp(th,p[:,0],p[:,1]);f=[rr(0,6.28) for _ in range(8)];T_,A_=np.meshgrid(th,a,indexing='ij')
    yv=.085*np.sin(3*A_+f[0]+T_*1.5)+.06*np.sin(5*A_+f[1]-T_*2)+(.055*np.sin(8*A_+f[2]) if n>11 else 0)+.05*np.sin(2*A_+f[3]);yv=yv*dy;R=r*R0[:,None]*(1+yv*(1-.5*T_)+.045*np.sin(T_*h*1.7+f[4])+.03*np.sin(T_*h*4.1+f[5]+A_));el=rr(.84,1.16);yo=rr(0,3.14);X=np.cos(A_)*R*el;Q=np.sin(A_)*R/el;c_,s_=math.cos(yo),math.sin(yo);X,Q=X*c_-Q*s_,X*s_+Q*c_;eg=rr(-.06,.06)*dy*h,rr(-.06,.06)*dy*h
    if y is None:q=np.linspace(0,6.283,9)[:-1];gy=zem(x+np.cos(q)*r*1.2,z+np.sin(q)*r*1.2);y=float(gy.min())-.7;h=h+float(gy.mean())-y
    V=np.stack([x+X+eg[0]*T_**1.6,y+T_*h,z+Q+eg[1]*T_**1.6],-1);R_=np.asarray(renk,float)*np.array((1.09,1.03,.94))*(1+.05*math.sin(f[6]))*pembe(x,z);ao=(.70+.30*sm(0,3.4,T_*h))*(1+1.5*np.clip(yv,-.14,.07));k_=dict(uz=1,kose=kose or 7000000+int(x//300)*60+int(z//300)) if uz else {};U=np.stack([A_/6.283*max(1,round(2*math.pi*r*.8/20*2)/2)+f[7],V[...,1]/20],-1);N=egir(V,U,'tuf',s,R_,ao[...,None],**k_)
    if tip=='sapka' or kap:# bazalt başlık: gövdeden taşar, yan yatık durur
        kr=kap or 1.;u=th[-1] if tip=='sapka' else .9;bx,bz=x+eg[0]*u**1.6,z+eg[1]*u**1.6;rb=r*float(np.interp(u,p[:,0],p[:,1]));yb=y+h*u;hk=h*(1-u)*rr(.95,1.25)*kr;pr=np.array([(-.10,.55),(-.02,1.25),(.10,1.62),(.34,1.55),(.58,1.18),(.80,.72),(1.,.06)]);nn=max(8,n-4);a2=np.linspace(0,2*math.pi,nn+1);T2,A2=np.meshgrid(pr[:,0],a2,indexing='ij');RR=rb*pr[:,1][:,None]*(1+.13*np.sin(2*A2+f[2])+.10*np.sin(3*A2+f[1]+T2*2)+.06*np.sin(5*A2+f[0]))*kr**.5;yt=rr(-.16,.16),rr(-.16,.16);X2,Q2=np.cos(A2)*RR,np.sin(A2)*RR;V2=np.stack([bx+X2,yb+T2*hk+X2*yt[0]+Q2*yt[1],bz+Q2],-1);egir(V2,np.stack([A2/6.283*max(1,round(rb*8/6)),T2*hk/6],-1),'bazalt',s,np.array((1.02,.98,.94))*rr(.9,1.15),(.8+.25*sm(0,.4,T2))[...,None],**k_)
    for i in range(oda):# oyulmuş kapı, pencere, güvercinlik
        if i==0:t=min(.16,1.6/h);ko=1 if rr(0,1)<.6 else 6
        else:t=rr(.18,.62);ko=random.choice((0,0,0,2,2,7,3) if r>3.4 else(0,0,2))
        an=(bas if bas is not None else rr(0,6.28))+(0 if i==0 else rr(-1.5,1.5));j=int(np.argmin(abs((a-an+math.pi)%(2*math.pi)-math.pi)));g_=np.interp(t,th,np.arange(len(th)));i0=min(int(g_),len(th)-2);w=g_-i0;c=V[i0,j]*(1-w)+V[i0+1,j]*w;nn=N[i0,j]*(1-w)+N[i0+1,j]*w;yn=np.array([nn[0],0,nn[2]]);yn/=max(np.linalg.norm(yn),1e-6);sg=np.array([-yn[2],0,yn[0]]);gn,yk={1:(1.5,2.4),6:(1.5,2.4),0:(1.35,1.6),2:(2.6,2.6),3:(2.2,2.2),7:(2.,1.8)}[ko];yk=min(yk,h*.3);gn=min(gn,r*.9);o=c+yn*.13;up=np.array([0,1.,0])-yn*nn[1]*.55;alt=o-up*(yk/2 if ko not in(1,6) else min(.2,yk*.1)+yk*.35);dort('oyma',s,alt-sg*gn/2,alt+sg*gn/2,alt+sg*gn/2+up*yk,alt-sg*gn/2+up*yk,oy(ko),R_*(.62+.42*float(isik(yn).mean())),yn,al=1,dek=1,cift=1)
    DOLU.append((x,z,r*1.15))
    if gol:golge_yapi([(x+math.cos(q)*r*.9,z+math.sin(q)*r*.9) for q in np.arange(0,6.2,.9)],h*.55);golge_yapi([(x+math.cos(q)*r*.55+SX*h*.4,z+math.sin(q)*r*.55+SZ*h*.4) for q in np.arange(0,6.2,.9)],h*.5)
def olur(x,z,r,ara=.6,yol_=1.4):return float(kenar(x,z)[0])>r*1.45+yol_ and float(ucw(kenar(x,z)[1],yan(x,z,kenar(x,z)[1])))*(float(kenar(x,z)[0])<30)<.05 and bos(x,z,r*1.1+ara)
def yola(x,z):i=int(ag.query((x,z))[1]);return math.atan2(P[i,1]-z,P[i,0]-x)
n_pb=0
def paspeb(x,z,h,r,bas_=1,oda=None):# Paşabağ: aynı gövdeden çıkan bir, iki, üç şapkalı baca
    global n_pb
    b=yola(x,z);oda=(rr(0,1)<.35)*random.choice((1,2,3)) if oda is None else oda;t=np.array(random.choice([(1.,.98,.93),(1.03,1.,.95),(.98,.94,.88)]));peri(x,z,h,r,'sapka',t,n=17,oda=oda,bas=b);n_pb+=1
    for i in range(bas_-1):a=rr(0,6.28) if i==0 else a+rr(1.8,2.6);q=r*.78;x1,z1=x+math.cos(a)*q,z+math.sin(a)*q;(float(kenar(x1,z1)[0])>r*1.1+1.2) and peri(x1,z1,h*rr(.66,.92),r*rr(.66,.8),'sapka',t*rr(.97,1.03),n=13);n_pb+=1
for g in(KAYA.geoms if hasattr(KAYA,'geoms') else[KAYA]):# haritada tek tek çizilmiş kayalar
    c=g.centroid
    if g.area<1500 and float(kenar(c.x,c.y)[0])<520 and c.x>1300:r=min(5.2,math.sqrt(g.area/3.14)*.8);olur(c.x,c.y,r) and paspeb(c.x,c.y,rr(12,18),r,random.choice((1,2,3)))
olur(1716,-2452,5.4) and paspeb(1716,-2452,19,5.6,3,5)
for L_,say_,ic,dis,h0,h1 in((( -230,60),26,2.6,26,8,16),((60,330),44,2.4,40,9,18),((-60,300),30,30,130,10,19)):
    for _ in range(say_*14):
        if say_<=0:break
        s=rr(*L_);q=-1 if rr(0,1)<.72 else 1;h=rr(h0,h1);r=h*rr(.19,.27);x,z,_a=yanda(s,q,ic+r*1.45+rr(0,1)**1.5*(dis-ic))
        if olur(x,z,r,.2):paspeb(x,z,h,r,random.choice((1,1,1,2,2,3)));say_-=1
for r_ in L_AND:# haritadaki tek kayalar: Gül Vadisi ağzı
    if r_['class']=='rock' and r_['g']['type']=='Point':
        x,z=xy(r_['g']['coordinates']);e=float(kenar(x,z)[0])
        if e<700:h=rr(12,21);r=h*rr(.2,.27);olur(x,z,r) and peri(x,z,h,r,'koni' if rr(0,1)<.6 else 'sapka',(1.02,.98,.92),oda=random.choice((0,1,3,4)),bas=yola(x,z));n_pb+=1
def kume(s0,s1,adet,ic,dis,tipler,h0,h1,oda=.2,k0=.22,k1=.34,yon_=(-1,1),renk=(1.,1.,1.),yarat=16,kardes=(0,1,2,2,3)):
    global n_pb
    for _ in range(adet*yarat):
        if adet<=0:break
        s=rr(s0,s1);h=rr(h0,h1)*(.75+.5*rr(0,1)**2);r=h*rr(k0,k1);x,z,_a=yanda(s,random.choice(yon_),ic+r*1.45+rr(0,1)**1.4*(dis-ic))
        if evden(np.array(x),np.array(z))<r*1.1+4.5 or not olur(x,z,r,.1):continue
        peri(x,z,h,r,random.choice(tipler),np.array(renk)*rr(.96,1.04),oda=(rr(0,1)<oda)*random.randint(2,6),bas=yola(x,z),n=15 if float(kenar(x,z)[0])<70 else 11);adet-=1;n_pb+=1;a=rr(0,6.28);b_=rr(.95,1.05)
        for _i in range(random.choice(kardes)):
            a+=rr(1.2,2.4);h1_=h*rr(.42,.86);r1=r*rr(.55,.86);q=(r+r1)*rr(.52,.74);x1,z1=x+math.cos(a)*q,z+math.sin(a)*q
            if float(kenar(x1,z1)[0])>r1*1.5+1.3 and evden(np.array(x1),np.array(z1))>r1+4:peri(x1,z1,h1_,r1,random.choice([t for t in tipler if t not in('dalga','sapka')]),np.array(renk)*b_,oda=(rr(0,1)<oda*.7)*random.randint(1,3),bas=yola(x1,z1),n=13 if float(kenar(x1,z1)[0])<70 else 9);n_pb+=1
G_=YR['goreme']
print('peribacası',n_pb)
# Aşk Vadisi: vadinin dibinden yükselen beyaz sütunlar
n=0
for _ in range(4000):
    x,z=rr(-1950,-1250),rr(500,1500);e=float(kenar(x,z)[0])
    if n>=70 or not 14<e<520 or not shapely.contains_xy(KAYA,x,z) or not bos(x,z,5):continue
    h=rr(18,32);peri(x,z,h,h*rr(.115,.15),'sutun',(1.04,1.02,.98),n=12 if e<200 else 9,uz=e>205,y=None if e<205 else float(engin(x,z))-1.5);n+=1
# çıplak tüf yamaçlar: yan yana dizilen yuvarlak sırtlar, donmuş dalga görünüşü
def dalgalar():
    n=0;b=KAYA.bounds;HU=defaultdict(list)
    for hal,(i0,i1,ad,k0,k1,ns) in enumerate(((3,150,9.6,7,14,8),(150,420,21.,12,21,7),(420,1500,44.,18,33,6))):
        for x in np.arange(max(b[0],P[:,0].min()-i1),min(b[2],P[:,0].max()+i1),ad):
            zs=np.arange(max(b[1],P[:,1].min()-i1),min(b[3],P[:,1].max()+i1),ad);X=x+rng.uniform(-.42,.42,len(zs))*ad;Q=zs+rng.uniform(-.42,.42,len(zs))*ad;ok=shapely.contains_xy(KAYA,X,Q);X,Q=X[ok],Q[ok]
            if not len(X):continue
            e=kenar(X,Q)[0];ok=(e>i0)&(e<=i1);X,Q,e=X[ok],Q[ok],e[ok]
            for a,c,d in zip(X,Q,e):
                h=rr(k0,k1);r=ad*rr(.62,.82)
                if hal==0:
                    if not olur(a,c,r*.8,-r*1.0,1.6) or evden(np.array(a),np.array(c))<r+3:continue
                    peri(a,c,h,r,'dalga' if rr(0,1)<.8 else 'koni',(1.03,1.01,.97),n=ns,gol=rr(0,1)<.5);DOLU.pop()
                else:peri(a,c,h,r,'dalga',(1.03,1.01,.97),n=ns,uz=1+hal,y=float(engin(a,c) if d>205 else yer(a,c))-1.5,gol=0,kose=7400000+hal*200000+int(a//(360*hal))*90+int(c//(360*hal)));DOLU.pop()
                n+=1
    return n
print('sırt',dalgalar())
def cekil(K,N,O_):
    """duvarın eteği yola girmesin: yola 1,6 metreden yakın düşen uç, duvarın çizgisine doğru geri çekilir"""
    for _ in range(9):
        k=kenar(K[:,0]+N[:,0]*O_,K[:,1]+N[:,1]*O_)[0]<1.6
        if not k.any():break
        O_=np.where(k,O_*.72,O_)
    return O_
def sirt(q,h0,h1,renk=(1,1,1),oda=0,yola_=0):
    """vadi duvarı: kayalık çizgisi boyunca yivli tüf sırtı"""
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
    if d[-1]<24:return 0
    bol=max(1,round(d[-1]/110));say=0
    for b in range(bol):
        t=np.linspace(d[-1]*b/bol,d[-1]*(b+1)/bol,12);e=kenar(np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1]))[0].min();kd=0 if e<85 else 1 if e<200 else 2 # uzaktaki duvar seyrek örülür
        t=np.linspace(d[-1]*b/bol,d[-1]*(b+1)/bol,max(4,int(d[-1]/bol/(4.5,7.5,12.)[kd])));K=np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])];e=kenar(K[:,0],K[:,1])[0]
        if e.min()>900 or e.min()<13:continue
        T=np.gradient(K,axis=0);T/=np.maximum(np.hypot(*T.T),1e-6)[:,None];N=np.c_[-T[:,1],T[:,0]];uzak=e.min()>200;yy=(lambda x,z:engin(x,z)) if uzak else (lambda x,z:np.where(kenar(x,z)[0]<205,yer(x,z),engin(x,z)));sag=float((yy(*(K+N*14).T)-yy(*(K-N*14).T)).mean()) if not yola_ else float((kenar(*(K+N*8).T)[0]-kenar(*(K-N*8).T)[0]).mean());N=N if sag<0 else -N # N alçak yana bakar
        uc=np.clip(np.minimum(t-t[0]+(0 if b else -4),t[-1]-t+(0 if b<bol-1 else -4))/12,0,1) if bol==1 else np.clip(np.minimum((t if b==0 else t*0+99),(d[-1]-t if b==bol-1 else t*0+99))/12,.05,1);H=(h0+(h1-h0)*nz2(t/38+b*7,t*0+len(q)))*uc;fl=np.abs(np.sin(t/5.3+3*nz2(t/30,t*0+2)))
        prof=[(9.,-.12),(6.5,.10),(4.4,.42),(2.8,.74),(0.8,.96),(-2.5,1.),(-8,.72),(-17,.30),(-26,-.12)];prof=[prof[i] for i in((0,1,2,3,4,5,6,7,8),(0,2,3,4,5,7,8),(0,3,5,8))[kd]];V=[]
        for o,k in prof:O_=(o+(fl*2.6 if o>0 else fl*.8))*(.6+H/22);O_=np.minimum(O_,np.maximum(e-2.2,.6)) if yola_ and o>0 else O_;O_=cekil(K,N,O_);X,Q=K[:,0]+N[:,0]*O_,K[:,1]+N[:,1]*O_;V.append(np.c_[X,yy(X,Q)*.5+yy(K[:,0],K[:,1])*.5+H*k+(fl-.5)*(1.6 if k>.5 else 0),Q])
        V=np.stack(V);s=sy(*K[len(K)//2]);U=np.stack([np.repeat(t[None]/20,len(prof),0),np.r_[np.zeros((1,len(t))),np.cumsum(np.linalg.norm(np.diff(V,axis=0),axis=-1),0)]/20],-1);k_=dict(uz=1,kose=7900000+int(K[0,0]//300)*60+int(K[0,1]//300)) if uzak else {};egir2(V,U,s,np.asarray(renk)*pembe(*K.mean(0)),(.78+.22*np.linspace(0,1,len(prof)).clip(0,.4)[:,None]/.4+.10*(fl-.5)[None])[...,None],**k_);say+=1
        if oda and not uzak:
            for _ in range(int((t[-1]-t[0])/oda)):
                j=random.randrange(1,len(t)-1);i=random.choice((1,2,2));a,b=V[i,j],V[i+1,j];up=b-a;l_=float(np.linalg.norm(up))
                if l_<2.2 or abs(fl[j+1]-fl[j-1])>.35 or abs(fl[j]*2-fl[j+1]-fl[j-1])>.3:continue
                up/=l_;yan_=V[i,j+1]*.5+V[i+1,j+1]*.5-V[i,j-1]*.5-V[i+1,j-1]*.5;yan_/=np.linalg.norm(yan_);nn=np.cross(yan_,up);nn/=np.linalg.norm(nn);nn=nn if nn@[N[j,0],0,N[j,1]]>0 else -nn;ko=random.choice((0,0,2,2,3,6,7,4 if l_>7 else 0));g_=5. if ko==4 else rr(1.4,2.5);g_=min(g_,l_*.8);sg=np.cross(up,nn);o=(a+b)/2+nn*(.10+.05*g_);dort('oyma',s,o-sg*g_/2-up*g_/2,o+sg*g_/2-up*g_/2,o+sg*g_/2+up*g_/2,o-sg*g_/2+up*g_/2,oy(ko),np.asarray(renk)*(.6+.42*float(isik(nn).mean())),nn,al=1,dek=1,cift=1)
        for j in range(0,len(K),2):DOLU.append((float(K[j,0]),float(K[j,1]),9.))
    return say
def egir2(V,U,s,renk,ao,**k):
    m,n=V.shape[:2];N=np.cross(np.gradient(V,axis=0),np.gradient(V,axis=1));N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-6);N=N*np.sign(N[...,1:2].sum()+1e-9);i,j=np.mgrid[0:m-1,0:n-1];o=(i*n+j).ravel();ekle('tuf',s,V,U-np.floor(np.array([U[...,0].mean(),U[...,1].mean()])),(isik(N)*renk*ao).reshape(-1,3),np.stack([o,o+n,o+1,o+1,o+n,o+n+1],1).ravel(),cift=1,**k)
n=0
for r_ in L_AND:
    if r_['class']=='cliff' and r_['g']['type']=='LineString':
        q=noktalar(r_['g']);c=q.mean(0)
        if kenar(q[:,0],q[:,1])[0].min()<800 and not(c[0]<-1000 and c[1]<700):cv=540<c[0]<760 and -1480<c[1]<-1300;n+=sirt(q,(22 if cv else 7),(34 if cv else 17),(1.02,.97,.92),oda=2.2 if cv else 16)
KN=('koni','koni','omuz','kule','sapka')
def yarlar(s0,s1,ad,e0,e1,h0,h1,yon_=(-1,1),oda=11,renk=(1.02,.98,.93)):
    """yolu vadi gibi saran tüf yarları: yola yakın, kesik kesik, boyları değişen parçalar"""
    n=0;t=s0;d_=0
    while t<s1:
        t0=t;q=random.choice(yon_);l=rr(34,100);S=np.arange(t,t+l,4.5);e=rr(e0,e1);t+=l*(.55 if len(yon_)>1 else 1)+rr(*ad);K=np.array([yanda(float(s_),q,e+5*math.sin(s_/13+e)+2.5*math.sin(s_/5.3))[:2] for s_ in S]);d=kenar(K[:,0],K[:,1])
        if d[0].min()<e0*.72 or (evden(K[:,0],K[:,1])<20).any() or not all(bos(a,b,2) for a,b in K) or any(float(ucw(int(i),yan(a,b,int(i))))>.05 for a,b,i in zip(K[:,0],K[:,1],d[1])):d_+=1;t=t0+(9 if d_%7==0 else 0);continue
        n+=sirt(K,h0,h1,renk,oda=oda,yola_=1)
    return n
YARLAR=((3330,4040,(10,50),21,40,6,15),(4240,4560,(0,26),17,30,8,20),(4560,5180,(6,36),18,36,7,18),(5180,5780,(0,30),17,34,8,20),(5920,6280,(14,50),22,44,6,14),(8740,9100,(10,40),20,40,7,16))
print('vadi duvarı',n,sum(yarlar(*q) for q in YARLAR))
for s0,s1,a_,ic,dis in((3300,3700,16,5,60),(3700,4300,26,4,60),(4300,4560,20,2.4,44),(4560,4900,28,2.2,48),(4900,5200,22,3,56),(5200,5700,34,2.4,52),(5700,6100,20,3,56),(6100,7000,16,12,110)):kume(s0,s1,a_,ic,dis,KN,8,17,.22)
kume(YR['cavusin']+500,YR['toprak'],14,3,60,KN[:4],9,18,.7)
kume(G_+120,YR['cikis']-120,46,2.,60,KN[:4],9,19,.95,.24,.34,renk=(1.02,.99,.93),kardes=(0,0,1,2))
kume(YR['cikis']-60,YR['cikis']+500,24,3,60,KN[:4],8,17,.45)
kume(YR['uchisar']-200,YR['uchisar']+330,22,2.6,70,KN[:4],10,22,.8,renk=(1.03,1.,.95))
print('kümelerle',n_pb)
# ——— Uçhisar Kalesi: bütün köyün üstünde duran, içi oda oda oyulmuş kaya
def kale(x,z,h=64.,r=44.):
    s=sy(x,z);n,m=46,20;y=float(dm(x,z))-20;a=np.linspace(0,2*math.pi,n+1);t=np.linspace(0,1,m);T_,A_=np.meshgrid(t,a,indexing='ij');f=[rr(0,6.28) for _ in range(9)]
    R=np.interp(T_,[0,.18,.30,.44,.56,.68,.80,.90,.97,1.],[1.24,1.06,.95,.82,.71,.55,.42,.29,.15,.01]);yv=.09*np.sin(3*A_+f[0]+T_*2)+.07*np.sin(5*A_+f[1]-T_*3)+.05*np.sin(9*A_+f[2]+T_*4)+.035*np.sin(14*A_+f[3]);bs=.05*np.sign(np.sin(T_*23+f[4]+1.4*np.sin(2*A_)))*sm(.1,.3,T_);R=r*R*(1+yv+bs);yan2=.20*np.exp(-((A_-2.2)/.5)**2)*sm(.75,.3,T_)+.24*np.exp(-((A_-4.9)/.42)**2)*sm(.62,.3,T_);R*=1+yan2
    V=np.stack([x+np.cos(A_)*R+5*T_**2,y+T_*(h+20)*(1+.03*np.sin(4*A_+f[5])*(T_>.8)),z+np.sin(A_)*R*1.04-3*T_**2],-1);U=np.stack([A_/6.283*12,V[...,1]/20],-1);N=egir(V,U,'tuf',s,np.array((1.03,1.,.93)),((.72+.28*sm(0,.25,T_))*(1+1.4*np.clip(yv,-.16,.1)))[...,None],uz=1,kose=6000001)
    for _ in range(250):# pencereler, güvercinlikler, çökmüş odalar
        j=random.randrange(n);t_=rr(.24,.92)**1.05;g=t_*(m-1);i=int(g);w=g-i;c=V[i,j]*(1-w)+V[min(i+1,m-1),j]*w;nn=N[i,j]*(1-w)+N[min(i+1,m-1),j]*w;yn=np.array([nn[0],0,nn[2]]);yn/=max(np.linalg.norm(yn),1e-6);sg=np.array([-yn[2],0,yn[0]]);ko=random.choice((0,2,2,2,3,5,7,0));q=rr(2.,4.2);up=np.array([0,1.,0])-yn*nn[1]*.6;o=c+yn*.35;dort('oyma',s,o-sg*q/2,o+sg*q/2,o+sg*q/2+up*q,o-sg*q/2+up*q,oy(ko),np.array((1.03,1.,.93))*(.55+.42*float(isik(yn).mean())),yn,al=1,cift=1,uz=1,kose=6000002)
    tp=V[-1].mean(0);T=Yer(tp[0],tp[1]-.6,tp[2],.8);donel(T,s,'duz',[0,14],[.16,.09],[(.9,.92,.94)],n=6,uz=1,kose=6000003);bayrak_bez(T,s,9.,6.,13.8,uz=1,kose=6000003);DOLU.append((x,z,r+4));golge_yapi([(x+math.cos(q)*r*.8,z+math.sin(q)*r*.8) for q in np.arange(0,6.2,.5)],h*.6)
def bayrak_bez(T,s,en,b,h,**k):
    for i in range(7):f=lambda j:T(.12+en*j/7,h-.05*en*(j/7)**2,math.sin(j*.95)*.1*en*j/7);p,r=f(i),f(i+1);dort('bayrak',s,p-[0,b,0],r-[0,b,0],r,p,[(i/7,0),((i+1)/7,0),((i+1)/7,1),(i/7,1)],(1.04+.12*math.cos(i*.95),)*3,(0,.6,1),cift=1,**k)
kale(*KALE)
# ——— insanlar, araçlar, tezgâhlar, çay bahçesi, develer, atlar
susadan('GIYSI','INSAN','PARK','insan','araba','yasam','at_','CELIK','fener','duvarcik','kaya','sira','bayrak','kapi','levha');k_uc=lambda s,q:float(np.interp(s,SS,UCG[q]))
def kilim_as(T,s,x0,x1,y0,y1,z,i=None):i=random.randrange(4) if i is None else i;dort('kilim',s,T(x0,y0,z),T(x1,y0,z),T(x1,y1,z),T(x0,y1,z),[(i/4+.004,.01),(i/4+.246,.01),(i/4+.246,.99),(i/4+.004,.99)],(1.1,1.08,1.04),T.yon(0,0,1),cift=1)
def testi(T,s,x,y,z,o=1.):c=random.choice([(.80,.42,.26),(.86,.70,.50),(.22,.40,.66),(.68,.30,.22),(.92,.86,.74)]);donel(Yer(*T(x,y,z),0),s,'duz',[q*o for q in(0,.10,.22,.34,.40,.46)],[q*o for q in(.07,.16,.18,.10,.05,.08)],[c]*5,n=8,kucuk=1)
def tezgah(s_,q,e,w=2.6):# kilim, çanak çömlek satan ahşap tezgâh
    x,z,a=yanda(s_,q,e)
    if not bos(x,z,w):return
    y=float(zem(x,z));T=Yer(x,y,z,a+(math.pi/2 if q<0 else -math.pi/2));s=sy(x,z);ah=(.52,.36,.22)
    for i in(-w,w):
        for j in(-1.4,1.4):cubuk('duz',s,T(i,-.3,j),T(i,2.5 if j>0 else 2.9,j),.06,ah)
    c=random.choice([(.72,.16,.14),(.92,.88,.78),(.14,.34,.52),(.80,.56,.22)]);dort('duz',s,T(-w-.3,2.45,1.7),T(w+.3,2.45,1.7),T(w+.3,2.95,-1.6),T(-w-.3,2.95,-1.6),u4,c,(0,1,0),cift=1);kutu(T,s,'duz',-w+.2,w-.2,0,.85,.3,1.1,ah,9)
    for i in range(3):kilim_as(T,s,-w+.15+i*(2*w-.2)/3,-w+(i+1)*(2*w-.2)/3,.6,2.6,-1.2)
    kilim_as(T,s,-w+.25,-w+1.3,.1,.84,1.13)
    for i in range(int(w*4)):testi(T,s,-w+.45+i*(2*w-.8)/int(w*4),.85,.7+rr(-.2,.2),rr(.7,1.1))
    DOLU.append((x,z,w+.6));golge_yapi([tuple(T(i,0,j)[[0,2]]) for i,j in((-w,-1.5),(w,-1.5),(w,1.5),(-w,1.5))],2.6)
def nazar_agaci(s_,q,e,h=5.4):# dalları testi ve mavi boncuk dolu kuru ağaç
    x,z,a=yanda(s_,q,e)
    if not bos(x,z,2):return
    y=float(zem(x,z));T=Yer(x,y,z,rr(0,6));s=sy(x,z);c=(.40,.31,.24);cubuk('duz',s,T(0,-.4,0),T(.1,h*.45,0),.17,c)
    for i in range(9):
        b=i*.7+rr(-.2,.2);l=rr(1.4,2.5);p0=T(.1*min(1,i/3),h*(.34+.02*i),0);p1=T(math.cos(b)*l*.6,h*(.56+.03*i),math.sin(b)*l*.6);p2=T(math.cos(b)*l,h*(.66+.045*i),math.sin(b)*l);cubuk('duz',s,p0,p1,.075,c);cubuk('duz',s,p1,p2,.04,c)
        for u in(.25,.6,.95):
            p=p1*(1-u)+p2*u
            if rr(0,1)<.45:testi(Yer(*(p-[0,.62,0]),0),s,0,0,0,.95);cubuk('duz',s,p,p-[0,.2,0],.012,(.3,.26,.2),kucuk=1)
            else:B=Yer(*(p-[0,.42,0]),0);cubuk('duz',s,p,p-[0,.32,0],.012,(.3,.26,.2),kucuk=1);kure(B,s,'duz',(0,0,0),(.15,.15,.05),(.06,.20,.66),7,5,kucuk=1);kure(B,s,'duz',(0,0,.03),(.085,.085,.045),(1.2,1.2,1.2),6,4,kucuk=1);kure(B,s,'duz',(0,0,.06),(.04,.04,.03),(.05,.08,.16),5,4,kucuk=1)
    DOLU.append((x,z,1.4));golge_agac(x,z,h,1.6)
def semsiye(x,z,c):
    y=float(zem(x,z));T=Yer(x,y,z,rr(0,1));s=sy(x,z);cubuk('duz',s,T(0,0,0),T(0,2.7,0),.04,(.7,.6,.45));donel(T,s,'duz',[2.25,2.85],[1.6,.03],[c],n=8);donel(T,s,'duz',[.72,.76],[.48,.01],[(.80,.62,.42)],n=9);donel(T,s,'duz',[0,.72],[.05,.05],[(.3,.3,.3)],n=5,kucuk=1)
    for i in range(3):
        b=i*2.1+.4;M=Yer(*T(math.cos(b)*.95,0,math.sin(b)*.95),0);kutu(M,s,'duz',-.2,.2,0,.44,-.2,.2,random.choice([(.62,.20,.16),(.20,.36,.50),(.70,.52,.32)]),9,kucuk=1)
    donel(Yer(*T(.2,.76,.1),0),s,'duz',[0,.10,.13],[.03,.035,.03],[(.80,.26,.10)]*2,n=6,kucuk=1);DOLU.append((x,z,1.7))
def cay(s0,s1,q,e0,e1,c):
    for s_ in np.arange(s0,s1,4.4):
        for e in np.arange(e0,e1,4.2):x,z,a=yanda(float(s_)+rr(-.5,.5),q,e+rr(-.4,.4));(bos(x,z,1.9) and evden(np.array(x),np.array(z))>5) and semsiye(x,z,c)
def deve(x,z,aci,binici=0):
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=sy(x,z);c=np.array((.72,.54,.36))*rr(.86,1.1);kure(T,s,'duz',(0,1.52,0),(.40,.44,.98),c,9,6);kure(T,s,'duz',(0,2.0,-.05),(.24,.40,.40),c*.94,8,6)
    for i in(-1,1):
        for j in(-.66,.66):cubuk('duz',s,T(i*.22,1.4,j),T(i*.22,.7,j+.05),.09,c*.95);cubuk('duz',s,T(i*.22,.7,j+.05),T(i*.22,0,j),.06,c*.9)
    cubuk('duz',s,T(0,1.5,.85),T(0,1.35,1.35),.15,c);cubuk('duz',s,T(0,1.35,1.3),T(0,2.35,1.62),.11,c);kure(T,s,'duz',(0,2.42,1.78),(.12,.13,.30),c*.98,7,5);cubuk('duz',s,T(0,1.6,-.9),T(0,.95,-1.08),.03,c*.8);K_=Yer(*T.o,aci+math.pi/2)
    for q in(-1,1):kilim_as(K_ if q>0 else Yer(*T.o,aci-math.pi/2),s,-.55,.55,.98,1.95,.44,0 if q>0 else 2)
    kutu(T,s,'duz',-.42,.42,1.94,2.02,-.5,.5,(.70,.16,.16),9);[cubuk('duz',s,T(q*.12,2.1,1.72),T(q*.13,2.5,1.66),.03,(.86,.2,.2),kucuk=1) for q in(-1,1)];DOLU.append((x,z,1.7));golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-.4,-1.1),(.4,-1.1),(.4,1.8),(-.4,1.8))],2.)
def halk(s0,s1,q,e0,e1,ol,ad=1.1,don=1.57):
    for s in np.arange(s0,s1,ad):
        if rr(0,1)<ol:
            x,z,h=yanda(float(s),q,rr(e0,e1))
            if bos(x,z,.45):insan(x,float(zem(x,z)),z,h+(don if q>0 else -don)+rr(-.5,.5))
# Paşabağ: tezgâhlar, develer, gelen araçlar, seyirci
for i,s in enumerate((-96,-86,-74,100,112,124,136,250)):tezgah(float(s),1,4.8)
for i in range(4):x,z,a=yanda(34.+i*7,1,7.5);bos(x,z,1.8) and deve(x,z,a+math.pi/2+rr(-.3,.3))
nazar_agaci(-62,1,4.2);nazar_agaci(150,1,4.4);cay(166,196,1,5,14,(.76,.16,.14))
for s in np.arange(-210,-110,3.4):x,z,a=yanda(float(s),1,7);bos(x,z,2.4) and araba(x,z,a+math.pi/2+rr(-.04,.04))
halk(4,96,1,2.2,5.2,.62);halk(4,70,-1,2.2,4.6,.5);halk(100,260,1,2.2,4,.22);halk(-100,0,-1,2.,5,.25)
# kasabalar: dükkân önü, park etmiş araç, fener, insan, bahçe duvarı
for a_,b_ in KENTLER:
    for i,s in enumerate(np.arange(a_+10,min(b_,SON)-20,29.)):fener(float(s),1 if i%2 else -1)
    for q in(-1,1):
        s=a_+30.
        while s<min(b_,SON)-40:
            x,z,a=yanda(s,q,2.2)
            if rr(0,1)<.30 and bos(x,z,2.4) and abs(kv(s))<1/50:araba(x,z,a+(0 if q>0 else math.pi)+rr(-.03,.03));s+=rr(6,9)
            s+=rr(5,12)
        halk(a_,min(b_,SON),q,1.,2.6,.13 if a_<YR['goreme']-200 else .24,2.4,rr(-3,3))
cay(G_+20,G_+60,-1,3.4,8,(.92,.88,.78));cay(YR['uchisar']+210,YR['uchisar']+250,1,4,10,(.76,.16,.14));cay(BITIS-70,BITIS-30,1,4,10,(.92,.88,.78))
for s,q in((G_+75,1),(G_+90,1),(G_+240,-1),(G_+430,1),(YR['uchisar']+170,1),(YR['uchisar']+185,1),(BITIS-120,-1),(BITIS-108,-1)):tezgah(float(s),q,3.6,2.2)
nazar_agaci(YR['uchisar']+200,1,4.4,6.2);nazar_agaci(G_+110,-1,3.4);nazar_agaci(BITIS-86,1,4.)
YANYOLN=np.concatenate([noktalar(s_['g']) for s_ in json.load(open('segment.json')) if s_['subtype']=='road' and s_['class'] in('trunk','secondary','tertiary','residential','living_street','unclassified','service','pedestrian')]);YA=cKDTree(YANYOLN)
for a_,b_ in KENTLER:
    for q in(-1,1):
        S=np.arange(a_+4,min(b_,SON-40)-12,4.);dl=[]
        for s in S:x,z,_=yanda(float(s)+2,q,3.4);dl.append(bos(x,z,.4) and abs(kv(s))<1/14)
        i=0
        while i<len(S):
            if not dl[i]:i+=1;continue
            j=i
            while j+1<len(S) and dl[j+1] and j-i<7:j+=1
            x,z,_=yanda(float(S[i]+S[j])/2+2,q,6.)
            if not any(sokakta(*yanda(float(v_),q,3.3)[:2],.5) for v_ in np.arange(S[i],S[j]+4.1,1.5)):duvarcik(float(S[i]),float(S[j])+4,q,3.2,rr(1.,1.9),c=np.array((1.,.98,.93))*rr(.95,1.08))
            i=j+1
# vadide atlılar: "güzel atlar ülkesi"
for s,q,e in((3420,1,14),(3432,1,17),(3446,1,14.5),(4110,-1,16),(5010,-1,15),(5022,-1,18),(5820,1,13),(6420,-1,15),(6436,-1,18)):
    x,z,a=yanda(float(s),q,e);(float(kenar(x,z)[0])>6 and bos(x,z,2)) and at_(x,z,a+rr(-.3,.3),1,0)
# ——— balonlar: yerde şişenler buradadır; uçanlar ayrı listede, motor onları yavaşça süzdürür
BRENK=[((.80,.10,.10),(1.02,.82,.20)),((.10,.24,.60),(1.05,1.02,.95)),((.96,.50,.08),(.50,.08,.12)),((.12,.46,.36),(1.02,.90,.40)),((.46,.12,.46),(1.02,.62,.20)),((.86,.12,.14),(1.05,1.03,1.)),((.06,.44,.62),(.96,.30,.14)),((1.,.74,.10),(.10,.26,.52)),((.20,.20,.24),(.90,.16,.14)),((.95,.36,.44),(1.05,.96,.86))]
def balon_ag(n=16,m=11,i=0):
    """birim yarıçaplı balon: dilimli kubbe, dar ağız, sepet. (köşe, normal, renk) üçlüleri"""
    a,b=BRENK[i%len(BRENK)];ds=i//len(BRENK)%4;V=[];C=[];I=[];pr=[(-1.52,.17),(-1.28,.34),(-.98,.58),(-.62,.83),(-.25,.97),(.08,1.),(.38,.93),(.64,.77),(.84,.54),(.96,.27),(1.,.01)]
    for j,(y,r) in enumerate(pr):
        for k in range(n):
            u=j/len(pr)
            for e in(0,1):
                t=(k+e)/n*6.28319;d=np.array([math.cos(t),0,math.sin(t)]);j0,j1=max(0,j-1),min(len(pr)-1,j+1);ny=-(pr[j1][1]-pr[j0][1]);nr=pr[j1][0]-pr[j0][0];N=np.array([d[0]*nr,ny,d[2]*nr])
                c=(a if k%2 else b) if ds==0 else(a if (k+j)%4<2 else b) if ds==1 else(b if 4<=j<=6 else a) if ds==2 else(a if (k//2)%2 else b if j%3 else (1.05,1.03,1.));V.append(np.array([d[0]*r*(1+.018*(1 if e else -1)*0),y,d[2]*r]));C.append(isik(N)*np.array(c)*(1.05+.12*y))
    for j in range(len(pr)-1):
        for k in range(n):o=(j*n+k)*2;q=((j+1)*n+k)*2;I+=[o,q,o+1,o+1,q,q+1]
    o=len(V);w=.085
    for X,Z_ in((-w,-w),(w,-w),(w,w),(-w,w)):
        for y in(-1.96,-1.80):V.append(np.array([X,y,Z_]));C.append(np.array((.46,.30,.17))*(1. if y>-1.9 else .75))
        V.append(np.array([X*1.6,-1.50,Z_*1.6]));C.append(np.array((.25,.2,.16)));V.append(np.array([X*.8,-1.80,Z_*.8]));C.append(np.array((.25,.2,.16)))
    for k in range(4):p,q=o+k*4,o+(k+1)%4*4;I+=[p,p+1,q,q,p+1,q+1,p+1,p+2,p+3]
    I+=[o,o+4,o+8,o,o+8,o+12];return np.array(V),np.array(C),np.array(I)
def yatan(s_,q,e,i,egik):# yerde şişirilen balon, sepeti, yer ekibi
    x,z,a=yanda(s_,q,e);V,C,I=balon_ag(16,11,i);r=8.2;c_,s_=math.cos(egik),math.sin(egik);y=float(zem(x,z));T=Yer(x,y,z,a+.4);W3=np.array([[p[0]*r,p[1]*r*c_-p[2]*r*s_,p[1]*r*s_+p[2]*r*c_] for p in V]);W3[:,1]-=min(W3[:,1].min(),-1)
    ekle('duz',sy(x,z),[T(*p) for p in W3],np.zeros((len(V),2))+.05,C,I,cift=1);DOLU.append((x,z,r*1.6));golge_yapi([(x+math.cos(q_)*r,z+math.sin(q_)*r) for q_ in np.arange(0,6.2,.7)],r)
    for _ in range(7):b=rr(0,6.28);X,Q=x+math.cos(b)*r*1.9,z+math.sin(b)*r*1.9;(float(kenar(X,Q)[0])>2 and bos(X,Q,.4)) and insan(X,float(zem(X,Q)),Q,yola(X,Q))
for s,q,e,i,g in((6330,-1,24,0,1.45),(6410,1,26,6,.9),(6500,-1,27,3,.25),(6590,1,25,5,1.5),(3560,1,27,7,.5)):yatan(float(s),q,e,i,g)
UCAN=[]
def balon_dik():
    B=[];r_=random.Random(5);n=0
    for _ in range(9000):
        if n>=74:break
        s=r_.uniform(-200,SON);q=r_.choice((-1,1));e=r_.uniform(35,900)**1.;x,z,_a=yanda(s,q,e);e=float(kenar(x,z)[0])
        if e<34:continue
        g=float(engin(x,z));h=g+(r_.uniform(34,70) if e<130 and r_.random()<.7 else r_.uniform(45,330)*(1 if e<500 else .8));R=r_.uniform(8.6,11.)
        if any(math.dist((x,h,z),b[:3])<46 for b in B):continue
        B.append((x,h,z,R));n+=1
    VV=[];II=[];o=0
    for i,(x,y,z,R) in enumerate(B):V,C,I=balon_ag(14,11,i+i//10*0);VV.append(np.c_[V*R+[x,y,z],np.clip(C*127.5,0,255),np.full(len(V),i*3%255)]);II.append(I+o);o+=len(V)
    return np.concatenate(VV),np.concatenate(II)
# ——— bitiş, bayraklar, levhalar, viraj okları
for a,b in((8,96),(BITIS-150,BITIS+90)):
    for i,s in enumerate(np.arange(a,b,11)):
        for q in(-1,1):bayrak(float(s),q,1.9,None if i%3==0 else [(.80,.18,.15),(.92,.56,.16),(.14,.48,.60),(.88,.72,.28)][(i+(q>0)*3)%4])
halk(BITIS-110,BITIS+60,1,2.2,4.6,.62);halk(BITIS-90,BITIS+50,-1,2.,4.,.55);halk(G_+20,G_+90,1,1.5,3,.4)
kapi(0,.005,.755,(.62,.28,.12));kapi(BITIS,.505,.755,(.62,.09,.11))
for s,q,i in((60,-1,0),(620,1,1),(YR['cavusin']-170,1,6),(YR['toprak']+10,-1,2),(YR['toprak']+140,1,3),(G_-330,1,4),(YR['cikis']+110,1,5),(YR['uchisar']-140,1,5)):levha(s,q,i)
def oklar():
    for s in np.arange(-100,SON-10,9.):
        k=kv(s+6)
        if abs(k)<.0165 or(kentmi(s) and abs(k)<.03) or(topmu(s) and abs(k)<.024):continue
        q=-1 if k>0 else 1;x,z,a=yanda(s,q,2.0)
        if sokakta(x,z,.9):continue
        y=float(zem(x,z));T=Yer(x,y,z,a+q*.35);yn=1 if k>0 else -1;p=[T(.75*yn,1.0,0),T(-.75*yn,1.0,0),T(-.75*yn,2.4,0),T(.75*yn,2.4,0)];dort('ok',s+ON,*p,[(0,0),(1,0),(1,1),(0,1)],(1.15,1.12,1.05),T.yon(0,0,-1),cift=1);cubuk('duz',s+ON,T(0,-.7,.08),T(0,2.4,.08),.06,CELIK,kucuk=1)
oklar()
# korkuluk: asfaltta çelik bariyer, vadide ahşap. Bariyersiz uçurumda yok
def korkuluk():
    ucur=lambda s,q:float(yer(*yanda(s,q,20)[:2]))-float(np.interp(s,SS,Y));top=0
    for q in(-1,1):
        t=np.array([ucur(s,q)<-3.4 and not kentmi(s) for s in SS[::4]]);t=(gf(t.astype(float),4)>.42)|(np.array([any(k==q and a-26<s<b+26 for a,b,k,_ in UCR) for s in SS[::4]]));t&=UCG[q][::4]<.02;i=0;S4=SS[::4]
        while i<len(S4):
            if not t[i]:i+=1;continue
            j=i
            while j+1<len(S4) and t[j+1] and j-i<16:j+=1
            if j>i:
                Q=np.arange(S4[i],S4[j]+.1,4.);w=W(Q);top+=Q[-1]-Q[0];ah=topmu(S4[i])
                for ya,yb,f,nn in(((.42,.56,.32,(1,0)),(.80,.94,.32,(1,.2))) if ah else((.52,.68,.30,(1,-.5)),(.68,.84,.38,(1,.5)),(.84,.92,.30,(.4,1)))):
                    xa=at(Q,q*(w+f));V=np.stack([np.c_[xa[0],xa[1]+ya,xa[2]],np.c_[xa[0],xa[1]+yb,xa[2]]],1);n_=np.c_[xa[4]*nn[0]*q,xa[3]*0+nn[1],-xa[3]*nn[0]*q];C=np.repeat(isik(n_)[:,None]*np.array((.62,.44,.28) if ah else(.82,.86,.9)),2,1);I=[]
                    for k in range(len(Q)-1):o=k*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
                    ekle('duz',Q[0]+ON,V,np.tile([(0,0),(0,.1)],(len(Q),1)),C,I,cift=1)
                for s in Q:x,z,a=yanda(float(s),q,.48);kutu(Yer(x,float(at(s)[1]),z,a),Q[0]+ON,'duz',-.07,.07,-.8,1.05 if ah else .9,-.07,.07,(.50,.36,.24) if ah else(.6,.63,.66),9,kucuk=1)
            i=j+1 if j>i else i+1
    return top
print('korkuluk m',int(korkuluk()))
for s in np.arange(-240,SON-30,26.):
    for q in(-1,1):
        x,z,a=yanda(float(s),q,.75)
        if kentmi(s) or not bos(x,z,0) or k_uc(s,q)>.2:continue
        if topmu(s):kaya(x,float(zem(x,z))-.1,z,rr(.24,.46),s+ON,kucuk=1);continue
        T=Yer(x,float(zem(x,z)),z,a);kutu(T,s+ON,'duz',-.06,.06,-.3,.98,-.03,.09,(1.1,1.1,1.08),9,kucuk=1);kutu(T,s+ON,'duz',-.065,.065,.66,.84,-.035,.095,(.12,.12,.13),9,kucuk=1);dort('duz',s+ON,T(-.04,.70,-.04),T(.04,.70,-.04),T(.04,.80,-.04),T(-.04,.80,-.04),u4,(1.5,.2,.12),T.yon(0,0,-1),kucuk=1)
def telefon(s0,s1,q,e):# yol boyunca ahşap direk ve teller
    son=None
    for s in np.arange(s0,s1,46.):
        x,z,a=yanda(float(s),q,e)
        if not bos(x,z,.6):son=None;continue
        T=Yer(x,float(zem(x,z)),z,a);k=s+ON;cubuk('duz',k,T(0,-.6,0),T(0,8.2,0),.11,(.40,.31,.24));cubuk('duz',k,T(-.9,7.7,0),T(.9,7.7,0),.06,(.40,.31,.24));u=[T(o,7.8,0) for o in(-.8,0,.8)];DOLU.append((x,z,.4))
        if son:
            for A,B in zip(son,u):
                for j in range(5):f=lambda w:A*(1-w)+B*w-np.array([0,3.4*w*(1-w),0]);p,r=f(j/5),f((j+1)/5);dort('duz',k-20,p,r,r+[0,.035,0],p+[0,.035,0],u4,(.16,.15,.15),(0,1,0),cift=1)
        son=u
telefon(640,YR['cavusin']-80,1,4.6);telefon(YR['cikis']+560,YR['uchisar']-240,-1,5.2)
# ——— bitki: kavak dizileri, kayısı ve elma bahçeleri, bağlar, geven, kuru ot
AG=[]
def ucda(x,z,m):e,i=kenar(x,z);return float(e)<m and float(ucw(i,yan(x,z,i)))>.05
def dik(tex,x,z,h,en,ara=2.6,c=(1,1,1),**k):
    if float(kenar(x,z)[0])<(3.2 if h<5 else 4.4) or ucda(x,z,15) or not bos(x,z,1.4) or any(abs(x-a)<ara and abs(z-b)<ara for a,b in AG[-300:]):return
    AG.append((x,z));agac(tex,x,z,h,h*en,c=c,**k)
def dizi(s0,s1,q,e,ad,tex,h0,h1,en,c=(1,1,1)):
    for s in np.arange(s0,s1,ad):x,z,_a=yanda(float(s)+rr(-1,1),q,e+rr(-.8,.8));dik(tex,x,z,rr(h0,h1),en,c=np.array(c)*rr(.92,1.08))
for s0,s1,q in((720,1000,1),(1150,1420,-1),(1700,1960,1),(YR['cavusin']-300,YR['cavusin']-40,-1),(G_-420,G_-60,1),(G_-300,G_-60,-1),(9500,9700,-1),(9860,10040,1),(3270,3420,-1)):dizi(s0,s1,q,6.4,5.2,'kavak',10,17,.40,(1.,1.,1.))
def bitki():
    n=0
    for _ in range(9000):
        i=random.randrange(N);s=float(SS[i]);q=random.choice((-1,1));x,z,_a=yanda(s,q,4.6+rr(0,1)**1.5*130);e=float(kenar(x,z)[0]);m=float(nz2(np.array(x/90+4),np.array(z/90)))
        if e<4.4 or shapely.contains_xy(KAYA,x,z) or kentmi(s) and e<8:continue
        ev_=float(evden(np.array(x),np.array(z)));u=rr(0,1)
        if shapely.contains_xy(BAG,x,z):continue
        if (m>.62 and u<.5) or(ev_<30 and u<.45):dik(random.choice(('agac','agac','agac2')),x,z,rr(3.2,6.2),rr(1.0,1.25),ara=4.,c=random.choice([(1,1,1),(1.12,.98,.72),(1.2,.86,.6)]));n+=1
        elif u<.55 and bos(x,z,.9) and not ucda(x,z,9):agac('cali',x,z,rr(.6,1.5),rr(1.4,2.8),c=np.array(random.choice([(1.1,1.02,.86),(1.22,1.06,.74),(1.,1.,.94)])),gol=0,kucuk=1)
        if n>1150:break
bitki()
def baglar():
    n=0;b=BAG.bounds
    for x in np.arange(b[0],b[2],3.6):
        zs=np.arange(b[1],b[3],2.7);X=np.full(len(zs),x)+rng.uniform(-.3,.3,len(zs));ok=shapely.contains_xy(BAG,X,zs);X,Q=X[ok],zs[ok]
        if not len(X):continue
        e=kenar(X,Q)[0];ok=(e>4.6)&(e<74);
        for a,c in zip(X[ok],Q[ok]):
            if bos(a,c,.4) and not shapely.contains_xy(KAYA,a,c):agac('asma',float(a),float(c),rr(.85,1.25),rr(1.5,2.1),c=rr(.92,1.12),gol=0,kucuk=1);n+=1
    return n
print('omca',baglar())
for q in(-1,1):
    for s in np.arange(-240,SON-20,12.):
        if kentmi(s):continue
        for _ in range(4 if not topmu(s) else 5):o=s+rr(0,12);sira('ot',o,o+rr(2.,4.5),q,rr(1.4,8.5),rr(.35,.8),2.1,ad=2.,c=rr(.85,1.05))
nk=0
for _ in range(5200):
    i=random.randrange(N);x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),4.8+rr(0,1)**1.7*90);e=float(kenar(x,z)[0])
    if e<4.6 or not bos(x,z,1.2) or ucda(x,z,9) or kentmi(float(SS[i])) or float(nz2(np.array(x/60),np.array(z/60)))<.55:continue
    nk+=1;T=Yer(x,float(yer(x,z))-.1,z,rr(0,6.28));r=rr(.3,1.1)*(1.6 if e>25 else 1.);kure(T,sy(x,z),'tas0',(0,r*.2,0),(r,r*.8,r*.86),lambda a,b,c,g=rr(.86,1.08):np.array((1.0,.97,.90))*g*(1.02+.25*max(0,b)),7,5,kucuk=0 if e>14 else 1)
    if nk>620:break
print('ağaç',len(AG),'kaya',nk)
def rampa():
    for r in H0['ramps']:
        n=10;g=lambda u:r['h']*u*u*(1.55-.55*u);k=r['s']+r['l']/2+ON
        def q(u,d,yy):x,y,z,*_=[float(v) for v in at(r['s']+u*r['l']*.9999,r['d']+d)];return np.array([x,y+yy,z])
        for i in range(n):
            a,b=i/n,(i+1)/n;w=r['w'];dort('toprak',k,q(a,-w,g(a)+.02),q(a,w,g(a)+.02),q(b,w,g(b)+.02),q(b,-w,g(b)+.02),[(0,a*r['l']/9),(w/4.5,a*r['l']/9),(w/4.5,b*r['l']/9),(0,b*r['l']/9)],(1.05,1.02,.98),(0,1,-.12),cift=1)
            for e in(-1,1):dort('toprak',k,q(a,e*w,g(a)),q(b,e*w,g(b)),q(b,e*(w+.5),-.15),q(a,e*(w+.5),-.15),[(a*2,0),(b*2,0),(b*2,.2),(a*2,.2)],(.86,.82,.76),q(a,e*w,0)-q(a,0,0)+[0,.5,0],cift=1);dort('duz',k,q(a,e*w,g(a)+.05),q(a,e*(w-.26),g(a)+.05),q(b,e*(w-.26),g(b)+.05),q(b,e*w,g(b)+.05),u4,(1.35,.42,.08) if i%2 else(1.1,1.12,1.15),(0,1,0),cift=1,dek=1)
        dort('toprak',k,q(1,-r['w'],-.1),q(1,r['w'],-.1),q(1,r['w'],g(1)),q(1,-r['w'],g(1)),[(0,0),(1,0),(1,.25),(0,.25)],(.7,.64,.56),None,cift=1)
        for e in(-1,1):x_=q(1,e*(r['w']+.3),0);cubuk('duz',k,x_,x_+[0,r['h']+1.5,0],.06,(1.3,.36,.08))
rampa()

# ——— zemin
GM=gf(np.asarray(gim).astype('f4')/255,1.3)
GD=24.;gx=np.arange(x0-700,x0+GW+701,GD);gz_=np.arange(z0-700,z0+GH+701,GD);GX,GZ_=np.meshgrid(gx,gz_);GY=dm(GX,GZ_);HD=math.hypot(GN[0],GN[2]) if 0 else math.hypot(Z.GN[0],Z.GN[2]);EL=Z.GN[1]/HD;DG=np.zeros_like(GY)
for u in np.arange(30.,900.,24.):X=(GX+Z.GN[0]/HD*u-gx[0])/GD;Q=(GZ_+Z.GN[2]/HD*u-gz_[0])/GD;DG=np.maximum(DG,np.clip((map_coordinates(GY,[Q,X],order=1,mode='nearest')-GY-u*EL-3)/14.,0,1))
susadan('daggolge','norm','serit_','YOLT','serit','adimlar')
def ton(x,z):n=nz2(x/41,z/41)*.6+nz2(x/14+5,z/14)*.4-.5;return (1+n[...,None]*np.array([.20,.19,.16]))*pembe(x,z)
def boya(n,x,z):g=np.maximum(golge(x,z),daggolge(x,z)*.92);return isik(n)*ton(x,z)*(1-g[...,None]*np.array([.50,.44,.32]))
for i,q in((0,-1),(N-1,1)):t=np.array([TX[i],TZ[i]])*q;n_=np.array([-t[1],t[0]]);YOLT=YOLT.difference(Polygon([P[i]+n_*24,P[i]+t*24+n_*24,P[i]+t*24-n_*24,P[i]-n_*24]))
shapely.prepare(YOLT);KARO=dict(step=11.,yiv=36.,bag=9.);RENK_=dict(step=np.array((1.,1.,1.)),yiv=np.array((1.02,1.,.97)),bag=np.array((1.,1.,1.)))
YZ=[]
def yuzey(V2,I):YZ.append(np.asarray(V2,float)[I])
def yuzey_bas():
    """biriken zemin üçgenlerini topluca ışıklandırır, eğime ve yere göre doku seçer"""
    A=np.array(YZ);x,z=A[...,0].ravel(),A[...,1].ravel();n=norm(x,z);V=np.c_[x,yer(x,z),z].reshape(-1,3,3);C=boya(n,x,z).reshape(-1,3,3);g=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]);g/=np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-9);g*=np.where(g[:,1:2]<0,-1,1);m=A.mean(1);t=np.hypot(g[:,0],g[:,2])/np.maximum(g[:,1],.05)+.18*(nz2(m[:,0]/37,m[:,1]/37)-.5);yv=(t>.50)|shapely.contains_xy(KAYA,m[:,0],m[:,1]);bg=shapely.contains_xy(BAG,m[:,0],m[:,1])|(evden(m[:,0],m[:,1])<16)
    for i in range(len(A)):tex='yiv' if yv[i] else 'bag' if bg[i] else 'step';U=A[i]/KARO[tex];ekle(tex,sy(*m[i]),V[i],U-np.floor(U.mean(0)/8)*8,C[i]*RENK_[tex],[0,1,2])
def zemin():
    say=0;EM=EG<215;KR={}
    for j in range(nz):
        for i in range(nx):
            if not EM[j:j+2,i:i+2].any():continue
            a,b=x0+i*GZ,z0+j*GZ;e=float(EG[j:j+2,i:i+2].min())
            if e>24:yuzey([(a,b),(a,b+GZ),(a+GZ,b+GZ)],[0,1,2]);yuzey([(a,b),(a+GZ,b+GZ),(a+GZ,b)],[0,1,2]);say+=2;continue
            kr=(i//12,j//12)
            if kr not in KR:u=x0+kr[0]*12*GZ,z0+kr[1]*12*GZ;KR[kr]=YOLT.intersection(box(u[0]-1,u[1]-1,u[0]+12*GZ+1,u[1]+12*GZ+1))
            g=box(a,b,a+GZ,b+GZ).difference(KR[kr])
            if g.area<.02:continue
            for pl in(g.geoms if hasattr(g,'geoms') else[g]):
                if pl.geom_type!='Polygon' or pl.area<.02:continue
                for v in uclu(pl):cr=(v[1,0]-v[0,0])*(v[2,1]-v[0,1])-(v[1,1]-v[0,1])*(v[2,0]-v[0,0]);yuzey(v,[0,1,2] if cr<0 else[0,2,1]);say+=1
    yuzey_bas();return say
print('zemin üçgen',zemin())
K7=np.linspace(-1,1,7);SK=[(YR['goreme']+90,YR['cikis']-40)]# taş döşeli eski mahalle
for tex,a,b in(('yol',-ON,TOP[0]),('iz',*TOP),('yol',TOP[1],SK[0][0]),('sokak',*SK[0]),('yol',SK[0][1],YR['uchisar']+190),('sokak',YR['uchisar']+190,SON)):serit(tex,adimlar(float(a),float(b)),lambda s:K7*(float(W(s))+(.3 if tex!='iz' else 1.1)),lambda x,y,z,d,S:y-(0 if tex!='iz' else np.maximum(0,np.abs(d)-W(S)[:,None])*.03),(K7+1)/2,26.,(1.,1.,1.))
KE=[.0,.12,.9,1.6,2.6,4.2,7.2,10.8]
def kiyilar():
    b_=[-ON]+[v for a,b in KENTLER for v in(a,min(b,SON))];par=[(b_[i],b_[i+1],i%2) for i in range(len(b_)-1)]
    for q in(-1,1):
        of=[q*e for e in(KE if q>0 else KE[::-1])]
        for a,b,kal in par:
            if b-a<2:continue
            def yf(x,y,z,d,S,q=q,kal=kal):e=np.abs(d)-W(S)[:,None];u=np.interp(S,SS,UCG[q])[:,None];k=sm(0,9,e)*(1-u)+sm(1,8,e)*u;return (y-np.interp(S,SS,UCD_[q])[:,None]*np.maximum(0,e-1)*u)*(1-k)+yer(x,z)*k-.05-np.where(e>10,.35,0)+(.17*sm(.01,.11,e) if kal else 0)
            m_=4. if kal else 11.;serit('kaldirim' if kal else 'step',adimlar(float(a),float(b)),lambda s,of=of,q=q:[q*float(W(s))+o for o in of],yf,lambda x,z,m_=m_:(x/m_-np.round(x.mean()/m_),z/m_-np.round(z.mean()/m_)),9,(1.02,1.01,1.) if not kal else(1.04,1.,.92),kaya=None if kal else('yiv',36.,(1.02,1.,.97)))
kiyilar()
def yanyol():
    n=0
    for sg_ in json.load(open('segment.json')):
        if sg_['subtype']!='road' or sg_['class'] not in YANGEN:continue
        q=noktalar(sg_['g']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
        if d[-1]<4:continue
        t=np.arange(0,d[-1]+3.9,4.);K=np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])]
        if kenar(K[:,0],K[:,1])[0].min()>200:continue
        T_=np.gradient(K,axis=0);T_/=np.maximum(np.hypot(*T_.T),1e-6)[:,None];w=YANGEN[sg_['class']];nn=np.c_[-T_[:,1],T_[:,0]]*w;L_,R_=K-nn,K+nn;e0=kenar(K[:,0],K[:,1])[0];eL,eR=kenar(L_[:,0],L_[:,1])[0],kenar(R_[:,0],R_[:,1])[0];em=np.minimum(np.minimum(eL,eR),e0);y=np.maximum(np.maximum(zem(K[:,0],K[:,1]),zem(L_[:,0],L_[:,1])),zem(R_[:,0],R_[:,1]))+.14;y=np.convolve(np.r_[y[0],y,y[-1]],[.25,.5,.25],'valid');y=np.where(em<1.5,np.minimum(y,Y[kenar(K[:,0],K[:,1])[1]]+.05),y);kj=kenar(K[:,0],K[:,1])[1];kos=(np.abs(T_[:,0]*TX[kj]+T_[:,1]*TZ[kj])>.82)&(np.minimum(np.minimum(eL,eR),e0)<13);kos=np.convolve(np.r_[kos[0],kos,kos[-1]].astype(float),[1,1,1],'valid')>1.5;yL,yR=zem(L_[:,0],L_[:,1])+.16,zem(R_[:,0],R_[:,1])+.16;yM=np.maximum((yL+yR)/2,zem(K[:,0],K[:,1])+.16);eg=np.clip((yR-yL)/2,-.22*w,.22*w);yM=np.maximum(yM,np.maximum(yL+eg,yR-eg));sm_=lambda q:np.convolve(np.r_[q[0],q,q[-1]],[.25,.5,.25],'valid');yM,eg=sm_(yM),sm_(eg);yk2=np.minimum(np.minimum(eL,eR),e0)<1.5;tav=Y[kj]+.05;yA=np.where(yk2,np.minimum(yM-eg,tav),yM-eg);yB=np.where(yk2,np.minimum(yM+eg,tav),yM+eg);bosL,bosR=yA-yL,yB-yR;ok=(em>.3)&(em<205)&~kos&(np.maximum(bosL,bosR)<2.6);tex='iz' if sg_['class']=='track' else 'sokak' if evden(K[:,0],K[:,1]).mean()<26 and sg_['class'] not in('trunk','secondary') else 'yanyol';a_,b_=(.2,.8) if tex=='iz' else(.1,.9)
        for i in range(len(t)-1):
            if not(ok[i] and ok[i+1]) or not(bos(K[i,0],K[i,1],-1) or tex!='iz'):continue
            v0,v1=t[i]/26,t[i+1]/26;o=math.floor(v0);V=[(L_[i,0],yA[i],L_[i,1]),(R_[i,0],yB[i],R_[i,1]),(R_[i+1,0],yB[i+1],R_[i+1,1]),(L_[i+1,0],yA[i+1],L_[i+1,1])];x_=np.array(V);n+=1;dort(tex,sy(*K[i]),*V,[(a_,v0-o),(b_,v0-o),(b_,v1-o),(a_,v1-o)],(1-.42*golge(x_[:,0],x_[:,2])[:,None])*np.ones(3),(0,1,0),dek=0)
            for p,r,b0,b1,ys in((V[0],V[3],bosL[i],bosL[i+1],-1),(V[1],V[2],bosR[i],bosR[i+1],1)):
                if max(b0,b1)<.12:continue
                nx=nn[i]*ys/w;q0,q1=max(b0,0)+.5,max(b1,0)+.5;dort('toprak',sy(*K[i]),p,r,(r[0]+nx[0]*q1*.8,r[1]-q1,r[2]+nx[1]*q1*.8),(p[0]+nx[0]*q0*.8,p[1]-q0,p[2]+nx[1]*q0*.8),[(0,0),(.9,0),(.9,q1/4.5),(0,q0/4.5)],(.80,.80,.70),(nx[0],.8,nx[1]),cift=1)
    print('yan yol parçası',n)
yanyol()
for s in(-ON+1.,SON-1.):# yolun iki ucu: taş yığını
    x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz))
    for i in range(-5,6):kaya(*T(i*2.1,-.2,rr(-.4,.4)),rr(1.1,1.6),s+ON)
# ——— uzaklar: Akdağ, Aktepe, vadiler, ufukta Erciyes
MX,MZ=(P[:,0].min()+P[:,0].max())/2,(P[:,1].min()+P[:,1].max())/2
def uzak(h,ic,dis,R,cok,ink):
    xs=np.arange(MX-R,MX+R+h,h);zs=np.arange(MZ-R,MZ+R+h*.5,h);X,Q=np.meshgrid(xs,zs);e,_=kenar(X,Q);Yy=engin(X,Q) if h<100 else dm(X,Q);a,b=np.gradient(Yy,h);n=np.stack([-b,np.ones_like(a),-a],-1);t=np.hypot(b,a);C=np.minimum(boya(n,X,Q) if h<30 else isik(n)*ton(X/4,Q/4)*(1-daggolge(X,Q)[...,None]*np.array([.46,.41,.30])),1.4);ky=shapely.contains_xy(KAYA,X,Q);bg=shapely.contains_xy(BAG,X,Q);ev=evden(X,Q);tn=t+.18*(nz2(X/37,Q/37)-.5);hh=defaultdict(list);kk=.42 if h<100 else .30
    for j in range(len(zs)-1):
        for i in range(len(xs)-1):
            E=e[j:j+2,i:i+2]
            if E.max()<ic or E.min()>dis:continue
            for tr_ in(((j,i),(j+1,i),(j+1,i+1)),((j,i),(j+1,i+1),(j,i+1))):
                ix_=tuple(np.array(tr_).T);tm=float(tn[ix_].max()*.5+tn[ix_].mean()*.5);tex='yiv' if tm>kk or ky[ix_].sum()>1 else 'bag' if bg[ix_].any() or ev[ix_].min()<16 else 'step';hh[(int((X[j,i]+20000)//cok)*97+int((Q[j,i]+20000)//cok)+int(h)*70000,tex)].append(tr_)
    dus=ink*(1-sm(ic+h*.7,ic+h*2.2,e));bk=1. if h<30 else 1.6 if h<200 else 4.
    for (ks,tex),Lq in hh.items():
        ix={};V=[];U=[];Cc=[];I=[];m=KARO[tex]*bk*(1 if h<30 or tex=='yiv' else 3)
        for q in Lq:
            for a_ in q:
                if a_ not in ix:ix[a_]=len(V);V.append((X[a_],Yy[a_]-dus[a_],Q[a_]));U.append((X[a_]/m,Q[a_]/m));Cc.append(C[a_]*RENK_[tex])
                I.append(ix[a_])
        U=np.array(U);U-=np.round((U.max(0)+U.min(0))/2);ekle(tex,0,V,U,np.array(Cc),I,uz=1,kose=ks)
uzak(24.,190,940,4200,480,2.5);uzak(96.,860,3700,7000,1900,12.);uzak(384.,3400,99999,9000,6000,50.)
def uzakag():
    n=0
    for _ in range(9000):
        i=random.randrange(N);x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),rr(100,560));e=float(kenar(x,z)[0]);m=float(nz2(np.array(x/90+4),np.array(z/90)))
        if e<100 or shapely.contains_xy(KAYA,x,z) or m<.56 or not bos(x,z,3):continue
        n+=1;kv_=rr(0,1)<.25;h=rr(9,15) if kv_ else rr(4,7);agac('kavak' if kv_ else 'agac',x,z,h,h*(.4 if kv_ else 1.2),c=np.array((1.,1.,1.) if kv_ else random.choice([(1,1,1),(1.14,.96,.7)]))*.95,y=(float(engin(x,z)) if e>200 else float(yer(x,z)))-.6,gol=0,uz=1)
        if n>=1300:break
    print('uzak ağaç',n)
uzakag()
# ——— dokular ve paket
jp=Z.jpg;J=lambda im,q=82,r=1:(jp(im,q),None,r);AL=lambda t,r=0:(jp(t[0],82),jp(t[1],80)[0],r)
def eskiden(f,ad=None,i=None):H,b=Z.eski(KOK+'public/v/h/'+f);t=H['tex'][i] if ad is None else next(t for t in H['tex'] if t['ad']==ad);return((b(t['d']),(t['w'],t['h'])),b(t['a']) if t['a'] else None,1)
bz=D.bazalt();tf=D.tuf();DOKU=dict(duz=eskiden('p1.bin',i=0),ok=eskiden('p1.bin',i=13),kaldirim=eskiden('p5.bin','zemin'),bayrak=J(D.bayrak(),88,0),tuf=J(tf,84),tas0=J(tf.crop((200,200,456,456)),82),bazalt=J(bz,82),yiv=J(D.yiv(),84),step=J(D.step(),82),bag=J(D.bag(),80),yol=J(SD.yol(),88),yanyol=J(SD.yol(512),80),sokak=J(SD.sokak(),86),iz=J(D.tozyol(),86),toprak=J(Image.fromarray(np.clip(CD.toprak(512,512),0,255).astype('uint8')),80),sur=J(D.kaba(),82),camitas=J(D._tas(512),82),cati=J(D.kiremit(),84),ev0=J(D.cephe(0),84),ev1=J(D.cephe(1),82),ev2=J(D.cephe(2),82),ev3=J(D.cephe(3),84),kilim=J(D.kilim(),86,0),levha=J(D.levhalar(),86),oyma=AL(D.oyma()),agac=AL(SD.agac((112,122,48),.42,.40,tohum=3)),agac2=AL(SD.agac((150,122,44),.40,.42,tohum=7)),kavak=AL(D.kavak()),cali=AL(SD.cali()),ot=AL(D.ot(),1),asma=AL(D.asma()))
sis=[.86,.80,.735];gk=D.gok(KOK,Z.GN,sis);va=[]
for i,o in enumerate(H0['solids']):
    if o['k']=='koni':continue
    x,y,z,tx,tz=[float(v) for v in at(o['s'],o['d'])];va.append([i,round(x,2),round(y,2),round(z,2),round(math.atan2(tx,tz)+(rr(-.4,.4) if o['k']=='saman' else rr(0,6)),2)])
H4,b4=Z.eski(KOK+'public/v/h/p4.bin');vr_=[(np.frombuffer(b4(H4[k]['v']),'<f4'),np.frombuffer(b4(H4[k]['i']),'<u2'),b4(H4[k]['d'])) for k in('vr','vt')];BV,BI=balon_dik()
bv=np.zeros(len(BV),dtype=[('p','<f4',3),('c','u1',4)]);bv['p']=BV[:,:3];bv['c']=np.round(BV[:,3:]).astype('u1');print('balon üçgeni',len(BI)//3)
Z.GN=np.asarray(Z.GN);Z.paketle(KOK+'public/v/h/p8.bin',DOKU,dict(ad='kapadokya',sis=sis,sisK=.00017,sisU=.00010,uzak=14500,deniz=None,lamps=[],reds=[],smoke=[],varil=va,insan=yasam(),park=PARK,isik=H4.get('isik')),(jp(gk,88)[0],(2048,512)),*vr_,ham=dict(balon=(bv.tobytes(),BI.astype('<u2' if len(BV)<65536 else '<u4').tobytes())))
