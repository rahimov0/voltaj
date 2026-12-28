# Kapadokya pistinin orta çizgisi: Zelve yolundan Paşabağ peribacalarına, Çavuşin ve Göreme sokaklarından Uçhisar Kalesi'nin altına (OpenStreetMap, Overture segment.json).
# Boş bir klasörde: KUTU=34.76,38.59,34.92,38.71 ile ../baku/1_veri.py segment|building|water|land|land_use|infrastructure ve ../baku/2_yukseklik.py, sonra python3 hat.py → hat.npz, src/kapadokya.js
import json,math,os,sys,heapq,random,importlib.util as iu,numpy as np
from scipy.ndimage import gaussian_filter1d as gf
BU=os.path.dirname(os.path.realpath(__file__));S_=iu.module_from_spec(sp:=iu.spec_from_file_location('susahat',os.path.join(BU,'..','susa','hat.py')));sp.loader.exec_module(S_)
O=S_.O=(34.835,38.655);KX=S_.KX=111320*math.cos(math.radians(O[1]));KY=S_.KY;KOT=1000
xy,dem,esit,egri,zarf=S_.xy,S_.dem,S_.esit,S_.egri,S_.zarf
# güzergâhın düğümleri: aralarını gerçek yollar üzerinden en kısa yol doldurur. None: iki ucu haritada bağlı değil, düz bağlanır
DUGUM=[(2300,-2300),(2015,-2530),None,(1978,-2492),(1700,-2590),(1522,-2636),None,(1440,-2660),(1000,-2710),(450,-2925),(350,-2300),(365,-2060),(440,-1800),(530,-1590),(605,-1480),(622,-1350),(545,-1150),(538,-1000),(538,-810),(640,-600),(830,-220),(960,-60),(950,20),(860,130),(700,-30),(490,140),(560,250),(500,325),(730,470),(800,660),(520,955),(330,920),(150,825),(-160,1020),(-400,1270),(-515,1300),(-500,1380),(-585,1500),(-690,1430),(-760,1330),(-850,1290),(-950,1120),(-900,965),(-1080,875),(-1350,990),(-1500,1390),(-1900,2070),(-2160,2290),(-2190,2400),(-2300,2520),(-2480,2425),(-2410,2600),(-2440,2700),(-2560,2870),(-2640,2985)]
SINIF={**S_.SINIF,'track':1.5,'path':3,'footway':4}
def ham():
    P={};G={};nd=lambda p:(round(p[0]*1e6),round(p[1]*1e6))
    for s in json.load(open('segment.json')):
        if s['subtype']!='road' or s['class'] not in SINIF:continue
        c=s['g']['coordinates']
        for a,b in zip(c,c[1:]):
            A,B=nd(a),nd(b);P[A],P[B]=xy(a),xy(b);L=math.dist(P[A],P[B])*SINIF[s['class']];G.setdefault(A,[]).append((B,L));G.setdefault(B,[]).append((A,L))
    ks=list(P);V=np.array([P[k] for k in ks]);T=[];once=None
    for w in DUGUM:
        if w is None:once=None;continue
        b=ks[int(((V-w)**2).sum(1).argmin())]
        if once is None:T.append(P[b]);once=b;continue
        D={once:0};Q=[(0,once)];R={}
        while Q:
            d,u=heapq.heappop(Q)
            if u==b:break
            if d>D[u]:continue
            for v,l in G[u]:
                if d+l<D.get(v,1e18):D[v]=d+l;R[v]=u;heapq.heappush(Q,(d+l,v))
        o=[b]
        while o[-1]!=once:o.append(R[o[-1]])
        d=sum(math.dist(P[i],P[j]) for i,j in zip(o,o[1:]));k=math.dist(P[b],P[once])
        if d>k*1.5+60:print('dolambaç',w,round(d),round(k))
        T+=[P[k] for k in o[::-1]][1:];once=b
    i=1
    while i<len(T)-1:# düğüm yan yola düştüyse gidip dönülen kısım atılır
        if math.dist(T[i-1],T[i+1])<.5:del T[i:i+2];i=max(1,i-1)
        else:i+=1
    return np.array(T)
BAS=float(os.environ.get('BAS','330'))
def enaz(P):# en dar viraj: yolda 23, kasabalarda 16 m
    o=np.full(len(P),23.)
    for a,b,r in((( 365,-2060),(545,-1150),18),((-400,1270),(-900,965),16),((-2300,2520),(-2640,2985),17)):o[bul(P,a):bul(P,b)]=r
    return gf(o,20,mode='nearest')
bul=lambda P,q:int(np.hypot(P[:,0]-q[0],P[:,1]-q[1]).argmin())
def hat():
    T=ham();P=esit(gf(esit(T,2),3,axis=0,mode='nearest'),2)
    for _ in range(900):
        k=abs(egri(P));en=enaz(P);m=np.clip(gf((k*en>1).astype(float),7)*4,0,1)[:,None]
        if (k*en).max()<=1:break
        P=esit(P*(1-m)+gf(P,4,axis=0,mode='nearest')*m,2)
    return P
def yol():P=hat();e=np.full(len(P),.115);return P,gf(zarf(gf(dem(P[:,0],P[:,1]),16,mode='nearest'),e,e),9,mode='nearest')
ILK=(1700,-2590) # başlangıç çizgisi: Paşabağ'ın önü
def yerler(P,b):# yolun bölümleri: haritadaki yerlerin yol metresi
    s=lambda q:int(bul(P,q)*2-b)
    return dict(bag=s((1440,-2660)),cavusin=s((365,-2040)),toprak=s((545,-1120)),asfalt=s((-150,1010)),goreme=s((-330,1255)),cikis=s((-905,985)),uchisar=s((-2300,2520)),kale=s((-2440,2700)))
def genis(Y,son):
    return[(-400,9.4),(300,9.4),(Y['bag'],8.8),(Y['cavusin']-60,8.4),(Y['cavusin']+40,7.6),(Y['toprak']-40,7.4),(Y['toprak']+60,8.6),(Y['asfalt']-60,8.6),(Y['asfalt']+60,8.6),(Y['goreme'],7.8),(Y['cikis']-30,7.4),(Y['cikis']+80,8.8),(Y['uchisar']-60,8.8),(Y['uchisar']+60,7.8),(son-120,8.4),(son,9.6),(20000,9.6)]
def kayalar():# haritadaki çıplak tüf alanları: vadilerin yivli yamaçları
    import shapely;from shapely.geometry import Polygon;o=[]
    for r in json.load(open('land.json')):
        if r['subtype']=='rock' and 'Polygon' in r['g']['type']:o+=[Polygon([xy(p) for p in q[0]]).buffer(0) for q in(r['g']['coordinates'] if r['g']['type']=='MultiPolygon' else[r['g']['coordinates']])]
    o=shapely.union_all(o);shapely.prepare(o);return o
def ucurumlar(s,k,y,P,Y,son):
    """yolun yanında yerin gerçekten kaçtığı, keskin virajın dışına denk gelmeyen parçalar: orada bariyer yok"""
    n=np.c_[-np.gradient(P[:,1]),np.gradient(P[:,0])];n/=np.hypot(*n.T)[:,None];o=[];import shapely;KY_=kayalar();kent=((s>Y['cavusin']-60)&(s<Y['toprak']+30))|((s>Y['goreme']-60)&(s<Y['cikis']+40))|(s>Y['uchisar']+260)
    for q in(-1,1):
        f=lambda e:dem(P[:,0]+n[:,0]*q*e,P[:,1]+n[:,1]*q*e)-y
        ic=lambda e:shapely.contains_xy(KY_,P[:,0]+n[:,0]*q*e,P[:,1]+n[:,1]*q*e);t=((f(34.)<-4.2)|(ic(30.)&ic(44.)&(f(60.)<1)))&(s>170)&(s<son-25)&~kent&(gf((k*-q>1/42).astype(float),6)<.12);i=0;en=230
        while i<len(t):
            if not t[i]:i+=1;continue
            j=i
            while j+1<len(t) and t[j+1]:j+=1
            a,b=float(s[i])+10,float(s[j])-10
            while b-a>=64:
                u=b if b-a<=en+90 else a+en;m=(s>=a)&(s<=u);d=float(f(90.)[m].mean());o.append([int(a),int(u),q,round(float(np.clip(-d/16,1.4,2.3)),1)]);a=u+74
            i=j+1
    return sorted(o)
def duzen(s,k,uc,Y,son_,GEN):
    """engeller, bozuk zemin, tümsekler, rampalar: yolun gerçek kıvrımına göre yerleşir. Aynı veri aynı pisti verir"""
    r=random.Random(50);K=lambda a:float(k[int(round((a+BAS)/2))]);duz=lambda a,b,e:all(abs(K(q))<e for q in np.arange(a,b,4));W=lambda a:float(np.interp(a,*zip(*GEN)));top=lambda a:Y['toprak']-10<a<Y['asfalt']+10
    KN=[(Y['cavusin']-40,Y['toprak']-20),(Y['goreme']-40,Y['cikis']+20),(Y['uchisar']-20,son_+400)];sehir=lambda a:any(b<a<c for b,c in KN);acik=lambda a,b:[u for u in uc if u[0]-10<b and u[1]+10>a]
    dolu=[];bos=lambda a,b:all(b<c or a>d for c,d in dolu);ramps=[];kab=[];eng=[];kas=[];sol=[];hz=[];son=60
    for a in range(330,son_-300,10):# rampa: önü ve ardı düz, ardında uçurum olmayan yerlerde
        if a-son>(560 if top(a) else 760) and not sehir(a) and not sehir(a+110) and duz(a-26,a+100,1/110) and not acik(a+12,a+95):ramps.append(dict(s=a,l=17,d=[-3.4,3.4,0][len(ramps)%3],w=4,h=2.1));dolu.append((a-34,a+118));son=a
    son=60
    for a in range(180,son_-160,10):# tepecik: toprak yolda sık, asfaltta seyrek
        if a-son>(230 if top(a) else 520) and not sehir(a) and duz(a-10,a+70,1/62) and bos(a-14,a+74):
            m=2+len(kab)%2;kab+=[[a+10+j*24,22,round((.62 if top(a) else .46)+.14*r.random(),2)] for j in range(m)];dolu.append((a-6,a+m*24+16));son=a
    son=100
    for b,c in KN:
        for a in range(b+80,min(c-60,son_-160),10):# kasabada kasis
            if a-son>300 and duz(a-8,a+10,1/40):kas.append([a,.1]);dolu.append((a-14,a+14));son=a
    son=100
    for a in range(160,son_-120,10):# bozuk zemin
        if a-son>(240 if top(a) else 430) and bos(a,a+50) and duz(a,a+50,1/45):y_=1 if len(eng)%2 else -1;eng.append([a,a+42,.08 if top(a) else .05,*((.5,11) if y_>0 else(-11,-.5))]);dolu.append((a-6,a+56));son=a
    son=60;i=0
    for a in range(140,son_-80,6):# kaya, saman, koni, su, kum; yolu hiçbir zaman kapatmaz
        if a-son>118 and bos(a-8,a+22) and duz(a-20,a+20,1/55):
            w=W(a);t=i%6;yan=1 if (i//2)%2 else -1;c=sehir(a);son=a;i+=1
            if t in(0,3):
                if c:sol+=[dict(k='koni',s=a+j*2,d=round(yan*w*(.72-j*.2),1)) for j in range(3)]
                elif t==0 or not top(a):sol.append(dict(k='saman',s=a,d=round(yan*w*r.uniform(.3,.7),1)))
                else:sol+=[dict(k='tas',s=a+j*4,d=round(yan*w*(.66-j*.14),1)) for j in range(2)]
            elif t==4 and top(a):sol+=[dict(k='tas',s=a+j*5,d=round(yan*w*(.6-j*.16),1)) for j in range(2)]
            elif t in(1,4):hz.append(dict(k='su',s=a+4,d=round(yan*w*.45,1),r=3.5))
            elif t in(2,5):hz.append(dict(k='kum',s=a+4,d=round(yan*w*.5,1),r=3.6))
    rows=[];a=150
    while a<son_-80:
        if not any(x-6<a<x+42 for x in(q['s'] for q in ramps)) and not any(abs(a-o['s'])<9 for o in sol):rows.append(a);a+=225
        else:a+=6
    return dict(ramps=ramps,kabart=kab,engebe=eng,kasis=kas,solids=sol,hazards=hz,rows=rows)
def donus(P):# bitişten başlangıca dönen kapalı hat: yalnız hesap içindir, çizilmez
    a,b=P[-1],P[0];G=np.array([list(q) for q in[a,a+(P[-1]-P[-8])*12,(-3300,2600),(-3300,-3600),(2600,-3600),b+(P[0]-P[8])*8.,b]],float);return esit(gf(esit(G,2),40,axis=0,mode='nearest'),2)
if __name__=='__main__':
    P,y=yol();b=bul(P,ILK)*2.;s=np.arange(len(P))*2-b;son=int(s[-1]-310);k=egri(P);a,e=int((b-BAS)//2),len(P);P,y,s,k=P[a:e],y[a:e],s[a:e],k[a:e];BAS=float(-s[0]);yer=dem(P[:,0],P[:,1]);Y=yerler(P,BAS);GEN=genis(Y,son)
    print('boy',s[-1],'bitiş',son,Y,'en dar',1/abs(k).max(),'eğim',np.diff(y).min()/2,np.diff(y).max()/2,'yerden fark',abs(y-yer).max(),int(s[abs(y-yer).argmax()]))
    U=ucurumlar(s,k,y,P,Y,son);print('uçurum',U,sum(q[1]-q[0] for q in U));D=duzen(s,k,U,Y,son,GEN);print({q:len(v) for q,v in D.items()},'viraj',sum(1 for i in range(1,len(k)) if abs(k[i])>1/60>=abs(k[i-1]) and 0<s[i]<son),[r['s'] for r in D['ramps']])
    # yol kendi üstüne biniyor mu
    from scipy.spatial import cKDTree
    t=cKDTree(P);print('kendine en yakın',min((round(float(np.hypot(*(P[i]-P[j]))),1),int(s[i]),int(s[j])) for i,j in t.query_pairs(30) if abs(s[i]-s[j])>80) if any(abs(s[i]-s[j])>80 for i,j in t.query_pairs(30)) else '-')
    Q=donus(P);q=np.linspace(y[-1],y[0],len(Q));H=np.r_[np.c_[P,y],np.c_[Q,q][2:-1]]
    H=np.roll(H,-int(BAS/2),axis=0);d=np.r_[0,np.cumsum(np.hypot(*np.diff(np.r_[H,H[:1]],axis=0)[:,:2].T))];n=int(d[-1]//10);t=np.arange(n)*10.;C=np.r_[H,H[:1]];H=np.c_[np.interp(t,d,C[:,0]),np.interp(t,d,C[:,2]),np.interp(t,d,C[:,1])];H[:,1]-=KOT
    N=np.round(H*100).astype(int);dq=np.diff(np.r_[[[0,0,0]],N],axis=0);print('nokta',n)
    KOK=os.path.join(BU,'..','..','src','kapadokya.js');J=lambda a:json.dumps(a,separators=(',',':'))
    w=[[int(a),c] for a,c in GEN if a>=-60 and a<n*10-300];w.insert(0,[0,9.4]);w.append([n*10-300,9.4]);D['ucurum']=U
    open(KOK,'w').write('// uretim/kapadokya/hat.py üretir, elle değiştirme. Güzergâh: © OpenStreetMap katkıcıları (ODbL), Overture Maps. Yükseklik: Mapzen Terrain Tiles\nexport const KAPA={bitis:%d,yer:%s,w:%s,\n%s,\n// her 10 metrede bir nokta, santimetre farkları: x,y,z. Yükseklik %d metreden sayılır\nN:"%s"};\n'%(son,J(Y),J(w),',\n'.join(a_+':'+J(c) for a_,c in D.items()),KOT,' '.join(','.join(map(str,r)) for r in dq)))
