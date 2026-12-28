# Şuşa pistinin orta çizgisi: kalenin Gəncə qapısından şehrin içine, Yuxarı Gövhər ağa məscidinin önünden Cıdır düzüne; oradan şehrin batısından kayalıkların altındaki dolambaçlı yolla Daşaltı deresine (OpenStreetMap, Overture segment.json).
# Boş bir klasörde: KUTU=46.70,39.70,46.81,39.80 ile ../baku/1_veri.py segment|building|water|land_use|infrastructure ve ../baku/2_yukseklik.py, sonra python3 hat.py → hat.npz, src/susa.js
import json,math,os,heapq,numpy as np
from scipy.ndimage import gaussian_filter1d as gf,map_coordinates
O=(46.752,39.758);KX=111320*math.cos(math.radians(O[1]));KY=111030;KOT=1300
xy=lambda p:((p[0]-O[0])*KX,-(p[1]-O[1])*KY)
d_=dict(np.load('dem.npz'));n_=2**int(d_['Z'])
def dem(x,z):
    lon=O[0]+np.asarray(x,float)/KX;lat=O[1]-np.asarray(z,float)/KY;X=((lon+180)/360*n_-d_['x0'])*256-.5;Y=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n_-d_['y0'])*256-.5
    return map_coordinates(d_['D'],[np.atleast_1d(Y).ravel(),np.atleast_1d(X).ravel()],order=1,mode='nearest').reshape(np.shape(X))
def esit(P,ad):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=int(d[-1]//ad);s=np.arange(n+1)*ad;return np.c_[np.interp(s,d,P[:,0]),np.interp(s,d,P[:,1])]
def egri(P,sg=2.):
    dx,dz=np.gradient(P[:,0]),np.gradient(P[:,1]);h=np.unwrap(np.arctan2(dx,dz));return gf(np.gradient(h)/np.hypot(dx,dz),sg)
# güzergâhın düğümleri: aralarını gerçek yollar üzerinden en kısa yol doldurur
DUGUM=[(-430,-1230),(-260,-1130),(-60,-1040),(-180,-870),(-185,-760),(-90,-640),(-40,-600),(20,-320),(40,-270),(5,-270),(0,-120),(240,-90),(368,-80),(345,60),(400,280),(478,400),(420,520)]
DUGUM2=[(-340,690),(-480,600),(-470,420),(-450,340),(-660,262),(-672,120),(-678,30),(-1000,62),(-1250,75),(-1900,300),(-1900,900),(-1100,1650),(-600,1800),(-660,2500),(-50,2800),(277,3500)]
SINIF={'trunk':1,'primary':1,'secondary':1,'tertiary':1,'unclassified':1,'living_street':1,'residential':1.2,'service':1.5,'pedestrian':1.5,'track':3}
def ham(DUGUM):
    P={};G={};nd=lambda p:(round(p[0]*1e6),round(p[1]*1e6))
    for s in json.load(open('segment.json')):
        if s['subtype']!='road' or s['class'] not in SINIF:continue
        c=s['g']['coordinates']
        for a,b in zip(c,c[1:]):
            A,B=nd(a),nd(b);P[A],P[B]=xy(a),xy(b);L=math.dist(P[A],P[B])*SINIF[s['class']];G.setdefault(A,[]).append((B,L));G.setdefault(B,[]).append((A,L))
    ks=list(P);V=np.array([P[k] for k in ks]);W=[ks[int(((V-w)**2).sum(1).argmin())] for w in DUGUM];T=[]
    for a,b in zip(W,W[1:]):
        D={a:0};Q=[(0,a)];R={}
        while Q:
            d,u=heapq.heappop(Q)
            if u==b:break
            if d>D[u]:continue
            for v,l in G[u]:
                if d+l<D.get(v,1e18):D[v]=d+l;R[v]=u;heapq.heappush(Q,(d+l,v))
        o=[b]
        while o[-1]!=a:o.append(R[o[-1]])
        T+=[P[k] for k in o[::-1]][1 if T else 0:]
    return np.array(T)
# Cıdır düzü: şehirden çıkan yol düzlükte biter, buradan sonra yarış uçurumun kıyısı boyunca otlakta sürer (gerçekte de at yarışlarının yapıldığı yer)
DUZLUK=[(424,520),(470,560),(520,600),(560,655),(570,710),(560,760),(530,808),(490,850),(430,895),(350,940),(240,958),(140,985),(40,985),(-60,960),(-150,905),(-215,835),(-262,770),(-340,692)]
BAS=560.   # başlangıç çizgisi: Gəncə qapısının önü, surun dışı
def hat():
    A,B=ham(DUGUM),ham(DUGUM2);T=np.r_[A[np.hypot(A[:,0]-424,A[:,1]-520)>25],np.array(DUZLUK,float),B[np.hypot(B[:,0]+340,B[:,1]-692)>25]];P=esit(gf(esit(T,2),3,axis=0,mode='nearest'),2)
    for _ in range(600):
        s=np.arange(len(P))*2-BAS;en=np.interp(s,[1650,1950,3250,3450,4900,5200],[17,25,25,17,17,23]);k=abs(egri(P));m=np.clip(gf((k*en>1).astype(float),7)*4,0,1)[:,None]# en dar viraj: dağda 23, şehirde 17 m
        if (k*en).max()<=1:break
        P=esit(P*(1-m)+gf(P,4,axis=0,mode='nearest')*m,2)
    return P
def zarf(q,ci,in_):# çıkış ve iniş sınırı: araziye en az uzaklaşan ortalama
    u,l=q.copy(),q.copy()
    for i in range(1,len(q)):u[i]=max(u[i],u[i-1]-in_[i]*2);l[i]=min(l[i],l[i-1]+ci[i]*2)
    for i in range(len(q)-2,-1,-1):u[i]=max(u[i],u[i+1]-ci[i]*2);l[i]=min(l[i],l[i+1]+in_[i]*2)
    return(u+l)/2
def yol():P=hat();s=np.arange(len(P))*2-BAS;d=(s>1700)&(s<3500);return P,gf(zarf(gf(dem(P[:,0],P[:,1]),14,mode='nearest'),np.where(d,.17,.13),np.where(d,.17,.13)),8,mode='nearest')# düzlüğün sonundaki sırt dik
BITIS=9500
SEHIR=((110,1880),(3440,4980))   # yolun şehir içindeki kısımları
KIR=(1960,3380)                  # Cıdır düzü: asfalt yok, otlakta toprak iz
sehirde=lambda s,p=0:np.any([(np.asarray(s)>a-p)&(np.asarray(s)<b+p) for a,b in SEHIR],0)
kirda=lambda s,p=0:(np.asarray(s)>KIR[0]-p)&(np.asarray(s)<KIR[1]+p)
GEN=[(-300,8.4),(-60,9.6),(60,9.),(150,7.6),(400,7.8),(1500,7.6),(1900,8.),(2050,9.4),(3300,9.4),(3420,8.),(4000,8.),(4900,8.4),(5400,8.),(8800,8.3),(9300,9.4),(9480,9.6),(12000,9.6)]
def ucurumlar(s,k,y,P):
    """yolun yanında yerin gerçekten kaçtığı, keskin virajın dışına denk gelmeyen parçalar: orada bariyer yok"""
    n=np.c_[-np.gradient(P[:,1]),np.gradient(P[:,0])];n/=np.hypot(*n.T)[:,None];o=[]
    for q in(-1,1):
        f=lambda e:dem(P[:,0]+n[:,0]*q*e,P[:,1]+n[:,1]*q*e)-y
        t=(f(32.)<-7)&(s>170)&(s<BITIS-25)&~sehirde(s,60)&(gf((k*-q>1/42).astype(float),6)<.12);i=0;en=260 if q<0 else 150
        while i<len(t):
            if not t[i]:i+=1;continue
            j=i
            while j+1<len(t) and t[j+1]:j+=1
            a,b=float(s[i])+10,float(s[j])-10
            while b-a>=70:
                u=b if b-a<=en+90 else a+en;m=(s>=a)&(s<=u);d=float(f(90.)[m].mean());o.append([int(a),int(u),q,3.2 if kirda(a) else round(float(np.clip(-d/22,1.5,2.4)),1)]);a=u+(36 if kirda(a) else 74)
            i=j+1
    return sorted(o)
def duzen(s,k,uc):
    """engeller, bozuk zemin, tümsekler, rampalar: yolun gerçek kıvrımına göre yerleşir. Aynı veri aynı pisti verir"""
    import random;r=random.Random(28);K=lambda a:float(k[int(round((a+BAS)/2))]);duz=lambda a,b,e:all(abs(K(q))<e for q in np.arange(a,b,4));W=lambda a:float(np.interp(a,*zip(*GEN)));sehir=lambda a:bool(sehirde(a,30));acik=lambda a,b:[u for u in uc if u[0]-10<b and u[1]+10>a]
    dolu=[];bos=lambda a,b:all(b<c or a>d for c,d in dolu);ramps=[];kab=[];eng=[];kas=[];sol=[];hz=[];son=60
    for a in range(330,BITIS-300,10):# rampa: önü ve ardı düz, ardında uçurum olmayan yerlerde
        if a-son>700 and not sehir(a) and not sehir(a+110) and duz(a-26,a+100,1/110) and not acik(a+12,a+95):ramps.append(dict(s=a,l=17,d=[-3.4,3.4,0][len(ramps)%3],w=4,h=2.1));dolu.append((a-34,a+118));son=a
    son=60
    for a in range(180,BITIS-160,10):# tepecik: yolun kendi dalgası
        if a-son>430 and not sehir(a) and duz(a-10,a+70,1/75) and bos(a-14,a+74):
            m=2+len(kab)%2;kab+=[[a+10+j*24,22,round(.5+.12*r.random(),2)] for j in range(m)];dolu.append((a-6,a+m*24+16));son=a
    son=100
    for a in range(230,BITIS,10):# şehirde yaya geçidi kasisleri
        if a-son>330 and sehir(a-60) and sehir(a+60) and duz(a-8,a+10,1/40):kas.append([a,.1]);dolu.append((a-14,a+14));son=a
    son=100
    for a in range(160,BITIS-120,10):# bozuk asfalt
        if not kirda(a,60) and not 200<a<1900 and a-son>390 and bos(a,a+50) and duz(a,a+50,1/45):y_=1 if len(eng)%2 else -1;eng.append([a,a+42,.06,*((.5,11) if y_>0 else(-11,-.5))]);dolu.append((a-6,a+56));son=a
    son=60;i=0
    for a in range(140,BITIS-80,6):# kaya, saman, koni, su, çakıl; yolu hiçbir zaman kapatmaz
        if a-son>118 and bos(a-8,a+22) and duz(a-20,a+20,1/55):
            w=W(a);t=i%6;yan=1 if (i//2)%2 else -1;c=sehir(a);son=a;i+=1
            if t in(0,3):
                if c:sol+=[dict(k='koni',s=a+j*2,d=round(yan*w*(.72-j*.2),1)) for j in range(3)]
                elif kirda(a) or t==0:sol.append(dict(k='saman',s=a,d=round(yan*w*r.uniform(.3,.7),1)));(kirda(a) and sol.append(dict(k='saman',s=a+5,d=round(-yan*w*r.uniform(.3,.65),1))))
                else:sol+=[dict(k='tas',s=a+j*4,d=round(yan*w*(.66-j*.14),1)) for j in range(2)]
            elif t==4 and not c:sol+=[dict(k='tas',s=a+j*5,d=round(yan*w*(.6-j*.16),1)) for j in range(2)]
            elif t in(1,4):hz.append(dict(k='su',s=a+4,d=round(yan*w*.45,1),r=3.5))
            elif t in(2,5):hz.append(dict(k='kum',s=a+4,d=round(yan*w*.5,1),r=3.6))
    rows=[];a=150
    while a<BITIS-80:
        if not any(x-6<a<x+42 for x in(q['s'] for q in ramps)) and not any(abs(a-o['s'])<9 for o in sol):rows.append(a);a+=215
        else:a+=6
    return dict(ramps=ramps,kabart=kab,engebe=eng,kasis=kas,solids=sol,hazards=hz,rows=rows)
def donus(P):# bitişten başlangıca dönen kapalı hat: yalnız hesap içindir, çizilmez
    a,b=P[-1],P[0];G=np.array([list(q) for q in[a,a+(P[-1]-P[-8])*12,(900,2900),(1900,1600),(1900,-600),(700,-2000),b+(P[0]-P[8])*8.,b]],float);return esit(gf(esit(G,2),40,axis=0,mode='nearest'),2)
if __name__=='__main__':
    P,y=yol();s=np.arange(len(P))*2-BAS;k=egri(P);a,son=int((BAS-300)//2),int((BITIS+320+BAS)//2);P,y,s,k=P[a:son+1],y[a:son+1],s[a:son+1],k[a:son+1];BAS=int(-s[0]);yer=dem(P[:,0],P[:,1])
    print('boy',s[-1],'en dar',1/abs(k).max(),'eğim',np.diff(y).min()/2,np.diff(y).max()/2,'yerden fark',abs(y-yer).max(),int(s[abs(y-yer).argmax()]))
    U=ucurumlar(s,k,y,P);print('uçurum',U,sum(b-a for a,b,*_ in U));D=duzen(s,k,U);print({a:len(b) for a,b in D.items()},'viraj',sum(1 for i in range(1,len(k)) if abs(k[i])>1/60>=abs(k[i-1]) and 0<s[i]<BITIS),[r['s'] for r in D['ramps']])
    Q=donus(P);q=np.linspace(y[-1],y[0],len(Q));H=np.r_[np.c_[P,y],np.c_[Q,q][2:-1]]
    # başlangıç çizgisi ilk nokta olur; 10 m aralık, kapalı
    H=np.roll(H,-int(BAS/2),axis=0);d=np.r_[0,np.cumsum(np.hypot(*np.diff(np.r_[H,H[:1]],axis=0)[:,:2].T))];n=int(d[-1]//10);t=np.arange(n)*10.;C=np.r_[H,H[:1]];H=np.c_[np.interp(t,d,C[:,0]),np.interp(t,d,C[:,2]),np.interp(t,d,C[:,1])];H[:,1]-=KOT
    N=np.round(H*100).astype(int);dq=np.diff(np.r_[[[0,0,0]],N],axis=0);print('nokta',n)
    KOK=os.path.join(os.path.dirname(os.path.realpath(__file__)),'..','..','src','susa.js');J=lambda a:json.dumps(a,separators=(',',':'))
    w=[[max(0,a),b] for a,b in GEN if a>=-60];w.append([n*10-300,9.4]);D['ucurum']=U
    open(KOK,'w').write('// uretim/susa/hat.py üretir, elle değiştirme. Güzergâh: © OpenStreetMap katkıcıları (ODbL), Overture Maps. Yükseklik: Mapzen Terrain Tiles\nexport const SUSA={bitis:%d,w:%s,\n%s,\n// her 10 metrede bir nokta, santimetre farkları: x,y,z. Yükseklik %d metreden sayılır\nN:"%s"};\n'%(BITIS,J(w),',\n'.join(a+':'+J(b) for a,b in D.items()),KOT,' '.join(','.join(map(str,r)) for r in dq)))
    np.savez('hat.npz',P=P,y=y-KOT,s=s,k=k)
