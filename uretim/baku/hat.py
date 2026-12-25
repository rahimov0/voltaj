# Bakü F1 pistinin orta çizgisi: gerçek sokak noktaları (OpenStreetMap, Overture segment.json) sürüş sırasıyla. python3 hat.py → hat.npz
import json,math,numpy as np,shapely
from scipy.ndimage import gaussian_filter1d as gf,map_coordinates
from scipy.spatial import cKDTree
from shapely.geometry import Polygon,LineString
O=(49.843,40.369);KX=111320*math.cos(math.radians(O[1]));KY=111040
xy=lambda p:((p[0]-O[0])*KX,-(p[1]-O[1])*KY)
# (x, z, köşe yarıçapı). Yarıçap 0: yolun kendi kıvrımı. Virajlar resmî sırayla numaralı
NOKTA=[(740,-352,0),(1043,-481,20),# 1: Neftçilər → Puşkin
(894,-803,20),# 2: Puşkin → Xaqani
(731,-733,0),(571,-668,0),(331,-559,0),(96,-452,18),# 3: Xaqani → Bülbül
(129,-358,0),(182,-236,18),# 4: Bülbül → Zərifə Əliyeva
(21,-165,0),(-67,-112,0),(-103,-88,22),(-103,-14,26),# 5, 6: Neftçilər'in kuzey yarısına geçiş
(-160,29,0),(-253,102,0),(-343,169,0),(-417,220,16),# 7: Əziz Əliyev küçəsi
(-486,28,14),# 8: surun dibi
(-506,28,24),(-532,15,24),(-583,17,13),# 9, 10
(-603,-46,14),# 11
(-702,-18,40),# 12: İstiqlaliyyət küçəsi
(-771,13,0),(-844,49,0),(-900,82,0),(-954,115,34),# 13
(-989,204,0),(-1021,308,60),# 14
(-1022,360,0),(-1012,500,0),(-1011,566,20),# 15: Niyazi küçəsi, yokuş aşağı
(-834,655,0),(-737,697,0),(-655,727,20),# 16: Azneft meydanı → Neftçilər
(-636,642,40),(-598,541,60),(-428,383,40),# 17, 18
(-385,228,40),# 19
(-287,151,0),(-92,5,80),# 20
(-7,-39,0),(225,-137,0),(475,-245,0),(649,-319,0)]
def hat(N0=NOKTA):
    n=len(N0);Q=np.array([p[:2] for p in N0],float);o=[]
    for i,(x,z,r) in enumerate(N0):
        if not r:o.append(Q[i]);continue
        a=Q[i-1]-Q[i];b=Q[(i+1)%n]-Q[i];la,lb=np.hypot(*a),np.hypot(*b);a/=la;b/=lb;f=math.acos(np.clip(a@b,-1,1));t=min(r/math.tan(f/2),la*.49 if N0[i-1][2] else la*.95,lb*.49 if N0[(i+1)%n][2] else lb*.95);p,q=Q[i]+a*t,Q[i]+b*t;r=t*math.tan(f/2)
        m=Q[i]+(a+b)/np.hypot(*(a+b))*r/math.sin(f/2);h0=math.atan2(*(p-m)[::-1]);d=(math.atan2(*(q-m)[::-1])-h0+math.pi)%(2*math.pi)-math.pi;o+=[m+r*np.array([math.cos(h0+d*u),math.sin(h0+d*u)]) for u in np.linspace(0,1,max(3,int(abs(d)*r)))]
    return np.array(o)
def esit(P,ad):# kapalı eğriyi eşit aralığa böl
    P=np.r_[P,P[:1]];d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=int(round(d[-1]/ad));s=np.arange(n)*d[-1]/n;return np.c_[np.interp(s,d,P[:,0]),np.interp(s,d,P[:,1])],d[-1]/n
def yumusat(P,s):return gf(P,s,axis=0,mode='wrap')
def egri(P,ds):t=(np.roll(P,-1,0)-np.roll(P,1,0))/2;h=np.unwrap(np.arctan2(t[:,0],t[:,1]));k=np.diff(np.r_[h,h[:1]+round((h[-1]-h[0])/(2*math.pi))*2*math.pi]);return gf((k+np.roll(k,1))/2/ds,1.5,mode='wrap')
d_=np.load('dem.npz');n_=2**int(d_['Z'])
def dem(x,z):# deniz yüzü 0 (Hazar gerçekte -28 m)
    lon=O[0]+np.asarray(x,float)/KX;lat=O[1]-np.asarray(z,float)/KY;X=((lon+180)/360*n_-d_['x0'])*256-.5;Y=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n_-d_['y0'])*256-.5
    return map_coordinates(d_['D'],[np.atleast_1d(Y).ravel(),np.atleast_1d(X).ravel()],order=1,mode='nearest').reshape(np.shape(X))+28
def binalar():
    o=[]
    for b in json.load(open('building.json')):
        g=b['g'];ad=(b['names'] or {}).get('primary') if b['names'] else None
        for pl in([g['coordinates']] if g['type']=='Polygon' else g['coordinates'] if g['type']=='MultiPolygon' else []):
            p=Polygon([xy(q) for q in pl[0]],[[xy(q) for q in h] for h in pl[1:]]).buffer(0)
            if p.geom_type=='MultiPolygon':p=max(p.geoms,key=lambda q:q.area)
            if not p.is_empty:o.append((p,ad,b['height'],b['num_floors'],b['class']))
    return o
# yarı genişlik hedefi (metre, m): gerçek pist 13 m, sur dibi 7,6 m. Oyun için biraz daha geniş
HEDEF=[(0,10.5),(300,10),(420,9),(700,9),(1500,9),(1560,8.5),(1780,8.5),(2050,8),(2170,6.6),(2480,6.6),(2560,6),(2700,5.6),(2900,5.8),(2990,8),(3700,8.5),(3800,8.5),(4090,9),(4200,9.5),(4650,9),(4720,7.4),(5040,7.4),(5130,9),(5500,10),(5971,10.5)]
# yol yüksekliği: deniz yüzü 0. Uydu yükseklik haritası binaları da saydığı için sokak düzeyi elle okundu
YUK=[(0,3.),(330,3.2),(660,5.4),(960,8.4),(1300,8.2),(1530,7.2),(1770,5),(2080,3.8),(2200,3.3),(2540,3.4),(2700,7),(2800,10.5),(2900,14.5),(3000,20),(3130,24.5),(3270,27.5),(3500,29.6),(3640,28.6),(3725,26.6),(3800,21),(3900,12),(4000,6.4),(4100,3.7),(4200,3.1),(5971,3.)]
def egri_oku(T,s,L):x=np.r_[[a for a,_ in T[:-1]],L];y=np.array([b for _,b in T]);return np.interp(s,x,y)
def kur():
    P,ds=esit(yumusat(esit(hat(),2)[0],1.6),2);B=binalar();tr=shapely.STRtree([b[0] for b in B])
    def bosluk(P):
        t=np.roll(P,-1,0)-np.roll(P,1,0);t/=np.hypot(*t.T)[:,None];sg=np.c_[-t[:,1],t[:,0]];o=np.full((len(P),2),30.)
        for j in range(len(P)):
            for e in(0,1):
                l=LineString([P[j],P[j]+sg[j]*30*(1 if e else -1)])
                for a in tr.query(l,'intersects'):
                    if B[a][1]!='Baku City Circuit' and B[a][0].area>25:o[j,e]=min(o[j,e],shapely.Point(P[j]).distance(l.intersection(B[a][0])))
        return o,sg
    # dar yerde ortala, sonra kalan boşluğa göre daralt
    for _ in range(4):
        o,sg=bosluk(P);s=np.arange(len(P))*ds;w=egri_oku(HEDEF,s,len(P)*ds)+2.6;e=np.where(o[:,0]<w,np.minimum(w-o[:,0],np.maximum(0,(o[:,1]-o[:,0])/2)),0)-np.where(o[:,1]<w,np.minimum(w-o[:,1],np.maximum(0,(o[:,0]-o[:,1])/2)),0);P=P+sg*gf(e,7,mode='wrap')[:,None]*.9;P,ds=esit(yumusat(P,1.2),2)
    from scipy.ndimage import minimum_filter1d
    o,sg=bosluk(P);s=np.arange(len(P))*ds;L=len(P)*ds;w=np.minimum(egri_oku(HEDEF,s,L),minimum_filter1d(o.min(1),9,mode='wrap')-1.7);W=gf(np.clip(w,5.2,11),5,mode='wrap');y=gf(egri_oku(YUK,s,L),14,mode='wrap')
    # yan yana giden iki yol birbirine değmesin
    T=cKDTree(P)
    for _ in range(3):
        for a,b in T.query_pairs(24):
            if min(abs(a-b),len(P)-abs(a-b))>40:
                f=W[a]+W[b]+1.9-np.hypot(*(P[a]-P[b]))
                if f>0:W[a]-=f/2;W[b]-=f/2
    W=gf(np.minimum(W,minimum_filter1d(W,5,mode='wrap')),2,mode='wrap');return P,ds,W,y,o,egri(P,ds)
if __name__=='__main__':
    P,ds,W,y,bos,k=kur();n=len(P)//2*2;assert n==len(P),n;L=n*ds;print('boy',L,'en dar viraj',1/abs(k).max(),'en dar yol',W.min()*2,'eğim',abs(np.gradient(y,ds)).max());np.savez('hat.npz',P=P,ds=ds,W=W,y=y)
    for j in range(0,n,25):print(int(j*ds),'W',round(W[j],1),'boş',bos[j].round(1).tolist())
    Q=np.round(np.c_[P[::2,0],y[::2],P[::2,1]]*100).astype(int);dq=np.diff(np.r_[[[0,0,0]],Q],axis=0);w=[[round(j*ds),round(float(W[j]),2)] for j in range(0,n,10)]+[[round(L),round(float(W[0]),2)]]
    KOK=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.realpath(__file__)),'..','..','src','baku.js')
    open(KOK,'w').write('// uretim/baku/hat.py üretir, elle değiştirme. Güzergâh: © OpenStreetMap katkıcıları (ODbL), Overture Maps\nexport const BAKU={w:'+json.dumps(w,separators=(',',':'))+',\n// her 4 metrede bir nokta, santimetre farkları: x,y,z\nN:"'+' '.join(','.join(map(str,r)) for r in dq)+'"};\n')
