# Büyük Sfenks'in heykeli: fotoğraflara bakılarak uzaklık alanıyla (SDF) yontulur, ağa çevrilir, ışığı ve gölgesi içine işlenir.
#   python3 uretim/misir/sfenks.py → uretim/misir/sfenks.npz (kur.py yalnız bu dosyayı okur; burası ayrıca scikit-image ve fast-simplification ister)
# Yerel eksen: x sağ, y yukarı, z ileri (doğu). Boy 73 m, yükseklik 20 m
import os,sys,math,numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter
BU=os.path.dirname(os.path.realpath(__file__));rng=np.random.default_rng(2560)
_G=gaussian_filter(rng.random((48,48,48)),.55,mode='wrap');_G=(_G-_G.mean())/_G.std()*.5
def nz(x,y,z,o=0):return map_coordinates(_G,[np.mod(np.asarray(q)+o*7.3+i*11.7,48.) for i,q in enumerate((x,y,z))],order=1,mode='grid-wrap')
def fbm(x,y,z,o=0):return nz(x,y,z,o)+.5*nz(x*2.1,y*2.1,z*2.1,o+1)+.25*nz(x*4.3,y*4.3,z*4.3,o+2)
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k):return -smin(-a,-b,k)
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
g=lambda a,b,s,t,c,d:np.exp(-((a-b)/s)**2-((t-c)/d)**2)
def kutu(x,y,z,c,h,r):
    q=[np.abs(p-a)-b+r for p,a,b in zip((x,y,z),c,h)];return np.sqrt(sum(np.maximum(p,0)**2 for p in q))+np.minimum(np.maximum.reduce(q),0)-r
def elips(x,y,z,c,r):
    a=[(p-q)/w for p,q,w in zip((x,y,z),c,r)];k=np.sqrt(sum(p*p for p in a));return (k-1)*min(r)
def kapsul(x,y,z,a,b,ra,rb):
    a,b=np.array(a,float),np.array(b,float);d=b-a;t=np.clip(((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/(d@d),0,1);return np.sqrt((x-a[0]-t*d[0])**2+(y-a[1]-t*d[1])**2+(z-a[2]-t*d[2])**2)-(ra+(rb-ra)*t)
KTM=np.cumsum(np.r_[0,rng.uniform(.55,1.5,26)]);KTG=rng.uniform(-1,1,27) # kaya katmanlarının kalınlığı ve direnci: yumuşak katman içeri oyulur
def katman(x,y,z):
    h=y+.55*nz(x/7,y*0,z/7,4)+.22*nz(x/2.5,y*0,z/2.5,5)+.018*z;i=np.clip(np.searchsorted(KTM,h)-1,0,25);t=(h-KTM[i])/(KTM[i+1]-KTM[i]);ii=KTG[i];return ii*.45+.80*np.sin(np.clip(t,0,1)*math.pi)**.8-.50+.13*np.sin(h*2*math.pi/.47+3*nz(x/5,z/5,y*0,40))
TOP=((-37,8.6),(-34,10.3),(-29,10.9),(-24,10.7),(-16,10.6),(-8,10.9),(0,11.1),(6,11.3),(11,11.3),(14.5,10.1),(17.,7.6),(19.5,4.2))
EN=((-37,4.6),(-34,6.3),(-29,7.2),(-24,6.5),(-16,5.5),(-8,5.5),(0,6.1),(6,6.9),(11,6.9),(15,6.2),(17.5,5.4),(19.5,4.2))
def govde(x,y,z,ince=1):
    a=np.abs(x);t=np.interp(z,*zip(*TOP));w=np.interp(z,*zip(*EN));u=np.clip(y/t,0,1.2);yw=w*(1.34-.50*u-.10*u**3) # aşağıya doğru genişler
    ust=y-t+.9*(a/np.maximum(yw,1))**2.4;d=smax(smax(a-yw,ust,1.6),np.abs(z+8.6)-28.4,1.2)
    oy=katman(x,y,z)*(.42*sm(3.2,6.4,y+1.4*nz(z/7,0*y,x*0,9)+.10*(z+14))+.06);d=d-oy*np.clip(.85+.9*nz(x/3.4,y/5,z/4,14),.1,1.7)+.30*np.exp(-(nz(x/3,y/14,z/3,17)/.07)**2)+(.20*fbm(x*1.1,y*1.9,z*1.1)+.20*nz(x/2.6,y/2.2,z/3.4,15) if ince else 0)
    # onarım taşıyla kaplı alt gövde: düz, basamaklı üst kenarlı
    kp=5.6+1.2*nz(z/5,z*0,x*0,2)+1.6*sm(-14,-26,z)-3.*sm(3,12,z);kp=np.round(kp/.55)*.55;d=np.minimum(d,smax(smax(a-yw-.42,y-kp,.18),np.abs(z+12)-20.,.3))
    but=smax(elips(a,y,z,(6.2,2.6,-28.),(4.1,7.2,8.2)),a-9.0+.10*np.maximum(0,y-2)**1.3,1.6);d=smin(d,but,.9)
    d=np.minimum(d,smin(kutu(a,y,z,(9.6,1.2,-24.2),(1.75,2.0,6.4),1.05),kutu(a,y,z,(9.6,1.,-17.6),(1.7,1.4,1.9),.8),.8)) # arka pençe
    for A,B,C_ in(((8.8,2.,-5.2),(2.0,2.2,3.4),.35),((7.8,3.4,-4.9),(1.8,2.6,2.6),.2),((8.6,1.2,2.2),(1.5,1.5,1.3),.2)):d=np.minimum(d,kutu(a,y,z,A,B,C_)) # böğürdeki taş kaideler
    # kuyruk: sağ butun üstüne kıvrılır
    for p,q,r1,r2 in(((3,1.,-37.2),(9.2,.9,-35.6),.85,.8),((9.2,.9,-35.6),(11.2,.9,-31.6),.8,.75),((11.2,.9,-31.6),(10.2,3.9,-28.2),.75,.6),((10.2,3.9,-28.2),(9.3,6.2,-26.),.6,.35)):d=smin(d,kapsul(x,y,z,p,q,r1,r2),.35)
    # ön ayaklar: uzun, taş kaplı, uçta dört parmak
    b=5.15-.055*(z-12)-.018*np.maximum(0,z-24)**1.55;w2=2.75+.25*sm(28,33,z);pa=smax(smax(np.abs(a-6.35)-w2+.10*np.maximum(0,y-1),y-b+.55*((a-6.35)/2.7)**4,1.5),np.abs(z-20.6)-15.9-.25*np.cos((a-6.35)*2.27),1.7)
    pr=sm(31.5,34.2,z);pa=pa+pr*.42*np.exp(-((np.mod((a-6.35)/1.38+.5,1)-.5)/.13)**2)*(np.abs(a-6.35)<2.5)
    pa=smin(pa,kutu(a,y,z,(8.1,1.4,8.),(2.0,3.4,4.4),1.3),1.2);d=np.minimum(d,pa-(.05*fbm(x,y,z,3) if ince else 0))
    d=smin(d,smax(kutu(x,y,z,(0,6,10.6),(5.6,7.4,6.2),2.6),-999+0*x,.1),1.6)if 0 else d
    d=np.minimum(d,kutu(x,y,z,(0,1.75,19.6),(1.1,1.95,.36),.12));d=np.minimum(d,kutu(x,y,z,(0,.1,24.),(3.4,.55,6.),.1)) # Rüya Steli ve önündeki döşeme
    return np.maximum(d,-y-1.6)
BO=.84 # başın gövdeye oranı
def bas(x,y,z,ince=1):return BO*bas_(x/BO,20-(20-y)/BO,10.4+(z-10.4)/BO,ince)
def bas_(x,y,z,ince=1):
    a=np.abs(x)
    # boyun: önde dar, arkada başörtüsünün altına kadar kalın, aşınmış
    by=smin(elips(x,y,z,(0,11.2,8.2),(3.2,5.4,4.2)),kutu(x,y,z,(0,10.2,5.4),(3.8,4.2,2.7),2.),1.8);by=smin(by,elips(x,y,z,(0,8.4,8.2),(6.4,3.0,7.4)),2.6);by=by-katman(x,y,z)*(.06+.26*sm(10.6,8.6,y))+(.14*fbm(x*1.1,y*1.1,z*1.1,5) if ince else 0)
    # nemes: önden yamuk (tepede 5,4 m, altta 11 m), yandan geriye açılan kama
    t=np.clip((19.9-y)/7.6,0,1);en=2.55+3.05*t**.80;arka=7.7-1.6*np.sqrt(np.clip(t*2.2,0,1))-3.6*t**1.05;on=9.5-.95*t
    ne=smax(a-en,smax(y-20.05+.085*x*x+.045*np.maximum(0,8.6-z)**2,12.15+.16*np.maximum(0,z-6)+.20*nz(x*1.2,y*0,z*1.2,6)-y,.12),.55);arr=arka+.42*np.maximum(0,a-1.2)**1.35*(.35+.65*t);ne=smax(smax(ne,arr-z,1.0),z-on-.42*np.maximum(0,en-a)*0,.28)
    # kumaşın ışınsal ince kıvrımları
    ac=np.arctan2(y-19.2,9.6-z+2.2+0*a);kv=np.sin((y*1.0+(9.6-z)*.52)*2*math.pi/.40);ne=ne+.022*kv*sm(18.9,17.6,y)*sm(9.7,8.6,z);kvo=np.sin((y*1.+a*.18)*2*math.pi/.38);ne=ne+.026*kvo*sm(8.6,9.,z)*sm(2.8,3.3,a)
    ne=ne+(.05*fbm(x*1.5,y*1.5,z*1.5,8) if ince else 0)
    # yüz kütlesi: önü yassı, çenesi köşeli
    hw=2.86-.030*np.maximum(0,15.4-y)**2.3-.020*np.maximum(0,y-17.6)**2;zf=13.62-.30*(a/2.0)**2-.42*np.maximum(0,a-1.45)**2.0+.045*(16-y)-.10*np.maximum(0,y-17.9)**1.7
    F=0.
    F=F+.34*g(a,.95,1.15,y,17.42,.30)*(a<9)        # kaş çıkıntısı
    F=F-.95*g(a,1.18,.74,y,16.66,.46)-.34*g(a,.42,.26,y,16.75,.42) # göz çukuru
    F=F+.74*g(a,1.20,.50,y,16.62,.27)              # göz yuvarlağı
    F=F+.24*g(a,1.2,.62,y,17.0-.10*(a-1.2)**2,.06)+.16*g(a,1.2,.60,y,16.28+.10*(a-1.2)**2,.055) # göz kapakları
    F=F+.50*g(a,0,.42,y,16.35,.95)+.34*g(a,0,.78,y,15.40,.42) # kırık burnun kalan sırtı
    F=F-.30*g(x,.12,.30,y,15.75,.34)-.22*g(x,-.30,.22,y,15.30,.26)
    F=F+.30*g(a,1.62,.72,y,15.15,.80)              # elmacık
    F=F-.20*g(a,1.02,.22,y,14.75,.55)              # burun kanadından ağza inen çizgi
    F=F+.40*g(a,0,1.05,y,14.33,.20)+.36*g(a,0,.88,y,13.86,.19)-.19*g(a,0,.90,y,14.09+.07*a*a,.075)-.16*g(a,1.30,.16,y,14.14,.16)
    F=F-.18*g(a,0,.9,y,13.54,.13)+.36*g(a,0,1.0,y,13.02,.40)
    F=F+.07*sm(18.0,18.12,y)*sm(18.75,18.6,y)+.03*sm(18.6,18.7,y) # alın bandı
    zf=zf+F;yz=smax(smax(a-hw,(z-zf)*.80,.62),smax(y-19.98+.055*x*x+.13*np.maximum(0,z-10.8)**2,12.62+.10*np.maximum(0,12.8-z)**1.5+.10*a*a*.6-y,.42),.34);yz=smax(yz,7.5-z,.3)
    cat=sum((.022+.035*nz(x*.5,z*.5,x*0,k+30))*np.exp(-((y-c-.22*nz(x*.45,z*.45,x*0,k+20))/.05)**2) for k,c in enumerate((17.7,15.5,14.6)));yz=yz+cat*sm(1.2,2.2,a+.8*nz(x,y,z,12))+(.045*fbm(x*1.6,y*1.6,z*1.6,10) if ince else 0)
    # kulak: başörtüsünün önünde, yana açık
    ku=elips(a,y,z,(3.02,16.25,10.05),(.52,1.28,.72));ku=smax(ku,-elips(a,y,z,(3.50,16.35,10.25),(.34,.80,.42)),.10);ku=smin(ku,elips(a,y,z,(3.30,16.2,10.05),(.15,.26,.20)),.08);ku=smin(ku,elips(a,y,z,(3.02,15.18,10.15),(.36,.42,.40)),.18)
    d=smin(yz,ku,.10);d=np.minimum(d,ne);d=smin(d,by,.35);d=smin(d,elips(x,y,z,(0,18.45,13.3),(.24,.5,.42)),.12)
    return d
def hepsi(x,y,z,ince=1):return np.minimum(govde(x,y,z,ince),bas(x,y,z,ince))
def normal(f,p,e=.06):
    n=np.stack([f(*(p+np.eye(3)[i]*e).T)-f(*(p-np.eye(3)[i]*e).T) for i in range(3)],1);return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def golge(p,n,L):# güneşe doğru yürü: 0 gölgede, 1 açıkta
    t=np.full(len(p),.25);r=np.ones(len(p))
    for _ in range(70):q=p+n*.12+L*t[:,None];d=hepsi(*q.T,0);r=np.minimum(r,np.clip(.5+6.*d/t,0,1));t+=np.clip(d*.7,.10,1.6)
    return r
def ortu(p,n):# köşe ve çukur koyuluğu
    o=0.;w=0.
    for h,k in((.25,1.),(.6,.8),(1.3,.6),(2.8,.45)):o=o+k*np.clip((h-hepsi(*(p+n*h).T,0))/h,0,1.4);w+=k
    return np.clip(1-.95*o/w,.12,1)
def bakis(yol,yon,W,H,olc,merkez,L):
    """hızlı önizleme: alanın içinden ışın yürütür"""
    f=np.array(yon,float);f/=np.linalg.norm(f);r=np.cross(f,[0,1,0]);r/=np.linalg.norm(r);u=np.cross(r,f);Y,X=np.mgrid[0:H,0:W];p=np.array(merkez,float)-f*70+r*((X.ravel()-W/2)/olc)[:,None]+u*((H/2-Y.ravel())/olc)[:,None];t=np.zeros(len(p));ac=np.ones(len(p),bool)
    for _ in range(150):
        i=np.flatnonzero(ac)
        if not len(i):break
        d=hepsi(*(p[i]+f*t[i,None]).T);t[i]+=np.clip(d*.62,.02,6);ac[i]=(d>.015)&(t[i]<130)
    v=t<130;q=p[v]+f*t[v,None];n=normal(hepsi,q);l=np.maximum(0,n@L)*golge(q,n,L);c=(.30+.12*n[:,1])*ortu(q,n)+.75*l;im=np.full((H*W,3),(150,180,215.));im[v]=np.clip(c[:,None]*np.array((235,205,160.)),0,255)
    from PIL import Image;Image.fromarray(im.reshape(H,W,3).astype('uint8')).save(yol)

def ag(f,lo,hi,h,hedef):
    from skimage.measure import marching_cubes;import fast_simplification as fs
    X=[np.arange(a,b+h,h) for a,b in zip(lo,hi)];V=np.empty([len(q) for q in X],'f4')
    for i in range(0,len(X[0]),16):x,y,z=np.meshgrid(X[0][i:i+16],X[1],X[2],indexing='ij');V[i:i+16]=f(x.ravel(),y.ravel(),z.ravel()).reshape(x.shape)
    v,t,_,_=marching_cubes(V,0.,spacing=(h,)*3);v=v+np.array(lo);v,t=fs.simplify(v.astype('f4'),t.astype('i4'),target_count=hedef,agg=6.5);return v.astype(float),t
if __name__=='__main__':
    from multiprocessing import Pool
    L=np.array([float(q) for q in os.environ.get('GUNES','-.70,.69,.17').split(',')]);L/=np.linalg.norm(L) # yerel eksende güneş
    IS=[(lambda x,y,z:np.maximum(govde(x,y,z),-(kutu(x,y,z,(0,14.9,8.5),(2.2,3.6,2.2),.5))),(-14,-1.7,-39.5),(14,13.6,38.5),.20,int(os.environ.get('UG',26000))),(lambda x,y,z:np.maximum(bas(x,y,z),9.6-y),(-6.5,9.2,-1),(6.5,20.6,17),.085,int(os.environ.get('UB',18000)))]
    o={}
    for k,(f,lo,hi,h,n) in enumerate(IS):
        v,t=ag(f,lo,hi,h,n);c=v[t].mean(1);a=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]);ek=(np.sum(a*normal(hepsi,c,.12),1)<0);t[ek]=t[ek][:,::-1]
        N=normal(hepsi,v,.05 if k else .09);Q=[(v[i::8],N[i::8]) for i in range(8)];A=np.empty(len(v));G=np.empty(len(v))
        for i in range(8):A[i::8]=ortu(*Q[i]);G[i::8]=golge(*Q[i],L)
        o.update({f'v{k}':v.astype('f4'),f't{k}':t.astype('u2'),f'n{k}':N.astype('f4'),f'a{k}':A.astype('f4'),f'g{k}':G.astype('f4')});print(k,len(v),len(t))
    np.savez_compressed(os.path.join(BU,'sfenks.npz'),**o)
