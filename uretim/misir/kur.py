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
def engin(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));y=np.array(kara(x,z),float);k=colde(x,z);y=y+(nz2(x/60,z/60)-.5)*1.1*k*sm(LC(31.139,0)[0],LC(31.137,0)[0],x)
    y=y-5.5*sm(0,9,24-np.abs(z-SF[1]))*sm(0,9,52-np.abs(x-SF[0]-6)) # Sfenks kayaya oyulmuş çukurda durur
    d=suic(x,z);return np.where(d>-13,y*(1-sm(-13,9,d))+(SUY-4.5)*sm(-13,9,d),y)
UCR=H0['ucurum'];susadan('UCG','UCD_','ucd','ucw','yan')
def yukseklik(x,z):
    x,z=np.broadcast_arrays(np.asarray(x,float),np.asarray(z,float));e,i=kenar(x,z);k=sm(4,42,e);q=np.c_[x.ravel(),z.ravel()];d,j=ag.query(q,k=6);w=1/(d*d+20)**1.5;o=((YG0[j]*w).sum(1)/w.sum(1)).reshape(x.shape);su=sm(-14,4,suic(x,z))*np.where(KH[i]>1.,1,sm(4,15,e));k=np.maximum(k,su);y=(o-.25)*(1-k)+engin(x,z)*k
    q=yan(x,z,i);w=ucw(i,q)*(1-sm(60,130,e));d=Y[i]-np.minimum(ucd(i,q)*np.maximum(0,e-1),20+.03*e);return y*(1-w)+np.minimum(y,d)*w
susadan('GZ','x0','nx','nz','XX','yer');YG=np.concatenate([yukseklik(XX[a:a+60],ZZ[a:a+60]) for a in range(0,len(XX),60)]);EG,IG=kenar(XX,ZZ)
dubaidan('kentte','zem');susadan('GW','gim','gd','SX','golge_agac','golge_yapi','golge','sy');print('ızgara',nx,nz,'boy',SON+ON)
# ——— öteki yollar
GENIS={'motorway':9.,'trunk':8.,'primary':6.6,'secondary':5.6,'tertiary':4.4,'residential':3.,'living_street':2.8,'unclassified':3.2,'service':2.5};COLSINIF=tuple(GENIS)
OTO=[(5870,SEHS-420)];IC,KG=6.,14.6 # Piramitler Caddesi'nin karşı yönü: orta refüj ve yolunun eni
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
KARO_C={'dukkan':(24.,9.2),'muze':(24.,14.),'kabartma':(12.,12.),'blok':(16.,16.),'kaplama':(12.,12.),'kaya':(16.,16.),'kafes':(14.,14.),'otel':(24.,28.8),'camli':(24.,28.8),'tugla':(24.,25.6),'sivali':(24.,25.6),'gri':(24.,25.6),'hidiv':(24.,21.)}
def kose_(x,z):return 8000000+int((x+20000)//950)*90+int((z+20000)//950) # uzak şehir büyük parçalar halinde: çölden bakınca bütün Kahire görünür, çizim çağrısı az kalsın
dubaidan('prizma','sade','taban','yol_disi','cember','yaka')
say=defaultdict(int);BIN=[];EVLER=[];OZEL=[];CAMI=[]
def ozel(c,r):OZEL.append((float(c[0]),float(c[1]),r))
KULE=LL(31.22443,30.04607);OPR=LL(31.22405,30.04275);SOF=LL(31.22459,30.0389);KEO,KEF,MEN=LC(31.13421,29.97917),LC(31.13076,29.97603),LC(31.12823,29.97252)
for c,r in((KULE,40),(OPR,48),(SOF,36),(KEO,190),(KEF,175),(MEN,130),(SF,75),(SF+[62,0],58),(SF+[62,48],50),(SF+[118,-10],95)):ozel(c,r)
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
    elif e<46 and po.area>180 and rr(0,1)<.30:AFIS.append((ko,y,s))
AFIS=[]
def ev(po,h,x,z,e,mah):
    uz=e>140;s=sy(x,z);k_=dict(uz=1,kose=kose_(x,z)) if uz else {};A=po.area
    if e<140:ko=sade(po,.5,12)
    else:r=po.minimum_rotated_rectangle;ko=np.array(orient(r if r.geom_type=='Polygon' and A/r.area>.55 else po.simplify(3),1.).exterior.coords)[:-1]
    y=taban(ko);u=rr(0,1)
    if mah=='hidiv':tex='hidiv' if u<.62 else 'gri' if u<.8 else 'sivali'
    elif mah=='nil':tex='otel' if u<.30 and h>34 else 'camli' if u<.38 and h>40 else 'sivali' if u<.72 else 'gri'
    elif mah=='koy':tex='tugla' if u<.68 else 'sivali' if u<.9 else 'gri'
    else:tex='tugla' if u<(.16 if e<34 else .42) else 'sivali' if u<.72 else 'gri'
    c=np.array(random.choice(BEZ))*rr(.92,1.06);g=4.6 if e<70 and h>8 and A>50 else 0
    if g:
        prizma(ko,y-.8,y+g,'dukkan',s,(1.,1.,1.),dam=0,**k_)
        if e<30:# dükkânların üstünden dolanan ince saçak
            q=np.array(orient(Polygon(ko).buffer(.7,join_style='mitre'),1.).exterior.coords)[:-1];prizma(q,y+g-.12,y+g+.12,'duz',s,(.60,.56,.50))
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
    m=ko.mean(0);i=int(ag.query(m)[1]);d=P[i]-m;d/=np.hypot(*d);p=m+d*3.;T=Yer(p[0],y,p[1],math.atan2(d[0],d[1]));k=random.randrange(4);u,v=k%2*.5,.5-k//2*.5;b=[T(-5.2,2.2,0),T(5.2,2.2,0),T(5.2,7.4,0),T(-5.2,7.4,0)];dort('afis',s,*[T(q,r,0) for q,r in((5.2,2.2),(-5.2,2.2),(-5.2,7.4),(5.2,7.4))],[(u+.004,v+.006),(u+.496,v+.006),(u+.496,v+.494),(u+.004,v+.494)],(1.08,1.08,1.08),T.yon(0,0,1));dort('duz',s,*[q+T.yon(0,0,-.08) for q in b],u4,(.4,.4,.4),T.yon(0,0,-1));[cubuk('duz',s,T(q,0,-1.2),T(q,6.,-.1),.09,(.42,.42,.42)) for q in(-4.4,0,4.4)]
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
def piramit(c,b,H,kes,no,kap=None,basa=12,renk=(1.,1.,1.),alt=None):
    """b yarı taban, H ilk yüksekliği, kes bugün kalan yüksekliği. Uzaktan yüzey dokulu düzlem, yola yakın yüzde alt sıralar tek tek basamak"""
    y0=float(np.max([engin(c[0]+i*b,c[1]+j*b) for i in(-1,0,1) for j in(-1,0,1)]))-1.5;alt=y0-12 if alt is None else alt;s=sy(*c);K=dict(uz=1,kose=6100000+no);R_=np.array(renk)
    nr=max(4,round(kes/8.5));nc=max(6,round(2*b/11));yk=np.linspace(0,kes,nr+1)
    for f in range(4):
        a=f*math.pi/2;n=np.array([math.sin(a),math.cos(a)]);t=np.array([n[1],-n[0]]);V=np.zeros((nr+1,nc+1,3));U=np.zeros((nr+1,nc+1,2));C=np.zeros((nr+1,nc+1,3));w=[]
        for j,h in enumerate(yk):
            r=b*(1-h/H);u=np.linspace(-1,1,nc+1)*r;o=(nz2(u/9+f*31+no,np.full(nc+1,h/9+no*7))-.5)*1.5*(1 if 0<j<nr else .5);o[0]=o[-1]=0;p=c+n*(r+o)[:,None]+t*u[:,None];V[j]=np.c_[p[:,0],np.full(nc+1,y0+h)+(nz2(u/7+3,np.full(nc+1,f*9.+no))-.5)*(3. if j==nr else 0),p[:,1]];U[j]=np.c_[u/16,np.full(nc+1,h/16)];l=.90+.22*nz2(u/33+f*5+no,np.full(nc+1,h/21))+.10*nz2(u/7,np.full(nc+1,h/6+f));l*=1-.13*sm(.62,.9,nz2(u/5+f,np.full(nc+1,h/60)));C[j]=isik([n[0]*H,b,n[1]*H])*l[:,None]*R_
        for j in range(nr):
            for i in range(nc):
                h=(yk[j]+yk[j+1])/2;o=j*(nc+1)+i;w.append((o,o+1,o+nc+2,o+nc+1,kap and h>H*(kap+.05*math.sin(i*1.9+f)+.03*math.sin(i*.7))))
        for q in(0,1):
            I=[v for A,B,C_,D_,k in w if bool(k)==bool(q) for v in(A,B,C_,A,C_,D_)]
            if not I:continue
            v=V.reshape(-1,3).copy();cc=C.reshape(-1,3)
            if q:v[:,0]+=n[0]*1.5;v[:,2]+=n[1]*1.5;v[:,1]+=.6;cc=cc*1.12
            p0=v[I[0]];g=np.cross(v[I[1]]-p0,v[I[2]]-p0);I=np.array(I).reshape(-1,3);I=I if g@np.array([n[0],.3,n[1]])>0 else I[:,::-1];k_=np.unique(I);m=np.zeros(len(v),int);m[k_]=np.arange(len(k_));ekle('kaplama' if q else 'blok',s,v[k_],U.reshape(-1,2)[k_],cc[k_],m[I],**K)
        A,B=c+n*(b+.2)-t*b,c+n*(b+.2)+t*b;dort('blok',s,(A[0],alt,A[1]),(B[0],alt,B[1]),(B[0],y0+.3,B[1]),(A[0],y0+.3,A[1]),[(0,0),(2*b/16,0),(2*b/16,(y0-alt)/16),(0,(y0-alt)/16)],R_*.95,(n[0],0,n[1]),**K)
        if basa:# yakındaki gerçek basamaklar
            for j in range(-3,basa):
                h=j*1.2;r=b*(1-max(h,0)/H)+(0 if j>=0 else -j*.9);x_=-r
                while x_<r:
                    L=min(rr(4.5,11),r-x_+.01);p=c+n*r+t*(x_+L/2);e=float(kenar(*p)[0])
                    if 1.5<e<170 and rr(0,1)>.05 and min(float(kenar(*(c+n*(r+1.1)+t*u))[0]) for u in(x_,x_+L))>1.6:
                        z1=r+.75+rr(-.28,.34);h1=h+1.2+rr(-.10,.12);z2=r-1.4;s_=sy(*p);l=rr(.90,1.16)*R_*isik([n[0]*H,b,n[1]*H])/isik([n[0],0,n[1]]);ku=random.randrange(14)/14;q=lambda u,z,yy:(c[0]+n[0]*z+t[0]*u,y0+yy,c[1]+n[1]*z+t[1]*u);k=dict(kucuk=1) if j>7 else {}
                        dort('blok',s_,q(x_,z1,h-.05),q(x_+L,z1,h-.05),q(x_+L,z1,h1),q(x_,z1,h1),[(x_/16,ku),((x_+L)/16,ku),((x_+L)/16,ku+1.2/16),(x_/16,ku+1.2/16)],l,(n[0],0,n[1]),**k);dort('kaplama',s_,q(x_,z1,h1),q(x_+L,z1,h1),q(x_+L,z2,h1),q(x_,z2,h1),[(x_/12,0),((x_+L)/12,0),((x_+L)/12,.17),(x_/12,.17)],rr(.80,1.02)*R_*np.array((.96,.90,.78)),(0,1,0),**k)
                        if L>4:[dort('blok',s_,q(u,z2,h),q(u,z1,h),q(u,z1,h1),q(u,z2,h1),[(0,ku),(.12,ku),(.12,ku+.07),(0,ku+.07)],l*.8,(t[0]*g_,0,t[1]*g_),cift=1,**k) for u,g_ in((x_,-1),(x_+L,1)) if j<4]
                    x_+=L
    for u in range(int(-b),int(b),7):# dökülmüş taşlar
        for f in range(4):
            if rr(0,1)<.45:continue
            a=f*math.pi/2;n=np.array([math.sin(a),math.cos(a)]);t=np.array([n[1],-n[0]]);p=c+n*(b+rr(2,11))+t*(u+rr(-3,3));e=float(kenar(*p)[0])
            if 2.5<e<150:g=rr(.4,1.3);kaya_(*p,g,float(yer(*p)))
    DOLU.extend((float(c[0]+i),float(c[1]+j),13.) for i in np.arange(-b+8,b-7,15) for j in np.arange(-b+8,b-7,15));q=[(c[0]+i*b,c[1]+j*b) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))];gd.polygon([(a-x0,d-z0) for a,d in MultiPoint(q+[(c[0]+SX*kes,c[1]+SZ*kes)]).convex_hull.exterior.coords],fill=255);return y0
KY=piramit(KEO,115.2,146.6,138.8,1);piramit(KEF,107.6,143.5,136.4,2,kap=.77);piramit(MEN,51.8,65.5,61.,3,renk=(1.,.95,.90))
for i,(c,b,h,k) in enumerate(((LC(31.1361,29.9794),24,30,17),(LC(31.1361,29.97885),24,30,20),(LC(31.1361,29.9783),23,29.5,28),(LC(31.12874,29.97145),22,28.4,28.3),(LC(31.12812,29.97143),15.8,21,16),(LC(31.12758,29.97143),15.8,21,14))):
    if float(kenar(*c)[0])>b*1.45:piramit(c,b,h,k,4+i,basa=6)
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
    """Büyük Sfenks: 73 m gövde, 20 m yükseklik, yüzü doğuya. Katman katman aşınmış gövde, onarılmış pençeler, çizgili nemes, kırık burun"""
    y=float(engin(*c))-.2;T=Yer(c[0],y,c[1],math.pi/2);s=sy(*c);K=dict(uz=1,kose=6100020);kat=lambda yy,z:1+.035*math.sin(yy*5.2+math.sin(z*.3)*1.2)+.025*math.sin(yy*2.3+1)+.03*(float(nz2(np.array(z/3.),np.array(yy/1.1)))-.5);uv=lambda x,yy,z:(z/16+abs(x)*.02,yy/16);ta=lambda x,yy,z:np.array((1.02,.96,.86))*(.90+.12*math.sin(yy*3.1+math.sin(z*.2))+.05*math.sin(z*1.3))
    def kesit(z,w,h,p=.62,x0_=0,n=26):return[(x0_+w*np.sign(math.cos(a))*abs(math.cos(a))**p*(kat(h*math.sin(a),z) if h>5 else 1),-1.5+(h+1.5)*abs(math.sin(a))**p,z) for a in np.linspace(0,math.pi,n)]
    Zg=[(-37.4,3.,3.),(-36.6,6.8,7.4),(-35,8.4,9.4),(-31.5,9.4,10.9),(-27,9.2,11.3),(-23,7.7,11.),(-18,6.4,10.8),(-11,6.1,11.),(-4,6.2,11.4),(3,6.7,12.),(8,7.3,12.7),(11.6,7.2,12.9),(14.2,6.4,12.),(15.6,5.2,9.6),(16.2,3.4,6.),(16.4,1.,2.)];z_=np.linspace(-37.4,16.4,46);w_=np.interp(z_,[q[0] for q in Zg],[q[1] for q in Zg]);h_=np.interp(z_,[q[0] for q in Zg],[q[2] for q in Zg]);dizi(T,s,'kaya',[kesit(z,w,h) for z,w,h in zip(z_,w_,h_)],uv,ta,**K)
    for q in(-1,1):
        kure(T,s,'duz',(q*7.4,2.6,-27.5),(3.6,6.4,8.6),(.79,.66,.47),16,10,**K) # arka but
        for x0_,Q in((q*9.6,[(-33,1.6,2.),(-31,2.4,3.),(-24,2.5,3.2),(-17,2.4,2.9),(-15,2.,2.3),(-14.3,.9,.9)]),(q*5.9,[(5,2.3,7.4),(9,2.7,7.2),(13,2.8,6.2),(17,2.7,4.9),(22,2.6,4.),(29,2.6,3.5),(33.5,2.8,3.4),(35.4,2.5,2.9),(36.4,1.5,1.7),(36.7,.4,.5)])):dizi(T,s,'kaplama',[kesit(z,w,h,.42,x0_,16) for z,w,h in Q],lambda x,yy,z:(z/12,(yy+abs(x-x0_)*.8)/12),(1.02,.95,.84),**K)
        for k in(-1,0,1):cubuk('duz',s,T(q*5.9+k*1.05,1.9,36.3),T(q*5.9+k*1.05,2.95,34.2),.10,(.52,.42,.30),**K)
    kutu(T,s,'kaplama',-3.2,3.2,-1,.6,17,30,(1.,.94,.84),12,**K);kutu(T,s,'kabartma',-1.1,1.1,0,3.7,17.6,18.3,(.92,.74,.62),12,**K) # Rüya Steli
    cz=11.;hal=lambda yy,w,f,b,n=34:[(w*np.sign(math.cos(a))*abs(math.cos(a))**.72,yy,cz+(f if math.sin(a)>0 else b)*np.sign(math.sin(a))*abs(math.sin(a))**.72) for a in np.linspace(0,2*math.pi,n)]
    H_=[(10.2,5.9,4.,5.6),(11.4,5.6,3.6,5.3),(12.6,5.35,2.5,5.1),(13.8,5.3,1.9,5.),(15.,5.15,1.7,4.9),(16.2,4.8,1.8,4.8),(17.3,4.35,2.1,4.7),(18.3,3.85,2.4,4.4),(19.1,3.2,2.3,3.8),(19.7,2.4,1.8,2.9),(20.1,1.3,1.,1.7),(20.25,.1,.1,.1)]
    nem=lambda x,yy,z:np.array((1.,.93,.80))*(.93+.13*math.sin(yy*7.5)*(1 if yy<17.6 else .15)) # başörtüsünün silinmiş çizgileri
    yy_=np.linspace(10.2,20.25,40);dizi(T,s,'duz',[hal(a,*(float(np.interp(a,[h[0] for h in H_],[h[k] for h in H_])) for k in(1,2,3))) for a in yy_],lambda x,yy,z:(.5,.5),lambda *p:nem(*p)*np.array((.86,.74,.55)),**K)
    kure(T,s,'duz',(0,11.2,cz+1.7),(3.1,3.4,3.0),(.78,.66,.48),14,8,**K) # boyun
    g=lambda x,yy,a,b,sx,s_:math.exp(-((x-a)/sx)**2-((yy-b)/s_)**2);X=np.linspace(-1,1,37);V=[];R=[]
    def yuz(x,yy):
        d=2.9*math.sqrt(max(0.,1-(x/2.85)**2*.86-((yy-15.5)/3.95)**2*.62));a=abs(x);d+=-.62*g(a,yy,1.12,16.55,.72,.42)+.30*g(a,yy,1.12,16.52,.46,.22)+.30*g(a,yy,1.15,17.35,1.0,.24)+.42*g(x,yy,0,16.2,.34,.95)+.22*g(x,yy,0,15.15,.62,.42)-.25*g(x,yy,.1,15.35,.22,.35)+.26*g(a,yy,1.55,14.9,.7,.8)+.34*g(x,yy,0,14.05,1.05,.17)+.30*g(x,yy,0,13.6,.85,.17)-.24*g(x,yy,0,13.83,1.15,.075)+.34*g(x,yy,0,12.75,.8,.42);return d
    def yren(x,yy,z):a=abs(x);return np.array((.86,.72,.52))*(1.06-.42*g(a,yy,1.12,16.55,.60,.26)+.16*g(a,yy,1.12,16.52,.34,.13)-.34*g(a,yy,1.15,17.02,.85,.09)-.42*g(x,yy,0,13.83,1.0,.07)-.26*g(x,yy,0,14.72,.55,.14)-.20*g(x,yy,.1,15.35,.4,.4)-.12*g(a,yy,2.3,14.6,.5,1.2)+.05*math.sin(yy*9))
    L=[]
    for yy in np.linspace(12.1,18.5,45):hw=2.62*math.sqrt(max(.02,1-((yy-15.7)/4.6)**2*.8));L.append([(x*hw,yy,cz+1.35+yuz(x*hw,yy)*(1-abs(x)**7*.6)) for x in X])
    dizi(T,s,'duz',L,lambda x,yy,z:(.5,.5),yren,**K)
    for q in(-1,1):kure(T,s,'duz',(q*2.95,15.9,cz+2.05),(.42,1.05,.55),(.80,.67,.48),8,6,**K);kure(T,s,'duz',(q*3.0,15.9,cz+2.4),(.2,.6,.25),(.5,.40,.28),6,4,**K)
    al=[(math.sin(a)*3.35,17.95+.25*math.cos(a),cz+math.cos(a)*3.1+.9) for a in np.linspace(-1.35,1.35,15)]
    for a,b in zip(al,al[1:]):dort('duz',s,T(*a),T(*b),T(b[0],b[1]+.75,b[2]-.05),T(a[0],a[1]+.75,a[2]-.05),u4,(.90,.78,.58),T.yon(a[0]+b[0],0,a[2]+b[2]-2*cz),cift=1,**K)
    kutu(T,s,'duz',-.18,.18,18.2,19.2,cz+3.7,cz+4.1,(.80,.68,.48),4,**K) # kobra
    golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-8,-36),(8,-36),(7,16),(-7,16))],11);golge_yapi([tuple(T(a,0,b)[[0,2]]) for a,b in((-4,7),(4,7),(4,15),(-4,15))],19);DOLU.extend((float(p[0]),float(p[2]),10.) for p in(T(0,0,z) for z in range(-32,37,8)))
    # çukurun kaya duvarı
    for A,B in(((-24,-46),(-24,30)),((24,-46),(24,30)),((-24,-46),(24,-46))):
        A,B=np.array(A,float),np.array(B,float);n=16
        for i in range(n):p,q=A+(B-A)*i/n,A+(B-A)*(i+1)/n;dort('kaya',s,T(p[0],-1,p[1]),T(q[0],-1,q[1]),T(q[0]*1.04,5.6+.5*math.sin(i*1.3+1.3),q[1]*1.02),T(p[0]*1.04,5.6+.5*math.sin(i*1.3),p[1]*1.02),[(i*.3,0),(i*.3+.3,0),(i*.3+.3,.42),(i*.3,.42)],(1.02,.96,.88),T.yon(*(-(p+q)/2*np.array([1,0]) if A[0]==B[0] else(0,1)),0) if 0 else T.yon(-(p[0]+q[0])/2,0,-(p[1]+q[1])/2 if A[0]!=B[0] else 0),cift=1,**K)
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
tapinak(SF+[64,0],22,20,3.6,'blok',0);tapinak(SF+[64,50],22,22,7.5,'kaplama',1);tapinak(KEF+[142,4],20,14,5,'blok',2)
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
dubaidan('palmiye','agac_','direk','taksaray','tabela','kapi','celik','halk','sira','bank','semsiye','bayrakd','deve','cadir','oklar','rampa');susadan('INSAN','PARK','insan','araba','yasam')
kapi(0,.25,(.10,.12,.18));kapi(BITIS,.25,(.44,.07,.10),.5)
for s,L in((190,(0,1)),(YR['gezira']+160,(2,3)),(YR['nil']+420,(2,3)),(YR['abbas']-420,(3,4)),(YR['haram']+150,(4,5)),(7300,(4,5)),(8900,(5,5))):taksaray(float(s),L)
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
for a,b,q,pa,yy,ag_ in((-200,YR['kopru']-150,1,.45,.42,0),(-200,YR['kopru']-150,-1,.4,.36,0),(YR['gezira']+40,YR['nil']-580,1,.35,.14,.9),(YR['gezira']+40,YR['nil']-580,-1,.3,.14,.9),(YR['nil']+30,YR['abbas']-60,1,.55,.20,.8),(YR['nil']+30,YR['abbas']-60,-1,.0,.26,0),(YR['haram']-60,SEHS-60,1,.62,.44,.28),(YR['haram']-60,OTO[0][0],-1,.55,.4,.3),(OTO[0][1],SEHS-60,-1,.55,.4,.3)):
    s=float(a)
    while s<b:
        x,z,h=yanda(s,q,4.7)
        if rr(0,1)<pa and not koprulu(s) and bos(x,z,2.2):araba(x,z,h+(0 if q>0 else math.pi)+rr(-.04,.04));s+=rr(5.4,7.4)
        s+=rr(3,12)
    for s in np.arange(a,b,11.):
        x,z,h=yanda(float(s)+rr(-2,2),q,1.9)
        if rr(0,1)<ag_ and not koprulu(s) and bos(x,z,.6):u=rr(5.5,8.5);agac_('agac',x,z,u,u*rr(.9,1.15),c=random.choice([(1,1,1),(1.08,1.04,.9),(.86,.92,.86)]));golge_agac(x,z,u,u*.42);DOLU.append((x,z,.6))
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
for a,b,q in((140,330,1),(5800,5960,1),(6300,6430,1),(6900,7060,1),(7500,7640,1),(8200,8330,1),(8800,8960,1),(9300,9440,1),(YR['nil']+500,YR['nil']+660,-1),(YR['nil']+1500,YR['nil']+1640,-1)):# kaldırım kahveleri
    for s in np.arange(a,b,4.8):x,z,_a=yanda(float(s)+rr(-.4,.4),q,rr(5.6,7.6));float(suic(x,z))<-5 and semsiye(x,z,random.choice([(.74,.18,.15),(.16,.40,.30),(.94,.88,.74),(.18,.32,.56)]))
    halk(a,b,q,4.5,9,.4,1.8,rr(-3,3))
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
for s,q in((YR['mena']-190,1),(YR['mena']-172,1),(YR['mena']+130,1),(YR['mena']+146,1),(YR['plato']+40,-1),(YR['plato']+56,-1),(YR['plato']+72,-1),(YR['keops']-90,-1),(YR['keops']-74,-1),(YR['panorama']-190,-1),(YR['panorama']-174,-1),(YR['panorama']-158,-1),(YR['sfenks']+30,-1),(YR['sfenks']+46,-1),(YR['kefren']+60,1),(YR['kefren']+77,1)):x,z,a=yanda(float(s),q,4.6 if q>0 else 5.4);otobus(x,z,a,random.choice([(1.,1.,.98),(.20,.40,.62),(.84,.62,.20),(.60,.16,.14)]))
for a,b,ad,q in((YR['mena']+40,YR['plato']+90,17,1),(YR['keops']-150,YR['keops']+190,21,-1),(YR['kefren']-160,YR['kefren']+160,24,1),(YR['panorama']-260,YR['panorama']+60,13,-1),(YR['panorama']-240,YR['panorama']+40,26,1),(YR['sfenks']-80,BITIS+40,17,-1),(YR['sfenks']-60,BITIS-80,19,1)):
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
DOKU=dict(duz=eskiden('p1.bin',i=0),ok=eskiden('p1.bin',i=13),**{k:J(v,80) for k,v in D.cepheler().items()},yol=J(D.yol(),88),plato=J(D.plato(),86),izkum=J(D.izkum(),86),yanyol=J(B_.yanyol(),80),asf=J(D.resim(D.asfalt(512,96,1.2)),78),kum=J(D.kum(),86),toprak=J(D.toprak(),80),cim=J(D.cim(),78),tas=J(D.tas(),80),su=J(D.su(),82),beton=J(D.beton(),80),kilim=J(B_.kilim(),84),bayrak=J(D.bayrak(),90,0),yelken=J(D.yelken(),80),kafes=J(D.kafes(),84),levha=J(D.levhalar(),86),dal=AL(koyu(B_.dal())),hurma=AL(koyu(B_.hurma())),cit=AL(B_.cit(),1),cali=AL(SD.cali()),agac=AL(SD.agac((82,106,50),.42,.40,tohum=9)))
sis=[.835,.835,.80];gk=D.gok(Z.GN,sis);va=[]
for i,o in enumerate(H0['solids']):
    if o['k']=='koni':continue
    x,y,z,tx,tz=[float(v) for v in at(o['s'],o['d'])];va.append([i,round(x,2),round(y,2),round(z,2),round(math.atan2(tx,tz)+(rr(-.4,.4) if o['k']=='saman' else rr(0,6)),2)])
H4,b4=Z.eski(KOK+'public/v/h/p4.bin');vr_=[(np.frombuffer(b4(H4[k]['v']),'<f4'),np.frombuffer(b4(H4[k]['i']),'<u2'),b4(H4[k]['d'])) for k in('vr','vt')];CIK=os.environ.get('CIK',KOK+'public/v/h/p10.bin')
Z.paketle(CIK,DOKU,dict(ad='misir',sis=sis,sisK=.00021,sisU=.00011,uzak=14500,deniz=SUY,lamps=[],reds=[],smoke=[],varil=va,insan=yasam(),park=PARK,isik=H4.get('isik')),(jp(gk,88)[0],(2048,512)),*vr_)
dubaidan('trafik_ekle');trafik_ekle()
