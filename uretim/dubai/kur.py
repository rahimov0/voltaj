# Dubai pistini kurar. hat.py'nin başındaki veri klasöründe:
#   node uretim/dubai/veri.mjs > /tmp/dubai.json && python3 uretim/dubai/kur.py && node uretim/gorus.mjs 9
import json,math,random,os,sys,ast,heapq,struct,numpy as np,shapely
from collections import defaultdict
from shapely.geometry import Polygon,LineString,Point,box,MultiPoint
from shapely.geometry.polygon import orient
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf,gaussian_filter1d as gf1,map_coordinates
from PIL import Image,ImageDraw
BU=os.path.dirname(os.path.realpath(__file__));sys.path.insert(1,os.path.join(BU,'..','ciftlik'))
import cizer as Z,importlib.util as iu
# öğleden sonra: güneş güneybatıda, yolun üstünden sıcak ışık verir; kulelerin gölgesi yolu boydan boya kapatmaz
Z.GN=np.array([-.645,.616,.452]);Z.GN/=np.linalg.norm(Z.GN)
def isik(n):
    n=np.asarray(n,float);n=n/np.maximum(1e-9,np.linalg.norm(n,axis=-1,keepdims=True));d=np.maximum(0,n@Z.GN)[...,None];return (.62+.10*n[...,1:2])*np.array([.95,.98,1.06])+.66*d*np.array([1.14,.99,.80])
Z.isik=isik
import hat as HT
from hat import xy,xyc,colde
def yukle(ad,*y):m=iu.module_from_spec(sp:=iu.spec_from_file_location(ad,os.path.join(BU,*y)));sp.loader.exec_module(m);return m
D=yukle('dubaidoku','doku.py');SD=D.S
from cizer import ekle,dort,kutu,cubuk,donel,kure,Yer,GN,QI
KOK=os.path.join(BU,'..','..','');H0=json.load(open('/tmp/dubai.json'));KOT=H0['kot'];random.seed(971);rng=np.random.default_rng(971);rr=random.uniform;dem=HT.dem
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
_SA=ast.parse(open(os.path.join(BU,'..','susa','kur.py')).read())
def susadan(*ad):
    """Şuşa kurucusundaki ortak parçalar (yol, gölge, insan, araba, şerit) oradan alınır: aynı ad, burada tanımlı arazinin üstünde çalışır"""
    ad=set(ad);g=[];yok=set(ad)
    for n in _SA.body:
        h=[n.name] if isinstance(n,ast.FunctionDef) else[e.id for t in n.targets for e in(t.elts if isinstance(t,ast.Tuple) else[t]) if isinstance(e,ast.Name)] if isinstance(n,ast.Assign) else[]
        if ad&set(h):g.append(n);yok-=set(h)
    if yok:raise SystemExit(('susa/kur.py içinde yok',yok))
    exec(compile(ast.Module(g,[]),'susa/kur.py','exec'),globals())
YR=H0['yer'];DS=H0['DS'];NT=H0['N'];BITIS=H0['bitis'];ON=264;SON=BITIS+300;sec=np.arange(-ON//2,SON//2+1)%NT
KENTLER=[(YR['bulvar']-70,YR['bulvarson']-10)];kentmi=lambda s,p=0:any(a-p<s<b+p for a,b in KENTLER);CB=YR['col']-120 # CB: şehrin bittiği metre
susadan('al','P','Y','TX','N','SS','ag','at','W','kv','nz2','kenar','YP','dm','uclu','u4','CELIK','C_aci')
KH=gf1(HT.kopru(P),12,mode='nearest');YG0=Y-KH;KHs=lambda s:np.interp(np.asarray(s,float),SS,KH) # yolun köprüde yerden yüksekliği
def noktalar(g,col=0):
    c=g['coordinates'];t=g['type'];f=xyc if col else xy;return np.array([f(q) for q in([c] if t=='Point' else c if t=='LineString' else c[0] if t=='Polygon' else c[0][0] if t=='MultiPolygon' else sum(c,[]))])
def oku(ad):# iki klasördeki veri tek listede, k: 1 çöl
    o=[]
    for k,d in enumerate(('sehir','col')):
        if os.path.exists(f'{d}/{ad}.json'):o+=[dict(r,k=k) for r in json.load(open(f'{d}/{ad}.json'))]
    return o
def yerinde(k,q):# birleşme çizgisinin öte yanına taşan veri kullanılmaz: çölde şehir, şehirde çöl verisi görünmesin
    c=colde(*np.asarray(q,float).T);return float(np.min(c))>.9 if k else float(np.max(c))<.04
# ——— arazi: şehirde düz, çölde uydu yüksekliğinin üstüne rüzgârın dizdiği kum sırtları
def kumul(x,z):
    """bir yanı yatık bir yanı dik kum sırtları"""
    u=(x*.78+z*.62)/118+(nz2(x/260,z/260)-.5)*3.4+(nz2(x/90+7,z/90)-.5)*.8;f=u-np.floor(u);a=np.where(f<.72,f/.72,(1-f)/.28);a=a*a*(3-2*a);u2=(x*.5+z*.86)/41+(nz2(x/70+3,z/70)-.5)*2.2;f2=u2-np.floor(u2);b=np.where(f2<.7,f2/.7,(1-f2)/.3);return a*(2.5+7.5*nz2(x/330+2,z/330))+b*b*1.5
COLSINIF=('motorway','trunk','primary','secondary','tertiary','residential') # çölde yalnız asfalt yollar; kum onların kıyısında alçalır
_cy=[]
for _r in oku('segment'):
    if _r['subtype']=='road' and _r['class'] in COLSINIF:
        _q=noktalar(_r['g'],_r['k'])
        if float(colde(*_q.mean(0)))<.001:continue
        _d=np.r_[0,np.cumsum(np.hypot(*np.diff(_q,axis=0).T))];_t=np.arange(0,_d[-1]+8,8.);_cy.append(np.c_[np.interp(_t,_d,_q[:,0]),np.interp(_t,_d,_q[:,1])])
_CYT=cKDTree(np.concatenate(_cy))
def engin(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));k=colde(x,z);y=dm(x,z);m=k>.001
    if m.any():u=_CYT.query(np.c_[x[m],z[m]],distance_upper_bound=95)[0];y=np.array(y,float);y[m]+=kumul(x[m],z[m])*k[m]**2*sm(9,70,np.minimum(u,95))
    return y
UCR=H0['ucurum'];susadan('UCG','UCD_','ucd','ucw','yan')
def yukseklik(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));e,i=kenar(x,z);k=sm(4,42,e);q=np.c_[x.ravel(),z.ravel()];d,j=ag.query(q,k=6);w=1/(d*d+20)**1.5;o=((YG0[j]*w).sum(1)/w.sum(1)).reshape(x.shape);y=(o-.25)*(1-k)+engin(x,z)*k
    q=yan(x,z,i);w=ucw(i,q)*(1-sm(60,130,e));d=Y[i]-np.minimum(ucd(i,q)*np.maximum(0,e-1),20+.03*e);return y*(1-w)+np.minimum(y,d)*w
susadan('GZ','x0','nx','nz','XX','yer');YG=np.concatenate([yukseklik(XX[a:a+60],ZZ[a:a+60]) for a in range(0,len(XX),60)]);EG,IG=kenar(XX,ZZ)
kentte=lambda i:np.any([(SS[i]>a)&(SS[i]<b) for a,b in KENTLER],0)
def zem(x,z):
    e,i=kenar(x,z);q=yan(x,z,i);w=ucw(i,q);k=sm(0,9.5,e);k=k*(1-w)+sm(1,8,e)*w;return (YG0[i]-ucd(i,q)*np.maximum(0,e-1)*w)*(1-k)+yer(x,z)*k-.04+np.where(kentte(i),.16,0)*sm(.02,.12,e)
susadan('GW','gim','gd','SX','golge_agac','golge_yapi','golge','sy');print('ızgara',nx,nz,'boy',SON+ON)
# ——— öteki yollar: gerçek yol ağı. Köprüdeki parçalar yükselir, köprüye çıkan kollar yavaşça iner
GENIS={'motorway':10.5,'trunk':8.2,'primary':6.8,'secondary':6.2,'tertiary':4.8,'residential':3.2,'living_street':3.,'unclassified':3.4,'service':2.7}
OTO=[(-ON,2290),(YR['alkhail']+230,YR['lahbab']-420)];IC,KG=12.,14.6 # karşı yön: refüj eni, yolunun eni
otoda=lambda s:any(a<=s<=b for a,b in OTO)
def yolagi():
    S=[];G=defaultdict(list);kay=[];nd=lambda p:(round(p[0],1),round(p[1],1));R=[r for r in oku('segment') if r['subtype']=='road' and r['class'] in GENIS]
    for r in R:
        q=noktalar(r['g'],r['k']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
        if d[-1]<4 or not yerinde(r['k'],q) or r['k'] and r['class'] not in COLSINIF or float(ag.query(q[::max(1,len(q)//6)])[0].min())>1500:continue
        if any('is_tunnel' in f['values'] for f in(r['road_flags'] or [])):continue
        lv=[(a['value'],*(a['between'] or(0,1))) for a in(r['level_rules'] or []) if a['value'] and a['value']>0];t=np.unique(np.r_[d,np.arange(0,d[-1],7.),[u*d[-1] for a in lv for u in a[1:]]]);t=t[np.r_[True,np.diff(t)>.05]];K=np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])];h=np.zeros(len(t))
        for v,a,b in lv:h=np.maximum(h,np.where((t>=a*d[-1]-.1)&(t<=b*d[-1]+.1),7.7*min(v,2),0))
        _e,_i=kenar(K[:,0],K[:,1]);_f=Y[_i]-np.array(engin(K[:,0],K[:,1]));h=np.where((h>0)&(_e<GENIS[r['class']]+9)&(h-_f>1.2),np.maximum(h,_f+7.5),h) # yarış yolunun üstünden geçen köprünün altında en az 5,5 m boşluk
        n=[nd(p) for p in K]
        for a,b,l in zip(n,n[1:],np.diff(t)):G[a].append((b,l));G[b].append((a,l))
        kay+=[(-v,a) for v,a in zip(h,n) if v>0];S.append([r,K,n,h])
    KAP=set() # yarış yolunun üstüne düşen ama köprü olmayan noktalar: kolun inişi oraya taşınmaz, yoksa yolun üstünden alçak geçer
    for r,K,n,h in S:
        e=kenar(K[:,0],K[:,1])[0]
        if e.min()<25:KAP|={a for a,t in zip(n,(e<GENIS[r['class']]+4)&(h<=0)) if t}
    kop={a for _,a in kay};KAP-=kop;H={};Q=kay[:];heapq.heapify(Q)
    while Q:
        v,u=heapq.heappop(Q)
        if u in H or u in KAP:continue
        H[u]=-v
        for w,l in G[u]:
            if w not in H and -v-.058*l>.1:heapq.heappush(Q,(v+.058*l,w))
    o=[]
    for r,K,n,h in S:h=np.maximum(h,[H.get(a,0) for a in n]);h=np.where(h<.35,0,h);o.append((r,K,h,GENIS[r['class']]*(.52 if r.get('subclass')=='link' and r['class'] in('motorway','trunk','primary') else 1)))
    return o
KNT=(SS>KENTLER[0][0]-20)&(SS<KENTLER[0][1]+20);_KT=cKDTree(P[KNT]);bulvarda=lambda x,z:_KT.query((x,z))[0]
AGY=yolagi();AGY=[a for a in AGY if not(a[0]['class']=='service' and np.median(_KT.query(a[1])[0])<130)];print('yol parçası',len(AGY))
_K=np.concatenate([a[1] for a in AGY]);_G=np.concatenate([np.full(len(a[1]),a[3]) for a in AGY]);_H=np.concatenate([a[2] for a in AGY]);_T=cKDTree(_K)
def sokakta(x,z,m=0.):
    d,i=_T.query((x,z),k=4);return bool(np.any(d<_G[i]+m))
DOLU=[];HU=defaultdict(list);_nd=0
def bos(x,z,m=0):
    global _nd
    while _nd<len(DOLU):# büyük harita: dolu yerler 40 m'lik kutularda aranır
        a,b,r=DOLU[_nd];_nd+=1
        for i in range(int((a-r)//40),int((a+r)//40)+1):
            for j in range(int((b-r)//40),int((b+r)//40)+1):HU[i,j].append((a,b,r))
    if m>=0 and sokakta(x,z,.2+min(m,1.2)):return False
    return all(math.hypot(x-a,z-b)>r+m for i in{int((x-m)//40),int((x+m)//40)} for j in{int((z-m)//40),int((z+m)//40)} for a,b,r in HU.get((i,j),()))
susadan('yanda','agac')
def cokgen(r):
    c=r['g']['coordinates'];f=xyc if r['k'] else xy;o=[]
    for q in(c if r['g']['type']=='MultiPolygon' else[c] if r['g']['type']=='Polygon' else[]):
        p=Polygon([f(a) for a in q[0]],[[f(a) for a in h] for h in q[1:] if len(h)>3]).buffer(0);o+=[p] if p.geom_type=='Polygon' else list(getattr(p,'geoms',[]))
    return[p for p in o if p.geom_type=='Polygon' and p.area>1]
def kenarcizgi(L,R_,a,b):# yolun a..b parçasını soldan L, sağdan R_ metre dışarı alan çokgen
    S=np.arange(a,b+4.1,4.);S[-1]=min(S[-1],b);x,_,z,*_=at(S,-(W(S)+L));X,_,Q,*_=at(S,W(S)+R_);return Polygon(np.r_[np.c_[x,z],np.c_[X,Q][::-1]]).buffer(0)
koprulu=lambda s:float(KHs(s))>.3
# benim yolumun koridoru: köprüde zemin altından geçer, orada kesilmez
YOLT=shapely.union_all([kenarcizgi(IC+KG+1.5 if otoda(a) and otoda(a+20) else 8.4,8.4,a,min(a+20.,SON)) for a in np.arange(-ON,SON-1,20.) if not(koprulu(a) or koprulu(min(a+20,SON)))]);shapely.prepare(YOLT)
YOLB=shapely.union_all([LineString(P[i:i+7]).buffer(float(WD[i:i+7].mean())+2.2) for i in range(0,N-1,5)]);KORI=shapely.union_all([kenarcizgi(IC+KG+1.5 if otoda(a) and otoda(a+20) else 1.8,1.8,a,min(a+20.,SON)) for a in np.arange(-ON,SON-1,20.)]);shapely.prepare(YOLB);shapely.prepare(KORI)

# ——— binalar
KARO_C={'villa':(14.,7.),'carsi':(14.,7.),'giris':(24.,14.4),'yazili':(40.,40.)}
def prizma(ko,y0,y1,tex,s,renk=(1,1,1),dam=1,damc=(1.,1.,1.),ust=None,yans=1,alt=0,**k_):
    """taban çokgeninden yukarı: y1 sayı ya da köşe başına yükseklik. Camda yukarı çıktıkça gökyüzü yansıması artar"""
    ko=np.asarray(ko,float);n=len(ko);y1=np.broadcast_to(np.asarray(y1,float),(n,));mu,mv=KARO_C.get(tex,(24.,28.8));u0=0.;c=np.asarray(renk,float);U=ko if ust is None else np.asarray(ust,float);ca=tex.startswith('cam') or tex=='burj'
    for i in range(n):
        a,b,A,B=ko[i],ko[(i+1)%n],U[i],U[(i+1)%n];l=float(np.hypot(*(b-a)))
        if l<.25:continue
        nn=np.array([b[1]-a[1],0,-(b[0]-a[0])]);h0,h1=y1[i],y1[(i+1)%n];u1=u0+max(l/mu,.04) if l<3 else u0+max(1,round(l/3.))*3/mu;nv=max(1,math.ceil((max(h0,h1)-y0)/220))
        for j in range(nv):
            f0,f1=j/nv,(j+1)/nv;p=lambda q,Q,h,f:np.array([q[0]*(1-f)+Q[0]*f,y0+(h-y0)*f,q[1]*(1-f)+Q[1]*f]);V=[p(a,A,h0,f0),p(b,B,h1,f0),p(b,B,h1,f1),p(a,A,h0,f1)];v=[(q[1]-y0)/mv for q in V];t=[(.80+.34*min(1,(q[1]-y0)/90)) if ca and yans else (.90+.12*min(1,(q[1]-y0)/40)) for q in V];g=np.cross(V[1]-V[0],V[2]-V[0]);vk=math.floor(min(v));ekle(tex,s,V,[(u0,v[0]-vk),(u1,v[1]-vk),(u1,v[2]-vk),(u0,v[3]-vk)],isik(nn)[None]*c*np.array(t)[:,None]*(np.array([1,1.02,1.05]) if ca else 1),QI if g@nn>=0 else QI[::-1],**k_)
        u0=u1-math.floor(u1)
    if dam:
        po=Polygon(U).buffer(0)
        for q in(po.geoms if hasattr(po,'geoms') else[po]):
            if q.geom_type!='Polygon' or q.area<.5:continue
            T_=cKDTree(U)
            for t in uclu(q):hh=y1[T_.query(t)[1]];V=np.c_[t[:,0],hh,t[:,1]];m=t.mean(0);ekle('dam',s,V,t/24-np.round(m/24),isik([[0,1,0]]*3)*np.array(damc),[0,1,2] if np.cross(V[1]-V[0],V[2]-V[0])[1]>0 else[2,1,0],**k_)
def kose_(x,z):return 8000000+int((x+20000)//330)*90+int((z+20000)//330)
def sade(po,t=.6,en=22):
    po=po.simplify(t)
    while len(po.exterior.coords)>en:t*=1.5;po=po.simplify(t)
    return np.array(orient(po,1.).exterior.coords)[:-1]
def taban(ko):return float(np.median(yer(ko[:,0],ko[:,1]) if float(kenar(*ko.mean(0))[0])<320 else engin(ko[:,0],ko[:,1])))
Bn=oku('building');OZEL=[];say=defaultdict(int);EVLER=[];BIN=[]
def ozel(x,z,r):OZEL.append((x,z,r))
LL=lambda lon,lat:np.array(xy((lon,lat)))
BK=LL(55.27415,25.19719);EO=LL(55.28243,25.21754);EH=LL(55.28357,25.21767);MU=np.array([176.,-1549.]);SV1,SV2=LL(55.2703,25.20123),LL(55.27104,25.20173);AD=LL(55.27754,25.19958);OP=LL(55.27199,25.19562);WT=LL(55.28878,25.22763);FR=LL(55.30036,25.23549);GA=LL(55.2808,25.214);ZA1,ZA2=LL(55.29136,25.22744),LL(55.29248,25.22732);RR_=LL(55.27665,25.21167);CH=LL(55.27434,25.21165);AT=LL(55.27326,25.21013)
for p,r in((BK,75),(EO,30),(EH,30),(MU,46),(SV1,34),(SV2,34),(AD,34),(OP,50),(WT,26),(FR,40),(GA,40),(ZA1,34),(ZA2,34)):ozel(*p,r)
def yol_disi(po,pay=0.):
    """gerçeğinden geniş yol binaya değiyorsa bina kıyıya çekilir"""
    if not po.intersects(KORI):return po
    for _ in range(46):
        if not po.intersects(KORI):return po
        k=po.intersection(KORI).centroid;v=np.array([po.centroid.x-k.x,po.centroid.y-k.y]);l=np.hypot(*v)
        if l<.5:break
        po=shapely.transform(po,lambda p:p+v/l*.6)
    q=po.difference(KORI);return max(q.geoms,key=lambda g:g.area) if hasattr(q,'geoms') and len(q.geoms) else q
TONLAR=dict(bej=[(1.,.98,.94),(1.04,1.,.95),(.96,.92,.86)],beyaz=[(1.,1.,1.),(1.,.97,.92),(.95,.96,.98)],eski=[(1.,1.,1.),(1.05,1.02,.98),(.94,.90,.86)],villa=[(1.,1.,1.),(1.06,1.05,1.03),(1.,.95,.88),(.95,.90,.84)])
def ekran(ko,y,ust,s):
    """gökdelenin yola bakan yüzünde büyük ışıklı reklam ekranı"""
    m=ko.mean(0);i=max(0,int(ag.query(m)[1])-26);d=P[i]-m;d/=np.hypot(*d);en=None
    for a,b in zip(ko,np.roll(ko,-1,0)):
        l=float(np.hypot(*(b-a)));nn=np.array([b[1]-a[1],-(b[0]-a[0])])/max(l,.1)
        if l>11 and nn@d>.35 and (en is None or nn@d*l>en[0]):en=(nn@d*l,a,b,l,nn)
    if en is None:return
    _,a,b,l,nn=en;w=min(l*.82,26.);h=w/2;y0=y+min(rr(10,20),max(9.,ust-y-h-3));t_=(b-a)/l;c=(a+b)/2;k=random.randrange(8);u,v=k%2*.5,.75-k//2*.25;p=lambda q,yy,o:(c[0]+t_[0]*q+nn[0]*o,yy,c[1]+t_[1]*q+nn[1]*o);n3=np.array([nn[0],0,nn[1]]);q=[p(-w/2,y0,.45),p(w/2,y0,.45),p(w/2,y0+h,.45),p(-w/2,y0+h,.45)];g=np.cross(np.array(q[1])-q[0],np.array(q[3])-q[0])@n3
    dort('duz',s,p(-w/2-.4,y0-.4,.35),p(w/2+.4,y0-.4,.35),p(w/2+.4,y0+h+.4,.35),p(-w/2-.4,y0+h+.4,.35),u4 if 'u4' in globals() else [(0,0)]*4,(.10,.11,.12),n3)
    if g<0:q=[q[1],q[0],q[3],q[2]]
    dort('afis',s,*q,[(u+.004,v+.006),(u+.496,v+.006),(u+.496,v+.244),(u+.004,v+.244)],(1.4,1.4,1.4),n3)
def kule(po,h,x,z,e,ad):
    """gökdelen: alt katlarda camekân, gövde, geri çekilen tepe, bazısında anten"""
    A=po.area;uz=e>150;s=sy(x,z);k_=dict(uz=1,kose=kose_(x,z)) if uz else {};ko=sade(po,.5 if e<200 else 1.2,18 if e<200 else 9);y=taban(ko);bat=x<300 and z<1700;u=rr(0,1)
    if h>115:tex=random.choices(('cam0','cam1','cam2','cam3','cam4','beyaz','bej'),(26,14,10,20,16,8,6))[0]
    elif z>900 and x<500 and abs(x+300)<900:tex=random.choices(('bej','beyaz','cam0','cam3','cam4'),(44,26,10,10,10))[0]
    else:tex=random.choices(('eski','beyaz','bej','cam0','cam1','cam3','cam4','cam2'),(14,24,14,14,10,14,6,6))[0]
    c=np.array(random.choice(TONLAR.get(tex,[(1.,1.,1.),(1.05,1.03,1.),(.94,.97,1.02)])))*rr(.95,1.05);g=7.2 if e<130 and h>18 else 0
    if g:prizma(ko,y-.6,y+g,'giris',s,(1.,1.,1.),dam=0,**k_)
    T=y+h;ust=po.buffer(-min(3.4,math.sqrt(A)*.10)) if h>60 else None;ic=ust is not None and ust.geom_type=='Polygon' and ust.area>A*.4;h1=T-(rr(.05,.13)*h if ic else 0);prizma(ko,y+g if g else y-.6,h1,tex,s,c,damc=(.98,.97,.95),**k_)
    if ic:
        ku=sade(ust,1.,14);tp=u<.30 and h>90;prizma(ku,h1-.1,T,'cam4' if tex in('bej','beyaz','eski') and u>.6 else tex,s,c*1.03,**k_)
        if tp:o=ust.centroid;ku2=ku*.45+np.array([o.x,o.y])*.55;prizma(ku2,T-.1,T+h*.07,tex,s,c,**k_)
        if h>140 and rr(0,1)<.55:o=ust.centroid;donel(Yer(o.x,T,o.y),s,'duz',[0,h*.09,h*.20],[.9,.5,.08],[(.86,.88,.9)]*2,n=6,**k_)
    if e<95 and h>40 and tex!='eski' and rr(0,1)<.62:ekran(ko,y,h1,s)
    if not uz:
        for a,b in zip(ko,np.roll(ko,-1,0)):# dam korkuluğu
            nn=np.array([b[1]-a[1],0,-(b[0]-a[0])]);dort('duz',s,(a[0],h1-.05,a[1]),(b[0],h1-.05,b[1]),(b[0],h1+1.2,b[1]),(a[0],h1+1.2,a[1]),u4,c*.92,nn,cift=1)
    golge_yapi([tuple(q) for q in ko],min(h,190))
def alcak(po,h,x,z,e):
    A=po.area;uz=e>150;s=sy(x,z);k_=dict(uz=1,kose=kose_(x,z)) if uz else {};ko=sade(po,.6 if e<120 else 1.4,14 if e<120 else 7);y=taban(ko)
    if A>2600 and h>9:# alışveriş merkezi, fuar, otopark: altta camekân, üstte düz taş duvar
        g=7.2;prizma(ko,y-.6,y+g,'giris',s,(1.02,1.,.97),dam=0,**k_);prizma(ko,y+g,y+h,'carsi' if bulvarda(x,z)<90 else 'beton',s,(1.04,1.,.93) if bulvarda(x,z)<90 else (1.12,1.06,.96),**k_)
    else:
        tex='villa' if h<=11 else random.choice(('eski','bej','beyaz'));c=np.array(random.choice(TONLAR[tex]))*rr(.95,1.05);prizma(ko,y-.6,y+h,tex,s,c,damc=np.array((1.06,1.03,.98))*rr(.92,1.04),**k_)
        if e<90:
            for a,b in zip(ko,np.roll(ko,-1,0)):nn=np.array([b[1]-a[1],0,-(b[0]-a[0])]);dort('duz',s,(a[0],y+h-.05,a[1]),(b[0],y+h-.05,b[1]),(b[0],y+h+.8,b[1]),(a[0],y+h+.8,a[1]),u4,np.array((.90,.82,.70))*c,nn,cift=1)
    if e<240:golge_yapi([tuple(q) for q in ko],h)
CW=[]
for b in Bn:
    pl=cokgen(b)
    if not pl:continue
    po=max(pl,key=lambda q:q.area);A=po.area;x,z=po.centroid.x,po.centroid.y;e=float(kenar(x,z)[0]);h=b['height'] or (b['num_floors'] or 0)*3.6
    if A<28 or not yerinde(b['k'],[(x,z)]) or e>5200 or(e>640 and not h>45):continue
    if any(math.hypot(x-a,z-c)<r for a,c,r in OZEL) and not(A>9000):continue
    if h>330 and math.dist((x,z),BK)>90:h=min(h,365)
    if not h:# haritada yükseklik yoksa: yeri ve taban alanı belirler
        if b['k']:h=rr(4,7)
        elif min(e,abs(e))<120 and z<300 and x<700 and A>600:h=rr(38,120)
        elif -1200<x<900 and 300<z<2700 and A>520 and A<5200:h=rr(46,130)
        elif A>5200:h=rr(14,24)
        elif A>900 and e<500:h=rr(14,38)
        else:h=rr(5,10)
    if b['k']:h=min(h,rr(4,8.5)) # Lahbab: tek ve iki katlı evler
    h=max(3.6,h)
    if A>12000 and h>70:h=rr(20,30)
    if e<44:
        po=yol_disi(po)
        if po.is_empty or po.geom_type!='Polygon' or po.area<26:continue
    x,z=po.centroid.x,po.centroid.y;r_=po.minimum_rotated_rectangle
    if e<700:BIN.append(po)
    if h>26:kule(po,h,x,z,e,None);say['kule']+=1
    else:alcak(po,h,x,z,e);say['alcak']+=1
    if e<340:
        q=np.array(r_.exterior.coords)[:4];k=q[1]-q[0];l=q[2]-q[1];n1,n2=max(1,round(np.hypot(*k)/14)),max(1,round(np.hypot(*l)/14))
        if po.area/r_.area>.6:
            for i in range(n1):
                for j in range(n2):c=q[0]+k*(i+.5)/n1+l*(j+.5)/n2;DOLU.append((float(c[0]),float(c[1]),float(math.hypot(np.hypot(*k)/n1,np.hypot(*l)/n2)/2+.6)))
        else:c=np.array(po.exterior.segmentize(8).coords);DOLU.extend((float(a),float(b_),4.) for a,b_ in c)
    EVLER.append((x,z))
EVA=cKDTree(EVLER);evden=lambda x,z:EVA.query(np.c_[np.ravel(x),np.ravel(z)])[0].reshape(np.shape(x));print('yapı',dict(say))

# ——— simge yapılar
def cember(c,a,b,yon=0.,n=20,t0=0,t1=2*math.pi):t=np.linspace(t0,t1,n,endpoint=t1-t0<6.28);X,Q=np.cos(t)*a,np.sin(t)*b;return np.c_[c[0]+X*math.cos(yon)-Q*math.sin(yon),c[1]+X*math.sin(yon)+Q*math.cos(yon)]
def yaka(c,r,u):DOLU.append((float(c[0]),float(c[1]),float(r)));golge_yapi([tuple(q) for q in cember(c,r*.7,r*.7,n=10)],min(u,260))
def burj_khalifa(c):
    """üç kanatlı Y plan, spiral çizerek kısalan 27 basamak, tepede çelik iğne: 828 m"""
    y=float(engin(*c));s=sy(*c);K=dict(uz=1,kose=6000001);G_=(1.03,1.04,1.05)
    def kanat(a,L,w,h0,h1):
        d=np.array([math.cos(a),math.sin(a)]);n=np.array([-d[1],d[0]]);u=[c+n*w,*[c+d*(L-w)+(d*math.cos(t)+n*math.sin(t))*w for t in np.linspace(math.pi/2,-math.pi/2,7)],c-n*w];u=np.array(u);u=np.array(orient(Polygon(u),1.).exterior.coords)[:-1];prizma(u,y+h0,y+h1,'burj',s,G_,damc=(.9,.93,.96),**K)
    H=lambda j:78+(596-78)*(max(0,j)/26)**.93;a0=math.radians(50)
    for k in range(3):
        a=a0+k*2.0944;o=0.
        for n in range(9):h=H(3*n+k);L=66-5.7*n;w=12.4-.62*n;kanat(a,L,w,o-(1 if o else 3),h);o=h
    for r,h0,h1 in((15,-3,612),(11.5,610,655),(8.6,654,690)):prizma(cember(c,r,r,n=12),y+h0,y+h1,'burj',s,G_,damc=(.9,.93,.96),**K)
    donel(Yer(c[0],y,c[1]),s,'duz',[689,716,717,752,753,790,791,828],[5.4,4.6,3.5,3.,2.1,1.6,1.,.25],[(.82,.86,.90)]*7,n=10,**K)
    for h in(148,292,436,560):# mekanik katlar: koyu kuşak
        for k in range(3):
            n=next((n for n in range(9) if H(3*n+k)>h+6),None)
            if n is None:continue
            a=a0+k*2.0944;L=66-5.7*n;w=12.4-.62*n;d=np.array([math.cos(a),math.sin(a)]);q=np.array([-d[1],d[0]]);u=np.array([c+d*4+q*(w+.25),*[c+d*(L-w)+(d*math.cos(t)+q*math.sin(t))*(w+.25) for t in np.linspace(math.pi/2,-math.pi/2,7)],c+d*4-q*(w+.25)]);prizma(np.array(orient(Polygon(u),1.).exterior.coords)[:-1],y+h,y+h+7,'cam4',s,(.8,.85,.95),dam=0,**K)
    yaka(c,64,260)
burj_khalifa(BK)
def emirates(c,h,yon,tex):
    """üçgen planlı ikiz kuleler: eğik kesilmiş tepe, arkasında ince direk"""
    y=float(yer(*c));s=sy(*c);R=30.;u=[c+R*np.array([math.cos(yon+k*2.0944),math.sin(yon+k*2.0944)]) for k in range(3)];ko=[];hh=[]
    for k in range(3):
        a,b=u[k],u[(k+1)%3]
        for t in(.06,.5,.94):ko.append(a*(1-t)+b*t);hh.append(h if k==0 and t<.1 or k==2 and t>.9 else h*(.80 if t==.5 else .74) if k!=1 else h*.70)
    ko=np.array(ko);hh=np.array(hh)
    if Polygon(ko).exterior.is_ccw is False:ko,hh=ko[::-1],hh[::-1]
    prizma(ko,y-1,y+hh,tex,s,(1.06,1.07,1.08),damc=(1.,1.03,1.06),uz=1,kose=6000002);o=u[0]*.88+c*.12;donel(Yer(o[0],y+h*.94,o[1]),s,'duz',[0,h*.06,h*.17],[1.3,.9,.12],[(.9,.92,.94)]*2,n=7,uz=1,kose=6000002);kt=cember(c,40,40,n=16);prizma(kt,y-.6,y+16,'giris',s,uz=1,kose=6000002);yaka(c,38,h)
emirates(EO,355,-2.2,'burj');emirates(EH,309,.94,'cam3')
def muze(c,yon):
    """Gelecek Müzesi: yeşil tepenin üstünde ortası boş çelik halka, üstünde yazı"""
    y=float(yer(*c));s=sy(*c);T=Yer(c[0],y,c[1],yon);n,m=44,18;K=dict(uz=1,kose=6000003);V=np.zeros((n+1,m+1,3));Nn=np.zeros((n+1,m+1,3))
    for i in range(n+1):
        a=i/n*2*math.pi;R1,R2=26.,24.5;o=np.array([math.cos(a)*R1,47+math.sin(a)*R2]);d=np.array([math.cos(a)/R1,math.sin(a)/R2]);d/=np.hypot(*d);r=12.6-1.6*math.sin(a);dz=17.5-1.5*math.sin(a)
        for j in range(m+1):b=j/m*2*math.pi;V[i,j]=T(o[0]+d[0]*r*math.cos(b),o[1]+d[1]*r*math.cos(b),dz*math.sin(b));Nn[i,j]=T.yon(d[0]*math.cos(b)/r,d[1]*math.cos(b)/r,math.sin(b)/dz)
    Nn/=np.linalg.norm(Nn,axis=-1,keepdims=True);i,j=np.mgrid[0:n,0:m];o=(i*(m+1)+j).ravel();U=np.stack(np.broadcast_arrays(np.arange(n+1)[:,None]/n*4.,np.arange(m+1)[None]/m*2.),-1);C=isik(Nn)*np.array((1.04,1.07,1.10))*(.86+.24*np.clip(Nn[...,1:2],0,1));ekle('yazili',s,V.reshape(-1,3),U,C.reshape(-1,3),np.stack([o,o+m+1,o+1,o+1,o+m+1,o+m+2],1).ravel(),cift=1,**K)
    q=[(46,-.5),(40,4),(32,8.4),(22,11.4),(12,13),(.2,13.4)];[ekle('cim',s,[p for k in range(21) for p in(T(math.cos(k/20*6.2832)*a[0],a[1],math.sin(k/20*6.2832)*a[0]*.8),T(math.cos(k/20*6.2832)*b[0],b[1],math.sin(k/20*6.2832)*b[0]*.8))],[p for k in range(21) for p in((math.cos(k/20*6.2832)*a[0]/10,math.sin(k/20*6.2832)*a[0]/10),(math.cos(k/20*6.2832)*b[0]/10,math.sin(k/20*6.2832)*b[0]/10))],np.repeat([isik(T.yon(math.cos(k/20*6.2832)*.35,1,math.sin(k/20*6.2832)*.35)) for k in range(21)],2,0),[w for k in range(20) for w in(k*2,k*2+1,k*2+2,k*2+1,k*2+3,k*2+2)],cift=1,**K) for a,b in zip(q,q[1:])];yaka(c,47,70)
muze(MU,math.radians(64))
def sky_view():# iki oval kule, tepede kavuk biçimli köprü
    s=sy(*SV1);K=dict(uz=1,kose=6000004);y=float(yer(*SV1));v=SV2-SV1;yon=math.atan2(v[1],v[0])+1.2
    for c,h in((SV1,262),(SV2,237)):prizma(cember(c,24,13,yon,18),y-1,y+h,'cam4',s,(1.25,1.22,1.2),**K);prizma(cember(c,24.4,4,yon,10),y+20,y+h+7,'cam3',s,(1.1,1.08,1.05),**K);yaka(c,24,h)
    d=v/np.hypot(*v);a,b=SV1-d*17,SV2+d*22;m=(a+b)/2;L=float(np.hypot(*(b-a)))/2;yn=math.atan2(d[1],d[0])
    for r0,r1,h0,h1,t in((.80,1.,206,213,'burj'),(1.,1.,213,221,'cam4'),(1.,.86,221,225,'burj')):prizma(cember(m,L*r0,11*r0,yn,18),y+h0,y+h1,t,s,(1.1,1.1,1.1),ust=cember(m,L*r1,11*r1,yn,18),**K)
sky_view()
def address(c):# basamaklı, tepesi iki yaylı oval kule
    s=sy(*c);K=dict(uz=1,kose=6000005);y=float(yer(*c));yn=.55
    for a,b,h0,h1 in((40,22,-1,24),(31,15,23,196),(26,13,195,232),(19,10.5,231,258)):prizma(cember(c,a,b,yn,20),y+h0,y+h1,'giris' if h0<0 else 'beyaz' if h0<200 else 'cam3',s,(1.02,.97,.90),**K)
    for q in(-1,1):
        o=[(c+np.array([math.cos(yn),math.sin(yn)])*q*r,h) for r,h in((18,254),(17,272),(12.5,288),(6,299),(0,303))]
        for (p,h),(r,g) in zip(o,o[1:]):cubuk('duz',s,(p[0],y+h,p[1]),(r[0],y+g,r[1]),1.5,(.96,.92,.86),**K)
    donel(Yer(c[0],y+256,c[1]),s,'duz',[0,46,70],[1.2,.8,.1],[(.9,.9,.9)]*2,n=6,**K);yaka(c,38,240)
address(AD)
def opera(c):# yelkenli tekne biçimli cam opera
    s=sy(*c);K=dict(uz=1,kose=6000006);y=float(yer(*c));yn=2.45
    def tekne(a,b):t=np.linspace(-1,1,12);u=np.r_[np.c_[t*a,b*(1-np.abs(t)**2.4)],np.c_[t[::-1][1:-1]*a*.96,-b*(1-np.abs(t[::-1][1:-1])**2.4)]];return np.c_[c[0]+u[:,0]*math.cos(yn)-u[:,1]*math.sin(yn),c[1]+u[:,0]*math.sin(yn)+u[:,1]*math.cos(yn)]
    q=lambda k:np.array(orient(Polygon(k),1.).exterior.coords)[:-1];prizma(tekne(40,20)[::1],y-1,y+22,'cam4',s,(1.2,1.2,1.2),ust=tekne(50,25),**K);prizma(tekne(56,28),y+22,y+24.5,'beton',s,(1.1,1.08,1.02),ust=tekne(58,29),**K);yaka(c,46,24)
opera(OP)
def ticaret(c):# Dünya Ticaret Merkezi: 1979'un beton kafesli kulesi, yuvarlak köşeli pencereler
    s=sy(*c);K=dict(uz=1,kose=6000007);y=float(yer(*c));a=math.radians(32);d=np.array([math.cos(a),math.sin(a)]);n=np.array([-d[1],d[0]]);q=lambda r:np.array([c+d*i*r+n*j*r for i,j in((-1,-1),(1,-1),(1,1),(-1,1))]);prizma(cember(c,36,36,n=16),y-.6,y+10,'giris',s,**K);prizma(q(17),y+9,y+138,'eski',s,(1.12,1.10,1.06),**K);prizma(q(15.5),y+137,y+145,'cam4',s,**K);prizma(q(17.2),y+144,y+149,'beton',s,(1.15,1.12,1.06),**K);donel(Yer(c[0],y+149,c[1]),s,'duz',[0,16,35],[.8,.5,.1],[(.95,.95,.95),(.9,.2,.15)],n=6,**K);yaka(c,36,149)
ticaret(WT)
def cerceve(c):# Dubai Çerçevesi
    s=sy(*c);K=dict(uz=1,kose=6000008);y=float(engin(*c));T=Yer(c[0],y,c[1],math.radians(20));g=(1.25,1.02,.62)
    for q in(-1,1):kutu(T,s,'metal',q*41-5.5,q*41+5.5,0,150,-4,4,g,8,**K)
    kutu(T,s,'metal',-46.5,46.5,139,150,-4,4,g,8,alt=True,**K);kutu(T,s,'metal',-46.5,46.5,0,9,-9,9,g,8,**K)
cerceve(FR)
def difc(c):# Finans Merkezi kapısı: taş kaplı dev kemer
    s=sy(*c);y=float(yer(*c));T=Yer(c[0],y,c[1],math.radians(58));k=(1.02,1.,.98)
    for q in(-1,1):kutu(T,s,'eski',q*22-9,q*22+9,-1,52,-12,12,k,24)
    kutu(T,s,'eski',-31,31,40,58,-12,12,k,24,alt=True);yaka(c,34,58)
difc(GA)
def zabeel():# iki kule, aralarından yola taşan yatay kule
    s=sy(*ZA1);K=dict(uz=1,kose=6000009);y=float(yer(*ZA1));f=lambda c,a,b,yn:np.array([c+np.array([math.cos(yn)*i*a-math.sin(yn)*j*b,math.sin(yn)*i*a+math.cos(yn)*j*b]) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))]);yn=math.radians(8);prizma(f(ZA1,20,15,yn),y-1,y+301,'cam0',s,(.95,.97,1.),**K);prizma(f(ZA2,18,15,yn),y-1,y+241,'cam4',s,(1.1,1.1,1.1),**K);prizma(f((ZA1+ZA2)/2-np.array([26,0]),112,11,yn),y+100,y+121,'cam3',s,(1.05,1.05,1.05),**K);yaka(ZA1,30,300);yaka(ZA2,30,240)
zabeel()
def igne(c,h,**k):y=float(yer(*c));donel(Yer(c[0],y+h,c[1]),sy(*c),'duz',[0,14,44],[1.6,.8,.1],[(.95,.95,.96)]*2,n=6,uz=1,kose=6000010)
igne(CH,212);igne(RR_,318)
# ——— metro: kırmızı hat, yolun yanında ayaklar üstünde; altın kabuklu istasyonlar, üst geçitler
def metro():
    M=[]
    for r in oku('segment'):
        if r['subtype']=='rail' and r['class'] in('subway','light_rail','standard_gauge','unknown') and not r['k']:q=noktalar(r['g']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];t=np.arange(0,d[-1],4.);M.append(np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])])
    M=np.concatenate(M);M=M[(M[:,1]>-3300)&(M[:,1]<1700)&(M[:,0]<1100)&(M[:,0]>-2600)];o=[]
    for z in np.arange(-3300,1700,20.):
        k=abs(M[:,1]-z)<14
        if k.sum()>1:o.append((np.median(M[k,0]),z))
    o=np.array(o);x=gf1(o[:,0],2);K=HT.esit(np.c_[x,o[:,1]],8.);return HT.esit(gf1(K,3,axis=0,mode='nearest'),8.)
MT=metro();MD=kenar(MT[:,0],MT[:,1])[0];MY=np.array([float(engin(*p)) for p in MT]);_kr=np.array([9.4+6.2*float(np.exp(-(((p[1]-150)/330)**2)*2)) for p in MT]);MY=gf1(MY+_kr,4,mode='nearest');Mt=np.gradient(MT,axis=0);Mt/=np.hypot(*Mt.T)[:,None];Mn=np.c_[-Mt[:,1],Mt[:,0]];print('metro',len(MT)*8,'m, yola en yakın',MD.min())
def kiris(K,y,nn,w,s_,prof,tex,m,renk,**k):
    """profil boyunca uzayan kiriş: prof (yan, yukarı) noktaları"""
    for i in range(len(K)-1):
        s=s_(i)
        for (a,b),(c,d) in zip(prof,prof[1:]):
            p=lambda j,u,v:np.array([K[j][0]+nn[j][0]*u,y[j]+v,K[j][1]+nn[j][1]*u]);L=float(np.hypot(*(K[i+1]-K[i])));H=math.hypot(c-a,d-b);t=np.array([K[i+1][0]-K[i][0],0,K[i+1][1]-K[i][1]])/max(L,.01);yo=np.array([nn[i][0]*(d-b),-(c-a),nn[i][1]*(d-b)])*-1.;dort(tex,s,p(i,a,b),p(i+1,a,b),p(i+1,c,d),p(i,c,d),[(0,0),(L/m,0),(L/m,H/m),(0,H/m)],renk,yo,cift=1,**k)
def metro_ciz():
    pr=[(4.6,1.5),(4.6,-.1),(2.2,-1.9),(-2.2,-1.9),(-4.6,-.1),(-4.6,1.5),(-4.25,1.5),(-4.25,.1),(4.25,.1),(4.25,1.5),(4.6,1.5)]
    for i in range(0,len(MT)-1):
        e=MD[i];uz=e>260;kiris(MT[i:i+2],MY[i:i+2],Mn[i:i+2],0,lambda _:sy(*MT[i]),pr if e<140 else pr[:6],'beton',8.,(1.02,1.,.97),**(dict(uz=1,kose=8300000+i//40) if uz else {}))
        if i%4==0:
            y=float(engin(*MT[i])) if e>300 else float(yer(*MT[i]));h=MY[i]-y-1.9;T=Yer(MT[i,0],y,MT[i,1],math.atan2(*Mt[i]))
            if sokakta(*MT[i],-1.) or abs(e)<2 and KH[int(kenar(*MT[i])[1])]>.3:continue
            donel(T,sy(*MT[i]),'beton',[-.5,h-2.6,h],[1.05,1.05,2.3],[(1.,.98,.95)]*2,n=10,uk=1,m=8,**(dict(uz=1,kose=8300000+i//40) if uz else {}));DOLU.append((*MT[i],1.7))
metro_ciz()
def tren(i0,vag=5):# mavi beyaz sürücüsüz tren
    for v in range(vag):
        i=i0+v*2;c=(MT[i]+MT[i+1]+MT[i+2])/3+Mn[i]*2.0;T=Yer(c[0],MY[i]+.35,c[1],math.atan2(*Mt[i]));s=sy(*c);b=(1.18,1.2,1.22);kutu(T,s,'duz',-1.35,1.35,.2,1.2,-7.8,7.8,(.16,.42,.74),9);kutu(T,s,'duz',-1.35,1.35,1.2,2.5,-7.8,7.8,(.12,.16,.20),9);kutu(T,s,'duz',-1.35,1.35,2.5,3.5,-7.8,7.8,b,9)
        for z in(-5.4,-1.8,1.8,5.4):
            for q in(-1,1):dort('duz',s,T(q*1.37,.3,z-.8),T(q*1.37,.3,z+.8),T(q*1.37,2.9,z+.8),T(q*1.37,2.9,z-.8),u4,b,T.yon(q,0,0),dek=1)
ISTASYON=[LL(55.28501,25.22476),LL(55.27986,25.2172),LL(55.27552,25.21130),LL(55.2696,25.20155)]
def istasyon(c):
    i=int(np.hypot(*(MT-c).T).argmin());c=MT[i];y=MY[i];s=sy(*c);T=Yer(c[0],y,c[1],math.atan2(*Mt[i]));L,B,Hh=62.,13.5,15.;n,m=20,14;K={};V=np.zeros((n+1,m+1,3))
    for a in range(n+1):
        t=a/n*2-1;w=(1-abs(t)**2.6)**.5+.02;h=(1-abs(t)**3.)**.6+.02
        for b in range(m+1):g=(b/m)*math.pi*1.24-.12*math.pi;V[a,b]=T(-math.cos(g)*B*w,-5.+(max(-.3,math.sin(g))*Hh+1.5)*h,t*L)
    G1=np.gradient(V,axis=0);G2=np.gradient(V,axis=1);Nn=np.cross(G1,G2);Nn/=np.maximum(np.linalg.norm(Nn,axis=-1,keepdims=True),1e-6);Nn*=np.where(((V-T(0,-2,0))*Nn).sum(-1,keepdims=True)<0,-1,1);a,b=np.mgrid[0:n,0:m];o=(a*(m+1)+b).ravel();U=np.stack(np.broadcast_arrays(np.arange(n+1)[:,None]*.5,np.arange(m+1)[None]*.36),-1);ekle('metal',s,V.reshape(-1,3),U,(isik(Nn)*np.array((1.06,1.,.92))).reshape(-1,3),np.stack([o,o+m+1,o+1,o+1,o+m+1,o+m+2],1).ravel(),cift=1)
    yz=float(yer(*c));kutu(Yer(c[0],yz,c[1],math.atan2(*Mt[i])),s,'cam3',-9,9,-.5,y-yz-1.6,-36,36,(1.,1.,1.),24);DOLU.extend((*(c+Mt[i]*k),11.) for k in range(-54,55,12));golge_yapi([tuple(T(q*B,0,k*L*.9)[[0,2]]) for q,k in((-1,-1),(1,-1),(1,1),(-1,1))],y-yz+9);return c,y
IST_=[istasyon(c) for c in ISTASYON]
for i in(40,120,190,260,330):tren(i)
def ustgecit(s,sag=26,yk=6.9):
    """yolun üstünden geçen cam yürüyüş tüneli: istasyondan karşı kaldırıma"""
    x,y,z,tx,tz=[float(v) for v in at(s)];sol=-(float(W(s))+IC+KG+16);y=float(np.interp(s,SS,Y))+yk;T=Yer(x,y,z,math.atan2(tx,tz));k=s+ON;w=float(W(s));R=w+sag;kutu(T,k,'beton',sol,R,-.5,.15,-2.4,2.4,(1.05,1.02,.98),8,alt=True)
    for q in(-1,1):dort('cam4',k,T(sol,.15,q*2.3),T(R,.15,q*2.3),T(R,2.7,q*2.3),T(sol,2.7,q*2.3),[(0,.27),((R-sol)/24,.27),((R-sol)/24,.36),(0,.36)],(1.7,1.75,1.8),T.yon(0,0,q),cift=1)
    n=8;c=[(-math.cos(i/n*math.pi)*2.8,2.55+math.sin(i/n*math.pi)*1.25) for i in range(n+1)]
    for(a,b),(d,e) in zip(c,c[1:]):dort('metal',k,T(sol,b,a),T(R,b,a),T(R,e,d),T(sol,e,d),[(0,0),((R-sol)/8,0),((R-sol)/8,.2),(0,.2)],(1.05,1.,.92),T.yon(0,b+e-5,a+d),cift=1)
    for d in(sol+1.5,-w-IC/2,w+3.2,R-1.5):p=T(d,0,0);g=float(yer(p[0],p[2]))-y;kutu(T,k,'beton',d-.7,d+.7,g-.5,-.5,-1.,1.,(1.,.98,.95),8);DOLU.append((p[0],p[2],2.))
for c,_ in IST_[:3]:ustgecit(float(SS[ag.query(c)[1]])+4)
for s_ in(640.,1905.):ustgecit(s_)

# ——— köprü ve viyadükler: benim yolumun ve karşı yönün altı; öteki yolların köprüleri
def duvarkes(Q,d,ic,k_=None):
    """yolun kenarında New Jersey beton bariyer: d(s) yanal yer, ic: yola bakan yön"""
    d=np.array([d(s) for s in Q]);pr=[(.0,-.1),(.05,.30),(.22,.84),(.38,.84),(.55,-.1)]
    for (a,b),(c,e) in zip(pr,pr[1:]):
        x,y,z,tx,tz=at(Q,d-ic*a);X,Y_,Q_,*_=at(Q,d-ic*c);V=np.stack([np.c_[x,y+b,z],np.c_[X,Y_+e,Q_]],1);h=e-b;n_=np.stack([-tz*ic*h,np.full(len(Q),(c-a)),tx*ic*h],1);C=np.repeat(isik(n_)[:,None]*np.array((1.02,1.,.95)),2,1);u=(np.asarray(Q)-Q[0])/8;I=[]
        for i in range(len(Q)-1):o=i*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
        ekle('beton',Q[0]+ON,V,np.stack([np.c_[u,u*0+a],np.c_[u,u*0+c+.2]],1),C,I,cift=1)
def parcala(a,b,f,ad=4.,en=17):
    S=np.arange(a,b+.1,ad);t=[f(float(s)) for s in S];i=0
    while i<len(S):
        if not t[i]:i+=1;continue
        j=i
        while j+1<len(S) and t[j+1] and j-i<en:j+=1
        if j>i:yield S[i:j+1]
        i=j if j>i else i+1
def tabliye(fa,fb,s0,s1,alti=1):
    """yükselen yolun gövdesi: alçakken istinat duvarı, yüksekte kiriş ve ayak"""
    for Q in parcala(s0,s1,lambda s:koprulu(s)):
        for q,f in((-1,fa),(1,fb)):
            d=np.array([f(s) for s in Q]);x,y,z,tx,tz=at(Q,d);h=KHs(Q);g=np.array([float(yer(a,b)) for a,b in zip(x,z)]);dp=np.where(h<3.4,y-g+.6,1.5);V=np.stack([np.c_[x,y-dp,z],np.c_[x,y+.02,z]],1);C=np.repeat(isik(np.c_[-tz*q,tx*0,tx*q])[:,None]*np.array((1.,.98,.94)),2,1);u=(Q-Q[0])/8;I=[]
            for i in range(len(Q)-1):o=i*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
            ekle('beton',Q[0]+ON,V,np.stack([np.c_[u,-dp/8],np.c_[u,u*0]],1),C,I,cift=1)
        a=np.array([fa(s) for s in Q]);b=np.array([fb(s) for s in Q]);x,y,z,*_=at(Q,a);X,Y_,Q_,*_=at(Q,b);h=KHs(Q)
        for i in range(len(Q)-1):
            if h[i]>=3.4:dort('beton',Q[0]+ON,(x[i],y[i]-1.5,z[i]),(X[i],Y_[i]-1.5,Q_[i]),(X[i+1],Y_[i+1]-1.5,Q_[i+1]),(x[i+1],y[i+1]-1.5,z[i+1]),[(0,0),(3,0),(3,.5),(0,.5)],(.62,.60,.58),(0,-1,0),cift=1)
    for s in np.arange(math.ceil(s0/34)*34,s1,34.):
        if KHs(s)<3.4:continue
        for u in(.24,.76):
            d=fa(s)*(1-u)+fb(s)*u;x,y,z,tx,tz=[float(v) for v in at(s,d)]
            if sokakta(x,z,-.6):continue
            g=float(yer(x,z));T=Yer(x,g,z,math.atan2(tx,tz));kutu(T,s+ON,'beton',-1.1,1.1,-.5,y-g-1.5,-.9,.9,(.94,.92,.88),8);kutu(T,s+ON,'beton',-4.4,4.4,y-g-2.7,y-g-1.5,-1.1,1.1,(.94,.92,.88),8,alt=True);DOLU.append((x,z,1.8))
tabliye(lambda s:-float(W(s))-.6,lambda s:float(W(s))+.6,-ON,SON)
for a,b in OTO:tabliye(lambda s:-float(W(s))-IC-KG-.6,lambda s:-float(W(s))-IC+.6,a,b)
def ustyol():
    """haritadaki öteki köprüler ve rampalar"""
    n=0
    for q_,(r,K,h,w) in enumerate(AGY):
        if h.max()<.35 or r['class'] in('service','residential'):continue
        e,ix=kenar(K[:,0],K[:,1])
        if e.min()>430:continue
        T_=np.gradient(K,axis=0);T_/=np.maximum(np.hypot(*T_.T),1e-6)[:,None];nn=np.c_[-T_[:,1],T_[:,0]];g=np.array([float(yer(*p)) if a<300 else float(engin(*p)) for p,a in zip(K,e)]);y=g+gf1(h,1.2,mode='nearest')+.06+.02*(q_%5);yk=(e<w+2.5+np.where([otoda(float(SS[i])) for i in ix],IC+KG,0))&(y-Y[ix]<6.55)&(y-Y[ix]>-6.2);ok=(h>.3)&~yk&(e<430);uzak_=e.min()>170;k_=dict(uz=1,kose=8200000+int(K[0,0]//300)*70+int(K[0,1]//300)) if uzak_ else {};d=np.r_[0,np.cumsum(np.hypot(*np.diff(K,axis=0).T))]
        for i in range(len(K)-1):
            if not(ok[i] and ok[i+1]):continue
            n+=1;s=sy(*K[i]);A,B,C_,D_=K[i]-nn[i]*w,K[i]+nn[i]*w,K[i+1]+nn[i+1]*w,K[i+1]-nn[i+1]*w;v0,v1=d[i]/26,d[i+1]/26;o=math.floor(v0);p=lambda q,a:(q[0],a,q[1]);dort('yanyol',s,p(A,y[i]),p(B,y[i]),p(C_,y[i+1]),p(D_,y[i+1]),[(0,v0-o),(1 if w>6 else .5,v0-o),(1 if w>6 else .5,v1-o),(0,v1-o)],(1,1,1),(0,1,0),cift=1,**k_)
            for q,(a,b),z_ in((-1,(A,D_),0),(1,(B,C_),0)):
                N_=(nn[i][0]*q,0,nn[i][1]*q);d0,d1=[min(1.5,y[j]-g[j]+.4) if h[j]>3 else y[j]-g[j]+.4 for j in(i,i+1)];L=float(np.hypot(*(b-a)));dort('beton',s,p(a,y[i]-d0),p(b,y[i+1]-d1),p(b,y[i+1]+.85),p(a,y[i]+.85),[(0,0),(L/8,0),(L/8,(d1+.85)/8),(0,(d0+.85)/8)],(1.,.98,.94),N_,cift=1,**k_)
            if h[i]>3:
                dort('beton',s,p(A,y[i]-1.4),p(B,y[i]-1.4),p(C_,y[i+1]-1.4),p(D_,y[i+1]-1.4),[(0,0),(1,0),(1,1),(0,1)],(.62,.60,.58),(0,-1,0),cift=1,**k_)
                if i%5==0 and not yk[i] and e[i]>2.5 and not(otoda(float(SS[ix[i]])) and e[i]<IC+KG+3) and not np.any((np.hypot(*(_K-K[i]).T)<_G+1.)&(_H<h[i]-3)):donel(Yer(K[i,0],g[i],K[i,1]),s,'beton',[-.5,y[i]-g[i]-1.4],[1.,1.],[(.94,.92,.88)],n=8,uk=1,m=8,**k_);DOLU.append((*K[i],1.4))
    print('köprü parçası',n)
ustyol()

# ——— yol kıyısı: bariyer, ışık direği, levha köprüsü, hurma, çit, insan, araç
def palmiye(x,z,h,yakin=None):
    if not bos(x,z,.7):return
    e=float(kenar(x,z)[0]);s=sy(x,z);y=float(zem(x,z))
    if e<1.:return
    DOLU.append((x,z,.5));golge_yapi([tuple(q) for q in cember((x+SX*h*.95,z+SZ*h*.95),2.3,2.3,n=8)],.1);gd.line((x-x0,z-z0,x+SX*h-x0,z+SZ*h-z0),fill=230,width=1)
    if e>(16 if yakin is None else yakin):agac_('hurma',x,z,h*1.32,h*1.05);return
    T=Yer(x,y,z,rr(0,6.28));ex,ez=rr(-.4,.4),rr(-.4,.4);donel(T,s,'duz',[-.3,.5,h*.6,h],[.34,.24,.19,.21],[(.50,.41,.31),(.55,.46,.35),(.52,.43,.33)],n=6)
    kure(T,s,'duz',(0,h+.05,0),(.38,.5,.38),(.44,.40,.22),6,4);n=11
    for i in range(n):
        a=i/n*6.283+rr(-.14,.14);d=np.array([math.cos(a),0,math.sin(a)]);sd=np.array([-d[2],0,d[0]]);L=rr(2.5,3.1);yk=rr(.35,1.25) if i%2 else rr(-.1,.5);o=T(0,h+.15,0);p1=o+d*L*.52+[0,yk,0];p2=o+d*L+[0,yk-rr(.9,1.7),0];w=.62;t=rr(.88,1.12);c0,c1=np.array((.86,.88,.80))*t,np.array((1.16,1.12,1.0))*t
        V=[o-sd*w*.5,o+sd*w*.5,p1-sd*w,p1+sd*w,p2-sd*w*.7,p2+sd*w*.7];ekle('dal',s,V,[(.02,.01),(.98,.01),(.02,.52),(.98,.52),(.02,.99),(.98,.99)],np.array([c0*.8]*2+[c1]*2+[c1*.95]*2),[0,1,2,1,3,2,2,3,4,3,5,4],cift=1,al=1)
def agac_(tex,x,z,h,w,c=1.,y=None,**k):# agac: gölgesi ve yer denetimi dışarıda
    a=rr(0,3.14);t=np.asarray(c,float)*rr(.9,1.08)*np.ones(3);yy=(float(zem(x,z)) if y is None else y)-.2;V=[];U=[];C=[];I=[]
    for q in(0,1.5708):o=len(V);X,Q=math.cos(a+q)*w/2,math.sin(a+q)*w/2;V+=[(x-X,yy,z-Q),(x+X,yy,z+Q),(x+X,yy+h,z+Q),(x-X,yy+h,z-Q)];U+=[(.004,.004),(.996,.004),(.996,.996),(.004,.996)];C+=[t*(.78,.78,.74)]*2+[t*(1.14,1.11,1.0)]*2;I+=list(QI+o)
    ekle(tex,sy(x,z),V,U,np.array(C),I,cift=1,al=1,**k)
def direk(s,d,cift_=1,h=12.5):# otoyol ışık direği
    x,y,z,tx,tz=[float(v) for v in at(s,d)];y=float(np.interp(s,SS,Y)) if abs(d)<W(s)+IC+1 and koprulu(s) else float(zem(x,z))
    if not koprulu(s) and not bos(x,z,.2):return
    T=Yer(x,y,z,math.atan2(tx,tz));k=s+ON;c=(.70,.72,.74);donel(T,k,'duz',[-.4,.6,h],[.17,.13,.08],[c,c],n=6);DOLU.append((x,z,.4))
    for q in((-1,1) if cift_>1 else(1 if d<0 else -1,)):p=T(q*2.6,h+.55,0);cubuk('duz',k,T(0,h-.1,0),p,.05,c);kutu(Yer(*p,math.atan2(tx,tz)),k,'duz',-.55,.55,-.06,.08,-.16,.16,(.8,.82,.84),9)
def taksaray(s,L,ek=0):
    """yolun üstünü boydan boya geçen levha köprüsü: L levha numaraları soldan sağa"""
    w=float(W(s));x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));k=s+ON;c=(.74,.76,.78);a=w+1.5
    for q in(-1,1):p=T(q*a,0,0);g=min(0,float(yer(p[0],p[2]))-y) if not koprulu(s) else -.6;kutu(T,k,'duz',q*a-.28,q*a+.28,g-.3,8.9,-.28,.28,c,9);DOLU.append((p[0],p[2],.7))
    for yy,zz in((7.1,-.35),(8.7,-.35),(7.1,.35),(8.7,.35)):cubuk('duz',k,T(-a,yy,zz),T(a,yy,zz),.09,c)
    n=int(a/1.1)
    for i in range(n):u,v=-a+2*a*i/n,-a+2*a*(i+1)/n;cubuk('duz',k,T(u,7.1 if i%2 else 8.7,-.35),T(v,8.7 if i%2 else 7.1,-.35),.045,c)
    m=len(L);en=min(6.4,2*w/m-.8)
    for i,l in enumerate(L):
        o=(-w+(i+.5)*2*w/m);u,v=l%4*.25,1-(l//4+1)*.25;b=en/2;p=[T(o+b,6.2,-.5),T(o-b,6.2,-.5),T(o-b,6.2+b,-.5),T(o+b,6.2+b,-.5)];dort('levha',k,*p,[(u+.2485,v+.003),(u+.0015,v+.003),(u+.0015,v+.247),(u+.2485,v+.247)],(1.14,1.14,1.14),T.yon(0,0,-1));dort('duz',k,*[q+T.yon(0,0,.04) for q in p],u4,(.5,.52,.54),T.yon(0,0,1))
def tabela(s,q,kare,e=3.2,w=3.6,h0=2.):# tek ayaklı levha: kare (u0,v0,u1,v1)
    x,z,a=yanda(s,q,e)
    if not bos(x,z,.6):return
    y=float(zem(x,z));T=Yer(x,y,z,a+q*.10);k=s+ON;u0,v0,u1,v1=kare;h=w*(v1-v0)*1024/((u1-u0)*2048)
    for o in((-w*.33,w*.33) if w>2 else(0,)):cubuk('duz',k,T(o,-.6,.07),T(o,h0+h-.1,.07),.06,CELIK)
    p=[T(w/2,h0,0),T(-w/2,h0,0),T(-w/2,h0+h,0),T(w/2,h0+h,0)];dort('levha',k,*p,[(u1,v0),(u0,v0),(u0,v1),(u1,v1)],(1.12,1.12,1.12),T.yon(0,0,-1));dort('duz',k,*[r+T.yon(0,0,.03) for r in p],u4,(.42,.44,.46),T.yon(0,0,1));DOLU.append((x,z,w*.45))
def pano(s,q,k,e=7.,w=11.,h0=8.5):
    """yol kıyısında yüksek ayaklı ışıklı reklam panosu: gelene bakar. k: afiş numarası (2 x 4 göz)"""
    x,z,a=yanda(s,q,e)
    if koprulu(s) or not bos(x,z,1.5) or any(not bos(*yanda(s,q,e+o)[:2],.8) for o in(-w*.42,w*.42) if e+o>1.6):return 0
    y=float(zem(x,z));T=Yer(x,y,z,a+q*.16);r=s+ON;c=(.40,.42,.44);h=w/2;u,v=k%2*.5,.75-k//2%4*.25;donel(T,r,'duz',[-.6,.5,h0],[.62,.42,.36],[(.62,.62,.62),c],n=10);kutu(T,r,'duz',-w/2-.12,w/2+.12,h0-.12,h0+h+.12,-.02,.55,c,9,alt=True);dort('afis',r,T(w/2,h0,-.06),T(-w/2,h0,-.06),T(-w/2,h0+h,-.06),T(w/2,h0+h,-.06),[(u+.497,v+.003),(u+.003,v+.003),(u+.003,v+.247),(u+.497,v+.247)],(1.22,1.22,1.22),T.yon(0,0,-1));dort('afis',r,T(-w/2,h0,.6),T(w/2,h0,.6),T(w/2,h0+h,.6),T(-w/2,h0+h,.6),[((u+.5)%1+.497,v+.003),((u+.5)%1+.003,v+.003),((u+.5)%1+.003,v+.247),((u+.5)%1+.497,v+.247)],(1.1,1.1,1.1),T.yon(0,0,1))
    for o in(-w*.3,w*.3):cubuk('duz',r,T(o,h0-.1,-.1),T(o,h0-.5,-1.1),.04,c)
    DOLU.append((x,z,1.2));golge_yapi([tuple(T(i*w/2,0,0)[[0,2]]) for i in(-1,1)]+[tuple(T(w/2,0,.6)[[0,2]])],h0+h);return 1
def kapi(s,v0,renk,u0=0.):
    w=float(W(s));x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));k=s+ON
    for e in(-1,1):
        a=e*(w+1.6)
        for o in(-.6,.6):
            for r in(-.6,.6):cubuk('duz',k,T(a+o,-1,r),T(a+o,10.6,r),.09,CELIK)
        for i in range(9):cubuk('duz',k,T(a-.6,i*1.2,-.6 if i%2 else .6),T(a+.6,i*1.2+1.2,-.6 if i%2 else .6),.05,CELIK)
    kutu(T,k,'duz',-w-2.4,w+2.4,7.2,10.4,-.4,.4,renk,9,alt=True)
    for q in(-1,1):b=5.9;dort('levha',k,T(q*b,7.35,q*.45),T(-q*b,7.35,q*.45),T(-q*b,10.25,q*.45),T(q*b,10.25,q*.45),[(u0,v0),(u0+.5,v0),(u0+.5,v0+.25),(u0,v0+.25)],(1.2,1.2,1.2),T.yon(0,0,q))
    for j in range(2):
        for i in range(28):a,b=-w+2*w*i/28,-w+2*w*(i+1)/28;dort('duz',k,T(a,.035,j-1),T(b,.035,j-1),T(b,.035,j),T(a,.035,j),u4,(.86,.88,.9) if (i+j)%2 else(.16,.17,.2),(0,1,0),dek=1)
kapi(0,.25,(.09,.11,.16));kapi(BITIS,.25,(.44,.07,.10),.5)
for s,L in((260,(0,3)),(1010,(3,1)),(1760,(1,2)),(2230,(2,1,0)),(3260,(2,3)),(7060,(4,2)),(7900,(4,5)),(8420,(4,4)),(9900,(4,5)),(10500,(5,4)),(11100,(5,5)),(11598,(6,5)),(12548,(6,7))):taksaray(float(s),L)
DEVE,HIZ,DXB,SAH=(.7505,.002,.874,.248),(.8755,.002,.999,.248),(.001,.001,.249,.249),(.251,.001,.499,.249)
for s,q,k,w in((90,1,DXB,6.),(700,1,HIZ,2.2),(3850,1,DXB,4.),(9420,1,HIZ,2.2),(11250,1,HIZ,2.2),(11748,1,SAH,7.),(12148,1,DEVE,2.4),(13448,-1,DEVE,2.4),(14048,1,SAH,6.),(15148,1,DEVE,2.4),(16148,-1,SAH,6.)):tabela(float(s),q,k,w=w,e=3.4 if w>3 else 1.9)
# bariyerler
_ic=lambda s:kentmi(s,-20) or s>CB+260
for Q in parcala(-ON,SON,lambda s:not _ic(s) or float(KHs(s))>.12):
    for q in(-1,1):duvarkes(Q,lambda s,q=q:q*(float(W(s))+.42),q*-1)
for a,b in OTO:
    for Q in parcala(a,b,lambda s:s<CB+260 or koprulu(s)):duvarkes(Q,lambda s:-float(W(s))-IC+.42,-1);duvarkes(Q,lambda s:-float(W(s))-IC-KG-.42,1)
def celik(Q,q):# çölde çelik korkuluk
    w=W(Q)
    for ya,yb,f,nn in((.52,.68,.30,(1,-.5)),(.68,.84,.38,(1,.5))):
        xa=at(Q,q*(w+f+.5));V=np.stack([np.c_[xa[0],xa[1]+ya,xa[2]],np.c_[xa[0],xa[1]+yb,xa[2]]],1);n_=np.c_[xa[4]*nn[0]*q,xa[3]*0+nn[1],-xa[3]*nn[0]*q];C=np.repeat(isik(n_)[:,None]*np.array((.82,.86,.9)),2,1);I=[]
        for k in range(len(Q)-1):o=k*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
        ekle('duz',Q[0]+ON,V,np.tile([(0,0),(0,.1)],(len(Q),1)),C,I,cift=1)
    for s in Q:x,z,a=yanda(float(s),q,.95);kutu(Yer(x,float(at(s)[1]),z,a),Q[0]+ON,'duz',-.07,.07,-.8,.8,-.07,.07,(.6,.63,.66),9,kucuk=1)
for q in(-1,1):
    for Q in parcala(CB+264,SON-10,lambda s:abs(kv(s))>1/260 and not any(k==q and a-20<s<b+20 for a,b,k,_ in UCR)):celik(Q,q)
for s in np.arange(CB+280,SON-30,24.):# sarı siyah kenar direği
    for q in(-1,1):
        if abs(kv(s))>1/260 or any(k==q and a-6<s<b+6 for a,b,k,_ in UCR):continue
        x,z,a=yanda(float(s),q,.9);T=Yer(x,float(zem(x,z)),z,a);kutu(T,s+ON,'duz',-.07,.07,-.3,1.05,-.05,.05,(1.15,.86,.16),9,kucuk=1);kutu(T,s+ON,'duz',-.075,.075,.55,.78,-.055,.055,(.10,.10,.11),9,kucuk=1)
for s in np.arange(-230,CB,44.):
    if kentmi(s):continue
    direk(float(s),float(W(s))+1.25) if not otoda(s) else direk(float(s),-float(W(s))-IC/2,2)
    if float(W(s))>12.4:direk(float(s)+20,float(W(s))+1.25)
for i,s in enumerate(np.arange(*KENTLER[0],23.)):direk(float(s),(1 if i%2 else -1)*(float(W(s))+.75),1,8.2)
for s in np.arange(CB+60,YR['lahbab']-60,52.):direk(float(s),-float(W(s))-IC/2 if otoda(s) else float(W(s))+1.6,2 if otoda(s) else 1)
def halk(s0,s1,q,e0,e1,ol,ad=1.1,don=1.57):
    for s in np.arange(s0,s1,ad):
        if rr(0,1)<ol:
            x,z,h=yanda(float(s),q,rr(e0,e1))
            if bos(x,z,.45):insan(x,float(zem(x,z)),z,h+(don if q>0 else -don)+rr(-.5,.5))
susadan('INSAN','PARK','insan','araba','yasam')
def sira(tex,s0,s1,q,e,h,vs=None,ad=3.,c=1.,**k):
    n=max(1,int((s1-s0)/ad));S=np.linspace(s0,s1,n+1);x,_,z,*_=at(S,q*(W(S)+e));y=zem(x,z)-.1;V=np.stack([np.c_[x,y,z],np.c_[x,y+h,z]],1);u=(S-s0)/(vs or h);U=np.stack([np.c_[u,u*0+.004],np.c_[u,u*0+.99]],1);C=np.stack([np.full(n+1,.85*c),np.full(n+1,1.1*c)],1)[...,None]*np.array((1,1,1.));I=[]
    for i in range(n):
        if not sokakta(float(x[i]),float(z[i]),.6) and bos(float(x[i]),float(z[i]),-1):o=i*2;I+=[o,o+2,o+3,o,o+3,o+1]
    if I:ekle(tex,(s0+s1)/2+ON,V,U,C,I,cift=1,al=1,kucuk=1,**k)
# Şeyh Zayed Yolu ve otoyol: refüjde ve yolun iki yanında hurma dizisi, çiçekli çit
for a,b in OTO:
    for s in np.arange(a+6,min(b,CB)-6,15.):
        if koprulu(s) or koprulu(s+4):continue
        for d,u in((3.4,0),(8.6,7.5)):x,_,z,*_=at(s+u,-(W(s)+d));palmiye(float(x),float(z),rr(7.5,9.5),40 if s<2400 else 14)
        sira('cit',s,s+13,-1,6.,1.25,2.6)
for s in np.arange(-250,CB-10,13.):
    if koprulu(s) or kentmi(s,4):continue
    x,z,_a=yanda(float(s),1,5.6+rr(-.3,.3));palmiye(x,z,rr(7,9.5),16 if s<2400 else 8);rr(0,1)<.8 and sira('cit',s,s+11,1,3.2,1.1,2.4)
    if not otoda(s):x,z,_a=yanda(float(s)+6,-1,5.6);palmiye(x,z,rr(7,9.5),8)
m=0
for i,s in enumerate(np.arange(130,CB-60,124.)):# reklam panoları: şehirde ve otoyolda sırayla
    for d in(0,16,32,-16,48):
        if pano(float(s+d),1 if i%3 or otoda(s+d) else -1,(i*3+2)%8,e=rr(6.5,8.5) if not kentmi(s,4) else 4.4,w=12. if not kentmi(s,4) else 9.):m+=1;break
print('pano',m)
# bulvar: iki yanda sık hurma, park etmiş araçlar, insanlar, banklar
def bank(s,q,e):
    x,z,a=yanda(s,q,e)
    if not bos(x,z,.8):return
    T=Yer(x,float(zem(x,z)),z,a-q*1.571);k=s+ON;kutu(T,k,'duz',-.9,.9,.38,.46,-.24,.24,(.52,.36,.22),9,kucuk=1);kutu(T,k,'duz',-.9,.9,.5,.9,-.26,-.20,(.52,.36,.22),9,kucuk=1);[kutu(T,k,'duz',o-.06,o+.06,0,.4,-.2,.2,(.3,.3,.32),9,kucuk=1) for o in(-.7,.7)];DOLU.append((x,z,1.))
def semsiye(x,z,c):# kafe masası, gölgelik
    if not bos(x,z,1.6):return
    y=float(zem(x,z));T=Yer(x,y,z,rr(0,1));s=sy(x,z);cubuk('duz',s,T(0,0,0),T(0,2.8,0),.04,(.8,.78,.72));donel(T,s,'duz',[2.35,2.95],[1.7,.03],[c],n=8);donel(T,s,'duz',[.72,.76],[.5,.01],[(.92,.90,.86)],n=9)
    for i in range(3):b=i*2.1+.4;M=Yer(*T(math.cos(b)*.95,0,math.sin(b)*.95),0);kutu(M,s,'duz',-.2,.2,0,.44,-.2,.2,(.74,.62,.46),9,kucuk=1)
    DOLU.append((x,z,1.8))
A0,A1=KENTLER[0]
for q in(-1,1):
    for s in np.arange(A0+6,A1-6,10.4):
        x,z,_a=yanda(float(s)+(5 if q>0 else 0),q,1.7);palmiye(x,z,rr(7.4,8.6),18);sira('cit',s+1.5,s+8.5,q,1.7,.72,1.6,c=1.05)
    for s in np.arange(A0+16,A1-10,30.):bank(float(s),q,3.2)
    s=A0+30.
    while s<A1-40:
        x,z,a=yanda(s,q,4.6)
        if rr(0,1)<.42 and bos(x,z,2.4):araba(x,z,a+(0 if q>0 else math.pi)+rr(-.03,.03));s+=rr(6,8)
        s+=rr(5,14)
    halk(A0,A1,q,2.6,7.4,.30,2.2,rr(-3,3))
for a,b,q in((4350,4460,1),(4900,5010,1),(5380,5520,-1),(5760,5900,1),(6100,6220,-1)):
    for s in np.arange(a,b,4.6):
        for e in(6.6,10.6):x,z,_a=yanda(float(s)+rr(-.4,.4),q,e);semsiye(x,z,random.choice([(1.04,1.,.92),(.62,.16,.14),(.14,.36,.42)]))
    halk(a,b,q,5,12,.5,1.6,rr(-3,3))
for a,b,q,o in((6,120,1,.7),(BITIS-130,BITIS+60,1,.62),(BITIS-110,BITIS+50,-1,.55),(150,2200,1,.10),(3840,3960,1,.4)):halk(a,b,q,2.2,5.4,o,1.2 if o>.2 else 6.)
def bayrakd(s,q,e,h=9.):
    x,z,a=yanda(s,q,e)
    if not bos(x,z,.3):return
    T=Yer(x,float(zem(x,z)),z,a);k=s+ON;cubuk('duz',k,T(0,-.6,0),T(0,h,0),.06,(.9,.91,.92));en=2.7;b=1.5
    for i in range(4):f=lambda j:T(math.sin(j*1.2)*.12*j/4,h-.1-.06*j,-.05-en*j/4);p,r=f(i),f(i+1);dort('bayrak',k,p-[0,b,0],r-[0,b,0],r,p,[(i/4,0),((i+1)/4,0),((i+1)/4,1),(i/4,1)],(1.05+.12*math.sin(i*1.3),)*3,T.yon(1,0,0),cift=1)
    DOLU.append((x,z,.4))
for a,b,ad in((14,150,16),(1450,1620,24),(3980,4300,26),(BITIS-190,BITIS+90,16)):
    for s in np.arange(a,b,ad):[bayrakd(float(s),q,2.4) for q in(-1,1) if q>0 or not otoda(s)]
# ——— çöl: develer, develi levha, çadır kampı, arazi araçları, elektrik hattı, kuru ot, gaf ağacı
def deve(x,z,aci,semer=0):
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=sy(x,z);c=np.array(random.choice([(.76,.58,.38),(.66,.48,.30),(.86,.72,.52)]))*rr(.92,1.08);kure(T,s,'duz',(0,1.52,0),(.40,.44,.98),c,9,6);kure(T,s,'duz',(0,2.0,-.05),(.24,.40,.40),c*.94,8,6)
    for i in(-1,1):
        for j in(-.66,.66):cubuk('duz',s,T(i*.22,1.4,j),T(i*.22,.7,j+.05),.09,c*.95);cubuk('duz',s,T(i*.22,.7,j+.05),T(i*.22,0,j),.06,c*.9)
    cubuk('duz',s,T(0,1.5,.85),T(0,1.35,1.35),.15,c);cubuk('duz',s,T(0,1.35,1.3),T(0,2.35,1.62),.11,c);kure(T,s,'duz',(0,2.42,1.78),(.12,.13,.30),c*.98,7,5);cubuk('duz',s,T(0,1.6,-.9),T(0,.95,-1.08),.03,c*.8)
    if semer:kutu(T,s,'kilim',-.44,.44,1.2,2.03,-.5,.5,(1.05,1.,1.),1.6);[cubuk('duz',s,T(q*.12,2.1,1.72),T(q*.13,2.5,1.66),.03,(.86,.2,.2),kucuk=1) for q in(-1,1)]
    DOLU.append((x,z,1.8));golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-.4,-1.1),(.4,-1.1),(.4,1.8),(-.4,1.8))],2.)
for s0,q,e0,n in((11948,1,22,5),(13598,1,16,7),(14298,-1,18,6),(14798,1,30,5),(15288,-1,15,8),(15998,1,20,6),(16548,-1,17,5),(16798,1,24,4)):
    h=rr(-.5,.5)
    for i in range(n):
        x,z,a=yanda(s0+i*rr(4.5,8),q,e0+rr(-5,6));bos(x,z,2) and float(ucw(int(kenar(x,z)[1]),q))<.1 and deve(x,z,a+h+rr(-.35,.35))
def cadir(x,z,aci,w=5.,d=3.4,siyah=1):
    """bedevi çadırı: keçi kılı kara örtü, önü açık, içi halılı"""
    if not bos(x,z,w*.9):return
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=sy(x,z);c=(.20,.16,.14) if siyah else(1.02,.96,.84);X=np.linspace(-w,w,7);hh=lambda u:2.7-.5*abs(math.sin(u/w*math.pi*1.5))
    for a,b in zip(X,X[1:]):
        for z0_,z1_,h0,h1 in((-d,0,.9,hh),(0,d,hh,2.1)):f=lambda h,u:h(u) if callable(h) else h;dort('kilim' if 0 else 'duz',s,T(a,f(h0,a),z0_),T(b,f(h0,b),z0_),T(b,f(h1,b),z1_),T(a,f(h1,a),z1_),u4,np.array(c)*rr(.94,1.08),T.yon(0,1,-.3 if z0_<0 else .3),cift=1)
        dort('kilim',s,T(a,0,-d-.2),T(b,0,-d-.2),T(b,.95,-d),T(a,.95,-d),[(a/3,0),(b/3,0),(b/3,.4),(a/3,.4)],(.9,.86,.84),T.yon(0,0,1),cift=1)
    for q in(-1,1):V=np.array([T(q*w,0,-d),T(q*w,.9,-d),T(q*w,hh(w),0),T(q*w,2.1,d*.6),T(q*w,0,d*.6)]);ekle('duz',s,V,[(0,0)]*5,isik([T.yon(q,0,0)]*5)*np.array(c),[0,1,2,0,2,3,0,3,4],cift=1)
    for a in(-w,-w/2,0,w/2,w):cubuk('duz',s,T(a,0,d),T(a,2.1,d),.05,(.6,.45,.3));cubuk('duz',s,T(a,2.1,d),T(a*1.06,0,d+1.8),.018,(.8,.72,.55),kucuk=1)
    dort('kilim',s,T(-w+.3,.10,-d+.2),T(w-.3,.10,-d+.2),T(w-.3,.10,d+1.6),T(-w+.3,.10,d+1.6),[(0,0),(2*w/3.4,0),(2*w/3.4,2*d/3.4),(0,2*d/3.4)],(1.,.96,.92),(0,1,0),cift=1)
    for a in np.arange(-w+.9,w-.5,1.5):kutu(T,s,'kilim',a-.6,a+.6,.1,.42,-d+.4,-d+1.1,(1.1,1.02,.98),1.4,kucuk=1)
    DOLU.append((x,z,w+.6));golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-w,-d),(w,-d),(w,d),(-w,d))],2.4)
def ates(x,z):
    y=float(zem(x,z));T=Yer(x,y,z,0);s=sy(x,z);[kure(T,s,'duz',(math.cos(a)*.7,.08,math.sin(a)*.7),(.18,.14,.18),(.5,.46,.42),5,4) for a in np.arange(0,6.2,.7)];[cubuk('duz',s,T(math.cos(a)*.5,.05,math.sin(a)*.5),T(-math.cos(a)*.1,.5,-math.sin(a)*.1),.06,(.26,.17,.11)) for a in(0,1.3,2.5,3.8,5)];donel(T,s,'duz',[.1,.5,.95],[.34,.22,.02],[(2.,.9,.2),(2.,1.4,.4)],n=6);DOLU.append((x,z,1.2))
def kamp(s0,s1,q,e,n):
    for i,s in enumerate(np.linspace(s0,s1,n)):x,z,a=yanda(float(s),q,e+3*math.sin(i*1.7));cadir(x,z,a-q*1.571+math.pi*(q*0)+rr(-.12,.12),rr(4.4,5.6),siyah=i%3!=1)
    x,z,_=yanda((s0+s1)/2+6,q,e-7.5);bos(x,z,1.5) and ates(x,z)
    for i in range(3):x,z,a=yanda(s0-9-i*4.5,q,e-4);bos(x,z,1.6) and deve(x,z,a+rr(-.2,.2),1)
    for i in range(5):x,z,a=yanda(s1+9+i*3.6,q,e-3);bos(x,z,2.4) and araba(x,z,a+1.571+rr(-.08,.08))
    for s in np.arange(s0-6,s1+8,12.):x,z,_=yanda(float(s),q,e+8);palmiye(x,z,rr(6.5,8.5))
    halk(s0-4,s1+6,q,e-10,e-4,.5,1.5,rr(-3,3))
kamp(BITIS-96,BITIS-14,1,17,5);kamp(BITIS+24,BITIS+76,-1,17,4);kamp(16128,16208,1,19,5);kamp(13728,13788,-1,20,3)
for s,q,e in((12368,1,17),(13348,1,20),(13958,-1,24),(13970,-1,30),(14548,1,15),(15068,1,26),(15082,1,33),(15094,1,28),(15728,-1,22),(16668,1,21)):# kum üstünde arazi araçları
    x,z,a=yanda(float(s),q,e);bos(x,z,2.4) and float(ucw(int(kenar(x,z)[1]),q))<.1 and araba(x,z,a+rr(-.9,.9))
def hat_direk():# çölü geçen yüksek gerilim hattı
    son=None
    for s in np.arange(CB+420,SON,190.):
        x,z,a=yanda(float(s),-1 if s<YR['lahbab']-200 else 1,64);y=float(yer(x,z))-.6;T=Yer(x,y,z,a);k=s+ON;c=(.60,.63,.67);b=3.;h=31.
        if not bos(x,z,3):son=None;continue
        for i in(-1,1):
            for q in(-1,1):cubuk('duz',k,T(i*b,0,q*b),T(i*.6,h,q*.6),.12,c)
        for i in range(6):
            r0,r1=b+(.6-b)*i/6,b+(.6-b)*(i+1)/6
            for A,B in(((-r0,-r0),(r1,-r1)),((r0,-r0),(r1,r1)),((r0,r0),(-r1,r1)),((-r0,r0),(-r1,-r1))):cubuk('duz',k,T(A[0],h*i/6,A[1]),T(B[0],h*(i+1)/6,B[1]),.06,c)
        for i in(.76,.87,.98):cubuk('duz',k,T(-5,h*i,0),T(5,h*i,0),.13,c)
        DOLU.append((x,z,4.5));u=[T(q,h*i-1.4,0) for i in(.76,.87,.98) for q in(-4.8,4.8)]
        if son:
            for A,B in zip(son,u):
                for j in range(8):f=lambda w:A*(1-w)+B*w-np.array([0,20*w*(1-w),0]);p,r=f(j/8),f((j+1)/8);dort('duz',sy(p[0],p[2]),p,r,r+[0,.09,0],p+[0,.09,0],u4,(.2,.2,.22),(0,1,0),cift=1)
        son=u
hat_direk()
def citle(s0,s1,q,e):# deve çiti: kazık ve tel
    S=np.arange(s0,s1,5.);p=[]
    for s in S:x,z,a=yanda(float(s),q,e);y=float(zem(x,z));p.append((np.array([x,y,z]),float(kenar(x,z)[0])>4 and bos(x,z,.2)));p[-1][1] and cubuk('duz',s+ON,(x,y-.4,z),(x,y+1.4,z),.045,(.46,.36,.26),kucuk=1)
    for (A,i),(B,j),s in zip(p,p[1:],S):
        if i and j:[dort('duz',s+ON,A+[0,h,0],B+[0,h,0],B+[0,h+.025,0],A+[0,h+.025,0],u4,(.36,.34,.32),(0,1,0),cift=1,kucuk=1) for h in(.5,.9,1.3)]
for s0,s1,q in((11648,13048,1),(13348,14248,1),(14448,16048,-1),(16298,16898,1)):citle(s0,s1,q,8.6)
AG=[];n=0
for _ in range(9000):
    i=random.randrange(int((CB+ON)/2),N);s=float(SS[i]);q=random.choice((-1,1));x,z,_a=yanda(s,q,5.4+rr(0,1)**1.5*150);e=float(kenar(x,z)[0]);m=float(nz2(np.array(x/80),np.array(z/80)))
    if e<5 or m<.42 or not bos(x,z,1.) or float(ucw(i,q))>.05 and e<14:continue
    u=rr(0,1)
    if u<.10 and e>8 and all(math.dist((x,z),a)>14 for a in AG[-200:]):h=rr(4,7.5);agac_('gaf',x,z,h,h*rr(1.1,1.4),c=(1.,1.,1.));golge_agac(x,z,h,h*.5);DOLU.append((x,z,.8));AG.append((x,z))
    elif u<.7:agac_('cali',x,z,rr(.6,1.5),rr(1.3,2.8),c=random.choice([(1.1,1.,.86),(1.2,1.06,.76),(.94,.94,.84)]),kucuk=1 if e<60 else 0)
    n+=1
    if n>1500:break
for q in(-1,1):
    for s in np.arange(CB+120,SON-20,11.):
        for _ in range(2):
            o=s+rr(0,11);e=rr(1.8,8)
            if any(k==q and a-8<o<b+8 for a,b,k,_ in UCR) or rr(0,1)<.8:continue
            sira('ot',o,o+rr(.8,1.8),q,e,rr(.28,.5),2.,ad=1.8,c=rr(.9,1.06))
print('çöl bitkisi',n,'ağaç',len(AG))
def sehir_agac():
    n=0
    for r in oku('land'):# haritadaki tek tek ağaçlar
        if r['class']=='tree' and not r['k']:
            x,z=noktalar(r['g'])[0];e=float(kenar(x,z)[0])
            if 4<e<420 and bos(x,z,.6):palmiye(float(x),float(z),rr(6.5,9)) if rr(0,1)<.7 else agac_('agac',x,z,rr(5,8),rr(5,8));n+=1
    for _ in range(9000):# boş arsa, park ve bina arası
        i=random.randrange(int((CB+ON)/2));x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),9+rr(0,1)**1.3*230);e=float(kenar(x,z)[0])
        if e<8 or not bos(x,z,1.4):continue
        ev=float(evden(np.array(x),np.array(z)))
        if ev>60 and rr(0,1)<.8:continue
        palmiye(x,z,rr(6,9)) if rr(0,1)<.6 else agac_('agac',x,z,rr(4.5,8),rr(4.5,8),c=random.choice([(1,1,1),(1.08,1.04,.9)]));n+=1
        if n>2600:break
    print('şehir ağacı',n)
sehir_agac()
def oklar():
    for s in np.arange(-100,SON-10,11.):
        k=kv(s+8)
        if abs(k)<1/130:continue
        q=-1 if k>0 else 1;kp=koprulu(s);x,z,a=yanda(s,q,1.05 if kp else 1.9);y=float(np.interp(s,SS,Y))+.5 if kp else float(zem(x,z));T=Yer(x,y,z,a+q*.35);yn=-1 if k>0 else 1;p=[T(.75*yn,1.0,0),T(-.75*yn,1.0,0),T(-.75*yn,2.4,0),T(.75*yn,2.4,0)];dort('ok',s+ON,*p,[(0,0),(1,0),(1,1),(0,1)],(1.15,1.12,1.05),T.yon(0,0,-1),cift=1);cubuk('duz',s+ON,T(0,-.7,.08),T(0,2.4,.08),.06,CELIK,kucuk=1)
oklar()
def rampa():
    for r in H0['ramps']:
        n=10;g=lambda u:r['h']*u*u*(1.55-.55*u);k=r['s']+r['l']/2+ON
        def q(u,d,yy):x,y,z,*_=[float(v) for v in at(r['s']+u*r['l']*.9999,r['d']+d)];return np.array([x,y+yy,z])
        for i in range(n):
            a,b=i/n,(i+1)/n;w=r['w'];dort('beton',k,q(a,-w,g(a)+.02),q(a,w,g(a)+.02),q(b,w,g(b)+.02),q(b,-w,g(b)+.02),[(0,a*2),(1,a*2),(1,b*2),(0,b*2)],(.86,.85,.84),(0,1,-.12),cift=1)
            for e in(-1,1):dort('beton',k,q(a,e*w,g(a)),q(b,e*w,g(b)),q(b,e*(w+.4),-.15),q(a,e*(w+.4),-.15),[(a*2,0),(b*2,0),(b*2,.2),(a*2,.2)],(.8,.79,.78),q(a,e*w,0)-q(a,0,0)+[0,.5,0],cift=1);dort('duz',k,q(a,e*w,g(a)+.05),q(a,e*(w-.3),g(a)+.05),q(b,e*(w-.3),g(b)+.05),q(b,e*w,g(b)+.05),u4,(1.35,.42,.08) if i%2 else(1.1,1.12,1.15),(0,1,0),cift=1,dek=1)
        for i in(2,5,8):u=i/n;dort('duz',k,q(u,-1.3,g(u)+.06),q(u+.06,0,g(u+.06)+.06),q(u+.13,0,g(u+.13)+.06),q(u+.07,-1.3,g(u+.07)+.06),u4,(1.3,.95,.12),(0,1,0),cift=1,dek=1);dort('duz',k,q(u,1.3,g(u)+.06),q(u+.06,0,g(u+.06)+.06),q(u+.13,0,g(u+.13)+.06),q(u+.07,1.3,g(u+.07)+.06),u4,(1.3,.95,.12),(0,1,0),cift=1,dek=1)
        dort('beton',k,q(1,-r['w'],-.1),q(1,r['w'],-.1),q(1,r['w'],g(1)),q(1,-r['w'],g(1)),[(0,0),(1,0),(1,.25),(0,.25)],(.6,.58,.56),None,cift=1)
        for e in(-1,1):x_=q(1,e*(r['w']+.3),0);cubuk('duz',k,x_,x_+[0,r['h']+1.5,0],.06,(1.3,.36,.08))
rampa()

# ——— zemin
GM=gf(np.asarray(gim).astype('f4')/255,1.3)
GD=24.;gx=np.arange(x0-700,x0+GW+701,GD);gz_=np.arange(z0-700,z0+GH+701,GD);GX,GZ_=np.meshgrid(gx,gz_);GY=engin(GX,GZ_);HD=math.hypot(Z.GN[0],Z.GN[2]);EL=Z.GN[1]/HD;DG=np.zeros_like(GY)
for u in np.arange(24.,300.,24.):X=(GX+Z.GN[0]/HD*u-gx[0])/GD;Q=(GZ_+Z.GN[2]/HD*u-gz_[0])/GD;DG=np.maximum(DG,np.clip((map_coordinates(GY,[Q,X],order=1,mode='nearest')-GY-u*EL-1)/6.,0,1))
susadan('daggolge','norm','serit','adimlar')
def ton(x,z):n=nz2(x/41,z/41)*.6+nz2(x/14+5,z/14)*.4-.5;return 1+n[...,None]*np.array([.12,.12,.11])
def boya(n,x,z):g=np.maximum(golge(x,z),daggolge(x,z)*.9);return isik(n)*ton(x,z)*(1-g[...,None]*np.array([.46,.41,.33]))
for i,q in((0,-1),(N-1,1)):t=np.array([TX[i],TZ[i]])*q;n_=np.array([-t[1],t[0]]);YOLT=YOLT.difference(Polygon([P[i]+n_*44,P[i]+t*24+n_*44,P[i]+t*24-n_*44,P[i]-n_*44]))
shapely.prepare(YOLT);KARO=dict(asf=26.,tas=6.,cim=10.,toprak=12.,kum=16.,su=18.);RENK_={k:np.array((1.,1.,1.)) for k in KARO};RENK_['cim']=np.array((1.,1.,.96))
# yer örtüsü: haritadaki yollar, çim, su, bina çevresi
def yakin(p,m):return float(ag.query((p.centroid.x,p.centroid.y))[0])<m+math.sqrt(p.area)
def topla(L):o=shapely.union_all(L) if L else Polygon();return o
ASF=topla([LineString(K[i:j+1]).buffer(w,quad_segs=3,cap_style='flat' if j-i>1 else 'round') for r,K,h,w in AGY for i,j in(lambda f:[(a,b) for a,b in zip(np.flatnonzero(np.diff(np.r_[0,f,0])==1),np.flatnonzero(np.diff(np.r_[0,f,0])==-1)-1) if b>a])((h<=.3).astype(int)) if ag.query(K)[0].min()<250]).simplify(.12)
SU=topla([p for r in oku('water') for p in cokgen(r) if yakin(p,260) and r['class']!='swimming_pool'])
CIM=topla([p.simplify(.4) for r in oku('land_use') if r['class'] in('grass','park','garden','pitch','fairway','green','tee','golf_course','meadow','playground','flowerbed') for p in cokgen(r) if yakin(p,260)]).difference(SU)
TASD=topla([p.simplify(.5).buffer(7,quad_segs=2) for p in BIN if float(kenar(p.centroid.x,p.centroid.y)[0])<290])
_BL=LineString(P[KNT]);CIM=shapely.union_all([CIM,_BL.buffer(150,quad_segs=4)]).difference(SU);TASD=shapely.union_all([TASD,_BL.buffer(27,quad_segs=4)]) # Downtown: geniş kaldırım, arkasında çim ve palmiyeli bahçeler
CIM=CIM.difference(TASD)
KATMAN=[('asf',ASF),('su',SU),('cim',CIM),('tas',TASD)];[shapely.prepare(g) for _,g in KATMAN]
YZ=defaultdict(list)
def yuzey_bas():
    for tex,L in YZ.items():
        A=np.array(L)
        for b0 in range(0,len(A),200000):
            B=A[b0:b0+200000];x,z=B[...,0].ravel(),B[...,1].ravel();n=norm(x,z);yy=yer(x,z);V=np.c_[x,yy-(.12 if tex=='su' else 0),z].reshape(-1,3,3);C=boya(n,x,z).reshape(-1,3,3)*RENK_[tex];C=C*(1-colde(x,z)[:,None]*np.array([0,.10,.24])).reshape(-1,3,3) if tex=='toprak' else C;m=B.mean(1);U=B/KARO[tex];U=U-np.floor(U.mean(1)/8)[:,None]*8;ss=SS[ag.query(m)[1]]+ON
            for i in range(len(B)):ekle(tex,float(ss[i]),V[i],U[i],C[i],[0,1,2])
def koy(tex,g):
    for pl in(g.geoms if hasattr(g,'geoms') else[g]):
        if pl.geom_type!='Polygon' or pl.area<.05:continue
        for v in uclu(pl):cr=(v[1,0]-v[0,0])*(v[2,1]-v[0,1])-(v[1,1]-v[0,1])*(v[2,0]-v[0,0]);YZ[tex].append(v if cr<0 else v[[0,2,1]])
def zemin():
    say=0;KR={};BL=12
    for j in range(0,nz):
        for i in range(0,nx):
            e=float(EG[j:j+2,i:i+2].min())
            if e>=205:continue
            a,b=x0+i*GZ,z0+j*GZ;kr=(i//BL,j//BL)
            if kr not in KR:
                u=x0+kr[0]*BL*GZ,z0+kr[1]*BL*GZ;kt=box(u[0]-1,u[1]-1,u[0]+BL*GZ+1,u[1]+BL*GZ+1);ck=float(colde(*np.array(kt.centroid.coords[0])));L=[];kes=YOLT.intersection(kt)
                for ad,g in KATMAN:
                    if ck>.6 and ad!='asf':continue
                    q=g.intersection(kt)
                    if not q.is_empty:q=q.difference(kes) if not kes.is_empty else q;L.append((ad,q));kes=kes.union(q)
                KR[kr]=(L,kes,ck);[shapely.prepare(q) for _,q in L];shapely.prepare(kes)
            L,kes,ck=KR[kr];c=box(a,b,a+GZ,b+GZ);say+=1;alt='kum' if float(colde(a+6,b+6))+.35*(float(nz2(np.array(a/50),np.array(b/50)))-.5)>.52 else 'toprak'
            if kes.is_empty or not kes.intersects(c):YZ[alt]+=[np.array([(a,b),(a,b+GZ),(a+GZ,b+GZ)]),np.array([(a,b),(a+GZ,b+GZ),(a+GZ,b)])];continue
            for ad,q in L:
                if q.contains(c):YZ[ad]+=[np.array([(a,b),(a,b+GZ),(a+GZ,b+GZ)]),np.array([(a,b),(a+GZ,b+GZ),(a+GZ,b)])]
                elif q.intersects(c):koy(ad,q.intersection(c))
            if not kes.contains(c):koy(alt,c.difference(kes))
    yuzey_bas();return {k:len(v) for k,v in YZ.items()}
print('zemin',zemin())
def cizgiler():
    """ana yolların şerit çizgileri: yere serilen ince doku"""
    n=0;CZ=[]
    for r,K,h,w in sorted(AGY,key=lambda a:-a[3]):
        if w<4.6 or ag.query(K)[0].min()>210:continue
        T_=np.gradient(K,axis=0);T_/=np.maximum(np.hypot(*T_.T),1e-6)[:,None];nn=np.c_[-T_[:,1],T_[:,0]];e=np.minimum(kenar(*(K+nn*w).T)[0],kenar(*(K-nn*w).T)[0]);ic=shapely.contains_xy(YOLT,*(K+nn*w).T)|shapely.contains_xy(YOLT,*(K-nn*w).T);t=cKDTree(np.concatenate(CZ)) if CZ else None;d0=t.query(K)[0] if t else np.full(len(K),99.);ok=(h<=.3)&~ic&(e<195)&(d0>w+2);d=np.r_[0,np.cumsum(np.hypot(*np.diff(K,axis=0).T))]
        for i in range(len(K)-1):
            if not(ok[i] and ok[i+1]):continue
            n+=1;q=[K[i]-nn[i]*w,K[i]+nn[i]*w,K[i+1]+nn[i+1]*w,K[i+1]-nn[i+1]*w];v0,v1=d[i]/26,d[i+1]/26;o=math.floor(v0);X=np.array(q);C=boya(np.tile([0,1.,0],(4,1)),X[:,0],X[:,1]);V=np.c_[X[:,0],yer(X[:,0],X[:,1])+.03,X[:,1]];u=1 if w>6 else .5;ekle('yanyol',sy(*K[i]),V,[(0,v0-o),(u,v0-o),(u,v1-o),(0,v1-o)],C,QI if np.cross(V[1]-V[0],V[2]-V[0])[1]>0 else QI[::-1],dek=1)
        CZ.append(K[ok]) if ok.any() else None
    print('çizgi',n)
cizgiler()
K7=np.linspace(-1,1,7)
for tex,a,b in(('yol',-ON,YR['bulvar']-70),('sehir',YR['bulvar']-70,YR['bulvarson']-10),('yol',YR['bulvarson']-10,CB+420),('iz',CB+420,SON)):serit(tex,adimlar(float(a),float(b)),lambda s:K7*(float(W(s))+(.3 if tex!='iz' else .9)),lambda x,y,z,d,S:y-(0 if tex!='iz' else np.maximum(0,np.abs(d)-W(S)[:,None])*.03),(K7+1)/2,26.,(1.,1.,1.))
for a,b in OTO:serit('yanyol',adimlar(float(a),float(b)),lambda s:-float(W(s))-IC-KG*np.linspace(1,0,4),lambda x,y,z,d,S:y,np.linspace(0,1,4),26.,(1.02,1.02,1.02))
KE=[.0,.12,1.2,2.4,4.2,7.2,10.8];KEO=[.0,.12,1.2,2.4,6.,9.6,12.]
def kiyilar():
    sn=sorted({-ON,SON,*KENTLER[0],CB+300,*[v for o in OTO for v in o]})
    for q in(-1,1):
        for a,b in zip(sn,sn[1:]):
            m=(a+b)/2;kal=kentmi(m);ot=q<0 and otoda(m);col=m>CB+300
            for ksm in((0,1) if ot else(0,)):
                ke=KEO if ot and not ksm else KE;kay=0 if not ksm else IC+KG
                for i0,i1,tex in(((0,len(ke)-1,'tas'),) if kal else((0,3,'asf'),(3,len(ke)-1,'cim' if not col else 'kum')) if not col else((0,len(ke)-1,'kum'),)):
                    of=[q*(e+kay) for e in ke[i0:i1+1]];of=of if q>0 else of[::-1];mm=KARO[tex]
                    def yf(x,y,z,d,S,q=q,kal=kal,kay=kay,ot=ot,ksm=ksm):
                        e=np.abs(d)-W(S)[:,None]-kay;u=np.interp(S,SS,UCG[q])[:,None];k=sm(0,9,e)*(1-u)+sm(1,8,e)*u;k=k*0 if ot and not ksm else k;return (y-np.interp(S,SS,UCD_[q])[:,None]*np.maximum(0,e-1)*u)*(1-k)+yer(x,z)*k-.05-np.where((e>10)&(not(ot and not ksm)),.3,0)+(.17*sm(.01,.11,e) if kal else 0)
                    for Q in parcala(float(a),float(b),lambda s:not koprulu(s),4.,30):serit(tex,Q,lambda s,of=of:[q*float(W(s))+o for o in of],yf,lambda x,z,mm=mm:(x/mm-np.round(x.mean()/mm),z/mm-np.round(z.mean()/mm)),9,(1.,1.,1.))
kiyilar()
for s in(-ON+1.,SON-1.):# yolun iki ucu: beton blok
    x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));[kutu(T,s+ON,'beton',i*2.6-1.2,i*2.6+1.2,-.2,1.1,-.4,.4,(1.05,1.,.95) if i%2 else(1.2,.5,.4),8) for i in range(-5,6)]
# ——— uzaklar
MX,MZ=(P[:,0].min()+P[:,0].max())/2,(P[:,1].min()+P[:,1].max())/2
def uzak(h,ic,dis,R,cok,ink):
    xs=np.arange(MX-R,MX+R+h,h);zs=np.arange(MZ-R,MZ+R+h*.5,h);X,Q=np.meshgrid(xs,zs);e=np.concatenate([kenar(X[a:a+80],Q[a:a+80])[0] for a in range(0,len(X),80)]);Yy=engin(X,Q);a,b=np.gradient(Yy,h);n=np.stack([-b,np.ones_like(a),-a],-1);ko=colde(X,Q);C=np.minimum(boya(n,X,Q) if h<30 else isik(n)*ton(X/4,Q/4)*(1-daggolge(X,Q)[...,None]*np.array([.42,.36,.26])),1.4);C=C*np.where((ko<.52)[...,None],1-ko[...,None]*np.array([0,.10,.24]),1.);ev=evden(X,Q) if h<100 else np.full(X.shape,999.);cm=shapely.contains_xy(CIM,X,Q);hh=defaultdict(list)
    for j in range(len(zs)-1):
        for i in range(len(xs)-1):
            E=e[j:j+2,i:i+2]
            if E.max()<ic or E.min()>dis:continue
            for tr_ in(((j,i),(j+1,i),(j+1,i+1)),((j,i),(j+1,i+1),(j,i+1))):
                ix_=tuple(np.array(tr_).T);tex='kum' if ko[ix_].mean()>.52 else 'cim' if cm[ix_].any() else 'tas' if ev[ix_].min()<20 else 'toprak';hh[(int((X[j,i]+20000)//cok)*97+int((Q[j,i]+20000)//cok)+int(h)*70000,tex)].append(tr_)
    dus=ink*(1-sm(ic+h*.7,ic+h*2.2,e));bk=1. if h<30 else 3. if h<200 else 8.
    for (ks,tex),Lq in hh.items():
        ix={};V=[];U=[];Cc=[];I=[];m=KARO[tex]*bk*(3 if h>30 else 1.6)
        for q in Lq:
            for a_ in q:
                if a_ not in ix:ix[a_]=len(V);V.append((X[a_],Yy[a_]-dus[a_],Q[a_]));U.append((X[a_]/m,Q[a_]/m));Cc.append(C[a_]*RENK_[tex])
                I.append(ix[a_])
        U=np.array(U);U-=np.round((U.max(0)+U.min(0))/2);ekle(tex,0,V,U,np.array(Cc),I,uz=1,kose=ks)
uzak(24.,190,940,5200,480,.6);uzak(96.,860,3700,8200,1900,3.);uzak(384.,3400,99999,11000,6000,8.)
def uzakyol():
    n=0
    for r,K,h,w in AGY:
        if w<4 or h.max()>.3:continue
        e=kenar(K[:,0],K[:,1])[0]
        if e.max()<196 or e.min()>900:continue
        J=np.unique(np.r_[np.arange(0,len(K),4),len(K)-1]);k=K[J];E=e[J];T_=np.gradient(k,axis=0) if len(k)>1 else None
        if T_ is None:continue
        T_/=np.maximum(np.hypot(*T_.T),1e-6)[:,None];nn=np.c_[-T_[:,1],T_[:,0]]*w;y=engin(k[:,0],k[:,1])+.35
        for i in range(len(k)-1):
            if E[i]<188 or E[i+1]<188 or E[i]>900:continue
            l=float(np.hypot(*(k[i+1]-k[i])))/26;n+=1;dort('asf',0,(k[i][0]-nn[i][0],y[i],k[i][1]-nn[i][1]),(k[i][0]+nn[i][0],y[i],k[i][1]+nn[i][1]),(k[i+1][0]+nn[i+1][0],y[i+1],k[i+1][1]+nn[i+1][1]),(k[i+1][0]-nn[i+1][0],y[i+1],k[i+1][1]-nn[i+1][1]),[(0,0),(.6,0),(.6,l),(0,l)],(1.02,1.02,1.02),(0,1,0),uz=1,kose=8400000+int((k[i][0]+20000)//600)*60+int((k[i][1]+20000)//600))
    print('uzak yol',n)
uzakyol()
# ——— dokular ve paket
jp=Z.jpg;J=lambda im,q=82,r=1:(jp(im,q),None,r);AL=lambda t,r=0:(jp(t[0],82),jp(t[1],80)[0],r)
def eskiden(f,ad=None,i=None):H,b=Z.eski(KOK+'public/v/h/'+f);t=H['tex'][i] if ad is None else next(t for t in H['tex'] if t['ad']==ad);return((b(t['d']),(t['w'],t['h'])),b(t['a']) if t['a'] else None,1)
CP=D.cepheler();DOKU=dict(duz=eskiden('p1.bin',i=0),ok=eskiden('p1.bin',i=13),**{k:J(v,80) for k,v in CP.items()},yol=J(D.yol(),88),sehir=J(D.sehir(),88),iz=J(D.iz(),86),yanyol=J(D.yanyol(),82),asf=J(D.resim(D.asfalt(512,88,.8)),78),kum=J(D.kum(),86),toprak=J(D.toprak(),80),cim=J(D.cim(),78),tas=J(D.tas(),80),su=J(D.su(),82),beton=J(D.beton(),80),metal=J(D.metal(),84),kilim=J(D.kilim(),86),bayrak=J(D.bayrak(),90,0),levha=J(D.levhalar(),86),dal=AL(D.dal()),hurma=AL(D.hurma()),cit=AL(D.cit(),1),ot=AL(D.ot(),1),cali=AL(SD.cali()),gaf=AL(SD.agac((116,120,72),.44,.34,govde=(110,92,72),tohum=5)),agac=AL(SD.agac((86,112,50),.42,.40,tohum=9)))
sis=[.875,.80,.70];gk=D.gok(KOK,Z.GN,sis);va=[]
for i,o in enumerate(H0['solids']):
    if o['k']=='koni':continue
    x,y,z,tx,tz=[float(v) for v in at(o['s'],o['d'])];va.append([i,round(x,2),round(y,2),round(z,2),round(math.atan2(tx,tz)+(rr(-.4,.4) if o['k']=='saman' else rr(0,6)),2)])
H4,b4=Z.eski(KOK+'public/v/h/p4.bin');vr_=[(np.frombuffer(b4(H4[k]['v']),'<f4'),np.frombuffer(b4(H4[k]['i']),'<u2'),b4(H4[k]['d'])) for k in('vr','vt')];CIK=KOK+'public/v/h/p9.bin'
Z.paketle(CIK,DOKU,dict(ad='dubai',sis=sis,sisK=.00015,sisU=.00009,uzak=14500,deniz=None,lamps=[],reds=[],smoke=[],varil=va,insan=yasam(),park=PARK,isik=H4.get('isik')),(jp(gk,88)[0],(2048,512)),*vr_)
def trafik_ekle():
    """karşı yolda akan araçların modelleri İstanbul dosyasından alınır (p3.bin)"""
    H3,b3=Z.eski(KOK+'public/v/h/p3.bin');b=open(CIK,'rb').read();n=struct.unpack('<I',b[:4])[0];H=json.loads(b[4:4+n]);v=b[4+n+(-(4+n)%4):];M=[]
    for m in H3['trafik']['m']:
        q=dict(m)
        for k in('v','i'):d=bytes(b3(m[k]));v+=b'\0'*(-len(v)%4);q[k]=[len(v),len(d)];v+=d
        M.append(q)
    v+=b'\0'*(-len(v)%4);H['trafik']=dict(m=M,park=[],oto=[[int(max(20,a)),int(b-30)] for a,b in OTO],ic=IC);j=json.dumps(H,ensure_ascii=False,separators=(',',':')).encode();o=struct.pack('<I',len(j))+j;open(CIK,'wb').write(o+b'\0'*(-len(o)%4)+v)
trafik_ekle()
