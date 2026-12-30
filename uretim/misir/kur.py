# Kahire ve Giza pistini kurar. hat.py'nin başındaki veri klasöründe:
#   node uretim/misir/veri.mjs > /tmp/misir.json && python3 uretim/misir/kur.py && node uretim/gorus.mjs 10
import json,math,random,os,sys,ast,heapq,struct,numpy as np,shapely
from collections import defaultdict
from shapely.geometry import Polygon,LineString,Point,box,MultiPoint
from shapely.geometry.polygon import orient
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf,gaussian_filter1d as gf1,map_coordinates,distance_transform_edt as edt
from PIL import Image,ImageDraw
BU=os.path.dirname(os.path.realpath(__file__));sys.path.insert(1,os.path.join(BU,'..','ciftlik'))
import cizer as Z,importlib.util as iu
# öğleye doğru kış güneşi güneyden: piramitlerin güney yüzü parlak, doğu ve batı yüzü yarı aydınlık, kuzey yüzü gölgede; üç yüz birbirinden ayrılır
Z.GN=np.array([.17,.69,.70]);Z.GN/=np.linalg.norm(Z.GN)
def isik(n):
    n=np.asarray(n,float);n=n/np.maximum(1e-9,np.linalg.norm(n,axis=-1,keepdims=True));d=np.maximum(0,n@Z.GN)[...,None];return (.61+.10*n[...,1:2])*np.array([.97,.99,1.04])+.64*d*np.array([1.10,1.01,.86])
Z.isik=isik
import hat as HT
from hat import xy,xyc,colde
def yukle(ad,*y):m=iu.module_from_spec(sp:=iu.spec_from_file_location(ad,os.path.join(BU,*y)));sp.loader.exec_module(m);return m
D=yukle('misirdoku','doku.py');SD=D.S
from cizer import ekle,dort,kutu,cubuk,donel,kure,Yer,GN,QI
KOK=os.path.join(BU,'..','..','');H0=json.load(open('/tmp/misir.json'));KOT=H0['kot'];random.seed(2560);rng=np.random.default_rng(2560);rr=random.uniform;dem=HT.dem
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
_AG={k:ast.parse(open(os.path.join(BU,'..',k,'kur.py')).read()) for k in('susa','dubai')}
def al_(kay,*ad):
    """öteki kurucuların ortak parçaları (yol, gölge, insan, köprü, zemin) oradan alınır: aynı ad, burada tanımlı arazinin üstünde çalışır"""
    ad=set(ad);g=[];yok=set(ad)
    for n in _AG[kay].body:
        h=[n.name] if isinstance(n,ast.FunctionDef) else[e.id for t in n.targets for e in(t.elts if isinstance(t,ast.Tuple) else[t]) if isinstance(e,ast.Name)] if isinstance(n,ast.Assign) else[]
        if ad&set(h):g.append(n);yok-=set(h)
    if yok:raise SystemExit((kay+'/kur.py içinde yok',yok))
    exec(compile(ast.Module(g,[]),kay+'/kur.py','exec'),globals())
susadan=lambda *a:al_('susa',*a);dubaidan=lambda *a:al_('dubai',*a)
YR=H0['yer'];DS=H0['DS'];NT=H0['N'];BITIS=H0['bitis'];ON=264;SON=BITIS+300;sec=np.arange(-ON//2,SON//2+1)%NT
SEHS=YR['mena']+100;KENTLER=[(-ON,SEHS)];kentmi=lambda s,p=0:any(a-p<s<b+p for a,b in KENTLER);CB=SEHS-300 # SEHS: kaldırımın bittiği, kumun başladığı metre
susadan('al','P','Y','TX','N','SS','ag','at','W','kv','nz2','kenar','YP','dm','uclu','u4','CELIK','C_aci')
KH=gf1(HT.kopru(P),12,mode='nearest');YG0=Y-KH;KHs=lambda s:np.interp(np.asarray(s,float),SS,KH)
dubaidan('noktalar','oku','yerinde');oku_=oku
_VER={}
def oku(ad):
    if ad not in _VER:_VER[ad]=oku_(ad)
    return _VER[ad]
LL=lambda lon,lat:np.array(xy((lon,lat)));LC=lambda lon,lat:np.array(xyc((lon,lat)))
# ——— Nil: yatağı su çokgeninden, yüzeyi oyunun dalgalı su düzlemi (deniz=SUY)
SUY=-3.;_by=np.array(HT.EK)*.5+HT._y*.5;_bn=np.array([-HT._v[1],HT._v[0]])
def yari(k):v=HT._v*(1 if k else -1);return Polygon([_by-_bn*3e4,_by+_bn*3e4,_by+_bn*3e4+v*3e4,_by-_bn*3e4+v*3e4]).buffer(0)
YARI=[yari(0),yari(1)]
def cokgen(r,pay=1.):
    c=r['g']['coordinates'];f=xyc if r['k'] else xy;o=[]
    for q in(c if r['g']['type']=='MultiPolygon' else[c] if r['g']['type']=='Polygon' else[]):
        p=Polygon([f(a) for a in q[0]],[[f(a) for a in h] for h in q[1:] if len(h)>3]).buffer(0);p=p.intersection(YARI[r['k']]) if not YARI[r['k']].contains(p) else p;o+=[p] if p.geom_type=='Polygon' else list(getattr(p,'geoms',[]))
    return[p for p in o if p.geom_type=='Polygon' and p.area>pay]
NIL=shapely.union_all([p for r in oku('water') if r['class']=='river' and not r['k'] for p in cokgen(r) if p.area>4e4]);shapely.prepare(NIL)
NA,NB,ND=-600.,-6800.,5.;_im=Image.new('L',(1200,2720),0);_g=ImageDraw.Draw(_im)
for p in(NIL.geoms if hasattr(NIL,'geoms') else[NIL]):
    f=lambda c:[((a-NA)/ND,(b-NB)/ND) for a,b in c.coords];_g.polygon(f(p.exterior),fill=1);[_g.polygon(f(h),fill=0) for h in p.interiors]
_m=np.asarray(_im)>0;NS=(edt(_m)-edt(~_m))*ND
def suic(x,z):# kıyıdan suya doğru kaç metre içeride (karada eksi)
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));return map_coordinates(NS,[(z.ravel()-NB)/ND,(x.ravel()-NA)/ND],order=1,mode='nearest').reshape(x.shape)
SF=LC(31.13745,29.97527);SFA=0. # Sfenks'in ortası
def kara(x,z):return np.maximum(dm(x,z),-.9)
PIR=[]
for (lo_,la_),b_ in(((31.13421,29.97917),115.2),((31.13076,29.97603),107.6),((31.12823,29.97252),51.8)):_c=LC(lo_,la_);_u=np.linspace(-b_,b_,9);_a,_b=np.meshgrid(_u,_u);PIR.append((_c,b_,float(np.mean(kara(_c[0]+_a,_c[1]+_b)))-1.))
def engin(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));y=np.array(kara(x,z),float);k=colde(x,z);y=y+(nz2(x/60,z/60)-.5)*1.1*k*sm(LC(31.139,0)[0],LC(31.137,0)[0],x)
    for c_,b_,h_ in PIR:w_=1-sm(6,70,np.maximum(np.abs(x-c_[0]),np.abs(z-c_[1]))-b_);y=y*(1-w_)+h_*w_ # piramitlerin oturduğu kaya düzlenmiştir
    y=y-6.*sm(0,16,np.where(z<SF[1],46,30)-np.abs(z-SF[1]))*sm(0,14,56-np.abs(x-SF[0]-6)) # Sfenks kayaya oyulmuş çukurda durur
    d=suic(x,z);return np.where(d>-13,y*(1-sm(-13,9,d))+(SUY-4.5)*sm(-13,9,d),y)
UCR=H0['ucurum'];susadan('UCG','UCD_','ucd','ucw','yan')
def yukseklik(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));e,i=kenar(x,z);k=sm(4,42,e);q=np.c_[x.ravel(),z.ravel()];d,j=ag.query(q,k=6);w=1/(d*d+20)**1.5;o=((YG0[j]*w).sum(1)/w.sum(1)).reshape(x.shape);su=sm(-14,4,suic(x,z))*np.where(KH[i]>1.,1,sm(4,15,e));k=np.maximum(k,su);y=(o-.25)*(1-k)+engin(x,z)*k
    q=yan(x,z,i);w=ucw(i,q)*(1-sm(60,130,e));d=Y[i]-np.minimum(ucd(i,q)*np.maximum(0,e-1),20+.03*e);return y*(1-w)+np.minimum(y,d)*w
susadan('GZ','x0','nx','nz','XX','yer');YG=np.concatenate([yukseklik(XX[a:a+60],ZZ[a:a+60]) for a in range(0,len(XX),60)]);EG,IG=kenar(XX,ZZ)
dubaidan('kentte','zem');susadan('GW','gim','gd','SX','golge_agac','golge_yapi','golge','sy');print('ızgara',nx,nz,'boy',SON+ON)
# ——— öteki yollar
GENIS={'motorway':9.,'trunk':8.,'primary':6.6,'secondary':5.6,'tertiary':4.4,'residential':3.,'living_street':2.8,'unclassified':3.2,'service':2.5};COLSINIF=tuple(GENIS)
OTO=[(YR['haram']+170,SEHS-420)];IC,KG=6.,14.6 # Piramitler Caddesi'nin karşı yönü: orta refüj ve yolunun eni
dubaidan('otoda','yolagi');_SG=[]
for r in oku_('segment'):# ara sokaklar yalnız yola yakınsa kullanılır
    if r['subtype']!='road' or r['class'] not in GENIS:continue
    q=noktalar(r['g'],r['k']);e=float(ag.query(q[::max(1,len(q)//5)])[0].min())
    if e<(1400 if GENIS[r['class']]>5 else 420 if r['class']!='service' else 200):_SG.append(r)
_VER['segment']=_SG;AGY=[]
for r,K,h,w in yolagi():
    e,ix=kenar(K[:,0],K[:,1]);kp=KH[ix]>.2
    if (kp&(e<16)).mean()>.55 or (kp&(e<18)&(h>.3)).any():continue # köprümün üstündeki aynı yolun çizgisi: iki kez çizilmez
    d=suic(K[:,0],K[:,1]);su=kara(K[:,0],K[:,1])-engin(K[:,0],K[:,1]);h=np.where((h>.3)|(d>2),h+su+np.where(h<=.3,3.,0),h);AGY.append((r,K,h,w))
print('yol parçası',len(AGY));_K=np.concatenate([a[1] for a in AGY]);_G=np.concatenate([np.full(len(a[1]),a[3]) for a in AGY]);_H=np.concatenate([a[2] for a in AGY]);_T=cKDTree(_K)
dubaidan('sokakta','DOLU','HU','_nd','bos','kenarcizgi','koprulu','YOLT','YOLB','KORI');shapely.prepare(YOLT);shapely.prepare(YOLB);shapely.prepare(KORI);susadan('yanda','agac')

# ——— binalar
KARO_C={'dukkan':(24.,9.2),'dukkan2':(24.,9.2),'gul':(24.,25.6),'mavi':(24.,25.6),'muze':(24.,14.),'kabartma':(12.,12.),'blok':(16.,16.),'kaplama':(12.,12.),'kaya':(16.,16.),'kafes':(14.,14.),'otel':(24.,28.8),'camli':(24.,28.8),'tugla':(24.,25.6),'sivali':(24.,25.6),'gri':(24.,25.6),'hidiv':(24.,21.)}
def kose_(x,z):return 8000000+int((x+20000)//950)*90+int((z+20000)//950) # uzak şehir büyük parçalar halinde: çölden bakınca bütün Kahire görünür, çizim çağrısı az kalsın
dubaidan('prizma','sade','taban','yol_disi','cember','yaka')
say=defaultdict(int);BIN=[];EVLER=[];OZEL=[];CAMI=[]
def ozel(c,r):OZEL.append((float(c[0]),float(c[1]),r))
KULE=LL(31.22443,30.04607);OPR=LL(31.22405,30.04275);SOF=LL(31.22459,30.0389);KEO,KEF,MEN=LC(31.13421,29.97917),LC(31.13076,29.97603),LC(31.12823,29.97252)
for c,r in((KULE,40),(OPR,48),(SOF,36),(KEO,190),(KEF,175),(MEN,130),(SF,75),(SF+[62,0],58),(SF+[62,48],50),(SF+[118,-10],95),(SF+[225,12],48)):ozel(c,r)
BEZ=[(1.,1.,1.),(1.04,.99,.92),(.94,.93,.92),(1.06,1.03,.97),(.98,.92,.84)]
def cati(ko,y,s,h,e,tex):
    """damda duranlar: korkuluk, merdiven kulesi, su deposu, çanak anten, sıvasız binada boş kolonlar ve demir filizleri"""
    c=np.array((.74,.66,.55) if tex!='tugla' else(.62,.40,.31))
    for a,b in zip(ko,np.roll(ko,-1,0)):nn=np.array([b[1]-a[1],0,-(b[0]-a[0])]);dort('duz',s,(a[0],y-.05,a[1]),(b[0],y-.05,b[1]),(b[0],y+.95,b[1]),(a[0],y+.95,a[1]),u4,c,nn,cift=1)
    po=Polygon(ko)
    if po.area<60:return
    ic=po.buffer(-1.8)
    if ic.is_empty or ic.geom_type!='Polygon':return
    m=ic.representative_point();v=ko[1]-ko[0];yn=math.atan2(v[0],v[1]);x,z=m.x,m.y;kutu(Yer(x,y,z,yn),s,'duz',-1.6,1.6,0,2.7,-2.,2.,c*1.08,9)
    a0,b0,a1,b1=ic.bounds
    def nokta():
        for _ in range(6):
            p=(rr(a0,a1),rr(b0,b1))
            if ic.contains(Point(p)) and math.dist(p,(x,z))>3:return p
    for _ in range(3 if e<60 else 1):
        p=nokta()
        if p:q=rr(-.4,.4);T=Yer(p[0],y,p[1],q);cubuk('duz',s,T(0,0,0),T(0,.9,0),.05,(.5,.5,.5),kucuk=1);donel(Yer(*T(0,1.2,.1),q),s,'duz',[0,.10,.34],[.08,.42,.72],[(.90,.89,.85)]*2,n=8)
    p=nokta()
    if p and rr(0,1)<.6:donel(Yer(p[0],y,p[1]),s,'duz',[.7,.75,2.1,2.35],[.85,.9,.9,.2],[random.choice([(.30,.42,.56),(.86,.85,.80),(.22,.24,.26)])]*3,n=8)
    if tex=='tugla':
        for a in ko[::max(1,len(ko)//5)]:
            o=a+(np.array([m.x,m.y])-a)*.06;cubuk('duz',s,(o[0],y,o[1]),(o[0],y+2.1,o[1]),.17,(.62,.58,.52));[cubuk('duz',s,(o[0]+i,y+2.,o[1]+j),(o[0]+i*1.7,y+2.9,o[1]+j*1.7),.02,(.42,.26,.18),kucuk=1) for i,j in((.1,.1),(-.1,.1),(0,-.12))]
    elif e<46 and po.area>180 and rr(0,1)<.42:AFIS.append((ko,y,s))
AFIS=[]
def tabelalar(ko,y,h,s):
    """yola bakan cepheden dışarı taşan dükkân tabelaları: iki yüzü de yazılı, yol boyunca okunur"""
    m=ko.mean(0);i=int(ag.query(m)[1]);d=P[i]-m;d/=np.hypot(*d);t_=np.array([d[1],-d[0]])
    for a,b in zip(ko,np.roll(ko,-1,0)):
        l=float(np.hypot(*(b-a)));nn=np.array([b[1]-a[1],-(b[0]-a[0])])/max(l,.1)
        if l<5 or nn@d<.8:continue
        for u in np.arange(rr(1.5,4),l-1,rr(5,8.5)):
            if rr(0,1)<.25:continue
            p=a+(b-a)*u/l;w=rr(1.7,2.5);z=y+rr(5.2,min(9.5,max(5.6,h-2.4)));hh=w/2;k=random.randrange(16);u0,v0=k%4*.25,.75-k//4*.25;A=p+nn*.15;B=p+nn*(.15+w)
            if float(kenar(*B)[0])<float(W(float(SS[int(ag.query(B)[1])])))+1.2:continue # tabela yola taşmaz
            q=[(A[0],z,A[1]),(B[0],z,B[1]),(B[0],z+hh,B[1]),(A[0],z+hh,A[1])]
            for yo in(1,-1):
                g=(b-a)/l*yo;f=[(u0+.002,v0+.004),(u0+.248,v0+.004),(u0+.248,v0+.246),(u0+.002,v0+.246)];sg=np.cross(np.array(q[1])-q[0],np.array(q[3])-q[0])@np.array([g[0],0,g[1]])>0;dort('isim',s,*[np.array(c)+np.array([g[0],0,g[1]])*.06 for c in(q if sg else[q[1],q[0],q[3],q[2]])],f,(1.25,1.25,1.25),(g[0],0,g[1]))
def ev(po,h,x,z,e,mah):
    uz=e>140;s=sy(x,z);k_=dict(uz=1,kose=kose_(x,z)) if uz else {};A=po.area
    if e<140:ko=sade(po,.5,12)
    else:r=po.minimum_rotated_rectangle;ko=np.array(orient(r if r.geom_type=='Polygon' and A/r.area>.55 else po.simplify(3),1.).exterior.coords)[:-1]
    y=taban(ko);u=rr(0,1)
    if mah=='hidiv':tex='hidiv' if u<.62 else 'gri' if u<.8 else 'sivali'
    elif mah=='nil':tex='otel' if u<.24 and h>34 else 'camli' if u<.38 and h>40 else 'sivali' if u<.60 else 'gul' if u<.72 else 'mavi' if u<.82 else 'gri'
    elif mah=='koy':tex='tugla' if u<.68 else 'sivali' if u<.9 else 'gri'
    else:tex=('tugla' if u<.12 else 'gul' if u<.30 else 'mavi' if u<.44 else 'hidiv' if u<.56 else 'sivali' if u<.84 else 'gri') if e<90 else 'tugla' if u<.38 else 'sivali' if u<.68 else 'gul' if u<.76 else 'gri'
    c=np.array(random.choice(BEZ+([(1.10,.99,.70),(1.08,.90,.74),(.90,1.0,.88)] if tex in('sivali','hidiv') else [])))*rr(.92,1.06);g=4.6 if e<70 and h>8 and A>50 else 0
    if g:
        prizma(ko,y-.8,y+g,random.choice(('dukkan','dukkan2')),s,(1.,1.,1.),dam=0,**k_)
        if e<30:# dükkânların üstünden dolanan ince saçak
            tabelalar(ko,y,h,s);q=np.array(orient(Polygon(ko).buffer(.7,join_style='mitre'),1.).exterior.coords)[:-1];prizma(q,y+g-.12,y+g+.12,'duz',s,(.60,.56,.50))
    prizma(ko,y+g if g else y-1.2,y+h,tex,s,c,damc=(1.,.98,.95),**k_)
    if e<100:cati(ko,y+h,s,h,e,tex)
    if e<200:golge_yapi([tuple(q) for q in ko],min(h,60))
    return tex
Bn=oku('building')
for b in Bn:
    c=b['g']['coordinates'];c=c[0] if b['g']['type']=='Polygon' else c[0][0];f=xyc if b['k'] else xy;q=f(c[0])
    if not yerinde(b['k'],[q]):continue
    e=float(kenar(*q)[0])
    if e>3400 or e>520 and rng.random()>(.5 if e<900 else .22 if e<1700 else .1):continue
    pl=cokgen(b)
    if not pl:continue
    po=max(pl,key=lambda q:q.area);A=po.area;x,z=po.centroid.x,po.centroid.y;e=float(kenar(x,z)[0]);h=b['height'] or (b['num_floors'] or 0)*3.2;s_=float(SS[ag.query((x,z))[1]])
    if A<(26 if e<120 else 70 if e<520 else 160) or b['class'] in('greenhouse','temple') or any(math.hypot(x-a,z-c)<r for a,c,r in OZEL):continue
    if b['class']=='mosque' and e<900:CAMI.append((po,e));BIN.append(po);DOLU.append((x,z,math.sqrt(A)*.75));continue
    bati=x<LC(31.137,0)[0]
    if s_>YR['plato']+80 and bati and e<700:continue # platonun üstü boştur
    mah='hidiv' if s_<YR['kopru']+300 and z<-2700 else 'nil' if YR['gezira']-200<s_<YR['abbas']+100 and float(suic(x,z))>-170 else 'koy' if s_>YR['mena'] else 'sehir'
    if mah=='koy' and x<LC(31.128,0)[0]:mah='sehir'
    if not h:
        h={'hidiv':rr(17,30),'nil':rr(24,62) if A>330 else rr(9,24),'koy':rr(6,17),'sehir':rr(15,38) if A>140 else rr(8,22)}[mah]
        if mah=='sehir' and e<46 and s_>YR['haram']:h=rr(20,42)
        if A>2600:h=min(h,rr(8,16)) if mah!='nil' else h
        if A<70:h=min(h,rr(4,10))
        if YR['gezira']-150<s_<YR['nil']-60 and x>LL(31.2195,0)[0]:h=min(h,rr(5,11)) # Gezira: bahçe içinde alçak yapılar
    h=max(3.4,round(h/3.2)*3.2)
    if YR['nil']-60<s_<YR['abbas']-60 and e<120 and float(yan(np.array(x),np.array(z),ag.query((x,z))[1]))<0:h=3.4 if A<900 else 6.4 # kıyıdaki kulüpler alçaktır, Nil yoldan görünür
    if e<44 or po.intersects(KORI):
        po=yol_disi(po)
        if po.is_empty or po.geom_type!='Polygon' or po.area<24:continue
        x,z=po.centroid.x,po.centroid.y
    if float(suic(x,z))>-2:continue
    if e<700:BIN.append(po)
    if math.hypot(x-2752,z+3639)<60 and A>4000:MUZE=po;continue
    say[ev(po,h,x,z,e,mah)]+=1
    if e<340:
        r_=po.minimum_rotated_rectangle;q=np.array(r_.exterior.coords)[:4];k=q[1]-q[0];l=q[2]-q[1];n1,n2=max(1,round(np.hypot(*k)/14)),max(1,round(np.hypot(*l)/14))
        if po.area/r_.area>.6:
            for i in range(n1):
                for j in range(n2):c=q[0]+k*(i+.5)/n1+l*(j+.5)/n2;DOLU.append((float(c[0]),float(c[1]),float(math.hypot(np.hypot(*k)/n1,np.hypot(*l)/n2)/2+.4)))
        else:c=np.array(po.exterior.segmentize(8).coords);DOLU.extend((float(a),float(b_),4.) for a,b_ in c)
    EVLER.append((x,z))
def dolgu():
    """caddenin haritada boş kalan cepheleri: gerçekte bitişik apartman dizisidir, haritada binaların çoğu eksik"""
    n=0
    for q,a,b,k0 in((1,YR['haram']-40,SEHS-330,0),(-1,YR['haram']-40,OTO[0][0]-20,0),(-1,OTO[0][0]+10,OTO[0][1]-10,IC+KG),(-1,OTO[0][1]+30,SEHS-330,0),(1,YR['nil']+60,YR['abbas']-90,0)):
        for sira_ in(0,1,2):
            s=a+rr(0,10)
            while s<b:
                w=rr(13,23);d=rr(12,18);e0=k0+8.6+sira_*rr(23,27);u=[np.array(yanda(float(s+o),q,e0+v)[:2]) for o,v in((0,0),(w-.4,0),(w-.4,d),(0,d))];m=sum(u)/4;ok=not koprulu(s) and bos(*m,5.5) and all(bos(*(c*.8+m*.2),1.6) for c in u) and float(suic(*m))<-14
                if ok and rr(0,1)<(.93 if not sira_ else .75):
                    po=Polygon(u).buffer(0)
                    if po.geom_type=='Polygon' and po.area>90:
                        e=float(kenar(*m)[0]);ev(po,round(rr(17,42)/3.2)*3.2,float(m[0]),float(m[1]),e,'sehir' if k0 or q<0 or s>YR['haram'] else 'nil');BIN.append(po);EVLER.append(tuple(m));DOLU.extend((float(c[0]),float(c[1]),w*.30) for c in[m*.5+v*.5 for v in u]);n+=1
                    s+=w
                else:s+=6 if not ok else w
    print('dolgu',n)
dolgu()
EVA=cKDTree(EVLER);dubaidan('evden');print('yapı',dict(say),'cami',len(CAMI))
for ko,y,s in AFIS:# dam üstü reklam panosu: yola bakar
    m=ko.mean(0);i=int(ag.query(m)[1]);d=P[i]-m;d/=np.hypot(*d);p=m+d*3.;T=Yer(p[0],y,p[1],math.atan2(d[0],d[1]));k=random.randrange(8);u,v=k%2*.5,.75-k//2*.25;b=[T(-5.2,2.2,0),T(5.2,2.2,0),T(5.2,7.4,0),T(-5.2,7.4,0)];dort('afis',s,*[T(q,r,0) for q,r in((5.2,2.2),(-5.2,2.2),(-5.2,7.4),(5.2,7.4))],[(u+.004,v+.006),(u+.496,v+.006),(u+.496,v+.246),(u+.004,v+.246)],(1.08,1.08,1.08),T.yon(0,0,1));dort('duz',s,*[q+T.yon(0,0,-.08) for q in b],u4,(.4,.4,.4),T.yon(0,0,-1));[cubuk('duz',s,T(q,0,-1.2),T(q,6.,-.1),.09,(.42,.42,.42)) for q in(-4.4,0,4.4)]
def cami(po,e):
    """taş gövde, kubbe, kat kat incelen Memlûk minaresi"""
    ko=sade(po,.6,12);x,z=po.centroid.x,po.centroid.y;s=sy(x,z);y=taban(ko);A=po.area;h=min(11,5+math.sqrt(A)*.16);k_=dict(uz=1,kose=kose_(x,z)) if e>140 else {};c=(1.04,.98,.88);prizma(ko,y-.8,y+h,'kabartma' if 0 else 'kaplama',s,c,**k_)
    for a,b in zip(ko,np.roll(ko,-1,0)):# mazgal dişi
        n=max(1,int(np.hypot(*(b-a))/1.6))
        if e<140:
            for i in range(n):p=a+(b-a)*(i+.5)/n;kutu(Yer(p[0],y+h,p[1],math.atan2(*(b-a))),s,'duz',-.2,.2,0,.9,-.45,.45,(.88,.80,.66),9,kucuk=1)
    r=min(7.,math.sqrt(A)*.22);T=Yer(x,y+h,z);t=np.linspace(0,1,8);donel(T,s,'kaplama',[0,r*.5,*(r*.5+np.sin(t[1:]*math.pi/2)*r*1.15)],[r,r,*(r*np.cos(t[1:]*math.pi/2)+.02)],[(1.02,.97,.88)]*9,n=16,m=8,**k_);cubuk('duz',s,T(0,r*1.6,0),T(0,r*1.6+1.8,0),.07,(1.1,.9,.4),**k_)
    o=ko[0]+(np.array([x,z])-ko[0])*.12;H=h*2.4+10;M=Yer(o[0],y,o[1]);donel(M,s,'kaplama',[-1,H*.45,H*.45+.3,H*.47,H*.47+1.,H*.72,H*.72+.3,H*.74,H*.74+.9,H*.90,H*.92,H*.96,H*1.02],[1.9,1.8,2.7,2.7,1.5,1.4,2.1,2.1,1.0,.95,1.3,1.1,.05],[(1.04,.98,.88)]*12,n=8,m=8,**k_);golge_yapi([tuple(q) for q in ko],h);golge_yapi([tuple(q) for q in cember(o,1.6,1.6,n=6)],H)
for po,e in CAMI:cami(po,e)

# ——— Kahire'nin simge yapıları
def muze(po):
    """Mısır Müzesi: gül kurusu cephe, ortada kemerli taş kapı, arkasında basık kubbe"""
    ko=sade(po,1.,20);s=sy(po.centroid.x,po.centroid.y);y=taban(ko);prizma(ko,y-.8,y+14,'muze',s,damc=(.9,.86,.8));c=np.array([po.centroid.x,po.centroid.y]);T=Yer(c[0],y+14,c[1]);donel(T,s,'duz',[0,3,3.4,6.2,8.4,9.6],[11.5,11.5,12,9.5,5.5,.1],[(.86,.50,.40),(.92,.84,.72),(.74,.70,.64),(.74,.70,.64),(.74,.70,.64)],n=20)
    # kapı: güney cephesinin ortası (Tahrir'e bakar)
    m=c+np.array([0,1.]);b=po.exterior;L=LineString([c,c+np.array([0,200.])]).intersection(b);p=np.array(max(L.geoms,key=lambda q:q.y).coords[0] if hasattr(L,'geoms') else L.coords[-1]);T=Yer(p[0],y,p[1]+.2,0.);kutu(T,s,'kaplama',-8,8,-.8,17.5,-3,2.2,(1.06,1.,.90),12);w=(.24,.18,.15);dort('duz',s,T(3,.2,2.3),T(-3,.2,2.3),T(-3,9,2.3),T(3,9,2.3),u4,w,T.yon(0,0,1))
    n=10;V=[T(0,9,2.3)]+[T(math.cos(a)*3,9+math.sin(a)*3,2.3) for a in np.linspace(0,math.pi,n+1)];ekle('duz',s,V,[(0,0)]*len(V),isik([[0,0,1]]*len(V))*np.array(w),[v for i in range(n) for v in(0,i+1,i+2)],cift=1)
    for q in(-1,1):donel(Yer(*T(q*5.2,0,2.9)),s,'kaplama',[0,.6,.7,9.5,9.6,10.4],[.9,.9,.62,.54,.86,.9],[(1.06,1.,.9)]*5,n=10);[kutu(T,s,'duz',q*(12+i*4)-.7,q*(12+i*4)+.7,0,1.2,3.5,5.,(.72,.64,.52),4) for i in range(3)]
    DOLU.extend((float(a),float(b_),5.) for a,b_ in np.array(b.segmentize(9).coords));golge_yapi([tuple(q) for q in ko],14);BIN.append(po)
muze(MUZE)
def dikilitas(c,h=17.):
    """Tahrir'in ortasındaki dikilitaş ve çevresindeki koç başlı sfenksler"""
    y=float(yer(*c));s=sy(*c);T=Yer(c[0],y,c[1],.4)
    for r,a,b in((9,0,.5),(7,.5,1.),(3.2,1.,4.)):kutu(T,s,'kaplama',-r,r,a-.6 if a==0 else a,b,-r,r,(1.02,.97,.90),12) if r<5 else donel(T,s,'tas',[a-.5,b,b+.01],[r,r,0],[(1.1,1.05,.95)]*2,n=24)
    b,t=1.15,.72;V=lambda r,y_:[T(i*r,y_,j*r) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))];A,B,C_=V(b,4),V(t,4+h),T(0,5.6+h,0)
    for i in range(4):j=(i+1)%4;n=A[i]+A[j]-2*T(0,4,0);dort('kabartma',s,A[i],A[j],B[j],B[i],[(0,0),(.2,0),(.2,h/12),(0,h/12)],(1.12,.92,.80),n);dort('duz',s,B[i],B[j],C_,C_,u4,(1.1,.84,.4),n+[0,1,0])
    for i in range(4):
        a=.4+i*1.5708+.785;p=T(math.sin(a-.4)*5.4,1.,math.cos(a-.4)*5.4);kucuk_sfenks(Yer(*p,a),s,1.)
    DOLU.append((c[0],c[1],9.5));golge_yapi([tuple(q) for q in cember(c,1,1,n=6)],20)
def kucuk_sfenks(T,s,k=1.):
    c=(.86,.76,.60);kutu(T,s,'duz',-.7*k,.7*k,0,.7*k,-1.7*k,1.9*k,(.80,.72,.58),4);kure(T,s,'duz',(0,1.2*k,-.4*k),(.5*k,.55*k,1.2*k),c,8,6);kutu(T,s,'duz',-.42*k,-.16*k,.7*k,.95*k,.5*k,1.8*k,c,4);kutu(T,s,'duz',.16*k,.42*k,.7*k,.95*k,.5*k,1.8*k,c,4);kure(T,s,'duz',(0,1.75*k,.75*k),(.42*k,.55*k,.42*k),c,8,6)
dikilitas(LL(31.23573,30.04442))
def kahire_kulesi(c):
    """lotus biçimli beton kafes kule: 187 m, tepede genişleyen seyir katı"""
    y=float(engin(*c));T=Yer(c[0],y,c[1]);s=sy(*c);K=dict(uz=1,kose=6000001);t=np.linspace(0,1,12);donel(T,s,'duz',[-3,6,6.2],[17,17,0],[(.86,.78,.66)]*2,n=20,**K);H=[2,*(6+t[1:]*132)];R=[8.8,*(8.8-2.0*np.sin(t[1:]*1.5))];donel(T,s,'kafes',H,R,[(1.08,1.04,.98)]*11,n=20,uk=4,m=14,**K);donel(T,s,'kafes',[138,150,158],[6.8,9.6,12.2],[(1.1,1.05,.98)]*2,n=20,uk=6,m=9,**K);donel(T,s,'camli',[158,161.5],[11.,11.],[(1.,1.,1.)],n=20,uk=3,m=28,**K);donel(T,s,'duz',[161.5,162.6,162.7,167,167.1,171,171.1,187],[12.4,12.4,7,7,4.4,4.2,.9,.3],[(.92,.84,.72)]*6+[(.86,.30,.24)],n=16,**K);yaka(c,18,187)
kahire_kulesi(KULE)
def sofitel(c):# Gezira'nın güney ucundaki yuvarlak otel kulesi
    y=float(engin(*c));s=sy(*c);K=dict(uz=1,kose=6000002);prizma(cember(c,14.5,14.5,n=22),y-2,y+99,'otel',s,(1.06,1.,.92),**K);prizma(cember(c,24,24,n=20),y-2,y+9,'sivali',s,**K);prizma(cember(c,10,10,n=16),y+99,y+106,'gri',s,**K);yaka(c,24,100)
sofitel(SOF)
def opera(c):# Kahire Opera Binası: beyaz kubbeler, sivri kemerli açık galeri
    y=float(yer(*c));s=sy(*c);T=Yer(c[0],y,c[1],.2);b=(1.12,1.09,1.02);K={}
    kutu(T,s,'kaplama',-34,34,-1,12,-20,20,b,12);kutu(T,s,'kaplama',-15,15,12,21,-12,12,b,12)
    for x,z,r,h in((0,0,8,21),(-24,-10,5,12),(24,-10,5,12),(-24,10,5,12),(24,10,5,12)):t=np.linspace(0,1,7);donel(Yer(*T(x,h,z)),s,'duz',[0,1.2,*(1.2+np.sin(t[1:]*1.5708)*r)],[r,r,*(r*np.cos(t[1:]*1.5708)+.02)],[(.98,.95,.88)]*8,n=16)
    for q in(-1,1):
        for i in range(9):
            x=-29+i*7.25;p=[T(x-2.2,0,q*20.1),T(x+2.2,0,q*20.1),T(x+2.2,6,q*20.1),T(x,9.4,q*20.1),T(x-2.2,6,q*20.1)];ekle('duz',s,p,[(0,0)]*5,isik([T.yon(0,0,q)]*5)*np.array((.34,.30,.28)),[0,1,2,0,2,4,4,2,3],cift=1)
    yaka(c,38,14)
opera(OPR)

# ——— Giza: piramitler, mastabalar, Sfenks, tapınaklar
def kaya_(x,z,g,y):
    """köşeli kireçtaşı parçası"""
    T=Yer(x,y,z,rr(0,3));n=random.choice((4,5));h=g*rr(.7,1.2);c=np.array((.94,.84,.67))*rr(.88,1.12);A=[T(math.cos(a)*g*rr(.8,1.1),-.3,math.sin(a)*g*rr(.8,1.2)) for a in np.arange(n)/n*6.283];B=[T(math.cos(a)*g*rr(.5,.8),h*rr(.7,1.1),math.sin(a)*g*rr(.5,.9)) for a in np.arange(n)/n*6.283+.2];o=T(0,0,0);s=sy(x,z)
    for i in range(n):j=(i+1)%n;dort('duz',s,A[i],A[j],B[j],B[i],u4,c*rr(.92,1.06),(A[i]+A[j])/2-o+[0,.3,0],kucuk=1)
    ekle('duz',s,B,[(0,0)]*n,isik([[0,1,0]]*n)*c*1.04,[v for i in range(1,n-1) for v in(0,i,i+1)],cift=1,kucuk=1)
def piramit(c,b,H,kes,no,kap=None,renk=(1.,1.,1.),kat=1.35,basamak=0,yarik=None,granit=0):
    """b yarı taban, H ilk yüksekliği, kes bugün kalan yüksekliği. Yüzey dokulu düzlem değil, tepeye kadar sıra sıra taştır: her sıra ayrı yükseklikte, parça parça girintili, köşeleri aşınmış.
    kap: bu oranın üstünde düzgün kaplama taşı durur (Kefren). basamak: yıkılıp o kadar kademeye inmiş küçük piramit. yarik: (yüz, yan, alt, üst, en, derin) kuzey yüzündeki oyuk. granit: alt sıralarda kızıl granit kaplama yüksekliği"""
    y0=float(np.max([engin(c[0]+i*b,c[1]+j*b) for i in(-1,0,1) for j in(-1,0,1)]))-1.5;alt=y0-12;s=sy(*c);R_=np.array(renk)
    hs=[0.]
    while hs[-1]<kes-.4:hs.append(min(kes,hs[-1]+kat*rr(.74,1.30)*(1.25 if hs[-1]<4 else 1)))
    def cap(h):
        if not basamak:return b*(1-h/H)
        k=min(basamak-1,int(h/kes*basamak));return b*(1-k*kes/basamak/H*.94)-.10*(h-k*kes/basamak)-(.0 if k else 0)
    yz=[]
    for f in range(4):a=f*math.pi/2;n=np.array([math.sin(a),math.cos(a)]);yz.append((n,np.array([n[1],-n[0]]),{q:([],[],[]) for q in('blok','kaplama')}))
    def kare(f,tex,p,uv,cc):V,U,C=yz[f][2][tex];V.extend(p);U.extend(uv);C.extend(cc)
    kose_ic=np.zeros(4)
    for j,(h,h1) in enumerate(zip(hs,hs[1:])):
        r=cap(h+.01);d=h1-h;kp=lambda u:kap and h>H*(kap+.045*math.sin(u*.21+2)+.02*math.sin(u*.83)) and not basamak
        kose_ic=np.clip(kose_ic*.55+np.array([rr(-.25,.75)*(1.5 if basamak else 1.) for _ in range(4)]),-.2,1.7)
        for f in range(4):
            n,t_,_=yz[f];slope=isik([n[0]*H,b*1.0,n[1]*H]);yakin_=float(kenar(*(c+n*b))[0])<230 and h<26;u=-r;ko=1
            while u<r-.01:
                ilk=u<=-r+.01;L=rr(1.8,3.6) if ilk else(rr(3.2,8.) if yakin_ else rr(6.5,15.));u1=u+L
                if r-u1<rr(2.2,3.8):u1=r
                son=u1>=r-.01
                if not ilk and not son and r-u1<2.2:u1=r-2.
                m=(u+u1)/2;kk=kp(m)
                o=(-kose_ic[f] if ilk else -kose_ic[(f+1)%4] if son else rr(-.42,.30)+1.1*(float(nz2(np.array(m/21+f*31+no),np.array(h/16+no*7)))-.5));l=.86+.30*float(nz2(np.array(m/27+f*5+no),np.array(h/17)))+rr(-.10,.10)
                if not kk and rr(0,1)<(.10 if basamak else .055):o-=rr(.5,1.2);l*=.80 # düşmüş taş
                if kk:o=1.15;l=1.10+.10*float(nz2(np.array(m/12+f),np.array(h/9)))-(.10 if rr(0,1)<.06 else 0)
                cc=R_*l
                if yarik and f==yarik[0] and abs(m-yarik[1])<yarik[4]*(.55+.6*math.sin(math.pi*np.clip((h-yarik[2])/(yarik[3]-yarik[2]),0,1))) and yarik[2]<h<yarik[3]:o-=yarik[5]*rr(.7,1.1);cc=cc*.70
                if granit and h<granit*(.8+.5*math.sin(m*.13+f)) and not ilk and not son:cc=cc*np.array((1.02,.82,.72));o+=.5
                z=r+o;q=lambda uu,zz,yy:(c[0]+n[0]*zz+t_[0]*uu,y0+yy,c[1]+n[1]*zz+t_[1]*uu);a0=-z if ilk else u;a1=z if son else u1;ku=random.randrange(14)/14;kay=rr(0,1);e0,e1=kay+a0/16,kay+a1/16;g=slope*cc;du=rr(-.10,.10)*d;top=h1+du
                if kk:
                    r1=cap(h1)+1.15;b0,b1=(-r1 if ilk else a0),(r1 if son else a1);v0=h/12%1;kare(f,'kaplama',[q(a0,z,h-.03),q(a1,z,h-.03),q(b1,r1,h1),q(b0,r1,h1)],[(a0/12,v0),(a1/12,v0),(b1/12,v0+d/12),(b0/12,v0+d/12)],[g*1.04]*4)
                    if not kap or not(hs[max(0,j-1)]>H*(kap+.045*math.sin(m*.21+2)+.02*math.sin(m*.83))):kare(f,'blok',[q(a1,z-2.2,h-.03),q(a0,z-2.2,h-.03),q(a0,z,h-.03),q(a1,z,h-.03)][::-1],[(0,.1),(.2,.1),(.2,.2),(0,.2)],[g*.42]*4) # kaplamanın sarkan alt kenarı gölgede
                else:
                    if o<-.45:tb=.52
                    else:tb=.74
                    kare(f,'blok',[q(a0,z,h-.35),q(a1,z,h-.35),q(a1,z,top),q(a0,z,top)],[(e0,ku),(e1,ku),(e1,ku+1/14),(e0,ku+1/14)],[g*tb,g*tb,g*1.12,g*1.12])
                    if h<34 or basamak or yakin_:ir=max(.6,(r+.4)-cap(h1+.02)+1.9+max(0,-0.));kare(f,'kaplama',[q(a0,z,top),q(a1,z,top),q(a1,z-ir,top),q(a0,z-ir,top)],[(a0/12,0),(a1/12,0),(a1/12,.12),(a0/12,.12)],[isik([0,1,0])*cc*np.array((.94,.88,.76))]*2+[isik([0,1,0])*cc*.62]*2)
                u=u1
    r=cap(kes);[dort('kaplama',s,*[(c[0]+i*r,y0+kes,c[1]+k*r) for i,k in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,0),(.5,0),(.5,.5),(0,.5)],R_,(0,1,0),uz=1,kose=6100000+no*10)]
    for f,(n,t_,G_) in enumerate(yz):
        for tex,(V,U,C) in G_.items():
            if not V:continue
            V=np.array(V);m=len(V)//4;U=np.array(U,float).reshape(-1,4,2);U-=np.floor(U.min(1,keepdims=True));Q=V.reshape(-1,4,3);g=np.cross(Q[:,1]-Q[:,0],Q[:,2]-Q[:,0]);yo=np.where(abs(g[:,1])>np.abs(g[:,[0,2]]@n),g[:,1],g[:,[0,2]]@n);I=np.arange(m)[:,None]*4+np.where(yo[:,None]>=0,QI[None],QI[::-1][None]);dl=np.arange(0,m,9000)
            for a in dl:e=min(m,a+9000);ekle(tex,s,V[a*4:e*4],U[a:e].reshape(-1,2),np.array(C)[a*4:e*4],I[a:e].ravel()-a*4,uz=1,kose=6100000+no*10+f)
        A,B=c+n*(b+.1)-t_*b,c+n*(b+.1)+t_*b;dort('blok',s,(A[0],alt,A[1]),(B[0],alt,B[1]),(B[0],y0+.3,B[1]),(A[0],y0+.3,A[1]),[(0,0),(2*b/16,0),(2*b/16,(y0-alt)/16),(0,(y0-alt)/16)],R_*.85,(n[0],0,n[1]),uz=1,kose=6100000+no*10+f)
        if not basamak:# taşların arasından gök görünmesin: arkada düz yüz
            z=lambda h:cap(h)-1.9;hh=[0,kes-.5];dort('blok',s,*[(c[0]+n[0]*z(h)+t_[0]*u*z(h),y0+h,c[1]+n[1]*z(h)+t_[1]*u*z(h)) for h,u in((0,-1),(0,1),(hh[1],1),(hh[1],-1))],[(0,0),(2*b/16,0),(b/16+.2,kes/16),(b/16-.2,kes/16)],R_*.45,(n[0],.5,n[1]),uz=1,kose=6100000+no*10+f)
    for u in range(int(-b),int(b),4 if b>40 else 3):# dökülmüş taşlar
        for f in range(4):
            if rr(0,1)<.42:continue
            n,t_,_=yz[f];p=c+n*(b+rr(1.2,7 if rr(0,1)<.7 else 14))+t_*(u+rr(-3,3));e=float(kenar(*p)[0])
            if 2.5<e<170:g=rr(.35,1.1)*(1.5 if rr(0,1)<.12 else 1);kaya_(*p,g,float(yer(*p)))
    DOLU.extend((float(c[0]+i),float(c[1]+j),13.) for i in np.arange(-b+8,b-7,15) for j in np.arange(-b+8,b-7,15));q=[(c[0]+i*b,c[1]+j*b) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))];gd.polygon([(a-x0,d-z0) for a,d in MultiPoint(q+[(c[0]+SX*kes,c[1]+SZ*kes)]).convex_hull.exterior.coords],fill=255);return y0
KY=piramit(KEO,115.2,146.6,138.8,1);cubuk('duz',sy(*KEO),(KEO[0],KY+138,KEO[1]),(KEO[0],KY+146.6,KEO[1]),.14,(.35,.32,.28),uz=1,kose=6100010) # tepedeki direk ilk yüksekliği gösterir
piramit(KEF,107.6,143.5,136.4,2,kap=.77,renk=(.98,.97,.96));piramit(MEN,51.8,65.5,61.,3,renk=(1.,.95,.90),kat=1.2,yarik=(2,0,9,40,4.2,2.6),granit=11)
for i,(c,b,h,k) in enumerate(((LC(31.1361,29.9794),24,30,17),(LC(31.1361,29.97885),24,30,20),(LC(31.1361,29.9783),23,29.5,28),(LC(31.12874,29.97145),22,28.4,28.3),(LC(31.12812,29.97143),15.8,21,16),(LC(31.12758,29.97143),15.8,21,14))):
    if float(kenar(*c)[0])>b*1.45:piramit(c,b,h,k,4+i,kat=1.15,basamak=0 if i in(2,3) else 4 if i<3 else 3,renk=(.98,.93,.86))
def keops_kapi():# kuzey yüzündeki özgün giriş: iç içe çatılmış dev taşlar
    r=115.2*(1-17/146.6);T=Yer(KEO[0]+7.3,KY+17,KEO[1]-r-.3,math.pi);s=sy(*T.o[[0,2]]);kutu(T,s,'blok',-7,7,-6,-1,-3,2.6,(1.05,1.,.92),16);dort('duz',s,T(-1.4,-1,1.2),T(1.4,-1,1.2),T(1.4,1.6,1.2),T(-1.4,1.6,1.2),u4,(.16,.13,.10),T.yon(0,0,1),cift=1)
    for q in(-1,1):
        for o in(0,1.7):a,b=T(q*(4.4+o),.3,1.4),T(0,4.4+o,1.4);cubuk('kaplama',s,a,b,.75,(1.05,1.,.9),12)
keops_kapi()
def mastabalar():
    """Keops'un batısındaki soylu mezarlığı: dizi dizi alçak taş yapılar"""
    n=0
    for i in range(15):
        for j in range(11):
            x,z=KEO[0]-176-i*27+rr(-1.5,1.5),KEO[1]-118+j*17.5+rr(-1,1);e=float(kenar(x,z)[0])
            if e<13 or not bos(x,z,9.5) or rr(0,1)<.16 or math.dist((x,z),KEF)<215:continue
            y=float(zem(x,z));T=Yer(x,y,z,math.pi/2+rr(-.03,.03));h=rr(1.4,4.4);l=rr(7,10.5);s=sy(x,z);c=np.array((.98,.94,.86))*rr(.9,1.1);b=4.6;q=[(-b,-l),(b,-l),(b,l),(-b,l)];A=[T(u,-1.5,v) for u,v in q];B=[T(u*.88,h+rr(-.3,.3),v*.95) for u,v in q]
            for k in range(4):m=(k+1)%4;L=float(np.linalg.norm(A[m]-A[k]));dort('blok',s,A[k],A[m],B[m],B[k],[(0,0),(L/16,0),(L/16,(h+1.5)/16),(0,(h+1.5)/16)],c,(A[k]+A[m])/2-T(0,0,0)+[0,1.5,0])
            dort('kum',s,*B,[(0,0),(.5,0),(.5,1.1),(0,1.1)],(.96,.94,.90),(0,1,0));DOLU.append((x,z,10.));golge_yapi([tuple(p[[0,2]]) for p in A],h);n+=1
    print('mastaba',n)
mastabalar()
def dizi(T,s,tex,L,uv,renk=(1,1,1),kap=0,**k):
    """kesitler dizisinden yüzey: L=[(n,3) yerel noktalar]; uv(x,y,z)"""
    V=np.array(L,float);n,m=V.shape[:2];W_=np.array([[T(*p) for p in q] for q in V]);G1,G2=np.gradient(W_,axis=0),np.gradient(W_,axis=1);N_=np.cross(G1,G2);N_/=np.maximum(np.linalg.norm(N_,axis=-1,keepdims=True),1e-6);o=W_-W_.mean(1,keepdims=True);N_*=1 if (o*N_).sum()>0 else -1;U=np.array([[uv(*p) for p in q] for q in V],float);C=isik(N_)*(np.array([[renk(*p) for p in q] for q in V]) if callable(renk) else np.array(renk));i,j=np.mgrid[0:n-1,0:m-1];a=(i*m+j).ravel();ekle(tex,s,W_.reshape(-1,3),U.reshape(-1,2),C.reshape(-1,3),np.stack([a,a+m,a+1,a+1,a+m,a+m+1],1).ravel(),cift=1,**k)
def sfenks(c):
    """Büyük Sfenks: sfenks.py'nin yonttuğu ağ. Işığı, köşe koyuluğu ve kendi gölgesi içinde gelir; yüzü doğuya bakar"""
    y=float(engin(*c))-.2;T=Yer(c[0],y,c[1],math.pi/2);s=sy(*c);K=dict(uz=1,kose=6100120);F=np.load(os.path.join(BU,'sfenks.npz'));yn=lambda v:v[:,:1]*T.r+v[:,2:]*T.f+np.array([[0,1.,0]])*v[:,1:2]
    for k in(0,1):
        v,t_,n,a,g=[F[q+str(k)] for q in'vtnag'];v=v.astype(float);t_=t_.astype(int);W_=T.o+yn(v);N_=yn(n);d=np.maximum(0,N_@Z.GN);h=v[:,1]
        ta=nz2(v[:,2]/2.3+k*9,h*2.6)-.5;tb=nz2(v[:,2]/7+3,v[:,0]/5+h/2)-.5;tc=np.sin(h*5.1+2.2*nz2(v[:,2]/6,v[:,0]/6));C=((.58+.13*N_[:,1:2])*np.array([.98,.97,.98])*a[:,None]+.74*(d*g)[:,None]*np.array([1.12,1.01,.84])*(.72+.28*a[:,None]))
        if k:ren=np.array((1.10,.97,.77))*(1+.16*ta[:,None]+.12*tb[:,None])*np.where((h>17.2)[:,None],(1.0,.95,.90),1.);ren=ren*(1-.10*np.exp(-((h-15.8)/.5)**2))[:,None] # baş: sert, koyu altın sarısı taş
        else:
            on=(h<6.6)|(v[:,2]>19);ren=np.where(on[:,None],(1.22,1.13,1.0),(1.16,1.06,.88))*(1+.20*ta[:,None]+.16*tb[:,None]+.05*tc[:,None])
        if k:e_=((np.abs(v[:,0])-1.0)/.46)**2+((h-17.17)/.20)**2;fr=v[:,2]>11.5;ren=ren*np.where(fr&(e_<.8),1.18,np.where(fr&(e_<1.9),.62,1.))[:,None]
        C=C*ren;nk=np.cross(W_[t_[:,1]]-W_[t_[:,0]],W_[t_[:,2]]-W_[t_[:,0]]);ay=np.cross(v[t_[:,1]]-v[t_[:,0]],v[t_[:,2]]-v[t_[:,0]]);m=v[t_].mean(1);yak=np.argmax(np.abs(ay)*np.array([1.,.8,1.]),1);tas=(k==0)&((m[:,1]<5.4+1.2*np.sin(m[:,2]*.5))&(m[:,2]<8)|(m[:,2]>18.6)|(np.abs(m[:,0])>7.6));ters=(nk*N_[t_].mean(1)).sum(1)<0;t_[ters]=t_[ters][:,::-1]
        for tx,sec_ in(('blok',tas),('kumtas',~tas)):
            for e in range(3):
                q=t_[sec_&(yak==e)]
                if not len(q):continue
                u=np.unique(q);yr=np.zeros(len(v),int);yr[u]=np.arange(len(u));p=v[u];o=6. if tx=='blok' else(5. if k else 11.);uv=p[:,[2,1]] if e==0 else p[:,[0,2]] if e==1 else p[:,[0,1]];ekle(tx,s,W_[u],uv/o,C[u],yr[q],**K)
    golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-8,-36),(8,-36),(7,16),(-7,16))],11);golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-4,7),(4,7),(4,15),(-4,15))],19);DOLU.extend((float(p[0]),float(p[2]),10.) for p in(T(0,0,z) for z in range(-32,37,8)))
sfenks(SF)
def tapinak(c,w,l,h,tex,no,dik=1):
    """dev kesme taş duvarlı, üstü açık tapınak: dış duvar, iç ayaklar, üst sıraları eksik"""
    y=float(engin(*c));T=Yer(c[0],y,c[1],math.pi/2);s=sy(*c);K=dict(uz=1,kose=6100030+no)
    for A,B in(((-w,-l),(w,-l)),((w,-l),(w,l)),((w,l),(-w,l)),((-w,l),(-w,-l))):
        A,B=np.array(A,float),np.array(B,float);L=float(np.hypot(*(B-A)));n=int(L/5);d=(B-A)/L;yn=math.pi/2+math.atan2(-d[0],d[1])*1
        for i in range(n):
            if A[1]>0 and B[1]>0 and i in(n//4,n-1-n//4):continue # doğudaki iki kapı
            p=A+(B-A)*(i+.5)/n;g=1.7;hh=h*rr(.55,1.) if tex=='blok' else h*rr(.86,1.);D_=(L/n/2+.05);a,b=(D_,g) if abs(d[0])>.5 else(g,D_);kutu(T,s,tex,p[0]-a,p[0]+a,-2,hh,p[1]-b,p[1]+b,np.array((1.,.95,.86))*rr(.92,1.07),12,**K)
    for i in range(-2,3):
        for j in range(-2,3):
            if abs(i)+abs(j)<2:continue
            x,z=i*w*.34,j*l*.34;kutu(T,s,tex,x-1,x+1,-1,h*rr(.45,.8),z-1,z+1,(.88,.76,.68),12,**K)
            if j<2 and tex!='blok':kutu(T,s,tex,x-1,x+1,h*.62,h*.62+1.3,z,z+l*.34,(.88,.76,.68),12,alt=True,**K)
    q=[T(a,0,b)[[0,2]] for a,b in((-w,-l),(w,-l),(w,l),(-w,l))];DOLU.append((c[0],c[1],math.hypot(w,l)))
tapinak(SF+[64,0],22,20,2.3,'blok',0);tapinak(SF+[64,50],22,22,3.4,'blok',1);tapinak(KEF+[142,4],20,14,5,'blok',2)
def buyuk_muze(c):# Büyük Mısır Müzesi: yarı saydam taş üçgenlerden uzun duvar
    y=float(engin(*c));s=sy(*c);T=Yer(c[0],y,c[1],2.5);K=dict(uz=1,kose=6100040);kutu(T,s,'kaplama',-190,190,-2,24,-60,60,(1.06,1.02,.94),12,**K)
    for i in range(9):x=-186+i*42;dort('duz',s,T(x,0,61),T(x+40,0,61),T(x+20,38,60),T(x+20,38,60),u4,(1.02,.92,.74),T.yon(0,0,1),cift=1,**K)
buyuk_muze(LC(31.1195,29.9940))
# ——— köprüler
dubaidan('duvarkes','parcala','tabliye','ustyol');tabliye(lambda s:-float(W(s))-.6,lambda s:float(W(s))+.6,-ON,SON);ustyol()
def korkuluk(Q,q,h=1.05):
    """Nil köprülerinin demir korkuluğu: taş etek, iki demir kuşak, dikmeler"""
    for a,b,c,o in((-.1,.42,(.92,.86,.74),0),(.60,.70,(.24,.36,.30),.05),(h-.06,h+.06,(.24,.36,.30),.05)):
        x,y,z,tx,tz=at(Q,q*(W(Q)+.30+o));V=np.stack([np.c_[x,y+a,z],np.c_[x,y+b,z]],1);C=np.repeat(isik(np.c_[tz*q,tx*0+.3,-tx*q])[:,None]*np.array(c),2,1);I=[]
        for i in range(len(Q)-1):k=i*2;I+=[k,k+1,k+2,k+1,k+3,k+2]
        ekle('duz',Q[0]+ON,V,np.tile([(0,0),(0,.1)],(len(Q),1)),C,I,cift=1)
    for s in Q[:-1]:x,y,z,tx,tz=[float(v) for v in at(s,q*(float(W(s))+.36))];kutu(Yer(x,y,z,math.atan2(tx,tz)),Q[0]+ON,'duz',-.05,.05,.3,h,-.05,.05,(.22,.33,.28),9,kucuk=1)
NK=[(YR['kopru']-140,YR['gezira']+30),(YR['nil']-560,YR['nil']-60)]
nk=lambda s:any(a<s<b for a,b in NK)
for Q in parcala(-ON,SON,lambda s:float(KHs(s))>.12,3.,40):
    for q in(-1,1):(korkuluk(Q,q) if nk(float(Q[len(Q)//2])) else duvarkes(Q,lambda s,q=q:q*(float(W(s))+.42),q*-1))
def aslan(s,q):
    """Kasr el-Nil köprüsünün dört bronz aslanından biri: yüksek granit kaide üstünde oturur, yola gelene bakar"""
    x,z,a=yanda(s,q,2.7);y0=float(np.interp(s,SS,Y));g=float(yer(x,z));T=Yer(x,y0,z,a+(math.pi if s<YR['kopru']+100 else 0));k=s+ON;c=(.24,.30,.25);d=(.17,.22,.18);kutu(T,k,'kaplama',-1.25,1.25,g-y0-.5,2.3,-2.3,2.3,(1.,.93,.84),12);kutu(T,k,'kaplama',-1.5,1.5,2.3,2.65,-2.6,2.6,(1.07,1.,.92),12);kutu(T,k,'duz',-1.1,1.1,2.65,2.9,-2.2,2.2,d,9)
    B=lambda x,y,z,rx,ry,rz,r=c,n=12,m=8:kure(T,k,'duz',(x,y+2.9,z),(rx,ry,rz),r,n,m)
    L=[(-1.75,.35,.50,.55),(-1.45,.66,.85,.75),(-.9,.74,1.25,1.),(-.2,.66,1.75,1.35),(.45,.66,2.2,1.6),(.85,.62,2.45,1.75),(1.1,.40,2.3,1.6)] # sırt çizgisi: oturan gövde, göğüs dik
    dizi(T,k,'duz',[[(w*math.cos(t_)*(1 if math.sin(t_)>-.2 else .8),2.9+max(0.,o+r*math.sin(t_)),z_) for t_ in np.linspace(0,2*math.pi,15)] for z_,w,o,r in((z_,w,(h+l)/2-.35,(h+.35)/2) for z_,w,h,l in((a_,b_,c_*1.12,.1) for a_,b_,c_,_ in L))],lambda *p:(.5,.5),c)
    for i,(r,dz,yy) in enumerate(((.80,.62,2.35),(.74,.86,2.75),(.60,1.02,3.1))):B(0,yy,dz,r,r*.98,r*.62,d,14,9) # yele
    B(0,2.95,1.42,.40,.46,.46);B(0,2.80,1.80,.25,.22,.30);B(0,2.93,2.06,.10,.07,.06,d,8,5);B(0,2.62,1.74,.18,.10,.24,d,8,5)
    for i in(-1,1):
        B(i*.19,3.06,1.78,.06,.05,.05,(.05,.06,.05),6,4);B(i*.42,3.42,1.02,.15,.18,.10,c,8,5);cubuk('duz',k,T(i*.40,4.5,1.0),T(i*.44,3.05,1.35),.19,c);B(i*.44,.12,1.58,.24,.15,.36);B(i*.66,.62,-.75,.34,.62,.80);B(i*.74,.14,.02,.22,.15,.46)
    cubuk('duz',k,T(.35,3.0,-1.9),T(1.02,3.0,-1.2),.08,c);cubuk('duz',k,T(1.02,3.0,-1.2),T(1.05,3.02,-.4),.08,c);B(1.05,.14,-.3,.14,.13,.22,d,7,5);DOLU.append((x,z,2.7))
for s in(YR['kopru']-22,YR['gezira']-64):[aslan(float(s),q) for q in(-1,1)]
# ——— Nil üstünde: felukalar, gezi tekneleri, kıyıya bağlı yüzen lokantalar
def tekne(T,s,L,w,h,c,**k):
    """sivri burunlu gövde"""
    n=9;Zt=np.linspace(-1,1,n);S=[];[S.append([(-w*(1-max(0,t)**2.2)*(1-.25*(t<-.8))*u,h*(1+.55*max(0,t)**3)*v-.35,t*L) for u,v in((1,1),(.86,.2),(0,-.3),(-.86,.2),(-1,1))]) for t in Zt];dizi(T,s,'duz',S,lambda x,y,z:(.5,.5),c,**k);V=[p[0] for p in S]+[p[-1] for p in S];I=[v for i in range(n-1) for v in(i,i+1,i+n,i+1,i+n+1,i+n)];ekle('duz',s,[T(p[0]*.95,p[1]-.28,p[2]) for p in V],[(0,0)]*len(V),isik([[0,1,0]]*len(V))*np.array((.62,.46,.30)),I,cift=1,**k)
def feluka(x,z,a,k_):
    T=Yer(x,SUY,z,a);s=sy(x,z);tekne(T,s,5.2,1.45,.95,random.choice([(.92,.90,.84),(.30,.46,.62),(.66,.26,.20)]),**k_);cubuk('duz',s,T(0,0,1.2),T(0,6.6,1.2),.09,(.52,.38,.24),**k_);A,B=T(.1,1.2,4.6),T(.1,14.2,-2.4);cubuk('duz',s,A,B,.07,(.55,.40,.26),**k_);C_=T(1.5,1.3,-4.4);n=5;V=[];U=[]
    for i in range(n+1):
        for j in range(n+1-i):u,v=i/n,j/n;p=A*(1-u-v)+B*v+C_*u+T.yon(1,0,0)*1.1*math.sin(math.pi*min(1,u+.3*v))*(1-v);V.append(p);U.append((u*2,v*3))
    I=[];ix=lambda i,j:sum(n+1-q for q in range(i))+j
    for i in range(n):
        for j in range(n-i):I+=[ix(i,j),ix(i+1,j),ix(i,j+1)];I+=[ix(i+1,j),ix(i+1,j+1),ix(i,j+1)] if j<n-i-1 else []
    ekle('yelken',s,V,U,isik([[.3,.8,.5]]*len(V))*1.08,I,cift=1,**k_)
def gezi(x,z,a,k_,b=1.,kat=2,c=(1.02,1.,.96)):
    T=Yer(x,SUY,z,a);s=sy(x,z);tekne(T,s,17*b,3.4*b,1.8,c,**k_)
    for i in range(kat):
        o=1.7+i*2.7;l=(12.5-i*1.6)*b;kutu(T,s,'duz',-2.9*b,2.9*b,o,o+.8,-l,l-1,c,9,**k_);kutu(T,s,'camli',-2.75*b,2.75*b,o+.8,o+2.3,-l+.2,l-1.2,(1.,1.,1.),24,**k_);kutu(T,s,'duz',-3.2*b,3.2*b,o+2.3,o+2.55,-l-.6,l-.2,random.choice([(.82,.18,.16),(.14,.36,.62),(.98,.94,.84)]),9,alt=True,**k_)
def nil_ustu():
    n=0;KN=[]
    for _ in range(5000):
        i=random.randrange(int((YR['kopru']-300+ON)/2),int((YR['abbas']+900+ON)/2));q=np.array(P[i])+rng.normal(0,230,2);x,z=float(q[0]),float(q[1]);d=float(suic(x,z));e=float(kenar(x,z)[0])
        if d<26 or e<34 or any(math.dist((x,z),a)<62 for a in KN) or sokakta(x,z,9):continue
        KN.append((x,z));k_=dict(uz=1,kose=kose_(x,z)) if e>150 else {};a=rr(-.25,.25)+(math.pi if rr(0,1)<.5 else 0)
        if rr(0,1)<.66:feluka(x,z,a+rr(-.6,.6),k_)
        else:gezi(x,z,a,k_,rr(.7,1.2),random.choice((1,2)))
        n+=1
        if n>58:break
    for s in np.arange(YR['nil']+260,YR['abbas']-120,150.):# kıyıya bağlı lokanta gemileri
        x,z,a=yanda(float(s)+rr(-20,20),-1,20)
        for e in range(20,60,2):
            x,z,a=yanda(float(s),-1,e)
            if float(suic(x,z))>9:break
        if float(suic(x,z))>8:gezi(x,z,a,{},rr(1.1,1.5),random.choice((2,2,3)),random.choice([(1.02,1.,.96),(.98,.90,.72),(.90,.94,.98)]));DOLU.append((x,z,9.))
    print('tekne',n)
nil_ustu()

# ——— yol kıyısı
dubaidan('pano','palmiye','agac_','direk','taksaray','tabela','kapi','celik','halk','sira','bank','semsiye','bayrakd','deve','cadir','oklar','rampa');susadan('INSAN','PARK','insan','araba','yasam')
kapi(0,.25,(.10,.12,.18));kapi(BITIS,.25,(.44,.07,.10),.5)
for s,L in((190,(0,1)),(YR['gezira']+160,(2,3)),(YR['nil']+420,(2,3)),(YR['abbas']-420,(3,4)),(YR['haram']+150,(4,5)),(YR['haram']+1150,(4,5)),(SEHS-560,(5,5))):taksaray(float(s),L)
DEVE,HIZ,KAHIRE,GIZE=(.7505,.002,.874,.248),(.8755,.002,.999,.248),(.001,.001,.249,.249),(.251,.001,.499,.249)
for s,q,k,w in((110,1,KAHIRE,4.),(YR['nil']+120,1,HIZ,1.8),(YR['haram']+320,1,HIZ,1.8),(YR['mena']-60,1,GIZE,5.),(YR['plato']+110,1,DEVE,2.2),(YR['kefren']+420,1,DEVE,2.2),(YR['deve']+60,1,GIZE,4.),(YR['kopek']-300,1,DEVE,2.2)):tabela(float(s),q,k,w=w,e=3. if w>3 else 1.7)
for Q in parcala(SEHS,YR['deve'],lambda s:abs(kv(s))>1/230 and not any(a-20<s<b+20 for a,b,k,_ in UCR)):[celik(Q,q) for q in(-1,1)]
def sokaklamba(s,q,e,h=8.6):direk(float(s),q*(float(W(s))+e),1,h)
for i,s in enumerate(np.arange(-240,SEHS-20,29.)):
    if nk(s):# köprü fenerleri: korkuluğun üstünde ikili küre
        for q in(-1,1):x,y,z,tx,tz=[float(v) for v in at(s,q*(float(W(s))+.75))];T=Yer(x,y,z,math.atan2(tx,tz));cubuk('duz',s+ON,T(0,-.6,0),T(0,4.8,0),.09,(.22,.33,.28));cubuk('duz',s+ON,T(-.6,4.6,0),T(.6,4.6,0),.05,(.22,.33,.28));[kure(T,s+ON,'duz',(o,4.95,0),(.24,.26,.24),(1.25,1.2,1.05),7,5) for o in(-.6,.6)]
    elif koprulu(s):direk(float(s),float(W(s))+1.1)
    elif otoda(s):i%2 or direk(float(s),-float(W(s))-IC/2,2,10.5)
    else:sokaklamba(s,1 if i%2 else -1,.8)
def otobus(x,z,a,c):# gezi otobüsü: marka yok
    if not bos(x,z,3.4):return
    y=float(zem(x,z));T=Yer(x,y,z,a);s=sy(x,z);kutu(T,s,'duz',-1.25,1.25,.45,1.55,-5.8,5.8,c,9);kutu(T,s,'camli',-1.22,1.22,1.55,2.85,-5.75,5.75,(.75,.78,.82),24);kutu(T,s,'duz',-1.25,1.25,2.85,3.3,-5.8,5.8,(1.02,1.02,1.),9);[kutu(T,s,'duz',-1.27,1.27,1.,1.18,-5.7,5.7,(.9,.7,.2),9)]
    for q in(-1,1):
        for o in(-3.6,3.7):donel(Yer(*T(q*1.12,.5,o),a),s,'duz',[-.16,.16,.17],[.5,.5,.01],[(.12,.12,.13),(.45,.45,.46)],n=10,yatay=True)
    DOLU.extend((float(p[0]),float(p[2]),2.) for p in(T(0,0,o) for o in(-4,0,4)));golge_yapi([tuple(T(u,0,v)[[0,2]]) for u,v in((-1.2,-5.8),(1.2,-5.8),(1.2,5.8),(-1.2,5.8))],3.)
def tezgah(x,z,a):# hediyelik eşya tezgâhı
    if not bos(x,z,2.):return
    y=float(zem(x,z));T=Yer(x,y,z,a);s=sy(x,z);c=random.choice([(.74,.18,.16),(.16,.36,.56),(.90,.66,.22),(.20,.46,.32)]);kutu(T,s,'kilim',-1.7,1.7,0,.86,-.55,.55,(1.,1.,1.),1.8);[cubuk('duz',s,T(i*1.7,0,j*.8),T(i*1.7,2.3+.3*(j<0),j*.8),.035,(.5,.38,.26),kucuk=1) for i in(-1,1) for j in(-1,1)];dort('duz',s,T(-1.95,2.65,-1.05),T(1.95,2.65,-1.05),T(1.95,2.2,1.2),T(-1.95,2.2,1.2),u4,c,(0,1,0),cift=1)
    for i in range(9):u=-1.5+i*.375;k=random.choice((0,1));cc=random.choice([(.92,.72,.28),(.24,.50,.62),(.86,.80,.68),(.70,.26,.20)]);(kutu(T,s,'duz',u-.1,u+.1,.86,.86+rr(.15,.4),-.12,.12,cc,3,kucuk=1) if k else donel(Yer(*T(u,.86,rr(-.25,.25))),s,'duz',[0,.26],[.17,.01],[cc],n=4,kucuk=1))
    DOLU.append((x,z,2.1));x_,z_=T(rr(-1,1),0,-1.3)[[0,2]];insan(float(x_),y,float(z_),a)
def at_(x,z,aci,araba_=0):
    """at; araba_ ise iki tekerlekli gezinti arabası çeker"""
    if not bos(x,z,2.2):return
    y=float(zem(x,z));T=Yer(x,y,z,aci);s=sy(x,z);c=np.array(random.choice([(.36,.23,.15),(.52,.34,.20),(.82,.79,.74),(.20,.15,.13)]));kure(T,s,'duz',(0,1.25,0),(.31,.36,.82),c,9,6)
    for i in(-1,1):
        for j in(-.55,.55):cubuk('duz',s,T(i*.17,1.1,j),T(i*.17,.55,j+.04),.075,c*.95);cubuk('duz',s,T(i*.17,.55,j+.04),T(i*.17,0,j),.05,c*.8)
    cubuk('duz',s,T(0,1.35,.6),T(0,1.95,1.12),.14,c);kure(T,s,'duz',(0,1.98,1.32),(.11,.14,.30),c*.95,7,5);cubuk('duz',s,T(0,1.55,.62),T(0,2.1,1.05),.05,c*.45,kucuk=1);cubuk('duz',s,T(0,1.4,-.75),T(0,.7,-.95),.05,c*.45);kutu(T,s,'kilim',-.34,.34,1.25,1.64,-.32,.28,(1.05,1.,1.),1.4)
    if araba_:
        r=random.choice([(.62,.12,.12),(.12,.28,.20),(.14,.18,.40)]);kutu(T,s,'duz',-.75,.75,.75,1.3,-3.6,-1.9,r,4);kutu(T,s,'duz',-.72,.72,1.3,1.42,-3.3,-2.5,(.16,.13,.12),4);V=[T(-.8,2.6,-2.2),T(.8,2.6,-2.2),T(.8,2.5,-3.3),T(-.8,2.5,-3.3)];dort('duz',s,*V,u4,(.16,.14,.14),(0,1,0),cift=1);dort('duz',s,V[3],V[2],T(.8,1.3,-3.75),T(-.8,1.3,-3.75),u4,(.16,.14,.14),T.yon(0,0,-1),cift=1)
        for i in(-1,1):donel(Yer(*T(i*.86,.72,-2.7),aci),s,'duz',[-.05,.05],[.72,.72],[(.9,.74,.3)],n=14,yatay=True);[cubuk('duz',s,T(i*.86,.72+math.sin(q)*.7,-2.7+math.cos(q)*.7),T(i*.86,.72-math.sin(q)*.7,-2.7-math.cos(q)*.7),.03,(.3,.18,.12),kucuk=1) for q in(0,.785,1.571,2.356)];cubuk('duz',s,T(i*.4,1.05,.5),T(i*.5,.95,-1.9),.035,(.34,.22,.14))
    DOLU.append((x,z,2.6));golge_yapi([tuple(T(u,0,v)[[0,2]]) for u,v in((-.35,-.9),(.35,-.9),(.35,1.2),(-.35,1.2))],1.6)
# Tahrir ve şehir merkezi
for s in np.arange(-230,YR['kopru']-150,13.):
    for q in(-1,1):x,z,_a=yanda(float(s)+(5 if q>0 else 0),q,2.4);palmiye(x,z,rr(6.5,9),18)
for s in np.arange(20,YR['kopru']-150,34.):[bayrakd(float(s),q,1.5,8.) for q in(-1,1)]
for s in np.arange(YR['tahrir']-160,YR['tahrir']+120,40.):bayrakd(float(s),-1,9.,11.)
# kaldırım: park etmiş araçlar, ağaç, insan. (baş, son, yan, araç sıklığı, insan sıklığı, ağaç sıklığı)
for a,b,q,pa,yy,ag_ in((-200,YR['kopru']-150,1,.45,.42,0),(-200,YR['kopru']-150,-1,.4,.36,0),(YR['gezira']+40,YR['nil']-580,1,.35,.14,.9),(YR['gezira']+40,YR['nil']-580,-1,.3,.14,.9),(YR['nil']+30,YR['abbas']-60,1,.55,.20,.8),(YR['nil']+30,YR['abbas']-60,-1,.0,.26,0),(YR['haram']-60,SEHS-60,1,.66,.60,.42),(YR['haram']-60,OTO[0][0],-1,.6,.5,.4),(OTO[0][1],SEHS-60,-1,.6,.5,.4)):
    s=float(a)
    while s<b:
        x,z,h=yanda(s,q,4.7)
        if rr(0,1)<pa and not koprulu(s) and bos(x,z,2.2):araba(x,z,h+(0 if q>0 else math.pi)+rr(-.04,.04));s+=rr(5.4,7.4)
        s+=rr(3,12)
    for s in np.arange(a,b,11.):
        x,z,h=yanda(float(s)+rr(-2,2),q,1.9)
        if rr(0,1)<ag_ and not koprulu(s) and bos(x,z,.6):u=rr(5.5,8.5);agac_('agac',x,z,u,u*rr(.9,1.15),c=random.choice([(1,1,1),(1.08,1.04,.9),(.86,.92,.86),(2.0,.72,.62)]));golge_agac(x,z,u,u*.42);DOLU.append((x,z,.6))
    halk(a,b,q,2.4,7.4,yy,2.3)
for a,b in OTO:# caddenin karşı kaldırımı ve orta refüj
    for s in np.arange(a+8,b-6,13.):
        x,_,z,*_=at(s,-(W(s)+IC/2));palmiye(float(x),float(z),rr(6.5,9),20) if (int(s)//13)%3 else sira('cit',s,s+9,-1,IC/2,1.1,2.4)
    s=a+0.
    while s<b:
        x,z,h=yanda(s,-1,IC+KG+3.6)
        if rr(0,1)<.6 and bos(x,z,2.2):araba(x,z,h+math.pi+rr(-.04,.04));s+=rr(5.4,7.4)
        s+=rr(4,13)
    halk(a,b,-1,IC+KG+2.2,IC+KG+6.5,.34,2.6)
for a,b,q in((140,330,1),*((YR['haram']+a,YR['haram']+a+140,1) for a in range(90,SEHS-YR['haram']-420,470)),(YR['nil']+500,YR['nil']+660,-1),(YR['nil']+1500,YR['nil']+1640,-1)):# kaldırım kahveleri
    for s in np.arange(a,b,4.8):x,z,_a=yanda(float(s)+rr(-.4,.4),q,rr(5.6,7.6));float(suic(x,z))<-5 and semsiye(x,z,random.choice([(.74,.18,.15),(.16,.40,.30),(.94,.88,.74),(.18,.32,.56)]))
    halk(a,b,q,4.5,9,.4,1.8,rr(-3,3))
# ——— caddenin rengi: yolun üstüne gerilmiş bayrak ve fener dizileri, yüksek reklam panoları, yaya köprüleri, meyve tezgâhları
def fenerdizi(s):
    """bir kaldırımdan öbürüne sarkan ip: renkli üçgen bayraklar, arada bakır fener"""
    w=float(W(s));x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));k=s+ON;a=w+1.5;f=lambda u:9.6-2.0*(1-(u/a)**2);n=20;R_=[(.92,.20,.18),(.98,.76,.18),(.16,.56,.36),(.18,.42,.78),(.95,.95,.90),(.80,.28,.56)]
    for q in(-1,1):p=T(q*a,0,0);cubuk('duz',k,p-[0,.5,0],p+[0,9.7,0],.07,(.42,.42,.40))
    for i in range(n):
        u,v=-a+2*a*i/n,-a+2*a*(i+1)/n;A,B=T(u,f(u),0),T(v,f(v),0);cubuk('duz',k,A,B,.018,(.2,.2,.2),kucuk=1)
        if i%5==2:o=(A+B)/2;donel(Yer(*(o-[0,1.15,0])),k,'duz',[0,.18,.75,1.0,1.15],[.10,.30,.34,.16,.03],[(.72,.46,.16),(1.5,1.1,.5),(.80,.24,.18),(.72,.46,.16)],n=6)
        else:
            for j in(0,1):o,r=A+(B-A)*(j*.5+.04),A+(B-A)*(j*.5+.46);ekle('duz',k,[o,r,(o+r)/2-[0,.72,0]],[(0,0)]*3,np.array([np.array(R_[(i*2+j)%6])*1.1]*3),[0,1,2],cift=1)
def yayakoprusu(s,k_):
    """caddeyi boydan boya geçen çelik yaya köprüsü: iki ucu merdivenli, yanında afiş"""
    w=float(W(s));sol=-(w+(IC+KG if otoda(s) else 0)+5.);R_=w+5.;x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));k=s+ON;c=(.24,.44,.50);H=7.;kutu(T,k,'beton',sol,R_,H-.45,H,-1.5,1.5,(1.02,1.,.95),8,alt=True)
    for q in(-1,1):
        cubuk('duz',k,T(sol,H+1.25,q*1.5),T(R_,H+1.25,q*1.5),.06,c);cubuk('duz',k,T(sol,H+2.7,q*1.5),T(R_,H+2.7,q*1.5),.08,c);n=int((R_-sol)/2.4)
        for i in range(n+1):u=sol+(R_-sol)*i/n;cubuk('duz',k,T(u,H,q*1.5),T(u,H+2.7,q*1.5),.05,c)
        for i in range(3):
            b=5.2;o=(R_-2.)-(2*b+1.4)*(i+.5) if q<0 else sol+2+(2*b+1.4)*(i+.5)
            if not sol+b<o<R_-b:continue
            a_=(k_+i*3)%8;u,v=a_%2*.5,.75-a_//2*.25;e=[T(o+b*-q,H-.3,q*1.62),T(o+b*q,H-.3,q*1.62),T(o+b*q,H+2.9-.6,q*1.62),T(o+b*-q,H+2.3,q*1.62)];dort('afis',k,*e,[(u+(.497 if q>0 else .497),v+.02),(u+.003,v+.02),(u+.003,v+.23),(u+.497,v+.23)],(1.2,1.2,1.2),T.yon(0,0,q))
    dort('duz',k,T(sol,H+2.75,-1.7),T(R_,H+2.75,-1.7),T(R_,H+2.75,1.7),T(sol,H+2.75,1.7),u4,(.72,.30,.22),(0,1,0),cift=1)
    for u in(sol+.8,-w-IC/2 if otoda(s) else None,R_-.8):
        if u is None:continue
        p=T(u,0,0);g=float(yer(p[0],p[2]))-y;kutu(T,k,'beton',u-.45,u+.45,g-.5,H-.4,-.6,.6,(1.,.98,.94),8);DOLU.append((p[0],p[2],1.5))
    for u in(sol+1.2,R_-1.2):# merdiven: kaldırım boyunca iner
        p=T(u,0,8);g=float(yer(p[0],p[2]))-y;m=14
        for i in range(m):a=1.5+i*.75;h_=H-(H-g)*(i+1)/m;kutu(T,k,'beton',u-1.,u+1.,h_-.22,h_,a,a+.8,(1.02,1.,.96),8,kucuk=1)
        for o in(-1.,1.):cubuk('duz',k,T(u+o,H+1.1,1.5),T(u+o,g+1.1,12.),.05,c);dort('beton',k,T(u+o,H-.5,1.5),T(u+o,g-.2,12.),T(u+o,g+.1,12.),T(u+o,H,1.5),u4,(.9,.88,.84),T.yon(o,0,0),cift=1)
        DOLU.extend((float(T(u,0,q)[0]),float(T(u,0,q)[2]),1.4) for q in(3,6,9,12))
YK_=[YR['haram']+620,YR['haram']+1560]
for i,s in enumerate(YK_):yayakoprusu(float(s),i*3+1)
_n=0;_ON=[(r['s']-20,r['s']+110) for r in H0['ramps']]
for a,b in((90,300),(YR['haram']+190,YR['haram']+560),(YR['haram']+800,YR['haram']+1080),(YR['haram']+1250,YR['haram']+1500),(SEHS-900,SEHS-640)):
    for s in np.arange(a,min(b,SEHS-430),27.):
        if not koprulu(s) and not any(u<s<v for u,v in _ON):fenerdizi(float(s));_n+=1
m=0
for i,s in enumerate(np.arange(150,SEHS-120,118.)):
    q=1 if i%2 or YR['nil']-60<s<YR['abbas']-60 else -1
    for d in(0,14,28,-14,42):
        ok=pano(float(s+d),q,(i*3+1)%8,e=rr(3.6,5.6) if i%3 else 4.4,w=9. if i%3 else 11.)
        if ok:m+=1;break
print('fener',_n,'pano',m)
def manav(s,q,e):# kaldırımda meyve tezgâhı
    x,z,a=yanda(s,q,e)
    if koprulu(s) or not bos(x,z,2.1):return
    y=float(zem(x,z));T=Yer(x,y,z,a);k=s+ON;c=random.choice([(.84,.22,.18),(.16,.46,.32),(.94,.70,.20),(.16,.40,.66)]);[cubuk('duz',k,T(i*1.6,0,j*.9),T(i*1.6,2.4,j*.9),.035,(.5,.4,.3),kucuk=1) for i in(-1,1) for j in(-1,1)]
    for i in range(6):u=-1.9+i*.633;dort('duz',k,T(u,2.62,-1.2),T(u+.633,2.62,-1.2),T(u+.633,2.3,1.3),T(u,2.3,1.3),u4,c if i%2 else(1.,.97,.90),(0,1,0),cift=1)
    for i in range(3):
        for j in range(2):o=(.50+.28*j);f=random.choice([(.96,.52,.12),(.90,.20,.14),(.98,.80,.20),(.42,.66,.20),(.62,.16,.30)]);u,v=-1.55+i*1.05,-.75+j*.75;kutu(T,k,'duz',u,u+1.,0 if not j else .3,o,v,v+.72,(.56,.40,.24),4);kure(T,k,'duz',(u+.5,o,v+.36),(.46,.24,.32),f,7,4)
    DOLU.append((x,z,2.2));p=T(rr(-.6,.6),0,1.3);insan(float(p[0]),y,float(p[2]),a)
for s in np.arange(YR['haram']+30,SEHS-140,46.):
    for q in(1,-1):rr(0,1)<.62 and manav(float(s)+rr(-12,12),q,(0 if q>0 or not otoda(s) else IC+KG)+rr(4.6,6.4))
for s in np.arange(YR['nil']+60,YR['abbas']-100,90.):rr(0,1)<.6 and manav(float(s)+rr(-12,12),1,rr(4.6,6.))
# Nil kıyısı: taş korkuluk, palmiye, bank
for s in np.arange(YR['nil']-40,YR['abbas']-90,4.):
    if koprulu(s) or koprulu(s+4):continue
    a,b=[np.array(yanda(float(s)+o,-1,5.4)[:2]) for o in(0,4)];m=(a+b)/2
    if sokakta(*m,.4):continue
    y=float(zem(*m));T=Yer(m[0],y,m[1],math.atan2(*(b-a)));kutu(T,s+ON,'kaplama',-.2,.2,-1.2,.82,-2.02,2.02,(1.,.94,.84),12);kutu(T,s+ON,'kaplama',-.27,.27,.82,.95,-2.02,2.02,(1.08,1.02,.92),12);int(s/4)%3 or kutu(T,s+ON,'kaplama',-.3,.3,-1.2,1.22,-.3,.3,(1.05,.99,.9),12)
for i,s in enumerate(np.arange(YR['nil']-30,YR['abbas']-90,12.)):
    if koprulu(s):continue
    x,z,_a=yanda(float(s),-1,2.);palmiye(x,z,rr(7,10),18);i%3==1 and bank(float(s)+5,-1,3.9)
# Mena House ve piramitlerin kapısı: gezi otobüsleri, at arabaları
for s,q in((YR['mena']-190,1),(YR['mena']-172,1),(YR['mena']+130,1),(YR['mena']+146,1),(YR['plato']+40,-1),(YR['plato']+56,-1),(YR['plato']+72,-1),(YR['keops']-90,-1),(YR['keops']-74,-1),(YR['panorama']-190,-1),(YR['panorama']-174,-1),(YR['panorama']-158,-1),(YR['sfenks']+30,1),(YR['sfenks']+46,1),(YR['kefren']+60,1),(YR['kefren']+77,1)):x,z,a=yanda(float(s),q,4.6 if q>0 else 5.4);otobus(x,z,a,random.choice([(1.,1.,.98),(.20,.40,.62),(.84,.62,.20),(.60,.16,.14)]))
for a,b,ad,q in((YR['mena']+40,YR['plato']+90,17,1),(YR['keops']-150,YR['keops']+190,21,-1),(YR['kefren']-160,YR['kefren']+160,24,1),(YR['panorama']-260,YR['panorama']+60,13,-1),(YR['panorama']-240,YR['panorama']+40,26,1),(YR['sfenks']+50,BITIS+40,11,-1),(YR['sfenks']-60,BITIS-80,19,1)):
    for s in np.arange(a,b,ad):
        x,z,h=yanda(float(s)+rr(-3,3),q,rr(3.4,7.5));u=rr(0,1)
        if any(k==q and o-10<s<p+10 for o,p,k,_ in UCR):continue
        tezgah(x,z,h-q*1.571) if u<.46 else at_(x,z,h+rr(-.5,.5)+(0 if q>0 else math.pi),u>.72) if u<.9 else (bos(x,z,2) and deve(x,z,h+rr(-1,1),1))
    halk(a,b,q,2.6,9,.34,2.2,rr(-3,3))
def kervan(s0,q,e0,n,semer=1,aci=0.):
    h=rr(-.2,.2)+aci
    for i in range(n):
        x,z,a=yanda(s0+i*4.6,q,e0+i*math.sin(h)*2.+rr(-.4,.4))
        if bos(x,z,1.9) and float(ucw(int(kenar(x,z)[1]),q))<.1:deve(x,z,a+h,semer)
for s0,q,e0,n in((YR['plato']+230,-1,9,4),(YR['keops']+260,-1,16,6),(YR['kefren']-60,-1,14,5),(YR['kefren']+330,1,12,5),(YR['kefren']+900,-1,18,7),(YR['panorama']-500,-1,14,6),(YR['panorama']+120,1,10,5),(YR['deve']+180,-1,16,9),(YR['deve']+420,1,12,6),(YR['deve']+700,-1,20,8),(YR['deve']+1010,1,13,7),(YR['kopek']+60,-1,12,5),(YR['kopek']+420,1,10,5)):kervan(s0,q,e0,n)
for s,q,e,k in((YR['panorama']-90,-1,24,0),(YR['deve']+330,1,24,1),(YR['deve']+352,1,30,1),(YR['deve']+880,-1,22,1),(YR['deve']+902,-1,27,0),(YR['kopek']+250,1,19,1)):x,z,a=yanda(float(s),q,e);cadir(x,z,a+(1.571 if q>0 else -1.571),siyah=k)
for a,b,q in((YR['deve']+320,YR['deve']+370,1),(YR['deve']+870,YR['deve']+915,-1)):halk(a,b,q,9,20,.5,2.,rr(-3,3))
# Sfenks'in çevresinde gezenler
for i in range(90):
    a=rr(0,1);x,z=(SF+[rr(-20,34),random.choice((-1,1))*rr(26.5,30)]) if a<.6 else SF+[rr(88,120),rr(-30,40)]
    bos(float(x),float(z),.5) and insan(float(x),0,float(z),math.atan2(SF[0]+14-x,SF[1]-z)+rr(-.4,.4))
for i in range(5):# Keops'un dibinde gezenler, taşa bakanlar
    halk(YR['keops']-110,YR['keops']+130,1,3,16,.12,2.4,1.57)
def yesil():
    n=0
    for r in oku('land'):# haritadaki tek tek ağaçlar
        if r['class']=='tree':
            x,z=noktalar(r['g'],r['k'])[0];e=float(kenar(x,z)[0])
            if 3.5<e<420 and yerinde(r['k'],[(x,z)]) and bos(x,z,.6) and suic(x,z)<-1:n+=1;palmiye(float(x),float(z),rr(6.5,9.5)) if rr(0,1)<.45 else agac_('agac',x,z,rr(6,10),rr(6,10))
    for _ in range(9000):
        i=random.randrange(int((SEHS+ON)/2));s=float(SS[i]);gez=YR['gezira']-120<s<YR['nil'];nil_=YR['nil']<=s<YR['abbas'];x,z,_a=yanda(s,random.choice((-1,1)),8+rr(0,1)**1.3*(300 if gez else 200));e=float(kenar(x,z)[0]);d=float(suic(x,z))
        if e<7 or d>-3 or not bos(x,z,1.3) or not gez and not d>-40 and rr(0,1)<.72:continue
        palmiye(x,z,rr(6.5,10.5)) if rr(0,1)<.45 else agac_('agac',x,z,rr(5,10),rr(5,10),c=random.choice([(1,1,1),(1.08,1.04,.9),(.84,.92,.84)]));n+=1
        if n>3600:break
    for _ in range(700):# Mena House'un hurmalı bahçesi
        x,z,_a=yanda(rr(YR['mena']-300,YR['mena']+90),1 if rr(0,1)<.75 else -1,8+rr(0,1)*75)
        if float(kenar(x,z)[0])>6 and bos(x,z,2.4):palmiye(x,z,rr(7,11.5)) if rr(0,1)<.7 else agac_('agac',x,z,rr(6,10),rr(6,10));n+=1
    m=0
    for _ in range(3000):# çölde seyrek kuru çalı
        i=random.randrange(int((YR['plato']+ON)/2),N);x,z,_a=yanda(float(SS[i]),random.choice((-1,1)),5+rr(0,1)**1.5*110);e=float(kenar(x,z)[0])
        if e<4 or float(nz2(np.array(x/70),np.array(z/70)))<.62 or not bos(x,z,.8):continue
        agac_('cali',x,z,rr(.35,.9),rr(.9,2.),c=random.choice([(1.45,1.02,.70),(1.3,.98,.74)]),kucuk=1 if e<60 else 0);m+=1
        if m>220:break
    print('ağaç',n,'çalı',m)
yesil()
def taslar():# platonun yol kıyısına dökülmüş taşları
    for s in np.arange(YR['plato']+30,SON-10,3.2):
        for q in(-1,1):
            if rr(0,1)<.62 or any(k==q and a-6<s<b+6 for a,b,k,_ in UCR):continue
            x,z,a=yanda(float(s)+rr(-1,1),q,rr(1.5,9));g=rr(.12,.5)
            if bos(x,z,.5):kaya_(x,z,g,float(zem(x,z)))
taslar();oklar();rampa()

# ——— zemin
_cp=Polygon([LC(*q) for q in((31.1345,29.9846),(31.1366,29.9822),(31.1386,29.9796),(31.1402,29.9760),(31.1402,29.972),(31.1394,29.968),(31.142,29.960),(31.150,29.90),(31.02,29.90),(31.02,30.00),(31.112,29.9905),(31.122,29.9864))]);CGX,CGZ=np.arange(-9000,0,10.),np.arange(0,12000,10.);_c=Image.new('L',(len(CGX),len(CGZ)),0);ImageDraw.Draw(_c).polygon([((a+9000)/10,b/10) for a,b in _cp.exterior.coords],fill=1);_c=gf(np.asarray(_c).astype(float),1.5)
def colde(x,z):x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));return map_coordinates(_c,[z.ravel()/10,(x.ravel()+9000)/10],order=1,mode='constant').reshape(x.shape) # buradan sonra: kumluk mu (öteki kurucunun zemin parçaları bu adı kullanır)
GM=gf(np.asarray(gim).astype('f4')/255,1.3)
GD=24.;gx=np.arange(x0-700,x0+GW+701,GD);gz_=np.arange(z0-700,z0+GH+701,GD);GX,GZ_=np.meshgrid(gx,gz_);GY=engin(GX,GZ_);HD=math.hypot(Z.GN[0],Z.GN[2]);EL=Z.GN[1]/HD;DG=np.zeros_like(GY)
for u in np.arange(24.,220.,24.):X=(GX+Z.GN[0]/HD*u-gx[0])/GD;Q=(GZ_+Z.GN[2]/HD*u-gz_[0])/GD;DG=np.maximum(DG,np.clip((map_coordinates(GY,[Q,X],order=1,mode='nearest')-GY-u*EL-1)/6.,0,1))
susadan('daggolge','norm','serit','adimlar');dubaidan('ton','boya')
for i,q in((0,-1),(N-1,1)):t=np.array([TX[i],TZ[i]])*q;n_=np.array([-t[1],t[0]]);YOLT=YOLT.difference(Polygon([P[i]+n_*44,P[i]+t*24+n_*44,P[i]+t*24-n_*44,P[i]-n_*44]))
shapely.prepare(YOLT);dubaidan('KARO','RENK_','yakin','topla','ASF')
ASF=ASF.difference(shapely.union_all([kenarcizgi(15.,15.,a,min(a+20.,SON)) for a in np.arange(SEHS,SON-1,20.)]).buffer(1.)) # platoda yarış yolunun ikizi olan ince asfalt şeritleri kum örter
SU=topla([p for r in oku('water') if r['class'] not in('swimming_pool','river') for p in cokgen(r) if yakin(p,260)])
CIM=topla([p.simplify(.4) for r in oku('land_use') if r['class'] in('grass','park','garden','pitch','playground','flowerbed','meadow','farmland','village_green','track') for p in cokgen(r) if yakin(p,260)]).buffer(0)
_kn=box(P[:,0].min()-900,P[:,1].min()-900,P[:,0].max()+900,YR and P[:,1].max()+900);KIYI=NIL.intersection(_kn).buffer(17,quad_segs=2).simplify(1.);MB=shapely.union_all([kenarcizgi(-6.,80.,a,a+20.) for a in np.arange(YR['mena']-310,YR['mena']+90,20.)]);CIM=shapely.union_all([CIM,KIYI,MB]).difference(SU)
TASD=topla([p.simplify(.5).buffer(5,quad_segs=2) for p in BIN if float(kenar(p.centroid.x,p.centroid.y)[0])<290 and float(colde(p.centroid.x,p.centroid.y))<.5]);CIM=CIM.difference(TASD)
KATMAN=[('asf',ASF),('su',SU),('cim',CIM),('tas',TASD)];[shapely.prepare(g) for _,g in KATMAN]
dubaidan('YZ','yuzey_bas','koy','zemin','cizgiler','kiyilar','uzak','uzakyol','MX');print('zemin',zemin());cizgiler();K7=np.linspace(-1,1,7);YK=YR['kopek']+420
for tex,a,b in(('yol',-ON,SEHS),('plato',SEHS,YR['deve']+40),('izkum',YR['deve']+40,YK),('plato',YK,SON)):serit(tex,adimlar(float(a),float(b)),lambda s:K7*(float(W(s))+(.3 if tex=='yol' else .9)),lambda x,y,z,d,S:y-(0 if tex=='yol' else np.maximum(0,np.abs(d)-W(S)[:,None])*.03),(K7+1)/2,26.,(1.,1.,1.))
for a,b in OTO:serit('yol',adimlar(float(a),float(b)),lambda s:-float(W(s))-IC-KG*np.linspace(1,0,4),lambda x,y,z,d,S:y,np.linspace(0,1,4),26.,(.98,.98,.98))
KE=[.0,.12,1.2,2.4,4.2,7.2,10.8];KEO=[.0,.12,1.2,2.4,3.6,4.8,6.];kiyilar()
for s in(-ON+1.,SON-1.):
    x,y,z,tx,tz=[float(v) for v in at(s)];T=Yer(x,y,z,math.atan2(tx,tz));[kutu(T,s+ON,'beton',i*2.6-1.2,i*2.6+1.2,-.2,1.1,-.4,.4,(1.05,1.,.95) if i%2 else(1.2,.5,.4),8) for i in range(-5,6)]
dubaidan('MZ') if 'MZ' not in globals() else 0
uzak(24.,190,940,5200,480,.6);uzak(96.,860,3700,8200,1900,2.);uzak(384.,3400,99999,11000,6000,3.);uzakyol()
# ——— dokular ve paket
B_=D.B;jp=Z.jpg;J=lambda im,q=82,r=1:(jp(im,q),None,r);AL=lambda t,r=0:(jp(t[0],82),jp(t[1],80)[0],r);dubaidan('eskiden')
koyu=lambda t,k=(.80,.78,.86):(Image.fromarray((np.asarray(t[0].convert('RGB')).astype(float)*k).clip(0,255).astype('uint8')),t[1])
DOKU=dict(duz=eskiden('p1.bin',i=0),ok=eskiden('p1.bin',i=13),**{k:J(v,80) for k,v in D.cepheler().items()},yol=J(D.yol(),88),plato=J(D.plato(),86),izkum=J(D.izkum(),86),yanyol=J(B_.yanyol(),80),asf=J(D.resim(D.asfalt(512,96,1.2)),78),kum=J(D.kum(),86),toprak=J(D.toprak(),80),cim=J(D.cim(),78),tas=J(D.tas(),80),su=J(D.su(),82),beton=J(D.beton(),80),kilim=J(B_.kilim(),84),bayrak=J(D.bayrak(),90,0),yelken=J(D.yelken(),80),kumtas=J(D.kumtas(),84),isim=J(D.isim(),84),kafes=J(D.kafes(),84),levha=J(D.levhalar(),86),dal=AL(koyu(B_.dal())),hurma=AL(koyu(B_.hurma())),cit=AL(B_.cit(),1),cali=AL(SD.cali()),agac=AL(SD.agac((82,106,50),.42,.40,tohum=9)))
sis=[.835,.835,.80];gk=D.gok(Z.GN,sis);va=[]
for i,o in enumerate(H0['solids']):
    if o['k']=='koni':continue
    x,y,z,tx,tz=[float(v) for v in at(o['s'],o['d'])];va.append([i,round(x,2),round(y,2),round(z,2),round(math.atan2(tx,tz)+(rr(-.4,.4) if o['k']=='saman' else rr(0,6)),2)])
H4,b4=Z.eski(KOK+'public/v/h/p4.bin');vr_=[(np.frombuffer(b4(H4[k]['v']),'<f4'),np.frombuffer(b4(H4[k]['i']),'<u2'),b4(H4[k]['d'])) for k in('vr','vt')];CIK=os.environ.get('CIK',KOK+'public/v/h/p10.bin')
Z.paketle(CIK,DOKU,dict(ad='misir',sis=sis,sisK=.00021,sisU=.00011,uzak=14500,deniz=SUY,lamps=[],reds=[],smoke=[],varil=va,insan=yasam(),park=PARK,isik=H4.get('isik')),(jp(gk,88)[0],(2048,512)),*vr_)
dubaidan('trafik_ekle');trafik_ekle()
