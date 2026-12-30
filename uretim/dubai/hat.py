# Dubai pistinin orta çizgisi: Şeyh Zayed Yolu, Burj Khalifa'nın çevresindeki bulvar, Al Khail ve Al Ain otoyolu; ardından Lahbab'ın kızıl kum tepeleri (OpenStreetMap, Overture segment.json).
# İki parça da gerçek yoldur, aralarındaki 45 km atlanmıştır: çöl parçası şehrin çıkışına taşınıp orada birleştirilir.
# Boş bir klasörde: KUTU=55.24,25.10,55.42,25.24 ile sehir/, KUTU=55.56,24.90,55.82,25.06 ile col/ (../baku/1_veri.py, ../baku/2_yukseklik.py); sonra python3 hat.py → src/dubai.js
import json,math,os,random,importlib.util as iu,numpy as np
from scipy.ndimage import gaussian_filter1d as gf,gaussian_filter,percentile_filter,map_coordinates
BU=os.path.dirname(os.path.realpath(__file__));S_=iu.module_from_spec(sp:=iu.spec_from_file_location('kapahat',os.path.join(BU,'..','kapadokya','hat.py')))
_d=os.getcwd();os.chdir(os.path.join(_d,'col'));sp.loader.exec_module(S_);S_=S_.S_;os.chdir(_d)
O=(55.28,25.205);KX=111320*math.cos(math.radians(O[1]));KY=111030;esit,egri,zarf=S_.esit,S_.egri,S_.zarf
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
xy=lambda p:((p[0]-O[0])*KX,-(p[1]-O[1])*KY)
SH=(-32200.,-17777.)  # çöl parçasının taşınması
xyc=lambda p:(lambda q:(q[0]+SH[0],q[1]+SH[1]))(xy(p))
SEHIR=[(697,-2597),(558,-2396),(411,-2156),(163,-1760),(-194,-1179),(-418,-854),(-635,-497),(-786,-272),(-855,-165),(-939,-44),(-1002,58),(-1023,118),(-1013,170),(-976,207),(-920,225),(-855,230),(-772,223),(-688,223),(-614,244),(-539,286),(-456,332),(-381,369),(-330,400),(-305,439),(-311,486),(-353,528),(-409,556),(-474,593),(-604,630),(-683,653),(-772,683),(-858,736),(-956,844),(-1010,953),(-1032,1061),(-1028,1170),(-999,1278),(-956,1387),(-880,1474),(-772,1550),(-642,1582),(-511,1582),(-403,1556),(-294,1495),(-208,1419),(-121,1348),(9,1278),(118,1202),(183,1105),(248,996),(324,887),(380,832),(465,866),(682,974),(927,1115),(1106,1174),(1220,1321),(1308,1500),(1367,1630),(1399,1858),(1409,2118),(1432,2298),(1513,2418),(1660,2477),(1822,2493),(2115,2535),(2408,2591),(2668,2633),(2929,2645),(3173,2690),(3415,2826),(3539,2882),(3663,2920),(3775,2989),(3861,3076),(4010,3262),(4159,3485),(4308,3696),(4556,4043)]
COL=[(36947,21997),(37290,22203),(37703,22444),(37978,22599),(38218,22737),(38338,22847),(38345,22943),(38252,23150),(38177,23339),(38149,23528),(38146,23718),(38160,23959),(38194,24148),(38287,24492),(38362,24802),(38380,24974),(38369,25112),(38184,25869),(38012,26523),(37737,27659)]
bul=lambda P,q:int(np.hypot(P[:,0]-q[0],P[:,1]-q[1]).argmin())
c_=lambda q:(q[0]+SH[0],q[1]+SH[1])
class Dem:
    def __init__(s,yol,o=(0,0)):s.d=dict(np.load(yol));s.n=2**int(s.d['Z']);s.o=o;s.D=s.d['D'].astype(float)
    def __call__(s,x,z):
        lon=O[0]+(np.asarray(x,float)-s.o[0])/KX;lat=O[1]-(np.asarray(z,float)-s.o[1])/KY;X=((lon+180)/360*s.n-s.d['x0'])*256-.5;Y=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*s.n-s.d['y0'])*256-.5
        return map_coordinates(s.D,[np.atleast_1d(Y).ravel(),np.atleast_1d(X).ravel()],order=1,mode='nearest').reshape(np.shape(X))
DS_=Dem('sehir/dem.npz');DC_=Dem('col/dem.npz',SH)
_px=156543*math.cos(math.radians(25.2))/DS_.n*1.;_k=max(3,int(500/(40075016*math.cos(math.radians(25.2))/DS_.n/256)));_a=max(1,_k//24)
_D=np.clip(DS_.D[::_a,::_a],-2,40);_D=gaussian_filter(percentile_filter(_D,22,max(3,_k//_a)),max(1.,_k/_a*.45));_ns=np.mgrid[0:DS_.D.shape[0],0:DS_.D.shape[1]]/_a
DS_.D=map_coordinates(_D,_ns,order=1,mode='nearest')  # şehirde uydu yüksekliğine binalar karışmış: alçak yüzdelikten zemin
DC_.D=gaussian_filter(DC_.D,1.)
EK=c_(COL[0]);_y=np.array(SEHIR[-1],float);_v=np.array(EK)-_y;_v/=np.hypot(*_v)
KOTC=float(DC_(*EK)-DS_(*_y))  # çölün deniz seviyesinden farkı: birleşme yerinde iki yer aynı yükseklikte
def colde(x,z):# 0 şehir, 1 çöl: birleşme çizgisinin iki yanında yumuşak
    return sm(-500,420,(np.asarray(x,float)-_y[0])*_v[0]+(np.asarray(z,float)-_y[1])*_v[1])
def dem(x,z):k=colde(x,z);return DS_(x,z)*(1-k)+(DC_(x,z)-KOTC)*k
def catmull(Q,ad=2.):
    Q=np.array(Q,float);o=[];Q=np.r_[[2*Q[0]-Q[1]],Q,[2*Q[-1]-Q[-2]]]
    for a,b,c,d in zip(Q,Q[1:],Q[2:],Q[3:]):
        t0,t1,t2,t3=0,*np.cumsum([max(.1,math.dist(*q))**.5 for q in((a,b),(b,c),(c,d))]);t=np.linspace(t1,t2,max(3,int(math.dist(b,c)/ad)))[:-1,None];A=(t1-t)/t1*a+t/t1*b;B=(t2-t)/(t2-t1)*b+(t-t1)/(t2-t1)*c;C=(t3-t)/(t3-t2)*c+(t-t2)/(t3-t2)*d;E=(t2-t)/t2*A+t/t2*B;F=(t3-t)/(t3-t1)*B+(t-t1)/(t3-t1)*C;o.append((t2-t)/(t2-t1)*E+(t-t1)/(t2-t1)*F)
    return np.concatenate(o+[Q[-2:-1]])
BAS=float(os.environ.get('BAS','330'))
def hat():
    P=esit(gf(esit(catmull(SEHIR+[c_(q) for q in COL]),2),9,axis=0,mode='nearest'),2)
    for _ in range(900):# en dar viraj: şehirde 34, bulvara dönüşte 26, çölde 60 m
        en=np.full(len(P),44.);en[bul(P,(-381,369)):bul(P,(-474,593))]=30;en[bul(P,(248,996)):bul(P,(600,930))]=30;en=gf(en,20,mode='nearest');k=abs(egri(P));m=np.clip(gf((k*en>1).astype(float),9)*4,0,1)[:,None]
        if (k*en).max()<=1:break
        P=esit(P*(1-m)+gf(P,5,axis=0,mode='nearest')*m,2)
    return P
# köprüler: (nerede başlar, tepeye varır, tepeden iner, biter, yükseklik)
KOPRU=[((-855,-165),(-985,40),(-456,332),(-335,398),7.4),((500,882),(1106,1174),(1308,1500),(1395,1830),8.2),((1399,1858),(1440,2310),(1822,2493),(2300,2572),7.8),((3990,3240),(4200,3543),(4390,3812),(4620,4133),7.2)]
def kopru(P):
    o=np.zeros(len(P));s=np.arange(len(P))*2.
    for a,b,c,d,h in KOPRU:a,b,c,d=[bul(P,q)*2. for q in(a,b,c,d)];o=np.maximum(o,h*sm(a,b,s)*(1-sm(c,d,s)))
    return o
def yol():
    P=hat();e=np.full(len(P),.10);t=dem(P[:,0],P[:,1]);k=colde(P[:,0],P[:,1]);y=zarf(gf(t,18,mode='nearest'),e,e);return P,gf(y*k+gf(t,60,mode='nearest')*(1-k)+kopru(P),12,mode='nearest')
ILK=(480,-2270) # başlangıç çizgisi: Dünya Ticaret Merkezi'nin önü
def yerler(P,b):
    s=lambda q:int(bul(P,q)*2-b)
    return dict(kavsak=s((-786,-272)),koprubas=s((-985,40)),bulvar=s((-315,455)),bulvarson=s((370,842)),cevre=s((1409,2118)),alkhail=s((1822,2493)),alain=s((3861,3076)),col=s(EK),lahbab=s(c_((38338,22880))),kizil=s(c_((38146,23718))),kamp=s(c_((38184,25869))))
def genis(Y,son):
    return[(-400,13),(Y['kavsak']-60,13),(Y['kavsak']+120,10.6),(Y['bulvar']-120,10.6),(Y['bulvar'],9.6),(Y['bulvarson']-30,9.6),(Y['bulvarson']+90,12),(Y['cevre']-100,12),(Y['cevre']+60,11.4),(Y['alkhail'],12),(Y['alkhail']+200,13),(Y['alain']-300,12.4),(Y['alain'],13),(Y['col']-60,13),(Y['col']+300,11.6),(Y['lahbab']-100,11.6),(Y['lahbab']+60,10.2),(son-120,10.2),(son,11.4),(60000,11.4)]
def ucurumlar(s,k,y,P,Y,son):# kum tepesinin sırtından geçerken yanı boş kalan yerler: bariyer yok
    n=np.c_[-np.gradient(P[:,1]),np.gradient(P[:,0])];n/=np.hypot(*n.T)[:,None];o=[]
    for q in(-1,1):
        f=lambda e:dem(P[:,0]+n[:,0]*q*e,P[:,1]+n[:,1]*q*e)-y;t=(f(38.)<-1.6)&(s>Y['lahbab']+160)&(s<son-60)&(gf((k*-q>1/70).astype(float),6)<.12);i=0
        while i<len(t):
            if not t[i]:i+=1;continue
            j=i
            while j+1<len(t) and t[j+1]:j+=1
            a,b=float(s[i])+10,float(s[j])-10
            while b-a>=70:u=b if b-a<=300 else a+220;o.append([int(a),int(u),q,1.4]);a=u+90
            i=j+1
    return sorted(o)
def duzen(s,k,uc,Y,son_,GEN,kop):
    r=random.Random(971);I=lambda a:int(round((a+BAS)/2));K=lambda a:float(k[I(a)]);duz=lambda a,b,e:all(abs(K(q))<e for q in np.arange(a,b,4));W=lambda a:float(np.interp(a,*zip(*GEN)));col=lambda a:a>Y['col']+120;ust=lambda a,b:kop[I(a):I(b)].max()>.6;acik=lambda a,b:[u for u in uc if u[0]-10<b and u[1]+10>a]
    dolu=[];bos=lambda a,b:all(b<c or a>d for c,d in dolu);ramps=[];kab=[];eng=[];kas=[];sol=[];hz=[];son=40
    for a in range(360,son_-300,10):# rampa: önü ve ardı düz
        if a-son>(620 if col(a) else 980) and duz(a-40,a+130,1/170) and not ust(a-30,a+140) and not acik(a+12,a+110):ramps.append(dict(s=a,l=19 if not col(a) else 17,d=[-5.6,5.6,0][len(ramps)%3] if not col(a) else [-3.6,3.6,0][len(ramps)%3],w=4.4,h=2.4));dolu.append((a-44,a+140));son=a
    son=60
    for a in range(Y['col']+260,son_-160,10):# çölde yolun üstünden geçen kum dalgası
        if a-son>250 and duz(a-10,a+90,1/62) and bos(a-14,a+100):
            m=2+len(kab)%2;kab+=[[a+10+j*30,28,round(.62+.2*r.random(),2)] for j in range(m)];dolu.append((a-6,a+m*30+16));son=a
    kas=[[x-BAS,.045,1] for i in range(1,len(kop)) for x in[i*2.] if (kop[i]>1.2)!=(kop[i-1]>1.2) and 100<x-BAS<son_-60];dolu+=[(a[0]-8,a[0]+8) for a in kas] # köprü derzi
    son=100
    for a in range(160,son_-120,10):# şehirde yol çalışması, çölde kumla örtülmüş bozuk kenar
        if a-son>(330 if col(a) else 760) and bos(a,a+50) and duz(a,a+50,1/60) and not ust(a,a+50):y_=1 if len(eng)%2 else -1;eng.append([a,a+44,.06 if col(a) else .045,*((.5,14) if y_>0 else(-14,-.5))]);dolu.append((a-6,a+58));son=a
    son=60;i=0
    for a in range(150,son_-80,6):# yolu hiçbir zaman kapatmaz
        c=col(a)
        if a-son>(120 if c else 165) and bos(a-8,a+22) and duz(a-20,a+20,1/55):
            w=W(a);t=i%6;yan=1 if (i//2)%2 else -1;son=a;i+=1
            if t in(0,3):
                if c:sol+=[dict(k='tas' if t else 'saman',s=a+j*4,d=round(yan*w*(.66-j*.16),1)) for j in range(2 if t else 1)]
                else:sol+=[dict(k='koni',s=a+j*2.4,d=round(yan*w*(.78-j*.13),1)) for j in range(4)]
            elif t==4 and c:sol.append(dict(k='saman',s=a,d=round(yan*w*r.uniform(.3,.65),1)))
            elif t in(1,4) and not c:hz.append(dict(k='su',s=a+4,d=round(yan*w*.5,1),r=3.8))
            else:hz.append(dict(k='kum',s=a+4,d=round(yan*w*.55,1),r=4.6 if c else 3.8))
    rows=[];a=160
    while a<son_-80:
        if not any(x-6<a<x+48 for x in(q['s'] for q in ramps)) and not any(abs(a-o['s'])<9 for o in sol):rows.append(a);a+=250
        else:a+=6
    return dict(ramps=ramps,kabart=kab,engebe=eng,kasis=kas,solids=sol,hazards=hz,rows=rows)
def donus(P):# bitişten başlangıca dönen kapalı hat: yalnız hesap içindir, çizilmez
    a,b=P[-1],P[0];x=a[0]+9000;G=np.array([list(q) for q in[a,a+(P[-1]-P[-8])*20,(a[0]+2500,a[1]+3600),(x,a[1]),(x,b[1]-4200),(b[0]+2600,b[1]-4200),b+(P[0]-P[8])*14.,b]],float);return esit(gf(esit(G,2),60,axis=0,mode='nearest'),2)
if __name__=='__main__':
    P,y=yol();b=bul(P,ILK)*2.;SONQ=bul(P,c_((37960,26720)))*2-b;s=np.arange(len(P))*2-b;son=int(SONQ);kop=kopru(P);k=egri(P);a,e=int((b-BAS)//2),int((b+son+320)//2);P,y,s,k,kop=P[a:e],y[a:e],s[a:e],k[a:e],kop[a:e];BAS=float(-s[0]);yer=dem(P[:,0],P[:,1]);Y=yerler(P,BAS);GEN=genis(Y,son)
    KOT=round(float(yer[:200].mean()))-2;print('boy',s[-1],'bitiş',son,Y,'en dar',1/abs(k).max(),'eğim',np.diff(y).min()/2,np.diff(y).max()/2,'yer',yer.min(),yer.max(),'KOT',KOT,'yerden',(y-yer).min(),(y-yer).max())
    U=ucurumlar(s,k,y,P,Y,son);print('uçurum',U,sum(q[1]-q[0] for q in U));D=duzen(s,k,U,Y,son,GEN,kop);print({q:len(v) for q,v in D.items()},'viraj',sum(1 for i in range(1,len(k)) if abs(k[i])>1/90>=abs(k[i-1]) and 0<s[i]<son),[r['s'] for r in D['ramps']])
    Q=donus(P);q=np.linspace(y[-1],y[0],len(Q));H=np.r_[np.c_[P,y],np.c_[Q,q][2:-1]]
    H=np.roll(H,-int(BAS/2),axis=0);d=np.r_[0,np.cumsum(np.hypot(*np.diff(np.r_[H,H[:1]],axis=0)[:,:2].T))];n=int(d[-1]//10);t=np.arange(n)*10.;C=np.r_[H,H[:1]];H=np.c_[np.interp(t,d,C[:,0]),np.interp(t,d,C[:,2]),np.interp(t,d,C[:,1])];H[:,1]-=KOT
    N=np.round(H*100).astype(int);dq=np.diff(np.r_[[[0,0,0]],N],axis=0);print('nokta',n)
    KOK=os.path.join(BU,'..','..','src','dubai.js');J=lambda a:json.dumps(a,separators=(',',':'))
    w=[[int(a),c] for a,c in GEN if a>=-60 and a<n*10-300];w.insert(0,[0,13]);w.append([n*10-300,13]);D['ucurum']=U;ku=[];i=0
    kp=[[int(s[i]),int(s[j-1])] for i,j in(lambda z:zip(np.flatnonzero(np.diff(z)==1)+1,np.flatnonzero(np.diff(z)==-1)+1))(np.r_[0,(kop>.7).astype(int)[1:-1],0,0])]
    open(KOK,'w').write('// uretim/dubai/hat.py üretir, elle değiştirme. Güzergâh: © OpenStreetMap katkıcıları (ODbL), Overture Maps. Yükseklik: Mapzen Terrain Tiles\nexport const DUBAI={bitis:%d,kot:%d,yer:%s,kopru:%s,w:%s,\n%s,\n// her 10 metrede bir nokta, santimetre farkları: x,y,z. Yükseklik %d metreden sayılır\nN:"%s"};\n'%(son,KOT,J(Y),J(kp),J(w),',\n'.join(a_+':'+J(c) for a_,c in D.items()),KOT,' '.join(','.join(map(str,r)) for r in dq)))
    np.savez('/tmp/dubaihat.npz',P=P,y=y,s=s,yer=yer,k=k)
