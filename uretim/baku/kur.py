# Bakü pistini kurar: hat.npz, dem.npz ve Overture verisinden → public/v/h/p5.bin
import json,math,os,sys,random,numpy as np,shapely
from collections import defaultdict
from scipy.ndimage import gaussian_filter as gf,minimum_filter
from scipy.spatial import cKDTree
from shapely.geometry import Polygon,LineString,Point,box
from PIL import Image
BU=os.path.dirname(os.path.realpath(__file__));KOK=os.path.join(BU,'..','..','');sys.path[:0]=[BU]
import doku as D
sys.path.append(os.path.join(BU,'..','ciftlik'))
import cizer as Z
from cizer import ekle,dort,kutu,cubuk,donel,kure,isik,Yer,GN,jpg
from hat import xy,dem,binalar
random.seed(4);rr=random.uniform;sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
q=np.load('hat.npz');P,DS,WD,Y=q['P'],float(q['ds']),q['W'],q['y'];N=len(P);L=N*DS;T_=np.roll(P,-1,0)-np.roll(P,1,0);T_/=np.hypot(*T_.T)[:,None];ag=cKDTree(P)
def _f(s):f=(np.asarray(s,float)%L)/DS;i=np.floor(f).astype(int)%N;return i,(i+1)%N,f-np.floor(f)
def at(s,d=0.):
    i,j,u=_f(s);q=[a[i]*(1-u)+a[j]*u for a in(P[:,0],P[:,1],Y,T_[:,0],T_[:,1])];l=np.hypot(q[3],q[4]);tx,tz=q[3]/l,q[4]/l;d=np.asarray(d,float);return q[0]-tz*d,q[2],q[1]+tx*d,tx,tz
def W(s):i,j,u=_f(s);return WD[i]*(1-u)+WD[j]*u
h_=np.unwrap(np.arctan2(T_[:,1],T_[:,0]));K=gf((np.roll(h_,-2)-np.roll(h_,2)+math.pi)%(2*math.pi)-math.pi,3,mode='wrap')/(4*DS)# + sağa
kv=lambda s:float(K[int((s%L)/DS)%N])
yp=lambda s,d,h=0.:(lambda q:np.array([float(q[0]),float(q[1])+h,float(q[2])]))(at(s,d))
def kenar(x,z):e,i=ag.query(np.c_[np.ravel(x),np.ravel(z)]);return(e-WD[i]).reshape(np.shape(x)),i.reshape(np.shape(x))
halka=np.r_[P,P[:1]]
YOLA=shapely.union_all([LineString([P[i],P[(i+1)%N],P[(i+2)%N]]).buffer(WD[i]+1.5) for i in range(0,N)]);shapely.prepare(YOLA)
# ——— deniz ve kara
def cok(f,sec=lambda s:1):
    o=[]
    for s in json.load(open(f+'.json')):
        if not sec(s):continue
        g=s['g']
        for pl in([g['coordinates']] if g['type']=='Polygon' else g['coordinates'] if g['type']=='MultiPolygon' else []):o.append(Polygon([xy(p) for p in pl[0]],[[xy(p) for p in h] for h in pl[1:]]).buffer(0))
    return o
KUTU=box(-2600,-2600,3000,2600);SU=shapely.union_all([p for p in cok('water') if p.area>30000]).intersection(KUTU).difference(YOLA.buffer(14));shapely.prepare(SU);ISK=shapely.union_all(cok('infrastructure',lambda s:s['class']=='pier'));SU=SU.difference(ISK).buffer(0);shapely.prepare(SU)
PARK=shapely.union_all(cok('land_use',lambda s:s['subtype']=='park' or s['class'] in('grass','garden'))).difference(SU.buffer(9)).difference(YOLA.buffer(3.5)).buffer(0)
# ——— arazi: uydu yüksekliğinden binalar ayıklanır, yol düzeyine oturtulur
GZ=12.;x0,z0=-1700.,-1180.;nx,nz=int(3300/GZ),int(2700/GZ);XX,ZZ=np.meshgrid(x0+np.arange(nx+1)*GZ,z0+np.arange(nz+1)*GZ)
H0=dem(XX,ZZ);H0=gf(minimum_filter(H0,7),2.5);
from scipy.ndimage import map_coordinates as mc
orn=lambda A,x,z:mc(A,[(np.ravel(z)-z0)/GZ,(np.ravel(x)-x0)/GZ],order=1,mode='nearest').reshape(np.shape(x))
yk=P[::6];fark=Y[::6]-orn(H0,yk[:,0],yk[:,1]);dd,ii=cKDTree(yk).query(np.c_[XX.ravel(),ZZ.ravel()],k=30);w=1/(dd+12)**2.2;c=((w*fark[ii]).sum(1)/w.sum(1)*np.exp(-(dd[:,0]/520)**2)).reshape(XX.shape)
e,i=kenar(XX,ZZ);YG=np.maximum(H0+c,1.9);k=sm(9,60,e);YG=np.where(e<8,Y[i]-.3,(Y[i]-.12)*(1-k)+YG*k);YG=np.where(e<.5,Y[i]-.55,YG);YG=np.maximum(YG,1.6);EG=e
yer=lambda x,z:orn(YG,np.asarray(x,float),np.asarray(z,float));zem=lambda x,z:float(yer(np.array([x]),np.array([z]))[0])
# ——— gölge haritası, 1 m
gw,gh=int(nx*GZ),int(nz*GZ);from PIL import ImageDraw
gim=Image.new('L',(gw,gh),0);gd=ImageDraw.Draw(gim);SX,SZ=-GN[0]/GN[1],-GN[2]/GN[1]
def golge_yapi(p,h):
    c=np.array(p.exterior.coords)-[x0,z0]
    for a,b in zip(c,c[1:]):gd.polygon([tuple(a),tuple(b),(b[0]+SX*h,b[1]+SZ*h),(a[0]+SX*h,a[1]+SZ*h)],fill=255)
    gd.polygon([(a+SX*h,b+SZ*h) for a,b in c],fill=255)
# ——— binalar
ESKI=Polygon([(-478,34),(-740,79),(-800,130),(-900,215),(-920,300),(-900,400),(-872,500),(-790,592),(-680,582),(-600,520),(-440,375),(-405,222)])
TIP={0:(3.6,5,4.4,4),1:(3.6,5,4.4,4),2:(2.,10,3.6,8),3:(3.5,4,3.4,4),4:(5.,5,11.,2),5:(3.7,5,4.2,4),6:(4.6,4,6.2,3),7:(3.4,6,3.7,4),8:(4.8,4,13.,1),9:(3.6,5,4.4,4)}# aralık m, aralık sayısı, kat m, kat sayısı
def duvar(s,A,B,y0,y1,t,ren,n,ou=0,**k):
    l=float(np.hypot(*(B-A)));a,na,kh,nk=TIP[t];u=max(1,round(l/a))/na;ov=0;dort(f'cephe{t}',s,(A[0],y0,A[1]),(B[0],y0,B[1]),(B[0],y1,B[1]),(A[0],y1,A[1]),[(ou,ov),(ou+u,ov),(ou+u,ov+(y1-y0)/(kh*nk)),(ou,ov+(y1-y0)/(kh*nk))],ren,(n[0],0,n[1]),**k)
def cati(s,p,y,ren=(.86,.80,.70),**k):
    V=[];C=0
    for t in shapely.constrained_delaunay_triangles(p).geoms:
        q=list(t.exterior.coords)[:3];q=q if (q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])<0 else q[::-1];V+=[(a,y,b) for a,b in q]
    if V:V=np.array(V);ekle('duz',s,V,np.c_[V[:,0]-V[0,0],V[:,2]-V[0,2]]/20,isik(np.array([0,1.,0]))*np.array(ren),np.arange(len(V)),**k)
# adı bilinen binalar: ad → (yükseklik, cephe, renk). Biçim ve renkler fotoğraf tariflerinden, yükseklikler kat sayısından
OZEL={'Azərbaycan Milli Elmlər Akademiyası Rəyasət Heyəti':(21,6,(1.05,1.02,.95)),'Bakı Səadət Sarayı':(18.6,6,(1.02,1.,.97)),'Bakı Şəhəri İcra Hakimiyyəti':(18.4,9,(1.05,1.,.95)),'Azərbaycan Dövlət Filarmoniyası':(15,0,(1.14,1.03,.76)),
'Məhəmməd Füzuli adına Əlyazmalar İnstitutu':(14,0,(1.05,1.01,.94)),'Azərbaycan Dövlət İqtisad Universiteti':(19,1,(1.03,1.,.95)),'Muzey Mərkəzi':(19,5,(1.14,1.1,1.06)),'Azərbaycan Dövlət Kukla Teatrı':(11,0,(1.12,1.1,1.06)),
'Four Seasons':(27,0,(1.06,1.03,.98)),'Prezident Aparatı':(46,7,(1.08,1.08,1.08)),'Nazirlər Kabineti':(28,7,(1.02,.98,.90)),'Heydar Aliyev foundation':(32,2,(.95,1.02,1.06)),'Socar Nəqliyyat idarəsi':(27,5,(1.03,.98,.90)),
'Hilton':(92,7,(.98,.94,.88)),'Marriott Abşeron Otel':(84,2,(1.02,.94,.80)),'InterContinental':(33,7,(1.06,1.,.9)),'Park Inn Radisson':(33,7,(1.,.97,.93)),'Park Bulvar':(25,2,(1.05,1.05,1.05)),'Bakı Biznes Mərkəzi':(19,2,(.92,1.,1.05)),
'Bakı Dəniz Vağzalı':(15,7,(1.05,1.05,1.05)),'Landmark-III':(46,2,(.96,1.,1.02)),'Landmark II':(16,5,(.98,.95,.9)),'Landmark-1':(22,7,(1.02,.97,.9)),'City Center / Monolit':(27,5,(1.04,1.,.92)),'Sərhəd Qoşunları Xidməti':(24,5,(.98,.94,.86)),
'Konstitusiya Məhkəməsi':(19,0,(1.04,1.,.92)),'Azərbaycan Həmkarlar İttifaqları Konfederasiyası':(16,9,(1.02,.98,.92)),'Gənc Tamaşaçılar Teatrı':(15,7,(1.05,1.02,.95)),'BEGOC Business Center':(26,2,(.95,1.,1.04)),'AzerEnerji JSC':(24,7,(1.,.97,.9))}
MUZE=Point(-573,-94)# Nizami Edebiyat Müzesi'nin gerçek konumu
RENK=[(1,1,1),(1.03,.99,.92),(.96,.94,.90),(1.04,.97,.86),(.95,.95,.96),(.84,.80,.74),(.88,.86,.84),(1.07,1.05,1.02),(1.02,.92,.80)]
BI=[];FAR=[];kose=lambda x,z:int((x+3000)//700)*20+int((z+3000)//700);nb=0
def kubbe(x,z,s,y,r,h,ren,cat=(.44,.56,.54)):# köşe kulesi: kısa silindir, kubbe, sivri uç
    T=Yer(x,y,z);donel(T,s,'duz',[0,h,h,h+.35],[r,r,r*1.16,r*1.16],[ren,ren*1.05,ren*1.08],n=12);o=[(math.cos(a),math.sin(a)) for a in np.linspace(0,1.45,6)];donel(T,s,'duz',[h+.35+b*r*1.25 for _,b in o]+[h+r*2.1],[a*r*1.05 for a,_ in o]+[.03],[np.array(cat)]*6,n=12)
    for k in range(6):a=k/6*2*math.pi;Q=Yer(x+math.cos(a)*r,y,z+math.sin(a)*r,math.pi/2-a);kutu(Q,s,'duz',-.32,.32,h*.25,h*.85,-.1,.06,(.20,.24,.28),kucuk=1)
def geri(p,s,y,h,ren,ic=1.8,cat=(.5,.5,.5)):# geri çekilmiş çatı katı
    q=p.buffer(-ic,join_style=2);q=max(q.geoms,key=lambda g:g.area) if q.geom_type=='MultiPolygon' else q
    if q.is_empty or q.area<60:return
    q=shapely.geometry.polygon.orient(q.simplify(.3),1);c=np.array(q.exterior.coords)
    for a,b in zip(c,c[1:]):
        l=float(np.hypot(*(b-a)));n=np.array([(b-a)[1],-(b-a)[0]])/max(l,.01);dort('duz',s,(b[0],y,b[1]),(a[0],y,a[1]),(a[0],y+h,a[1]),(b[0],y+h,b[1]),[(0,0),(1,0),(1,1),(0,1)],ren,(n[0],.25,n[1]))
        for k in range(int(l/4)):m=a+(b-a)*(k+.5)/max(1,int(l/4));kutu(Yer(m[0],y,m[1],math.atan2(n[0],n[1])),s,'duz',-.7,.7,.5,min(h-.4,2.3),-.3,.22,(.24,.29,.34),kucuk=1)
    cati(s,q,y+h,cat)
def onyuz(p):# yola en yakın uzun kenar: orta, yön, boy, dışa normal
    c=np.array(p.exterior.coords);en=None
    for a,b in zip(c,c[1:]):
        l=float(np.hypot(*(b-a)))
        if l<7:continue
        n=np.array([(b-a)[1],-(b-a)[0]])/l;m=(a+b)/2;v=P[ag.query(m)[1]]-m;k=float(v@n)/max(1,np.hypot(*v))*min(l,45)
        if en is None or k>en[0]:en=(k,m,(b-a)/l,l,n)
    return en
def susle(p,ad,H,t,s,top,zt,ren,d):
    en=onyuz(p)
    if en is None:return
    _,m,u,l,n=en;ac=math.atan2(n[0],n[1]);T=Yer(m[0],zt,m[1],ac);B=np.array(ren);on=lambda e,ic:m+u*e-n*ic
    if ad=='Bakı Şəhəri İcra Hakimiyyəti':# Şehir Duması: ortada kaldırıma çıkan kemerli kule, sivri çinko çatı
        kr=np.array([1.12,1.04,.90]);h=H+6
        for e in(-4.2,4.2):kutu(T,s,'duz',e-1.1,e+1.1,-1,5.4,-1,3.2,kr)
        kutu(T,s,'cephe9',-5.3,5.3,5.4,h,-1,3.2,B,m=18);kutu(T,s,'duz',-5.8,5.8,h,h+1,-1.4,3.7,kr)
        donel(Yer(*T(0,0,1.1),ac+math.pi/4),s,'duz',[h+1,h+7.5,h+7.5,h+10,h+10,h+15],[7.4,3.2,2.6,2.6,3.1,.05],[(.60,.66,.70),(.60,.66,.70),kr,(.60,.66,.70),(.66,.72,.76)],n=4)
        for f in(-1,1):kutu(T,s,'duz',f*l*.42-3,f*l*.42+3,H,H+2.4,-2.2,.3,kr)
    elif ad=='Azərbaycan Milli Elmlər Akademiyası Rəyasət Heyəti':# İsmailiyyə: taçlı orta cephe ve sivri kuleler
        kr=np.array([1.12,1.08,.98]);kutu(T,s,'cephe6',-7,7,0,H+5.5,-1,1.3,B,m=18.4)
        for e in(-7,-2.4,2.4,7):kutu(T,s,'duz',e-.45,e+.45,0,H+7,.9,1.9,kr);donel(Yer(*T(e,0,1.4)),s,'duz',[H+7,H+10.5],[.62,.04],[kr],n=6)
        for q in np.arange(-l/2+1,l/2-1,1.7):
            if abs(q)>8:kutu(T,s,'duz',q-.42,q+.42,H,H+1.7,-.4,.35,kr,kucuk=1)
        for e in(-l/2+1.2,l/2-1.2):kutu(T,s,'duz',e-1,e+1,0,H+3.4,-1,.6,kr);donel(Yer(*T(e,0,-.2)),s,'duz',[H+3.4,H+7],[1.1,.05],[kr],n=8)
    elif ad=='Azərbaycan Dövlət Filarmoniyası':# iki yanda kubbeli kule, ortada kemerli teras
        for e in(-l/2+4,l/2-4):x,z=on(e,3.4);kutu(Yer(x,top,z,ac),s,'cephe0',-3.4,3.4,0,7,-3.4,3.4,B,m=18);kubbe(x,z,s,top+7,3.3,1.6,B*1.02,(.66,.42,.30))
        geri(p,s,top,3.2,B*.98,6,(.62,.40,.30))
    elif ad=='Muzey Mərkəzi':# eski Lenin müzesi: bütün çevrede iki kat boyu sütunlar
        c=np.array(p.exterior.coords);kr=np.array([1.10,1.02,.92])
        for a,b in zip(c,c[1:]):
            L_=float(np.hypot(*(b-a)))
            if L_<9:continue
            n_=np.array([(b-a)[1],-(b-a)[0]])/L_;v=(b-a)/L_;k=max(2,round(L_/4.6))
            for j in range(k+1):q=a+v*(1.2+(L_-2.4)*j/k)+n_*1.9;donel(Yer(q[0],zt,q[1]),s,'duz',[-1,.9,.9,14.2,14.2,15],[1.05,1.05,.78,.66,1.05,1.05],[kr]*5,n=10)
            x,z=(a+b)/2;kutu(Yer(x,zt,z,math.atan2(n_[0],n_[1])),s,'duz',-L_/2-1.6,L_/2+1.6,15,17.4,0,3.1,kr,alt=True);kutu(Yer(x,zt,z,math.atan2(n_[0],n_[1])),s,'duz',-L_/2-1.6,L_/2+1.6,-1,.35,0,3.4,kr*.9)
    elif ad=='Azərbaycan Dövlət Kukla Teatrı':# üç büyük kemerli beyaz cephe
        kr=np.array([1.16,1.15,1.12]);kutu(T,s,'duz',-9,9,H,H+3.2,-2,.6,kr)
        for e in(-9,-3,3,9):kutu(T,s,'duz',e-.7,e+.7,0,H+3.8,.3,1.5,kr);kure(T,s,'duz',(e,H+4.5,.9),(.6,.7,.6),kr,n=6,m=4)
        for f in(-1,1):x,z=on(f*(l/2-3),3);kubbe(x,z,s,top,2.3,1.6,kr,(.60,.66,.70))
    elif ad=='Four Seasons':# arduvaz mansart çatı, köşe kubbeleri
        geri(p,s,top,5.2,np.array([.50,.54,.60]),1.6,(.52,.55,.60))
        for f in(-1,1):x,z=on(f*(l/2-3.2),3.2);kubbe(x,z,s,top,3.1,5,B,(.46,.50,.56))
    elif ad=='Hilton':# tepede dönen lokanta
        x,z=p.centroid.x,p.centroid.y;donel(Yer(x,top,z),s,'duz',[0,3,3,7.5,7.5,9],[9,9,14.5,14.5,15,8],[(.8,.8,.78),(.9,.9,.88),(.34,.44,.52),(.92,.92,.9),(.8,.8,.78)],n=22)
    elif ad=='Socar Nəqliyyat idarəsi' or ad=='City Center / Monolit':# yüksek kemerli orta gövde
        kr=np.array([1.08,1.02,.90]);kutu(T,s,'cephe5',-8,8,0,H+4.6,-1,1.2,B,m=18.5)
        for e in(-8,-2.8,2.8,8):kutu(T,s,'duz',e-.6,e+.6,0,H+4.6,1,1.9,kr)
        kutu(T,s,'duz',-9,9,H+4.6,H+5.8,-1.6,2.3,kr);geri(p,s,top,3.6,B*.94,3.)
    elif ad in OZEL and t==7:geri(p,s,top,3.4,np.array([.62,.66,.68]),3.)
    elif t in(0,1,5,9) and H>12 and d<75:# sıradan binalar: kimi köşe kubbeli, kimi çatı katlı, kimi taçlı
        z_=random.random();kr=B*np.array([1.05,1.,.90])
        if z_<.26 and t in(0,9):
            c=np.array(p.exterior.coords)[:-1];q=c[int(np.argmin(ag.query(c)[0]))];w=np.array([p.representative_point().x,p.representative_point().y])-q;w/=max(.1,np.hypot(*w));x,z=q+w*2.6;kubbe(x,z,s,top,2.1,3.2,B,random.choice([(.44,.56,.54),(.50,.52,.56),(.62,.42,.32)]))
        elif z_<.55:geri(p,s,top,3.3,B*random.choice([.92,.8]),2.2,random.choice([(.62,.42,.34),(.56,.56,.56)]))
        elif z_<.8 and l>12:kutu(T,s,'duz',-3.6,3.6,H,H+2.2,-.9,.7,kr);kutu(T,s,'duz',-1.9,1.9,H+2.2,H+3.4,-.8,.6,kr)
        if random.random()<.5:
            for _ in range(3):
                x,z=on(rr(-.4,.4)*l,rr(2.5,6))
                if p.contains(Point(x,z).buffer(.8)):kutu(Yer(x,top,z,ac),s,'duz',-.5,.5,0,rr(1.4,2.4),-.4,.4,(.74,.62,.50),kucuk=1)
def bina(p,ad,h,kt,s,d,i):
    global nb
    cx,cz=p.centroid.x,p.centroid.y;A=p.area;eski=ESKI.contains(Point(cx,cz));park=PARK.contains(Point(cx,cz)) and A<2500 and not h and not kt
    if ad=='Baku City Circuit':H=9.;t='pit'
    elif not ad and 720<cx<940 and -515<cz<-435 and A<330:H=7.;t='beyaz'
    elif ad=='Hökumət Evi':H=44.;t=4
    elif ad in OZEL:H,t,oren=OZEL[ad]
    elif ad=='Nizami müzesi':H=13.;t=8;oren=(1.06,1.02,.94)
    else:
        f=kt or (random.choice([2,2,3]) if eski else 1 if park or A<70 else random.choice([4,4,5,5,6]) if A>250 else random.choice([2,3,3]))
        if eski:f=min(f,3);t=3;H=f*3.4+.6
        elif h and h>40:t=2;H=h
        elif f>=11:t=2;H=f*3.6
        else:z_=random.random();t=(0 if z_<.66 else 1 if z_<.84 else 9) if f<=3 else (0 if z_<.36 else 5 if z_<.62 else 1 if z_<.88 else 7) if f<=5 else (5 if z_<.4 else 1 if z_<.68 else 7);H=5+(f-1)*4.4 if f>1 else 5
    p=p.simplify(.5)
    if p.geom_type!='Polygon' or p.is_empty:return
    p=shapely.geometry.polygon.orient(p,1);dis=[np.array(p.exterior.coords)]+[np.array(q.coords) for q in p.interiors];z=yer(dis[0][:,0],dis[0][:,1]);y0=float(z.min())-.8;zt=float(np.median(z));top=max(zt,float(z.max())-1)+H;golge_yapi(p,H);yak=P[::5];yak=yak[np.hypot(*(yak-[cx,cz]).T)<460];g=rr(.90,1.05);ren=np.array(random.choice(RENK))*g
    if t==2:ren=np.array(random.choice([(1,1,1),(.9,1.02,1.05),(1.05,1.,.92)]))
    if ad in OZEL or t==8:ren=np.array(oren)
    kemer=t in(0,1,5,9) and ad not in OZEL# zemin kat dükkânlı
    for ci,c in enumerate(dis):
        for a,b in zip(c,c[1:]):
            l=float(np.hypot(*(b-a)))
            if l<.4:continue
            n=np.array([(b-a)[1],-(b-a)[0]])/l;m=(a+b)/2
            if ((yak-m)@n).max()<1:continue
            de=float(ag.query(m)[0]);a_,b_=b,a
            if t=='pit':dort('pit',s,(a_[0],y0+.7,a_[1]),(b_[0],y0+.7,b_[1]),(b_[0],top,b_[1]),(a_[0],top,a_[1]),[(0,0),(max(1,round(l/6))/6,0),(max(1,round(l/6))/6,1),(0,1)],(1,1,1),(n[0],0,n[1]));continue
            if t=='beyaz':dort('duz',s,(a_[0],y0,a_[1]),(b_[0],y0,b_[1]),(b_[0],top,b_[1]),(a_[0],top,a_[1]),[(0,0),(1,0),(1,1),(0,1)],(.95,.96,.98),(n[0],0,n[1]));mm=zt+3.4;dort('duz',s,(a_[0]+n[0]*.05,mm,a_[1]+n[1]*.05),(b_[0]+n[0]*.05,mm,b_[1]+n[1]*.05),(b_[0]+n[0]*.05,mm+2.2,b_[1]+n[1]*.05),(a_[0]+n[0]*.05,mm+2.2,a_[1]+n[1]*.05),[(0,0),(1,0),(1,1),(0,1)],(.22,.34,.42),(n[0],0,n[1]));continue
            ou=random.randrange(TIP[t][1])/TIP[t][1];yb=y0
            if kemer and H>4.9 and de<70 and ci==0:
                u=random.randrange(10)/10;nu=max(1,round(l/3.6))/10;gy=min(top,zt+5);dort('dukkan',s,(a_[0],gy-5,a_[1]),(b_[0],gy-5,b_[1]),(b_[0],gy,b_[1]),(a_[0],gy,a_[1]),[(u,.004),(u+nu,.004),(u+nu,.996),(u,.996)],ren,(n[0],0,n[1]));dort('sur',s,(a_[0],y0-1,a_[1]),(b_[0],y0-1,b_[1]),(b_[0],gy-5,b_[1]),(a_[0],gy-5,a_[1]),[(0,0),(l/6,0),(l/6,.2),(0,.2)],ren,(n[0],0,n[1]),kucuk=1);yb=gy
            if ad in OZEL and t==9:duvar(s,a_,b_,zt,zt+5,0,ren,n);yb=zt+5;dort('sur',s,(a_[0],y0-1,a_[1]),(b_[0],y0-1,b_[1]),(b_[0],zt,b_[1]),(a_[0],zt,a_[1]),[(0,0),(l/6,0),(l/6,.2),(0,.2)],ren,(n[0],0,n[1]),kucuk=1)# altı kireç taşı, üstü kırmızı tuğla
            if top-yb>.5:duvar(s,a_,b_,yb if yb>y0 or t==2 else top-H,top,t,ren,n,ou) if yb>y0 or t==2 else (duvar(s,a_,b_,zt,top,t,ren,n,ou),dort('sur',s,(a_[0],y0-1,a_[1]),(b_[0],y0-1,b_[1]),(b_[0],zt,b_[1]),(a_[0],zt,a_[1]),[(0,0),(l/6,0),(l/6,.2),(0,.2)],ren,(n[0],0,n[1]),kucuk=1))
            if t in(0,1,4,5,6,8,9) and H>8 and de<90 and l>2.5:# taşkın korniş
                o=n*.7;q=lambda w,yy,e:(w[0]+o[0]*e,yy,w[1]+o[1]*e);r=ren*np.array([1.06,1.0,.88])*.98
                dort('duz',s,q(a_,top-.75,1),q(b_,top-.75,1),q(b_,top+.35,1),q(a_,top+.35,1),[(0,0),(1,0),(1,.2),(0,.2)],r,(n[0],0,n[1]));dort('duz',s,q(a_,top-.75,0),q(b_,top-.75,0),q(b_,top-.75,1),q(a_,top-.75,1),[(0,0),(1,0),(1,.2),(0,.2)],r*.72,(0,-1,0));dort('duz',s,q(a_,top+.35,0),q(b_,top+.35,0),q(b_,top+.35,1),q(a_,top+.35,1),[(0,0),(1,0),(1,.2),(0,.2)],r,(0,1,0))
    cati(s,p,top,(.80,.76,.68) if t not in('pit','beyaz') else (.9,.92,.94));nb+=1
    susle(p,ad,H,t,s,top,zt,ren,d)
    if ad=='Hökumət Evi':# köşe kuleleri ve ortadaki yüksek gövde
        c=np.array(p.minimum_rotated_rectangle.exterior.coords)[:4];o=c.mean(0);u=np.array([-.92,.39]);v=np.array([.39,.92])
        for a,b,w_,h__ in((-36,-22,9,15),(36,-22,9,15),(-36,20,8,12),(36,20,8,12)):
            m=o+u*a+v*b;T=Yer(m[0],top,m[1],math.atan2(*v));kutu(T,s,'cephe4',-w_,w_,0,h__,-w_,w_,ren,m=22);kutu(T,s,'duz',-w_-.8,w_+.8,h__,h__+1.2,-w_-.8,w_+.8,(1.05,.98,.84));kutu(T,s,'cephe4',-w_*.6,w_*.6,h__+1.2,h__+7,-w_*.6,w_*.6,ren,m=22);kutu(T,s,'duz',-w_*.7,w_*.7,h__+7,h__+8,-w_*.7,w_*.7,(1.05,.98,.84))
SUR=[]
_mz=min((q for q in binalar() if 500<q[0].area<5000 and not q[1]),key=lambda q:q[0].distance(MUZE))[0]
for p,ad,h,kt,cl in binalar():
    if p.equals(_mz):ad='Nizami müzesi';print('müze',p.centroid,p.area)
    cx,cz=p.centroid.x,p.centroid.y;d,i=ag.query((cx,cz));s=float(i*DS);uz=float(shapely.distance(p,YOLA)) if d<400 else d
    if ad in('Tower 1','Tower 2','Tower 3','Crescent Hotel','Qız Qalası','Azərbaycan Xalçası Muzeyi','Carousel'):continue
    if ad=='Crescent City Tower 1':FAR.append((p,h,kt,d,i));continue
    if p.length**2/p.area>60 and -760<cx<-480 and 20<cz<80:SUR.append(p);continue
    if p.area<16 or SU.contains(Point(cx,cz)):continue
    if uz<112 or ad=='Hökumət Evi':
        p=p.difference(YOLA.buffer(.6)).buffer(0)
        if p.geom_type=='MultiPolygon':p=max(p.geoms,key=lambda q:q.area)
        if p.is_empty or p.area<16:continue
        bina(p,ad,h,kt,s,d,i)
    elif d<900 and p.area>110 or (h or 0)>60 or (kt or 0)>11:FAR.append((p,h,kt,d,i))
print('yakın bina',nb,'uzak aday',len(FAR))
nf=0
for p,h,kt,d,i in FAR:
    if d>380 and not((h or 0)>30 or(kt or 0)>8) and random.random()<(.35 if d<600 else .62):continue
    m=np.array(p.minimum_rotated_rectangle.exterior.coords)[:4];cx,cz=m.mean(0);H=h or (kt or random.choice([3,4,5,5,6,9]))*4.;H=min(H,H if h else 60)
    if not(x0<cx<x0+gw and z0<cz<z0+gh):y=max(2,float(dem(cx,cz))-6)
    else:y=zem(cx,cz)
    if d>500 and p.area<200 and H<25:continue
    t=2 if H>34 else random.choice([0,1,1]);ren=np.array(random.choice([(1,1,1),(1.02,.97,.9),(.94,.94,.95)]))*rr(.9,1.04);f=dict(uz=1,kose=kose(cx,cz));u=(m[1]-m[0]);r=Polygon(m)
    m=m if r.exterior.is_ccw else m[::-1];yak=P[::12]
    for a in range(4):
        A,B=m[a],m[(a+1)%4];l=float(np.hypot(*(B-A)));n=np.array([(B-A)[1],-(B-A)[0]])/max(l,.1)
        if ((yak-(A+B)/2)@n).max()<1:continue
        duvar(0,B,A,y-3,y+H,t,ren,n,random.randrange(5)/5,**f)
    if y+H<60:dort('duz',0,*[(a,y+H,b) for a,b in m],[(0,0),(1,0),(1,1),(0,1)],(.78,.74,.66),(0,1,0),**f)
    nf+=1
print('uzak bina',nf)
# ——— kale duvarı: gerçek parçalar + batıya doğru yaklaşık devamı. 9 m, mazgallı, yuvarlak burçlu
SURT=(1.02,1.02,1.04);SH=9.
def sur(a,b,s,uz=0):
    a,b=np.array(a,float),np.array(b,float);t=b-a;l=float(np.hypot(*t));t/=l;n=np.array([-t[1],t[0]]);y=min(zem(*a),zem(*b))-1;ty=max(zem(*a),zem(*b))+SH;T=Yer(a[0],0,a[1],math.atan2(t[0],t[1]));kutu(T,s,'sur',-1.3,1.3,y,ty,0,l,SURT,m=7.);golge_yapi(LineString([a,b]).buffer(1.3),SH)
    for q in np.arange(.2,l-.6,1.9):
        for e in(-1.3,.8):kutu(T,s,'sur',e,e+.5,ty,ty+1.15,q,q+1.05,SURT,m=7.,kucuk=1)
def burc(x,z,s,r=3.6,h=SH+3.2):
    y=zem(x,z);T=Yer(x,y,z);donel(T,s,'sur',[-1.5,h-1.2,h-1.2,h],[r*1.08,r,r*1.16,r*1.16],[SURT]*3,n=16,uk=4,m=7.);golge_yapi(Point(x,z).buffer(r),h)
    donel(T,s,'duz',[h-.6,h-.59],[r*1.1,.05],[(.8,.74,.6)],n=16)
    for k in range(9):a=k/9*2*math.pi;Q=Yer(x+math.cos(a)*r*1.04,y,z+math.sin(a)*r*1.04,-a);kutu(Q,s,'sur',-.55,.55,h,h+1.1,-.3,.3,SURT,m=7.,kucuk=1)
def ssur(x,z):return float(ag.query((x,z))[1]*DS)
KUZEY=[(-484,60),(-502,42),(-524,26),(-552,25),(-592,25),(-616,25),(-640,33),(-666,46),(-690,58),(-716,68),(-738,78)]
BATI=[(-738,78),(-768,92),(-797,112),(-828,140),(-858,170),(-888,204),(-908,246),(-916,296),(-908,350),(-900,410),(-888,462),(-862,512),(-826,552),(-790,580)]
KAPI=(-571,25)# Qoşa Qala qapısı
dl=shapely.union_all([p for p,*_ in binalar() if p.area>60])
for Lh,ger in((KUZEY,1),(BATI,0)):
    for a,b in zip(Lh,Lh[1:]):
        g=LineString([a,b]);
        if g.distance(YOLA)<1.7:continue
        if not ger and g.buffer(1.5).intersection(dl).area>14:continue
        s=ssur((a[0]+b[0])/2,(a[1]+b[1])/2)
        if ger and min(a[0],b[0])<KAPI[0]<max(a[0],b[0]):sur(a,(KAPI[0]+11,25),s);sur((KAPI[0]-11,25),b,s)
        else:sur(a,b,s)
    for x,z in Lh[1:]:
        if Point(x,z).distance(YOLA)>5 and (ger or Point(x,z).buffer(3).intersection(dl).area<4):burc(x,z,ssur(x,z))
# çifte kapı: iki sivri kemerli geçit
y=zem(*KAPI);T=Yer(KAPI[0],y,KAPI[1],0.);s=ssur(*KAPI)
for x in(-11,-3.2,3.2,11):kutu(T,s,'sur',x-1.7,x+1.7,-1,8.2,-1.8,1.8,SURT,m=7.)
for a,b in((-9.3,-4.9),(-1.5,1.5),(4.9,9.3)):kutu(T,s,'sur',a,b,5.6 if abs(a+b)>1 else 0,8.2,-1.6,1.6,SURT,m=7.,alt=True)
kutu(T,s,'sur',-13,13,8.2,9.4,-2.1,2.1,(1.06,1.02,.95),m=7.)
for q in np.arange(-12.6,12.6,1.9):kutu(T,s,'sur',q,q+1.05,9.4,10.5,-2.,-1.5,SURT,m=7.);kutu(T,s,'sur',q,q+1.05,9.4,10.5,1.5,2.,SURT,m=7.)
# ——— Kız Kulesi: 28 m, altta düz, üstte dilimli taş; denize bakan çıkıntı
kx,kz=-491.,317.;y=zem(kx,kz);T=Yer(kx,y,kz);s=ssur(kx,kz);donel(T,s,'sur',[-2,13],[8.5,8.3],[(1.,.96,.88)],n=26,uk=8,m=7.);donel(T,s,'kule',[13,27.2],[8.3,8.1],[(1.02,.98,.9)],n=26,uk=8,m=7.);donel(T,s,'sur',[27.2,28.4,28.41],[8.5,8.5,.1],[(1.05,1.,.92)]*2,n=26,uk=8,m=7.)
Q=Yer(kx,y,kz,math.atan2(18,6));kutu(Q,s,'sur',-2.6,2.6,-2,13,4,17.5,(1.,.96,.88),m=7.);kutu(Q,s,'kule',-2.6,2.6,13,27.8,4,17.5,(1.02,.98,.9),m=7.)
for k in range(5):
    for a in(.4,2.4,4.):Q=Yer(kx+math.cos(a)*8.25,y+5+k*4.6,kz+math.sin(a)*8.25,math.pi/2-a);kutu(Q,s,'duz',-.35,.35,0,1.5,-.2,.15,(.16,.14,.12))
golge_yapi(Point(kx,kz).buffer(8.3),28)
# ——— pist: asfalt, bordür, duvar, tel
def serit(tex,a,b,ad,D,H,U,vs,renk=1.,nrm=None,gol=True,ok=None,yon=1,sw=False,**k):
    """D(s): enine konumlar, H: yükseklik farkları, U: enine doku, vs: boyuna doku boyu (m). sw: doku yan yatar (u boyuna)"""
    while a<b-.01:
        g_=130 if abs(vs)>4.4 else 65;e=min(b,a+g_-a%g_);n=max(1,math.ceil((e-a)/ad));S=np.linspace(a,e,n+1);d=np.array([D(s) for s in S]);m=d.shape[1];X,Y0,Z_,tx,tz=at(np.repeat(S[:,None],m,1),d);Yy=Y0+np.asarray(H);o=round(a/vs);v=np.repeat((S/vs-o)[:,None],m,1);u=np.broadcast_to(np.asarray(U,float),d.shape);V=np.stack([X,Yy,Z_],-1)
        nn=np.array([(0,1)]*m if nrm is None else nrm,float);N_=np.stack([-tz*nn[:,0],np.broadcast_to(nn[:,1],d.shape),tx*nn[:,0]],-1);C=isik(N_)*np.asarray(renk)
        if gol:C=C*np.where(GM[(Z_-z0).astype(int).clip(0,gh-1),(X-x0).astype(int).clip(0,gw-1)]>90,.60,1.)[...,None]
        I=[]
        for i in range(n):
            if ok and not ok((S[i]+S[i+1])/2):continue
            for j in range(m-1):o=i*m+j;I+=[o,o+1,o+m,o+1,o+m+1,o+m]
        if I:ekle(tex,a%L+.01,V,np.stack([v,u] if sw else [u,v],-1),C,I,**k)
        a=e
GM=None# binaların gölgesi yola düşsün: harita önce tamamlanır
# ——— tribünler, pit, işaretler
def tribun(a,b,yan,off,der=11.,yuk=6.5,cati_=True):
    n=max(1,round((b-a)/10.6))
    for j in range(n):
        s0,s1=a+(b-a)*j/n,a+(b-a)*(j+1)/n;d0=lambda s:yan*(W(s)+off);d1=lambda s:yan*(W(s)+off+der);sm_=(s0+s1)/2;ya=max(zem(*at(sm_,yan*(W(sm_)+off+der/2))[::2][:2]),float(at(sm_)[1]))-float(at(sm_)[1])+1.6
        p=lambda s,d,h:yp(s,d(s),ya+h);A,B,C_,D_=p(s0,d0,0),p(s1,d0,0),p(s1,d1,yuk),p(s0,d1,yuk);tn=yp(sm_,0)-yp(sm_,yan*5)
        dort('seyirci',s0,A,B,C_,D_,[(0,0),(1,0),(1,4),(0,4)] if yan<0 else[(1,0),(0,0),(0,4),(1,4)],(1.05,)*3,tuple(tn/5+[0,1.4,0]))
        for q0,q1,h0,h1,c in((d0,d0,-2.6,0,(.10,.38,.62)),(d1,d1,-3,yuk+1.1,(.86,.88,.9))):
            for f in(1,-1):dort('duz',s0,p(s0,q0,h0),p(s1,q0,h0),p(s1,q1,h1),p(s0,q1,h1),[(0,0),(1,0),(1,1),(0,1)],c,tuple(tn*f))
        for s in((s0,) if j else (s0,))+((s1,) if j==n-1 else ()):
            for f in(1,-1):t=np.array([float(at(s)[3]),0,float(at(s)[4])])*f;dort('duz',s0,p(s,d0,-3),p(s,d1,-3),p(s,d1,yuk),p(s,d0,0),[(0,0),(1,0),(1,1),(0,.2)],(.80,.83,.86),tuple(t))
        if cati_:
            q=[p(s0,lambda s:d0(s)+yan*2.5,yuk+4.6),p(s1,lambda s:d0(s)+yan*2.5,yuk+4.6),p(s1,d1,yuk+3.4),p(s0,d1,yuk+3.4)];dort('duz',s0,*q,[(0,0),(1,0),(1,1),(0,1)],(1.1,1.1,1.1),(0,1,0));dort('duz',s0,*q,[(0,0),(1,0),(1,1),(0,1)],(.66,.68,.72),(0,-1,0));cubuk('duz',s0,p(s0,d1,0),p(s0,d1,yuk+3.4),.14,(.7,.72,.75));cubuk('duz',s0,p(s0,d1,yuk+.5),p(s0,lambda s:d0(s)+yan*2.6,yuk+4.6),.09,(.7,.72,.75))
    m=(a+b)/2;c=[yp(s,yan*(W(s)+o))[[0,2]] for s,o in((a,off),(b,off),(b,off+der),(a,off+der))];q=Polygon(c).buffer(0);TRB.append(q);golge_yapi(q if q.geom_type=='Polygon' else q.convex_hull,yuk+3)
TRB=[]
for a in((14,3),(90,3),(168,3),(246,2)):tribun(a[0],a[0]+a[1]*21.2,1,5.5)
for a,b,y_,o in((5470,5555,1,6),(5570,5655,1,6),(5700,5785,1,6),(5800,5885,1,6),(358,440,1,5),(4185,4260,1,6),(4300,4380,1,6),(2085,2135,-1,6),(4780,4860,1,6),(5120,5200,1,6)):
    t=[Point(yp(s,y_*(W(s)+o+q))[[0,2]]) for s in np.arange(a,b+1,12) for q in(0,11)]
    if any(q.distance(YOLA)<3.4 or dl.contains(q) or SU.distance(q)<3 for q in t):print('tribün sığmadı',a);continue
    tribun(a,b,y_,o)
TR_=shapely.union_all(TRB);shapely.prepare(TR_)
# ağaçlar: gölgeleri harita bitmeden işlenir
AGL=[];say=0
def agacyeri(x,z,tur,h):
    e,i=ag.query((x,z))
    if e-WD[i]<3.2 or e>300 or TR_.distance(Point(x,z))<3 or not(x0+5<x<x0+gw-5):return
    if dl.distance(Point(x,z))<1.6 or SU.distance(Point(x,z))<3:return
    AGL.append((x,z,tur,h,float(i*DS)));r=h*(.30 if tur=='agac' else .22 if tur=='palm' else .10);X,Q=x+SX*h*.7-x0,z+SZ*h*.7-z0;gd.ellipse((X-r,Q-r,X+r,Q+r),fill=255)
for s in np.arange(4090,L-20,13.):# Neftçilər: deniz tarafında palmiye sırası
    q=yp(s,W(s)+4.6);agacyeri(q[0],q[2],'palm',rr(7.5,10))
for s in np.arange(330,4100,17.):
    if 2540<s<2990:continue
    for e in(-1,1):
        q=yp(s+rr(-2,2),e*(W(s)+3.8))
        if random.random()<.5:agacyeri(q[0],q[2],'agac' if s<3700 or random.random()<.5 else 'servi',rr(6,9))
B_=PARK.bounds;shapely.prepare(PARK);n=0
for _ in range(60000):
    if n>1650:break
    x,z=rr(max(B_[0],x0),min(B_[2],1300)),rr(max(B_[1],z0),min(B_[3],1400))
    if PARK.contains(Point(x,z)) and ag.query((x,z))[0]<260:n+=1;k=random.random();agacyeri(x,z,'palm' if k<.25 else 'servi' if k<.42 else 'agac',rr(6,11))
SOK=[]
for sg in json.load(open('segment.json')):
    if sg['subtype']=='road' and sg['class']!='steps':
        l=LineString([xy(q) for q in sg['g']['coordinates']])
        if l.distance(Point(0,0))<2600:SOK.append(l.buffer(6 if sg['class'] in('footway','pedestrian','path') else 9))
SOK=shapely.union_all(SOK);shapely.prepare(SOK);n=0
for _ in range(40000):# meydanlar ve avlular: boş taş zemine seyrek ağaç
    if n>520:break
    i=random.randrange(N);d=rr(5,75)*random.choice([-1,1]);x,z=float(P[i,0]-T_[i,1]*(WD[i]+0)*np.sign(d)-T_[i,1]*d),float(P[i,1]+T_[i,0]*WD[i]*np.sign(d)+T_[i,0]*d);g=Point(x,z)
    if PARK.contains(g) or SOK.contains(g) or SU.distance(g)<8 or dl.distance(g)<3.5:continue
    if any((x-a[0])**2+(z-a[1])**2<64 for a in AGL):continue
    n+=1;k=random.random();agacyeri(x,z,'palm' if k<.2 and i*DS>4000 else 'servi' if k<.3 else 'agac',rr(6,10))
GM=gf(np.asarray(gim,float),1.1)
golge=lambda x,z:GM[(np.asarray(z)-z0).astype(int).clip(0,gh-1),(np.asarray(x)-x0).astype(int).clip(0,gw-1)]>90
for x,z,tur,h,s in AGL:
    y=zem(x,z)-.15;w=h*dict(agac=.95,palm=.85,servi=.30)[tur];a=rr(0,3);t=rr(.88,1.1)*(.74 if golge(x,z-0.) and tur!='palm' else 1);V=[];U=[];C=[];I=[]
    for q in(0,1.5708):
        X,Q=math.cos(a+q)*w/2,math.sin(a+q)*w/2;o=len(V);V+=[(x-X,y,z-Q),(x+X,y,z+Q),(x+X,y+h,z+Q),(x-X,y+h,z-Q)];U+=[(.004,.004),(.996,.004),(.996,.996),(.004,.996)];C+=[(.74*t,)*3]*2+[(t,t,t)]*2;I+=[o,o+1,o+2,o,o+2,o+3]
    ekle(tur,s,V,U,np.array(C),I,cift=1,al=1)
print('ağaç',len(AGL))
kn=lambda s:abs(kv(s));Wf=lambda s:float(W(s));sivri=lambda s:max(kn(s+q) for q in(-8,0,8))>1/70
serit('yol',0,L,3,lambda s:[q*(Wf(s)+.2) for q in(-1,-.5,0,.5,1)],0,[0,.25,.5,.75,1],30,(1.28,1.31,1.36))
for e in(-1,1):
    ic=lambda s:e*kv(s)>0# viraj içi
    f=lambda s,q:e*(Wf(s)+q);S=lambda *q:list(q)[::e]
    serit('kerb',0,L,2,lambda s:S(f(s,-1.15),f(s,-.02)),S(.035,.05),S(0,.9),2.6,(1.05,)*3,ok=lambda s:sivri(s),sw=True,dek=1)
    for tex,ok,vs in(('bariyer',lambda s:not(sivri(s) and not ic(s)),16),('tecpro',lambda s:sivri(s) and not ic(s),3)):
        serit(tex,0,L,2.5,lambda s:[f(s,.24)]*2,[0,1.08],[0,1],vs*(1 if e<0 else -1),(1.05,)*3,nrm=[(-e,.45)]*2,ok=ok,sw=True,cift=1)
    serit('duz',0,L,2.5,lambda s:S(f(s,.24),f(s,.62)),1.08,[0,.05],8,(.92,.92,.9));serit('duz',0,L,2.5,lambda s:[f(s,.62)]*2,[-.3,1.08],[0,.2],8,(.74,.74,.73),nrm=[(e,.2)]*2,cift=1)
    serit('cit',0,L,3,lambda s:[f(s,.5),f(s,.5),f(s,.12)],[1.05,3.2,3.75],[0,.8,1],2.6,(1.,)*3,nrm=[(0,1)]*3,gol=False,sw=True,cift=1,al=1)
    # kaldırım: duvardan binaya kadar; İçerişehir'de küp taş
    def yanbos(s,e=e):
        x,_,z,tx,tz=at(s,f(s,.6))
        for q in(1.5,3,4.5,6):
            a,b=float(x-tz*e*q),float(z+tx*e*q);d,i=ag.query((a,b))
            if d-WD[i]<.5+q*.35 or SU.contains(Point(a,b)):return q-1.4
        return 6.
    YB=[yanbos(s) for s in np.arange(0,L+4,4)];yb=lambda s:min(YB[int(s//4)%len(YB)],YB[(int(s//4)+1)%len(YB)])
    for tex,ok,vs in(('zemin',lambda s:not 2540<s<2990,6.),('parke',lambda s:2540<s<2990,5.)):serit(tex,0,L,4,lambda s:S(f(s,.55),f(s,.6+yb(s))),.03,S(0,1),vs,(1.02,1.,.97),ok=ok)
# start çizgisi, grid kutuları, start kapısı
q=lambda s,d,h=.03:yp(s,d,h);w=Wf(0);dort('dama',0,q(-.9,-w),q(-.9,w),q(.9,w),q(.9,-w),[(0,0),(1,0),(1,1),(0,1)],(1,1,1),(0,1,0),dek=1)
for i in range(20):
    s=L-9-i*7.5;d=-3.6 if i%2 else 3.6
    for a,b,c_,e_ in((0,.22,-1.5,1.5),(-2.6,0,-1.5,-1.3),(-2.6,0,1.3,1.5)):dort('duz',s,q(s+a,d+c_),q(s+a,d+e_),q(s+b,d+e_),q(s+b,d+c_),[(0,0),(.1,0),(.1,.1),(0,.1)],(1.25,1.25,1.22),(0,1,0),dek=1)
YZ=[('BAKI ŞƏHƏR HALQASI','#0a4f86','white'),('START  ·  FINIŞ','#101418','white'),('NEFTÇİLƏR PROSPEKTİ','#0c5e94','white'),('İÇƏRİŞƏHƏR  →','#6b3b1c','white'),('XƏZƏR','#0f7f8f','white'),('VOLTAJ','#c4202c','white'),('AZNEFT MEYDANI','#0c5e94','white'),('XOŞ GƏLMİSİNİZ','#0a7a4a','white')]
def yazi(s,i,a,b,c,d,n):v0,v1=1-(i+1)/8+.004,1-i/8-.004;dort('levha',s,a,b,c,d,[(0,v0),(1,v0),(1,v1),(0,v1)],(1.08,)*3,n)
def kapi(s,i,h=7.,hh=2.4,renk=(.20,.23,.27)):# yolun üstünden geçen reklam köprüsü
    w=Wf(s)+1.6;x,y,z,tx,tz=[float(q) for q in at(s)];T=Yer(x,y,z,math.atan2(tx,tz))
    for e in(-1,1):kutu(T,s,'duz',e*w-.5,e*w+.5,-.6,h+hh,-.6,.6,renk)
    kutu(T,s,'duz',-w,w,h,h+hh,-.7,.7,renk,alt=True)
    for f in(-1,1):o=np.array([tx,0,tz])*f*.74;a,b=(-1,1) if f<0 else(1,-1);p=lambda e,hy:yp(s,e*(w-1.),hy)+o;yazi(s,i,p(a,h+.25),p(b,h+.25),p(b,h+hh-.25),p(a,h+hh-.25),(tx*f,0,tz*f))
    golge_yapi(LineString([yp(s,-w)[[0,2]],yp(s,w)[[0,2]]]).buffer(.7),h)
kapi(2,1);[kapi(s,i) for s,i in((250,5),(790,4),(1450,0),(1990,3),(3030,7),(4060,6),(4520,2),(4960,5),(5420,0),(5680,4))]
x,y,z,tx,tz=[float(q) for q in at(2)];T=Yer(x,y,z,math.atan2(tx,tz))
for i in range(5):kutu(T,2,'duz',-3.+i*1.2,-2.2+i*1.2,6.1,6.95,-.95,-.75,(.06,.06,.07));kutu(T,2,'duz',-2.85+i*1.2,-2.35+i*1.2,6.3,6.8,-1.0,-.95,(1.3,.1,.08))
# viraj okları: dış duvarın üstünde
for s in np.arange(0,L,9.):
    k=kv(s)
    if abs(k)<1/48:continue
    e=-1 if k>0 else 1;a,b=[yp(s+t,e*(Wf(s+t)+.3),1.12) for t in(-1,1)];a,b=(a,b) if e<0 else (b,a);sol,sag=((a,b) if e<0 else (a,b));ic=yp(s,0)-yp(s,e*5);U=[(0,0),(1,0),(1,1),(0,1)];U=U if k>0 else [(1,0),(0,0),(0,1),(1,1)]
    # sürücünün gözünde sol → sağ sırası: dış duvar soldaysa ileri doğru, sağdaysa geriye doğru
    dort('ok',s,sol,sag,sag+[0,1.5,0],sol+[0,1.5,0],U,(1.08,)*3,tuple(ic),cift=0)
# pit yolu ve duvarı
serit('yol',38,300,6,lambda s:[-Wf(s)-9.5,-Wf(s)-5.5,-Wf(s)-1.6],.05,[.1,.5,.9],30,(1.30,1.33,1.38))
# lambalar ve bayraklar
for s in np.arange(20,L,38):
    e=1 if s>4080 or s<330 else -1 if int(s/38)%2 else 1;o=yp(s,e*(Wf(s)+1.4))
    if not 2540<s<2990:cubuk('duz',s,o,o+[0,9.5,0],.09,(.30,.32,.34),kucuk=1);u=yp(s,e*(Wf(s)-1.4),9.7);cubuk('duz',s,o+[0,9.4,0],u,.06,(.30,.32,.34),kucuk=1);kutu(Yer(*u,0),s,'duz',-.3,.3,-.12,.05,-.3,.3,(1.2,1.2,1.12),kucuk=1)
def bayrak(x,z,s,h,**k):
    y=k.pop('y',None) or zem(x,z);cubuk('duz',s,(x,y-1,z),(x,y+h,z),max(.07,h*.006),(.95,.95,.95),**k);b=h*.36;U=np.array([.86,0,-.5])
    for i in range(5):
        f=lambda t:np.array([x,y+h-.2,z])+U*b*t+np.array([.5,0,.86])*math.sin(t*6.5)*b*.06;a,c=f(i/5),f((i+1)/5);g=np.array([0,b/2,0]);t_=1+.12*math.cos(i*1.7)
        for f_ in(1,-1):dort('bayrak',s,a-g,c-g,c,a,[(i/5,0),((i+1)/5,0),((i+1)/5,1),(i/5,1)],(t_,)*3,(.5*f_,.2,.86*f_),**k)
for s in np.arange(5420,L+310,30):
    q=yp(s,-(Wf(s)+2.1)) if not 5960<s else yp(s,Wf(s)+3.2)
    bayrak(q[0],q[2],s%L,9.)
bayrak(690,-392,5930,46)
# ——— zemin ağı: kara, park ve kıyı
yard=defaultdict(list);RK=lambda x,z:1+np.sin(x/37)*np.cos(z/29)*.05+np.sin(x/11+z/17)*.03
def dose(tex,p,s,dy,ren,m,**k):
    for g in(p.geoms if hasattr(p,'geoms') else[p]):
        if g.geom_type!='Polygon' or g.area<.4:continue
        V=[]
        for t in shapely.constrained_delaunay_triangles(g).geoms:
            q=list(t.exterior.coords)[:3];q=q if (q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])<0 else q[::-1];V+=q
        if not V:continue
        V=np.array(V);yy=yer(V[:,0],V[:,1])+dy;C=isik(np.array([0,1.,0]))*np.array(ren)*(RK(V[:,0],V[:,1])*np.where(golge(V[:,0],V[:,1]),.62,1.))[:,None];ox,oz=round(V[:,0].mean()/m),round(V[:,1].mean()/m);ekle(tex,s,np.c_[V[:,0],yy,V[:,1]],np.c_[V[:,0]/m-ox,V[:,1]/m-oz],C,np.arange(len(V)),**k)
EC=(EG[:-1,:-1]+EG[1:,1:])/2;_,IC=kenar(XX[:-1,:-1]+GZ/2,ZZ[:-1,:-1]+GZ/2);ince=0
def bol(c,n):a,b,c_,d=c.bounds;h=(c_-a)/n;return[box(a+i*h,b+j*h,a+(i+1)*h,b+(j+1)*h) for i in range(n) for j in range(n)]
for j in range(nz):
    for i in range(nx):
        e=EC[j,i]
        if e>330:continue
        c=box(XX[j,i],ZZ[j,i],XX[j,i]+GZ,ZZ[j,i]+GZ);s=float(IC[j,i]*DS)
        if YOLA.contains(c):continue
        for b in(bol(c,2) if e<70 else[c]):
            if YOLA.contains(b):continue
            sz=SU.intersects(b);g=b.difference(SU) if sz else b
            if g.is_empty:continue
            pk=PARK.intersection(b) if PARK.intersects(b) else None
            if pk is not None and pk.area>.97*b.area:dose('cim',g,s,0,(1.,1.02,.9),7);continue
            dose('zemin',g,s,0,(1.,.98,.94),6)
            if pk is not None and pk.area>1:dose('cim',pk,s,.03,(1.,1.02,.9),7,dek=1)
# rıhtım duvarı
for g in(SU.geoms if hasattr(SU,'geoms') else[SU]):
    for h in[g.exterior,*g.interiors]:
        c=np.array(shapely.segmentize(h,12).coords);e,i=ag.query(c)
        for a,b,ea,ia in zip(c,c[1:],e,i):
            if ea>360 or abs(a[0])>2500:continue
            l=float(np.hypot(*(b-a)));y=[max(1.6,zem(*a))+.35,max(1.6,zem(*b))+.35];n=np.array([-(b-a)[1],(b-a)[0]])
            for f in(1,-1):dort('sur',ia*DS,(a[0],-1.5,a[1]),(b[0],-1.5,b[1]),(b[0],y[1],b[1]),(a[0],y[0],a[1]),[(0,0),(l/7,0),(l/7,.5),(0,.5)],(1.05,1.05,1.05),(n[0]*f,.2,n[1]*f))
# park yolları ve sokaklar
GS=dict(residential=6.5,tertiary=9.,secondary=11.,primary=12.,trunk=11.,living_street=5.5,service=4.5,unclassified=6.5,pedestrian=7.,footway=2.6);ns=0
for sg in json.load(open('segment.json')):
    w=GS.get(sg['class'])
    if not w or sg['subtype']!='road' or(sg['level_rules'] and any((r['value'] or 0)!=0 for r in sg['level_rules'])):continue
    p=np.array([xy(q) for q in sg['g']['coordinates']]);l=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    if l[-1]<8 or ag.query(p.mean(0))[0]>420:continue
    n=max(1,round(l[-1]/6));t=np.linspace(0,l[-1],n+1);x,z=np.interp(t,l,p[:,0]),np.interp(t,l,p[:,1]);e,i=ag.query(np.c_[x,z]);lim=170 if w>3 else 110
    if e.min()>lim:continue
    ic=e-WD[i];var=(ic>w*.42+1.6)&(e<lim+20)&~shapely.contains_xy(SU,x,z);tx,tz=np.gradient(x),np.gradient(z);q=np.hypot(tx,tz)+1e-9;tx/=q;tz/=q;X=np.stack([x+tz*w/2,x-tz*w/2],1);Q=np.stack([z-tx*w/2,z+tx*w/2],1);Yy=np.maximum(yer(X,Q),yer(x,z)[:,None])+(.10 if w>3 else .08);I=[]
    for k in range(n):
        if var[k] and var[k+1]:o=k*2;a,b,c=[np.array([X.ravel()[v],Q.ravel()[v]]) for v in(o,o+1,o+2)];I+=[o,o+1,o+2,o+1,o+3,o+2] if (b-a)[0]*(c-a)[1]-(b-a)[1]*(c-a)[0]<0 else [o,o+2,o+1,o+1,o+2,o+3]
    if not I:continue
    yaya=w<3 or sg['class']=='pedestrian';C=isik(np.array([0,1.,0]))*np.where(golge(X,Q),.62,1.)[...,None]*(np.array([1.1,1.05,.98]) if yaya else 1.);tex='parke' if sg['class']=='pedestrian' else 'zemin' if yaya else 'sokak';I=np.array(I).reshape(-1,3);Vs=np.stack([X,Yy,Q],-1);ns+=len(I)
    for k in range(0,n,16):# uzun sokak parça parça
        g=I[(I.min(1)//2>=k)&(I.min(1)//2<k+16)]
        if len(g):m=slice(k,min(n,k+16)+1);r=len(t[m]);ekle(tex,float(i[min(n,k+8)]*DS),Vs[m],np.stack([np.tile([0,w/5],(r,1)),np.repeat(((t[m]-t[k])/5)[:,None],2,1)],-1),C[m],g-2*k,dek=1)
print('sokak üçgen',ns)
# ——— uzak arazi ve simge yapılar
h=90.;xs=np.arange(-2800,2900,h);zs=np.arange(-2400,2700,h);X,Q=np.meshgrid(xs,zs);H1_=gf(minimum_filter(dem(X,Q),3),.8);ii_=(X>x0)&(X<x0+gw)&(Q>z0)&(Q<z0+gh);H1_=np.where(ii_,orn(YG,X,Q),np.maximum(H1_-3,2.))-1.2;S_=shapely.contains_xy(SU,X,Q);H1_=np.where(S_,-6,H1_);d_=ag.query(np.c_[X.ravel(),Q.ravel()])[0].reshape(X.shape);gz,gx=np.gradient(H1_,h);C=isik(np.stack([-gx,np.ones_like(gx),-gz],-1))*np.where((H1_>45)[...,None],np.array([.62,.66,.42]),np.array([.80,.75,.64]));hh=defaultdict(list)
for j in range(len(zs)-1):
    for i in range(len(xs)-1):
        q=[(j,i),(j,i+1),(j+1,i+1),(j+1,i)]
        if min(d_[a] for a in q)<240 or max(H1_[a] for a in q)<-5:continue
        hh[kose(X[j,i],Q[j,i])].append(q)
for ks,l in hh.items():
    V=[];U=[];Cc=[];I=[]
    for q in l:
        o=len(V)
        for a in q:V.append((X[a],H1_[a],Q[a]));U.append((X[a]/60%1,Q[a]/60%1) if 0 else ((X[a]-X[l[0][0]])/60,(Q[a]-Q[l[0][0]])/60));Cc.append(C[a])
        I+=[o,o+3,o+1,o+1,o+3,o+2]
    ekle('cim',0,V,U,np.array(Cc),I,uz=1,kose=ks)
for p,ad,hb,kt,cl in binalar():
    if ad in('Tower 1','Tower 2','Tower 3'):# Alev Kuleleri
        c=np.array(shapely.segmentize(p.simplify(.8),9).exterior.coords)[:-1];o=c.mean(0);r=c-o;b=max(2,float(dem(*o))-12);hd={'Tower 1':(.5,.86),'Tower 2':(-.95,.1),'Tower 3':(.6,-.8)}[ad];n=len(c);lv=np.linspace(0,1,13);V=[];U=[];Cc=[];I=[]
        for a,t in enumerate(lv):
            f=(1+.30*math.sin(min(1,t*1.9)*math.pi/1.35))*(1-t**2.3)**.8+.012;k=np.array(hd)*(t**2.6)*13-np.array(hd)*math.sin(t*math.pi)*4
            for j in range(n+1):q=o+r[j%n]*f+k;nn=r[j%n]/max(.1,np.hypot(*r[j%n]));V.append((q[0],b+t*hb,q[1]));U.append((j/n*3,t*4));Cc.append(isik(np.array([nn[0],.25+t*.5,nn[1]]))*(np.array([.95,1.0,1.08])*(1-t)+np.array([1.12,1.06,1.0])*t))
            if a:
                for j in range(n):u=(a-1)*(n+1)+j;I+=[u,u+1,u+n+1,u+1,u+n+2,u+n+1]
        ekle('alev',0,V,U,np.array(Cc),I,uz=1,kose=kose(*o),cift=1);print(ad,o.round(),b)
    if ad=='Crescent Hotel':# ters hilal
        A,B=np.array([1391,-281.]),np.array([1225,-340.]);o=(A+B)/2;u=(B-A)/np.hypot(*(B-A));v=np.array([-u[1],u[0]])*13;n=26;f=dict(uz=1,kose=kose(*o),cift=1);dis=lambda t:(math.cos(t)*84,80+math.sin(t)*86);icc=lambda t:(math.cos(t)*70,66+math.sin(t)*66);t0,t1=-.95,math.pi+.95
        for i in range(n):
            a,b=t0+(t1-t0)*i/n,t0+(t1-t0)*(i+1)/n;q=[dis(a),dis(b),icc(b),icc(a)];g=lambda k,e:np.array([o[0]+u[0]*k[0]+v[0]*e,max(1,k[1]),o[1]+u[1]*k[0]+v[1]*e])
            for e in(-1,1):dort('cephe2',0,*[g(k,e) for k in q],[(k[0]/20,k[1]/28.8) for k in q],(1.05,1.08,1.12),(v[0]*e,0,v[1]*e),**f)
            m=(a+b)/2;dort('duz',0,g(q[0],-1),g(q[0],1),g(q[1],1),g(q[1],-1),[(0,0),(1,0),(1,1),(0,1)],(.78,.88,.98),(u[0]*math.cos(m),math.sin(m),u[1]*math.cos(m)),**f);dort('duz',0,g(q[3],-1),g(q[3],1),g(q[2],1),g(q[2],-1),[(0,0),(1,0),(1,1),(0,1)],(.55,.64,.74),(-u[0]*math.cos(m),-math.sin(m),-u[1]*math.cos(m)),**f)
f=dict(uz=1);x,z=-1664,1936;b=float(dem(x,z))-6;T=Yer(x,b,z);donel(T,0,'duz',[-5,30,150,175,182,200,206,250,310],[15,8,6.5,6.5,14,14,6,2.4,.5],[(.95,.96,.98)]*3+[(.6,.68,.76),(.45,.55,.66),(.95,.96,.98),(.95,.96,.98),(.95,.4,.35)],n=14,kose=kose(x,z),**f)
# halı müzesi: rulo halı
m=np.array([(-693,1024),(-575,1046)],float);o=m.mean(0)+[3,-22];T=Yer(o[0],3,o[1],math.atan2(.18,-.98)+math.pi/2+math.pi/2);
for i in range(12):a=-60+i*10;donel(Yer(o[0],15,o[1],math.atan2(118,22)-math.pi/2),0,'duz',[a,a+10],[14,14],[[(.72,.16,.12),(.90,.76,.42),(.16,.26,.42),(.86,.62,.28)][i%4]],n=16,yatay=True,kose=kose(*o),**f)
# dönme dolap
o=np.array([-655,1775.]);b=64
for i in range(24):
    a,c_=i/24*2*math.pi,(i+1)/24*2*math.pi;g=lambda t,r:np.array([o[0]+.3*math.cos(t)*r,b/2+4+math.sin(t)*r,o[1]+.954*math.cos(t)*r]);cubuk('duz',0,g(a,29),g(c_,29),.6,(1.1,1.1,1.1),kose=kose(*o),**f)
    if i%2:cubuk('duz',0,g(a,0),g(a,29),.22,(.9,.92,.95),kose=kose(*o),**f);kutu(Yer(*g(a,31.2),0),0,'duz',-1.4,1.4,-1.4,1.4,-1.4,1.4,(.2,.5,.8),kose=kose(*o),**f)
for e in(-7,7):cubuk('duz',0,(o[0]+e,1,o[1]+e),(o[0],b/2+4,o[1]),.9,(1.,1.,1.),kose=kose(*o),**f)
# fıskiyeler, tekneler
for x,z in((-560,560),(-360,330),(-60,45),(420,-160),(640,-250),(905,-330)):
    d,i=ag.query((x,z))
    if d-WD[i]<16 or SU.distance(Point(x,z))<12 or dl.distance(Point(x,z))<12:continue
    T=Yer(x,zem(x,z),z);s=i*DS;donel(T,s,'sur',[-.5,.7,.7,.45],[7,7,6.4,6.4],[(1.05,1.02,.96)]*3,n=20,m=7.);donel(T,s,'duz',[.5,.51],[6.4,.1],[(.32,.52,.62)],n=20)
    for k in range(8):a=k*.785;cubuk('duz',s,(x+math.cos(a)*4.8,T.o[1]+.5,z+math.sin(a)*4.8),(x+math.cos(a)*2,T.o[1]+3.6,z+math.sin(a)*2),.07,(1.15,1.2,1.25),kucuk=1)
    cubuk('duz',s,(x,T.o[1]+.4,z),(x,T.o[1]+6.5,z),.16,(1.2,1.22,1.26))
for _ in range(60):
    x,z=rr(-500,1300),rr(-150,1500)
    if not SU.contains(Point(x,z).buffer(40)):continue
    a=rr(0,6.3);T=Yer(x,0,z,a);k=dict(uz=1,kose=kose(x,z));kutu(T,0,'duz',-1.6,1.6,-.5,1.5,-5,5,(1.08,1.08,1.08),**k);kutu(T,0,'duz',-1.1,1.1,1.5,2.7,-2.5,1.5,(.25,.32,.4),**k)
    if random.random()<.6:p=[T(0,1.5,0),T(0,14,0),T(0,2.4,-5)];ekle('duz',0,p,[(0,0),(0,1),(1,0)],(1.05,1.05,1.02),[0,1,2],cift=1,**k)
# ——— paket
H1,b1=Z.eski(KOK+'public/v/h/p1.bin');H4,b4=Z.eski(KOK+'public/v/h/p4.bin');ix={t['ad']:t for t in H4['tex']}
def al(H,b,t,r=0):return((b(t['d']),(t['w'],t['h'])),b(t['a']) if t['a'] else None,r)
c4=lambda ad,r=0:al(H4,b4,ix[ad],r);c1=lambda i,r=0:al(H1,b1,H1['tex'][i],r);jp=lambda im,q=82,r=1:(jpg(im,q),None,r);tl=D.cit()
DOKU=dict(duz=c4('duz'),agac=c4('agac'),cim=c4('cim'),ok=c4('ok'),palm=c1(1),servi=c1(3),dama=c1(16),dukkan=jp(D.dukkan()),sur=jp(D.sur()),kule=jp(D.kule()),yol=jp(D.yol(),84),parke=jp(D.parke()),zemin=jp(D.zemin()),sokak=jp(Image.fromarray((np.clip(100+D.nz(256,256,.7)*7,0,255)[...,None]*np.ones(3)).astype('uint8'))),bariyer=jp(D.bariyer(),86),cit=(jpg(tl[0]),jpg(tl[1],90)[0],1),kerb=jp(D.kerb()),tecpro=jp(D.tecpro()),seyirci=jp(D.seyirci(),86),pit=jp(D.pit()),alev=jp(D.alev()),levha=jp(D.levha(YZ),86),bayrak=jp(D.bayrak(),88))
for t in range(10):DOKU[f'cephe{t}']=jp(D.cephe(t),78)
Z.paketle(KOK+'public/v/h/p5.bin',DOKU,dict(ad='baku',sis=[.72,.79,.84],sisK=.00055,sisU=.00020,uzak=6500,deniz=0.,lamps=[],reds=[],smoke=[],varil=[],isik=dict(sun=[1.16,1.02,.84],ust=H1['isik']['ust'],alt=[.24,.21,.16],exp=.72)),(b4(H4['tex'][-1]['d']),(H4['tex'][-1]['w'],H4['tex'][-1]['h'])))
