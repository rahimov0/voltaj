# Kahire ve Giza pistinin orta çizgisi: Tahrir Meydanı, Kasr el-Nil köprüsü, Nil kıyısı, Piramitler Caddesi (Al Haram), Giza platosu ve Sfenks (OpenStreetMap, Overture segment.json).
# Bütün yol gerçektir; yalnız düz giden Piramitler Caddesi'nin ortasından yaklaşık 3,7 km atlanmıştır: batı parçası (col) doğuya taşınıp birleştirilir. Platoda panorama ile Sfenks arasındaki deve yolu oyun için çizildi.
# Boş bir klasörde: KUTU=31.105,29.955,31.25,30.065 ile veri/ (../baku/1_veri.py, ../baku/2_yukseklik.py), sonra ln -s veri sehir; ln -s veri col; python3 hat.py → src/misir.js
import json,math,os,random,importlib.util as iu,numpy as np
from scipy.ndimage import gaussian_filter1d as gf,gaussian_filter,percentile_filter,map_coordinates
BU=os.path.dirname(os.path.realpath(__file__));S_=iu.module_from_spec(sp:=iu.spec_from_file_location('kapahat',os.path.join(BU,'..','kapadokya','hat.py')))
_d=os.getcwd();os.chdir(os.path.join(_d,'col'));sp.loader.exec_module(S_);S_=S_.S_;os.chdir(_d)
O=(31.205,30.015);KX=111320*math.cos(math.radians(O[1]));KY=110860;esit,egri,zarf=S_.esit,S_.egri,S_.zarf
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
xy=lambda p:((p[0]-O[0])*KX,-(p[1]-O[1])*KY)
KES=((31.191,30.00551),(31.156,29.99232)) # caddenin atlanan parçası
SH=tuple(a-b for a,b in zip(xy(KES[0]),xy(KES[1])))
xyc=lambda p:(lambda q:(q[0]+SH[0],q[1]+SH[1]))(xy(p))
SEHIR=[xy(p) for p in[(31.2330,30.0545),(31.2330,30.0530),(31.2330,30.0510),(31.2333,30.0490),(31.2341,30.0474),(31.2347,30.0460),(31.23475,30.0449),(31.23395,30.04425),(31.2325,30.04403),(31.2300,30.04377),(31.2272,30.04345),(31.2255,30.0425),(31.2238,30.0414),(31.2222,30.04065),(31.2208,30.0403),(31.2201,30.03985),(31.22015,30.0389),(31.2205,30.0379),(31.2205,30.0366),(31.2200,30.0350),(31.2193,30.0332),(31.2187,30.0315),(31.2183,30.0297),(31.21805,30.0275),(31.2179,30.0250),(31.2179,30.0228),(31.21775,30.0209),(31.2175,30.0195),(31.2174,30.0182),(31.2171,30.0170),(31.2163,30.0160),(31.2150,30.01555),(31.2130,30.0153),(31.2112,30.0150),(31.2098,30.01455),(31.2089,30.0138),(31.2079,30.0127),(31.2066,30.0116),(31.2050,30.0109),(31.2035,30.01023),(31.201,30.00929),(31.1985,30.00834),(31.196,30.00746),(31.1935,30.00648),(31.1915,30.0057)]]
COL=[xy(p) for p in[(31.1555,29.99213),(31.1535,29.99135),(31.151,29.9904),(31.1485,29.98951),(31.146,29.98855),(31.1435,29.9876),(31.141,29.98660),(31.1385,29.98565),(31.1365,29.98495),(31.1351,29.98452),(31.1340,29.9841),(31.13325,29.98345),(31.1331,29.9826),(31.1335,29.98185),(31.1335,29.98105),(31.1330,29.98035),(31.13283,29.9795),(31.1327,29.97865),(31.1321,29.97805),(31.1310,29.97795),(31.12945,29.9778),(31.1286,29.9771),(31.12835,29.9760),(31.1280,29.97495),(31.1270,29.9741),(31.1257,29.97352),(31.12375,29.97336),(31.1216,29.97328),(31.1201,29.9729),(31.1190,29.9720),(31.1185,29.9708),(31.1188,29.9694),(31.1193,29.9681),(31.1202,29.9669),(31.1215,29.9663),(31.1231,29.9662),(31.1250,29.9666),(31.1272,29.9668),(31.1295,29.9665),(31.1318,29.96665),(31.1340,29.9675),(31.1360,29.9688),(31.1378,29.9702),(31.1391,29.9718),(31.13955,29.9734),(31.13945,29.9748),(31.1388,29.97575),(31.1378,29.97605),(31.1366,29.9763),(31.1354,29.9768),(31.1343,29.97715),(31.1336,29.9773)]]
bul=lambda P,q:int(np.hypot(P[:,0]-q[0],P[:,1]-q[1]).argmin())
class Dem:
    def __init__(s,yol,o=(0,0)):s.d=dict(np.load(yol));s.n=2**int(s.d['Z']);s.o=o;s.D=s.d['D'].astype(float)
    def __call__(s,x,z):
        lon=O[0]+(np.asarray(x,float)-s.o[0])/KX;lat=O[1]-(np.asarray(z,float)-s.o[1])/KY;X=((lon+180)/360*s.n-s.d['x0'])*256-.5;Y=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*s.n-s.d['y0'])*256-.5
        return map_coordinates(s.D,[np.atleast_1d(Y).ravel(),np.atleast_1d(X).ravel()],order=1,mode='nearest').reshape(np.shape(X))
DS_=Dem('sehir/dem.npz');DC_=Dem('col/dem.npz',SH)
_n=DS_.n;_m=40075016*math.cos(math.radians(30))/_n/256 # bir örnek kaç metre
_S=np.clip(gaussian_filter(percentile_filter(DS_.D[::4,::4],25,max(3,int(420/_m/4))),110/_m/4),20,26)
_ns=np.mgrid[0:DS_.D.shape[0],0:DS_.D.shape[1]]/4
def ornek(p):lon,lat=p;return ((lon+180)/360*_n-DS_.d['x0'])*256-.5,((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*_n-DS_.d['y0'])*256-.5
def plato():
    """uydu yüksekliğindeki piramitler silinir, altındaki kaya düzlüğü çevresinden doldurulur"""
    D=DC_.D.copy();J,I=np.mgrid[0:D.shape[0],0:D.shape[1]];m=np.zeros(D.shape,bool)
    for lon,lat,r in((31.13421,29.97917,205),(31.13076,29.97603,195),(31.12823,29.97252,120),(31.12874,29.97145,60),(31.12812,29.97143,50),(31.12758,29.97143,50),(31.13612,29.9788,75)):x,y=ornek((lon,lat));m|=np.hypot(I-x,J-y)<r/_m
    w=(~m).astype(float);F=np.where(m,0,D)
    for s in(6,14,30,60):
        a,b=gaussian_filter(F*w,s),gaussian_filter(w,s);k=m&(b>.03)&(w<.5);F=np.where(k,a/np.maximum(b,1e-6),F);w=np.where(k,1.,w)
    return gaussian_filter(np.where(m,gaussian_filter(F,6),F),1.6)
DC_.D=plato()
DS_.D=map_coordinates(_S,_ns,order=1,mode='nearest')
_x0,_=ornek((31.1395,29.98));_g=sm(-60,60,np.arange(DC_.D.shape[1])-_x0)[None];DC_.D=DC_.D*(1-_g)+DS_.D*_g # şehirde binalar yüksekliğe karışmış: platonun doğusu şehir zeminine iner
c_=lambda q:(q[0]+SH[0],q[1]+SH[1])
EK=c_(COL[0]);_y=np.array(SEHIR[-1],float);_v=np.array(EK)-_y;_v/=np.hypot(*_v)
KOTC=0.
def colde(x,z):# 0 doğu parçası, 1 batı parçası (Haram caddesinin batısı ve Giza)
    return sm(-40,40,(np.asarray(x,float)-(_y[0]+EK[0])/2)*_v[0]+(np.asarray(z,float)-(_y[1]+EK[1])/2)*_v[1])
def dem(x,z):k=colde(x,z);return DS_(x,z)*(1-k)+DC_(x,z)*k
def catmull(Q,ad=2.):
    Q=np.array(Q,float);o=[];Q=np.r_[[2*Q[0]-Q[1]],Q,[2*Q[-1]-Q[-2]]]
    for a,b,c,d in zip(Q,Q[1:],Q[2:],Q[3:]):
        t0,t1,t2,t3=0,*np.cumsum([max(.1,math.dist(*q))**.5 for q in((a,b),(b,c),(c,d))]);t=np.linspace(t1,t2,max(3,int(math.dist(b,c)/ad)))[:-1,None];A=(t1-t)/t1*a+t/t1*b;B=(t2-t)/(t2-t1)*b+(t-t1)/(t2-t1)*c;C=(t3-t)/(t3-t2)*c+(t-t2)/(t3-t2)*d;E=(t2-t)/t2*A+t/t2*B;F=(t3-t)/(t3-t1)*B+(t-t1)/(t3-t1)*C;o.append((t2-t)/(t2-t1)*E+(t-t1)/(t2-t1)*F)
    return np.concatenate(o+[Q[-2:-1]])
BAS=float(os.environ.get('BAS','330'))
def hat():
    P=esit(gf(esit(catmull(SEHIR+[c_(q) for q in COL]),2),9,axis=0,mode='nearest'),2)
    for _ in range(900):# en dar viraj: caddede 44, meydanda ve platoda 30 m
        en=np.full(len(P),44.);en[:bul(P,xy((31.2325,30.04403)))]=30;en[bul(P,xy((31.2208,30.0403))):bul(P,xy((31.2205,30.0379)))]=30;en[bul(P,c_(xy((31.1351,29.98452)))):]=32;en=gf(en,20,mode='nearest');k=abs(egri(P));m=np.clip(gf((k*en>1).astype(float),9)*4,0,1)[:,None]
        if (k*en).max()<=1:break
        P=esit(P*(1-m)+gf(P,5,axis=0,mode='nearest')*m,2)
    return P
# köprüler: (nerede başlar, tepeye varır, tepeden iner, biter, yükseklik)
_k=lambda *q:tuple(xy(p) for p in q)
KOPRU=[(*_k((31.2341,30.0443),(31.2322,30.0440),(31.2280,30.04355),(31.2262,30.0430)),6.2),(*_k((31.2240,30.0415),(31.2222,30.04065),(31.2205,30.0402),(31.2201,30.0391)),4.2),(*_k((31.2175,30.0193),(31.2168,30.0165),(31.2098,30.01455),(31.2075,30.0123)),7.4)]
def kopru(P):
    o=np.zeros(len(P));s=np.arange(len(P))*2.
    for a,b,c,d,h in KOPRU:a,b,c,d=[bul(P,q)*2. for q in(a,b,c,d)];o=np.maximum(o,h*sm(a,b,s)*(1-sm(c,d,s)))
    return o
def yol():
    P=hat();e=np.full(len(P),.10);t=dem(P[:,0],P[:,1]);k=colde(P[:,0],P[:,1]);y=zarf(gf(t,18,mode='nearest'),e,e);return P,gf(y*k+gf(t,60,mode='nearest')*(1-k)+kopru(P),12,mode='nearest')
ILK=xy((31.2334,30.0486)) # başlangıç çizgisi: Mısır Müzesi'nin önü, ilerisi Tahrir
def yerler(P,b):
    s=lambda q:int(bul(P,xy(q))*2-b);c=lambda q:int(bul(P,c_(xy(q)))*2-b)
    return dict(tahrir=s((31.23475,30.0449)),kopru=s((31.2325,30.04403)),gezira=s((31.2262,30.0430)),nil=s((31.22015,30.0389)),abbas=s((31.2174,30.0182)),haram=s((31.2075,30.0123)),kes=int((bul(P,_y)+bul(P,EK))-b),cevre=c((31.1500,29.9900)),mena=c((31.1351,29.98452)),plato=c((31.1331,29.9826)),keops=c((31.13283,29.9795)),kefren=c((31.12835,29.9760)),panorama=c((31.1202,29.9669)),deve=c((31.1231,29.9662)),kopek=c((31.1360,29.9688)),sfenks=c((31.13945,29.9748)))
def genis(Y,son):
    return[(-400,10.4),(Y['tahrir']-40,10.4),(Y['kopru'],9.6),(Y['gezira'],9.6),(Y['nil'],10.4),(Y['abbas'],10.4),(Y['abbas']+160,9.6),(Y['haram'],10.6),(Y['mena']-160,10.6),(Y['mena'],8.8),(Y['plato'],7.8),(Y['panorama'],7.8),(Y['deve']+40,8.6),(Y['kopek']+200,8.6),(Y['sfenks']-80,8.4),(son,9.),(60000,9.)]
def ucurumlar(s,k,y,P,Y,son):# kum tepesinin sırtından geçerken yanı boş kalan yerler: bariyer yok
    n=np.c_[-np.gradient(P[:,1]),np.gradient(P[:,0])];n/=np.hypot(*n.T)[:,None];o=[]
    for q in(-1,1):
        f=lambda e:dem(P[:,0]+n[:,0]*q*e,P[:,1]+n[:,1]*q*e)-y;t=(f(38.)<-1.6)&(s>Y['plato']+60)&(s<son-60)&(gf((k*-q>1/70).astype(float),6)<.12);i=0
        while i<len(t):
            if not t[i]:i+=1;continue
            j=i
            while j+1<len(t) and t[j+1]:j+=1
            a,b=float(s[i])+10,float(s[j])-10
            while b-a>=70:u=b if b-a<=300 else a+220;o.append([int(a),int(u),q,1.4]);a=u+90
            i=j+1
    return sorted(o)
def duzen(s,k,uc,Y,son_,GEN,kop):
    r=random.Random(1799);I=lambda a:int(round((a+BAS)/2));K=lambda a:float(k[I(a)]);duz=lambda a,b,e:all(abs(K(q))<e for q in np.arange(a,b,4));W=lambda a:float(np.interp(a,*zip(*GEN)));col=lambda a:a>Y['plato']-40;ust=lambda a,b:kop[I(a):I(b)].max()>.6;acik=lambda a,b:[u for u in uc if u[0]-10<b and u[1]+10>a]
    dolu=[];bos=lambda a,b:all(b<c or a>d for c,d in dolu);ramps=[];kab=[];eng=[];kas=[];sol=[];hz=[];son=40
    for a in range(360,son_-260,10):# rampa: önü ve ardı düz
        if a-son>(620 if col(a) else 980) and duz(a-40,a+130,1/170) and not ust(a-30,a+140) and not acik(a+12,a+110):ramps.append(dict(s=a,l=19 if not col(a) else 17,d=[-5.6,5.6,0][len(ramps)%3] if not col(a) else [-3.6,3.6,0][len(ramps)%3],w=4.4,h=2.4));dolu.append((a-44,a+140));son=a
    son=60
    for a in range(Y['plato']+60,son_-160,10):# çölde yolun üstünden geçen kum dalgası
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
    P,y=yol();b=bul(P,ILK)*2.;SONQ=bul(P,c_(xy((31.1376,29.97608))))*2-b;s=np.arange(len(P))*2-b;son=int(SONQ);kop=kopru(P);k=egri(P);a,e=int((b-BAS)//2),int((b+son+320)//2);P,y,s,k,kop=P[a:e],y[a:e],s[a:e],k[a:e],kop[a:e];BAS=float(-s[0]);yer=dem(P[:,0],P[:,1]);Y=yerler(P,BAS);GEN=genis(Y,son)
    KOT=round(float(yer[:200].mean()))-2;print('boy',s[-1],'bitiş',son,Y,'en dar',1/abs(k).max(),'eğim',np.diff(y).min()/2,np.diff(y).max()/2,'yer',yer.min(),yer.max(),'KOT',KOT,'yerden',(y-yer).min(),(y-yer).max())
    U=ucurumlar(s,k,y,P,Y,son);print('uçurum',U,sum(q[1]-q[0] for q in U));D=duzen(s,k,U,Y,son,GEN,kop);print({q:len(v) for q,v in D.items()},'viraj',sum(1 for i in range(1,len(k)) if abs(k[i])>1/90>=abs(k[i-1]) and 0<s[i]<son),[r['s'] for r in D['ramps']])
    Q=donus(P);q=np.linspace(y[-1],y[0],len(Q));H=np.r_[np.c_[P,y],np.c_[Q,q][2:-1]]
    H=np.roll(H,-int(BAS/2),axis=0);d=np.r_[0,np.cumsum(np.hypot(*np.diff(np.r_[H,H[:1]],axis=0)[:,:2].T))];n=int(d[-1]//10);t=np.arange(n)*10.;C=np.r_[H,H[:1]];H=np.c_[np.interp(t,d,C[:,0]),np.interp(t,d,C[:,2]),np.interp(t,d,C[:,1])];H[:,1]-=KOT
    N=np.round(H*100).astype(int);dq=np.diff(np.r_[[[0,0,0]],N],axis=0);print('nokta',n)
    KOK=os.path.join(BU,'..','..','src','misir.js');J=lambda a:json.dumps(a,separators=(',',':'))
    w=[[int(a),c] for a,c in GEN if a>=-60 and a<n*10-300];w.insert(0,[0,10.4]);w.append([n*10-300,10.4]);D['ucurum']=U;ku=[];i=0
    kp=[[int(s[i]),int(s[j-1])] for i,j in(lambda z:zip(np.flatnonzero(np.diff(z)==1)+1,np.flatnonzero(np.diff(z)==-1)+1))(np.r_[0,(kop>.7).astype(int)[1:-1],0,0])]
    open(KOK,'w').write('// uretim/misir/hat.py üretir, elle değiştirme. Güzergâh: © OpenStreetMap katkıcıları (ODbL), Overture Maps. Yükseklik: Mapzen Terrain Tiles\nexport const MISIR={bitis:%d,kot:%d,yer:%s,kopru:%s,w:%s,\n%s,\n// her 10 metrede bir nokta, santimetre farkları: x,y,z. Yükseklik %d metreden sayılır\nN:"%s"};\n'%(son,KOT,J(Y),J(kp),J(w),',\n'.join(a_+':'+J(c) for a_,c in D.items()),KOT,' '.join(','.join(map(str,r)) for r in dq)))
    np.savez('/tmp/misirhat.npz',P=P,y=y,s=s,yer=yer,k=k)
