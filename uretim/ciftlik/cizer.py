# Hafif motorun pist dosyasını (public/v/h/pN.bin) kuran ortak çizim ve paketleme araçları
import json,math,struct,io,numpy as np
from collections import defaultdict
from PIL import Image
GN=np.array([-.52,.56,.62]);GN/=np.linalg.norm(GN)# güneş yönü
class Gr:
    __slots__=('v','i','n')
    def __init__(s):s.v=[];s.i=[];s.n=0
G=defaultdict(Gr);QI=np.array([0,1,2,0,2,3])
def isik(n):
    n=np.asarray(n,float);n=n/np.maximum(1e-9,np.linalg.norm(n,axis=-1,keepdims=True));d=np.maximum(0,n@GN);return (.58+.13*n[...,1]+.56*d)[...,None]*np.array([1.04,1.,.94])
def ekle(tex,s,V,UV,C,I,cift=0,kucuk=0,al=0,dek=0,uz=0,kose=None):
    """s: yolun metresi, çizim parçaları buna göre bölünür. kucuk: yalnız yakında çizilir, al: saydam kenarlı, uz: uzak dekor"""
    V=np.asarray(V,float).reshape(-1,3);UV=np.asarray(UV,float).reshape(-1,2);C=np.asarray(C,float);C=C.reshape(-1,3) if C.ndim>1 else C;C=np.clip(np.broadcast_to(C,(len(V),3)),0,2)
    k=(uz,dek,al,tex,cift,kucuk,int(s//130) if not uz else kose or 0)
    if G[k].n+len(V)>60000:k=k[:6]+(k[6]+1000,)
    g=G[k];g.v.append(np.c_[V,UV,C]);g.i.append(np.asarray(I).ravel()+g.n);g.n+=len(V)
def dort(tex,s,a,b,c,d,uv,renk=(1,1,1),n=None,**k):
    """dörtgen; n verilirse yüz o yöne bakar"""
    a,b,c,d=[np.asarray(q,float) for q in(a,b,c,d)];g=np.cross(b-a,c-a)+np.cross(c-a,d-a);n=g if n is None else np.asarray(n,float);I=QI if g@n>=0 else QI[::-1];ekle(tex,s,[a,b,c,d],uv,isik(n)*np.asarray(renk),I,**k)
class Yer:
    """bir noktaya oturan yerel eksen: x sağ, y yukarı, z ileri"""
    def __init__(s,x,y,z,aci=0.):s.o=np.array([x,y,z],float);s.f=np.array([math.sin(aci),0,math.cos(aci)]);s.r=np.array([-math.cos(aci),0,math.sin(aci)])
    def __call__(s,x,y,z):return s.o+s.r*x+s.f*z+np.array([0,y,0])
    def yon(s,x,y,z):return s.r*x+s.f*z+np.array([0,y,0])
def kutu(T,s,tex,x0,x1,y0,y1,z0,z1,renk=(1,1,1),m=3.,alt=False,**k):
    p=lambda *q:T(*q);w,h,l=x1-x0,y1-y0,z1-z0
    dort(tex,s,p(x1,y0,z0),p(x1,y0,z1),p(x1,y1,z1),p(x1,y1,z0),[(0,0),(l/m,0),(l/m,h/m),(0,h/m)],renk,T.yon(1,0,0),**k);dort(tex,s,p(x0,y0,z0),p(x0,y0,z1),p(x0,y1,z1),p(x0,y1,z0),[(0,0),(l/m,0),(l/m,h/m),(0,h/m)],renk,T.yon(-1,0,0),**k)
    dort(tex,s,p(x0,y0,z1),p(x1,y0,z1),p(x1,y1,z1),p(x0,y1,z1),[(0,0),(w/m,0),(w/m,h/m),(0,h/m)],renk,T.yon(0,0,1),**k);dort(tex,s,p(x0,y0,z0),p(x1,y0,z0),p(x1,y1,z0),p(x0,y1,z0),[(0,0),(w/m,0),(w/m,h/m),(0,h/m)],renk,T.yon(0,0,-1),**k)
    dort(tex,s,p(x0,y1,z0),p(x1,y1,z0),p(x1,y1,z1),p(x0,y1,z1),[(0,0),(w/m,0),(w/m,l/m),(0,l/m)],renk,(0,1,0),**k)
    if alt:dort(tex,s,p(x0,y0,z0),p(x1,y0,z0),p(x1,y0,z1),p(x0,y0,z1),[(0,0),(w/m,0),(w/m,l/m),(0,l/m)],np.asarray(renk)*.7,(0,-1,0),**k)
def cubuk(tex,s,a,b,r,renk,m=2.,**k):
    a,b=np.array(a,float),np.array(b,float);t=b-a;l=np.linalg.norm(t);t/=l;u=np.cross(t,[0,1,0]);u=u/np.linalg.norm(u) if np.linalg.norm(u)>.01 else np.array([1.,0,0]);v=np.cross(u,t);q=[u*r+v*r,-u*r+v*r,-u*r-v*r,u*r-v*r]
    for i in range(4):j=(i+1)%4;dort(tex,s,a+q[i],a+q[j],b+q[j],b+q[i],[(0,0),(2*r/m,0),(2*r/m,l/m),(0,l/m)],renk,q[i]+q[j],**k)
def donel(T,s,tex,Y,R,renk,n=14,uk=4.,m=3.,yatay=False,kap=False,**k):
    """dönel yüzey. yatay: ekseni sağ sol (tekerlek, balya), yoksa dikey (silo, kule)"""
    f=(lambda y,a,r:T(y,math.cos(a)*r,math.sin(a)*r)) if yatay else (lambda y,a,r:T(math.cos(a)*r,y,math.sin(a)*r));fn=(lambda y,a:T.yon(y,math.cos(a),math.sin(a))) if yatay else (lambda y,a:T.yon(math.cos(a),y,math.sin(a)))
    for (y0,r0),(y1,r1),c in zip(zip(Y,R),zip(Y[1:],R[1:]),renk):
        V=[];U=[];C=[];l=math.hypot(y1-y0,r1-r0);e=(r0-r1)/max(l,1e-6);b=(y1-y0)/max(l,1e-6)
        for i in range(n+1):
            a=i/n*2*math.pi;N=fn(e,a)if b>=0 else -fn(-e,a);N=(np.asarray(fn(0,a))*b+np.asarray(fn(1,0)-fn(0,0))*e);c_=isik(N)*np.asarray(c);V+=[f(y0,a,r0),f(y1,a,r1)];U+=[(i/n*uk,0),(i/n*uk,l/m)];C+=[c_,c_]
        I=[]
        for i in range(n):o=i*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
        ekle(tex,s,V,U,np.array(C),I,cift=1,**k)
def kure(T,s,tex,c,r,renk,n=8,m=6,**k):
    """yamru yumru gövdeler: c merkez, r üç yarıçap, renk(x,y,z) ya da sabit"""
    V=[];C=[];I=[]
    for j in range(m+1):
        h=(j/m-.5)*math.pi
        for i in range(n+1):
            a=i/n*2*math.pi;d=np.array([math.cos(h)*math.cos(a),math.sin(h),math.cos(h)*math.sin(a)]);p=np.array(c)+d*np.array(r);V.append(T(*p));q=d/np.array(r);C.append(isik(T.yon(*q))*np.asarray(renk(*d) if callable(renk) else renk))
            if j<m and i<n:o=j*(n+1)+i;I+=[o,o+n+1,o+1,o+1,o+n+1,o+n+2]
    ekle(tex,s,V,np.zeros((len(V),2))+.5,np.array(C),I,cift=1,**k)
def jpg(im,q=82):f=io.BytesIO();im.convert('RGB').save(f,'JPEG',quality=q);return f.getvalue(),im.size
def eski(yol):# hazır bir pist dosyasından doku almak için
    b=open(yol,'rb').read();n=struct.unpack('<I',b[:4])[0];H=json.loads(b[4:4+n]);o=4+n+(4-(4+n)%4)%4;return H,lambda x:b[o+x[0]:o+x[0]+x[1]]
def paketle(yol,DOKU,ek,gok,vr=None,vt=None,ham=None):
    """DOKU: ad → ((jpeg,(w,h)), alfa jpeg ya da None, yatayda tekrar). vr: (köşeler, sıra, jpeg). ham: ad → (köşe, sıra) hazır tamponlar"""
    Bf=[];of=[0]
    def add(b):o=of[0];Bf.append(b+b'\0'*(-len(b)%4));of[0]+=len(b)+(-len(b)%4);return[o,len(b)]
    adl=sorted({k[3] for k in G});T=[];ti={}
    for a in adl:(d,sz),al,r=DOKU[a];ti[a]=len(T);T.append(dict(ad=a,w=sz[0],h=sz[1],d=add(d),a=add(al) if al else None,r=r))
    bolge=lambda k:('u',k[6]) if k[0] else('y',k[6]%1000//6)
    bs={}
    for k,g in G.items():v=np.concatenate(g.v);g.v=v;g.i=np.concatenate(g.i);lo,hi=v[:,:3].min(0),v[:,:3].max(0);b=bs.setdefault(bolge(k),[lo,hi]);b[0]=np.minimum(b[0],lo);b[1]=np.maximum(b[1],hi)
    bi={b:i for i,b in enumerate(bs)};BL=[];bv=[];bt=[];n=0;parc=[];ntri=0;io_=0
    for k in sorted(G,key=lambda k:(k[1],k[2],k[0],ti[k[3]],k[4],k[5],bi[bolge(k)],k[6])):
        g=G[k];u=g.v[:,3:5];kay=np.floor((u.max(0)+u.min(0))/2)
        if np.abs(u-kay).max()>31:raise SystemExit(('doku aralığı',k,u.min(0),u.max(0)))
        lo,hi=bs[bolge(k)];sc=np.maximum(hi-lo,1e-3);q=np.empty((len(g.v),16),np.uint8);r=np.zeros((len(g.v),8),'<i2');r[:,:3]=np.round((g.v[:,:3]-lo)/sc*65535-32768).clip(-32768,32767);r[:,4:6]=np.round((u-kay if not k[2] else u-np.array([kay[0],0]))*1024).clip(-32768,32767);q[:]=r.view(np.uint8).reshape(-1,16);q[:,12:15]=np.round(g.v[:,5:]*127.5).clip(0,255).astype(np.uint8);q[:,15]=255
        uq,inv=np.unique(q.view('V16').ravel(),return_inverse=True);ilk=np.full(len(uq),1<<30);np.minimum.at(ilk,inv,np.arange(len(inv)));sr=np.argsort(ilk);ters=np.empty_like(sr);ters[sr]=np.arange(len(sr));q=np.frombuffer(uq[sr].tobytes(),np.uint8).reshape(-1,16);I=ters[inv][g.i]
        if n+len(q)>65000:BL.append((n,np.concatenate(bv),np.concatenate(bt)));bv=[];bt=[];n=io_=0
        bb=np.r_[g.v[:,:3].min(0),g.v[:,:3].max(0)];parc.append(dict(b=len(BL),o=io_,n=len(I),t=ti[k[3]],k=k[5],c=k[4],d=k[1],a=k[2],bb=[round(float(x),1) for x in bb],z=bi[bolge(k)],u=k[0]));bv.append(q);bt.append((I+n).astype('<u2'));n+=len(q);io_+=len(I);ntri+=len(I)//3
    BL.append((n,np.concatenate(bv),np.concatenate(bt)));bl=[dict(n=a,v=add(b.tobytes()),i=add(c.tobytes())) for a,b,c in BL]
    T.append(dict(ad='gok',w=gok[1][0],h=gok[1][1],d=add(gok[0]),a=None))
    H=dict(v=2,lo=[0,0,0],hi=[1,1,1],bolge=[[((h+l)/2).round(4).tolist(),((h-l)/2).round(5).tolist()] for l,h in bs.values()],uvK=1024,parc=parc,tri=ntri,bl=bl,tex=T,sun=GN.round(4).tolist(),**ek)
    for ad,q in(('vr',vr),('vt',vt)):
        if q:H[ad]=dict(v=add(np.asarray(q[0],'<f4').tobytes()),i=add(np.asarray(q[1],'<u2').tobytes()),d=add(q[2]))
    for ad,q in(ham or {}).items():H[ad]=dict(v=add(q[0]),i=add(q[1]))
    j=json.dumps(H,ensure_ascii=False,separators=(',',':')).encode();o=struct.pack('<I',len(j))+j;o+=b'\0'*(-len(o)%4);open(yol,'wb').write(o+b''.join(Bf))
    top=defaultdict(int)
    for p in parc:top[T[p['t']]['ad']]+=p['n']//3
    print(yol.split('/')[-1],round((len(o)+of[0])/1e6,2),'MB',ntri,'üçgen',len(parc),'parça');print(dict(sorted(top.items(),key=lambda q:-q[1])))
