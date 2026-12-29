# Erzurum kar pistinin orta çizgisi: Doğu Anadolu Gözlemevi Yolu, tepeden Konaklı kayak merkezine iniş (OpenStreetMap, Overture segment.json).
# Boş bir klasörde: KUTU=41.08,39.68,41.48,39.94 ile ../baku/1_veri.py segment|building ve ../baku/2_yukseklik.py, sonra python3 hat.py → hat.npz, src/erzurum.js
import json,math,os,numpy as np
from scipy.ndimage import gaussian_filter1d as gf,map_coordinates
O=(41.205,39.785);KX=111320*math.cos(math.radians(O[1]));KY=111030
xy=lambda p:((p[0]-O[0])*KX,-(p[1]-O[1])*KY)
d_=dict(np.load('dem.npz'));n_=2**int(d_['Z'])
def dem(x,z):
    lon=O[0]+np.asarray(x,float)/KX;lat=O[1]-np.asarray(z,float)/KY;X=((lon+180)/360*n_-d_['x0'])*256-.5;Y=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n_-d_['y0'])*256-.5
    return map_coordinates(d_['D'],[np.atleast_1d(Y).ravel(),np.atleast_1d(X).ravel()],order=1,mode='nearest').reshape(np.shape(X))
def esit(P,ad,cev=False):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=int(d[-1]//ad);s=np.arange(n+1)*ad;return np.c_[np.interp(s,d,P[:,0]),np.interp(s,d,P[:,1])]
def egri(P,sg=2.):
    dx,dz=np.gradient(P[:,0]),np.gradient(P[:,1]);h=np.unwrap(np.arctan2(dx,dz));return gf(np.gradient(h)/np.hypot(dx,dz),sg)
def ham():
    S=json.load(open('segment.json'));a=[s for s in S if s['names'] and s['names'].get('primary')=='Doğu Anadolu Gözlemevi Yolu'];a=max(a,key=lambda s:len(s['g']['coordinates']));A=np.array([xy(p) for p in a['g']['coordinates']])
    if dem(*A[0])<dem(*A[-1]):A=A[::-1]
    # aşağıda aynı yolun devamı: kayak merkezinden köye inen il yolu
    en=None
    for s in S:
        if s['subtype']!='road' or s['class']!='secondary':continue
        B=np.array([xy(p) for p in s['g']['coordinates']])
        for q in(B,B[::-1]):
            m=np.hypot(*(q[0]-A[-1]))
            if en is None or m<en[0]:en=(m,q)
    print('ek yer',en[0]);return A,en[1]
BAS=270.   # yarışın başladığı yer: ilk keskin dönüşten sonra, gözlemevinin altında
ENAZ=25.   # en dar viraj yarıçapı. Gerçek yolda 8 metreye inenler var, oyunda biraz açıldı
def hat():
    A,B=ham();P=esit(gf(esit(np.r_[A,B],2),3,axis=0),2)
    for _ in range(400):
        k=abs(egri(P));m=np.clip(gf((k>1/ENAZ).astype(float),9)*4,0,1)[:,None]
        if k.max()<=1/ENAZ:break
        P=esit(P*(1-m)+gf(P,5,axis=0,mode='nearest')*m,2)
    return P
def yol():
    """s=0 başlangıç çizgisi. Döner: çizgi (2 m aralık), yükseklik, başlangıcın gerisindeki boy"""
    P=hat();y=dem(P[:,0],P[:,1]);y=gf(y,16,mode='nearest')
    # eğim sınırı (iniş %15, çıkış %7): araziye en az uzaklaşan ortalama zarf
    def zarf(q,in_,ci):
        u,l=q.copy(),q.copy()
        for i in range(1,len(q)):u[i]=max(u[i],u[i-1]-in_*2);l[i]=min(l[i],l[i-1]+ci*2)
        for i in range(len(q)-2,-1,-1):u[i]=max(u[i],u[i+1]-ci*2);l[i]=min(l[i],l[i+1]+in_*2)
        return(u+l)/2
    return P,gf(zarf(y,.15,.07),8,mode='nearest')
BITIS=9600
GEN=[(-270,8.6),(-60,9.8),(420,9.4),(900,8.6),(2300,8.6),(4000,8.4),(4400,8.8),(6100,8.6),(7600,8.2),(8160,8.2),(8500,8.6),(9300,8.4),(9500,9.6),(12000,9.6)]
def duzen(s,k,y):
    """engeller, buz, tümsekler, rampalar: yolun gerçek kıvrımına göre yerleşir. Aynı veri aynı pisti verir"""
    import random;r=random.Random(25);n=len(s);K=lambda a:float(k[int(round((a+BAS)/2))]);duz=lambda a,b,e:all(abs(K(q))<e for q in np.arange(a,b,4));W=lambda a:float(np.interp(a,*zip(*GEN)))
    dolu=[]
    def bos(a,b):return all(b<c or a>d for c,d in dolu)
    ramps=[];kab=[];eng=[];buz=[];sol=[];hz=[]
    # rampa: önü ve ardı düz yerlerde, sıkıştırılmış kardan
    son=0
    for a in range(330,BITIS-420,10):
        if a-son>760 and duz(a-30,a+105,1/190):ramps.append(dict(s=a,l=17,d=[-3.6,3.6,0][len(ramps)%3],w=4,h=2.1));dolu.append((a-34,a+118));son=a
    # yol boyu tümsek: ikili üçlü dalgalar
    son=60
    for a in range(200,BITIS-160,10):
        if a-son>390 and duz(a-10,a+70,1/75) and bos(a-14,a+74):
            m=2+len(kab)%2;kab+=[[a+10+j*24,22,round(.62+.1*r.random(),2)] for j in range(m)];dolu.append((a-6,a+m*24+16));son=a
    # donmuş tekerlek izi: bozuk zemin
    son=100
    for a in range(160,BITIS-120,10):
        if a-son>420 and bos(a,a+52) and duz(a,a+52,1/45):eng.append([a,a+44+r.randrange(12),round(.19+.05*r.random(),2)]);dolu.append((a-4,a+60));son=a
    # buz: virajların girişinde ve içinde, sert virajda yolun yarısı buzludur, öteki yarısından geçilir; açık yerlerde bütün yolu kaplayabilir. Dar dönüşlerde (46 m altı) buz yoktur
    son=90
    for a in range(120,BITIS-90,6):
        kk=max(abs(K(q)) for q in np.arange(a,a+46,4))
        if a-son>(150 if kk>1/60 else 215) and kk<1/46 and max(abs(K(q)) for q in np.arange(a+46,a+92,4))<1/40 and bos(a,a+52):
            w=W(a);t=(0,1)[len(buz)%2] if kk>1/70 else (3,2,3,0)[len(buz)%4];b=44+r.randrange(30);yan=1 if K(a+30)>0 else -1;d=(-w,w) if t==3 else (yan*w,-yan*w*.05) if t==1 else (-yan*w,yan*w*.05) if t==0 else(-w*.62,w*.62);buz.append([a,a+b,round(min(d),1),round(max(d),1)]);son=a+b
    # kardan adam, kaya buzu, koni; yolu hiçbir zaman kapatmaz
    son=60;i=0
    for a in range(140,BITIS-80,6):
        if a-son>125 and bos(a-8,a+22) and not any(x-14<a<z+6 for x,z,*_ in buz) and duz(a-20,a+20,1/60):
            w=W(a);t=i%5;yan=1 if (i//2)%2 else -1
            if t in(0,3):sol.append(dict(k='saman',s=a,d=round(yan*w*r.uniform(.3,.72),1)));(t==3 and sol.append(dict(k='saman',s=a+5,d=round(-yan*w*r.uniform(.25,.6),1))))
            elif t in(1,4):sol+=[dict(k='tas',s=a+j*4,d=round(yan*w*(.62-j*.13),1)) for j in range(2)]
            else:hz.append(dict(k='kum',s=a+4,d=round(yan*w*.5,1),r=3.8))
            i+=1;son=a
    rows=[];a=150
    while a<BITIS-80:
        if not any(x-6<a<x+26+16 for x in(q['s'] for q in ramps)) and not any(abs(a-o['s'])<9 for o in sol):rows.append(a);a+=215
        else:a+=6
    return dict(ramps=ramps,kabart=kab,engebe=eng,buz=buz,solids=sol,hazards=hz,rows=rows)
def donus(P,y):
    """bitişten başlangıca dönen kapalı hat: yalnız hesap içindir, çizilmez. Yarış yolunu kesmesin diye dağın arkasından dolaşır"""
    a,b=P[-1],P[0];G=[a,a+(P[-1]-P[-8])*12,(-1500,-3300),(1500,-3300),(P[0,0]+260,P[0,1]-420),b+(P[0]-P[8])*2.,b];G=np.array([list(q) for q in G],float);Q=esit(gf(esit(G,2),40,axis=0,mode='nearest'),2);return Q
if __name__=='__main__':
    P,y=yol();s=np.arange(len(P))*2-BAS;k=egri(P);son=int((BITIS+320+BAS)//2);P,y,s,k=P[:son+1],y[:son+1],s[:son+1],k[:son+1]
    print('boy',s[-1],'en dar',1/abs(k).max(),'kot',y[0],y[int((BITIS+BAS)/2)],'eğim',np.diff(y).min()/2,np.diff(y).max()/2,'yerden fark',abs(y-dem(P[:,0],P[:,1])).max())
    D=duzen(s,k,y);print({a:len(b) for a,b in D.items()},'viraj',sum(1 for i in range(1,len(k)) if abs(k[i])>1/60>=abs(k[i-1]) and 0<s[i]<BITIS))
    Q=donus(P,y);q=np.linspace(y[-1],y[0],len(Q));H=np.r_[np.c_[P,y],np.c_[Q,q][2:-1]]
    # başlangıç çizgisi ilk nokta olur; 10 m aralık, kapalı
    H=np.roll(H,-int(BAS/2),axis=0);d=np.r_[0,np.cumsum(np.hypot(*np.diff(np.r_[H,H[:1]],axis=0)[:,:2].T))];n=int(d[-1]//10);t=np.arange(n)*10.;C=np.r_[H,H[:1]];H=np.c_[np.interp(t,d,C[:,0]),np.interp(t,d,C[:,2]),np.interp(t,d,C[:,1])];H[:,1]-=2300
    N=np.round(H*100).astype(int);dq=np.diff(np.r_[[[0,0,0]],N],axis=0);print('nokta',n)
    KOK=os.path.join(os.path.dirname(os.path.realpath(__file__)),'..','..','src','erzurum.js');J=lambda a:json.dumps(a,separators=(',',':'))
    w=[[max(0,a),b] for a,b in GEN if a>=-60];w.append([n*10-300,9.6])
    open(KOK,'w').write('// uretim/erzurum/hat.py üretir, elle değiştirme. Güzergâh: © OpenStreetMap katkıcıları (ODbL), Overture Maps. Yükseklik: Mapzen Terrain Tiles\nexport const ERZ={bitis:%d,w:%s,\n%s,\n// her 10 metrede bir nokta, santimetre farkları: x,y,z. Yükseklik 2300 metreden sayılır\nN:"%s"};\n'%(BITIS,J(w),',\n'.join(a+':'+J(b) for a,b in D.items()),' '.join(','.join(map(str,r)) for r in dq)))
    np.savez('hat.npz',P=P,y=y-2300,s=s,k=k)
