# İstanbul pistini kurar: rota.json, dem.npz ve Overture verisinden → public/v/h/p3.bin + src/istanbul.js
import json,math,re,struct,io,sys,random,numpy as np
from collections import defaultdict
from scipy.ndimage import gaussian_filter1d as gf
from scipy.spatial import cKDTree
import shapely
from shapely.geometry import Polygon,LineString,Point,shape
from PIL import Image,ImageDraw,ImageFont
from bak import dem,O,KX,KY
import yenidoku as YD
import os;KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','');random.seed(7);rng=np.random.default_rng(7);rr=random.uniform
xy=lambda p:((p[0]-O[0])*KX,-(p[1]-O[1])*KY)
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
# ——— güzergâh
P=np.load('xz.npy');i0,i1=640,765
A,B=P[i0],P[i1];ta=(P[i0]-P[i0-12])/12*(i1-i0);tb=(P[i1+12]-P[i1])/12*(i1-i0);u=np.linspace(0,1,i1-i0+1)[:,None]
P[i0:i1+1]=(2*u**3-3*u**2+1)*A+(u**3-2*u**2+u)*ta+(-2*u**3+3*u**2)*B+(u**3-u**2)*tb
P=P[116:];g=gf(P,7,axis=0,mode='nearest');w=sm(560,540,np.abs(np.arange(len(P))-(700-116)).clip(0,900)*0+np.arange(len(P)))[:,None];P=g*w+P*(1-w)
def ornek(P,ad):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=int(d[-1]//ad);s=np.arange(n+1)*ad
    return np.c_[np.interp(s,d,P[:,0]),np.interp(s,d,P[:,1])]
# virajı yumuşat: en küçük yarıçap 36 m
P=ornek(P,2.)
def egr(P):
    t=np.gradient(P,axis=0);h=np.unwrap(np.arctan2(t[:,0],t[:,1]));return np.abs(gf(np.gradient(h)/np.hypot(*t.T),4))
for _ in range(80):
    k=egr(P)
    if k.max()<1/36:break
    m=np.clip(gf((k>1/38).astype(float),12)*4,0,1)[:,None];P=P*(1-m)+gf(P,7,axis=0,mode='nearest')*m;P=ornek(P,2.)
print('uzunluk',len(P)*2,'en dar',round(1/egr(P).max()))
ON=200;P=P-0;s_=np.arange(len(P))*2.-ON;SON=s_[-1]
T_=np.gradient(P,axis=0);T_/=np.hypot(*T_.T)[:,None]
# su maskesi
Wp=[]
for w in json.load(open('water.json')):
    if w['class'] in('ocean','water') and w['g']['type'] in('Polygon','MultiPolygon'):
        for pl in([w['g']['coordinates']] if w['g']['type']=='Polygon' else w['g']['coordinates']):
            q=Polygon([xy(p) for p in pl[0]],[[xy(p) for p in h] for h in pl[1:]]).buffer(0)
            if q.area>40000:Wp.append(q)
SU=shapely.union_all(Wp);shapely.prepare(SU)
su=lambda x,z:shapely.contains_xy(SU,x,z)
ws=su(P[:,0],P[:,1]);br=s_[ws&(s_<6000)];c=(br.min()+br.max())/2;KU0,KU1=c-537,c+537;print('su',br.min(),br.max(),'kuleler',KU0,KU1)
yz=dem(P[:,0],P[:,1]);yz=np.where(ws,3,yz);y=gf(gf(yz,45,mode='nearest'),25,mode='nearest')
kn=[(KU0-1150,None),(KU0-420,66),(KU0,65),(c,68.5),(KU1,65),(KU1+420,58),(KU1+1150,None)];kx=[a for a,_ in kn];ky=[b if b is not None else float(np.interp(a,s_,y)) for a,b in kn]
m=(s_>kx[0])&(s_<kx[-1]);yb=np.interp(s_,kx,ky);y=np.where(m,yb,y);y=gf(y,55,mode='nearest');y=np.maximum(y,3.2);y=gf(y,20,mode='nearest')
print('eğim en çok',np.abs(np.gradient(y,2)).max())
WN=[(0,11.5),(1150,11),(KU0-300,11.5),(KU1+300,11.5),(12200,11),(12700,9.2),(16500,9.2),(16900,10.5),(19000,10.5)]
def lerpK(a,s):
    s=np.asarray(s,float);o=np.full(s.shape,a[-1][1],float);o[s<a[0][0]]=a[0][1]
    for (s0,w0),(s1,w1) in zip(a,a[1:]):
        k=(s>=s0)&(s<s1);u=(s[k]-s0)/(s1-s0);o[k]=w0+(w1-w0)*u*u*(3-2*u)
    return o
Wd=lerpK(WN,s_)
def at(s,d=0.):
    s=np.asarray(s,float);d=np.asarray(d,float);f=np.clip((s+ON)/2,0,len(P)-1.001);i=f.astype(int);u=f-i
    q=[a[i]*(1-u)+a[i+1]*u for a in(P[:,0],P[:,1],y,T_[:,0],T_[:,1])];l=np.hypot(q[3],q[4]);tx,tz=q[3]/l,q[4]/l
    return q[0]-tz*d,q[2],q[1]+tx*d,tx,tz
W=lambda s:np.interp(s,s_,Wd)
OTO=(330,12350)# geniş yol: karşı şeritli
SEHIR=(12500,16750);BITIS=round((SON-330)/10)*10;print('bitiş',BITIS)
ag=cKDTree(P)
road=y
viy=y-yz>6# altı boş: köprü ve viyadük
viy=gf(viy.astype(float),6)>.4
def zemin(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);q,i=ag.query(np.c_[x.ravel(),z.ravel()]);q=q.reshape(x.shape);i=i.reshape(x.shape);e=q-Wd[i];D=dem(x,z);S=su(x,z)
    sol=((x-P[i,0])*-T_[i,1]+(z-P[i,1])*T_[i,0])<0;kar=sol&(s_[i]>OTO[0])&(s_[i]<OTO[1]);e=e-np.where(kar,17,0)
    k=sm(9,62,e);h=(y[i]-.4)*(1-k)+D*k;h=np.where(viy[i],np.minimum(D,y[i]-9),h);return np.where(S,np.where((e>7)|viy[i],-5.,np.minimum(h,y[i]-1.2)),np.maximum(h,.9))
# ——— gölge: 2 m ızgarada bina tepeleri
GN=np.array([-.55,.60,.58]);GN/=np.linalg.norm(GN)
gx0,gz0=P.min(0)-260;gw,gh=((P.max(0)+260-[gx0,gz0])/2).astype(int);tepe=Image.new('F',(gw,gh),-99.);tg=ImageDraw.Draw(tepe)
# ——— parça toplayıcı
class Gr:
    __slots__=('v','i','n','bb')
    def __init__(s):s.v=[];s.i=[];s.n=0
G=defaultdict(Gr);DUZ,YOL,CEPHE,DUKKAN,BETON,AGAC,PALM,SERVI,CIM,RAMPA,BLOK,OK,LEVHA,AFIS,DAMA,KALD,BAYRAK,CATI,SEHIR_,SOKAK,BISI,KORK,BARI,TABELA='duz yol cephe dukkan beton agac palm servi cim rampa blok ok levha afis dama kald bayrak cati sehir sokak bisiklet korkuluk bariyer tabela'.split()
def ekle(tex,s,V,UV,C,I,cift=0,kucuk=0,al=0,dek=0,uz=0,kose=None):
    V=np.asarray(V,float).reshape(-1,3);UV=np.asarray(UV,float).reshape(-1,2);C=np.asarray(C,float);C=C.reshape(-1,3) if C.ndim>1 else C;C=np.clip(np.broadcast_to(C,(len(V),3)),0,2)
    g=G[(uz,dek,al,tex,cift,kucuk,int(s//130) if not uz else kose or 0)];g.v.append(np.c_[V,UV,C]);g.i.append(np.asarray(I).ravel()+g.n);g.n+=len(V)
QI=np.array([0,1,2,0,2,3])
def isik(n):
    n=np.asarray(n,float);n=n/np.maximum(1e-9,np.linalg.norm(n,axis=-1,keepdims=True));d=np.maximum(0,n@GN);return (.60+.12*n[...,1]+.52*d)[...,None]*np.array([1.02,1.,.965])
def dort(tex,s,a,b,c,d,uv,renk=(1,1,1),n=None,**k):
    a,b,c,d=map(np.asarray,(a,b,c,d))
    if n is None:
        n=np.cross(b-a,d-a);
        if k.get('cift') and n@GN<0:n=-n
    ekle(tex,s,[a,b,c,d],uv,isik(np.asarray(n,float))*np.asarray(renk),QI,**k)
def kutu(tex,s,x,y0,z,w,h,l,tx,tz,renk=(1,1,1),m=6.,alt=False,**k):
    # w sağa, l ileri
    r=np.array([-tz,0,tx]);f=np.array([tx,0,tz]);o=np.array([x,y0,z]);U=np.array([0,h,0]);
    for n,a,L in((r,f,l),(-r,-f,l),(f,-r,w),(-f,r,w)):
        c=o+n*(w/2 if L==l and abs(n@r)>.5 else l/2);p,q=c-a*L/2,c+a*L/2;dort(tex,s,p,q,q+U,p+U,[(0,0),(L/m,0),(L/m,h/m),(0,h/m)],renk,n,**k)
    c=[o-r*w/2-f*l/2,o+r*w/2-f*l/2,o+r*w/2+f*l/2,o-r*w/2+f*l/2];uv=[(0,0),(w/m,0),(w/m,l/m),(0,l/m)];dort(tex,s,*[q+U for q in c],uv,renk,(0,1,0),**k)
    if alt:dort(tex,s,*c[::-1],uv,np.array(renk)*.8,(0,-1,0),**k)
def cubuk(tex,s,a,b,r,renk,**k):
    a,b=np.array(a,float),np.array(b,float);t=b-a;l=np.linalg.norm(t);t/=l;u=np.cross(t,[0,1,0]);u=u/np.linalg.norm(u) if np.linalg.norm(u)>.01 else np.array([1.,0,0]);v=np.cross(u,t)
    q=[u*r+v*r,-u*r+v*r,-u*r-v*r,u*r-v*r]
    for i in range(4):
        j=(i+1)%4;dort(tex,s,a+q[i],a+q[j],b+q[j],b+q[i],[(0,0),(r/2,0),(r/2,l/6),(0,l/6)],renk,q[i]+q[j],**k)
# ——— binalar
yazi=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',n)
gor=P[::20];gy=y[::20];gs=s_[::20];gt=cKDTree(gor);BIN=[];adlar={}
for b in json.load(open('building.json')):
    for pl in([b['g']['coordinates']] if b['g']['type']=='Polygon' else b['g']['coordinates'] if b['g']['type']=='MultiPolygon' else []):
        q=np.array([xy(p) for p in pl[0]]);c=q[:-1].mean(0);d,i=gt.query(c);BIN.append((d,i,q,b['height'],b['num_floors'],(b['names'] or {}).get('primary') if b['names'] else None,b['class']))
print('bina',len(BIN))
RENK=[(.86,.86,.86),(.90,.86,.78),(.92,.80,.68),(.84,.82,.78),(.93,.87,.70),(.76,.83,.88),(.92,.76,.68),(.80,.86,.76),(.88,.88,.86),(.90,.84,.80)]
CAT=[(.86,.43,.30),(.80,.40,.28),(.9,.50,.36),(.62,.60,.57),(.70,.68,.65),(.55,.55,.55)]
nb=ny=nu=0;kose_=lambda x,z:(int((x+20000)//1500))*100+int((z+20000)//1500)
def kat(d,a,x,z,s,k,h):
    if h:return h
    if k:return k*3.2+1
    if a<70:return rr(4,8)
    if x>1000 and s>12300:return 3.2*random.choice([4,5,5,6,6,7,8,9,10,5])+1# Kadıköy yakası
    if s<1800:return 3.2*random.choice([4,5,6,7,8,9,12])+1
    if a>2500:return rr(9,18)
    return 3.2*random.choice([2,3,4,4,5,5,6,7])+1
KISA=(3500,6200)
# gerçek yükseklikler (skyscrapercenter.com) ve kendine özgü yapılar. BICIM: ad → (yükseklik, cephe türü, renk)
BICIM={'Çiftçi Towers':(194,3,(.92,1.0,1.08)),'Sigorta Bilgi Ve Gözetim Merkezi':(116,3,(.95,1.02,1.05)),'Akasya Kule':(194,4,(1.,1.,1.)),'İstanbul Oyuncak Müzesi':(11,1,(1.12,1.1,1.02))}
OZEL=[];CAMI=[]
cami_mi=lambda ad,cl:cl=='mosque' or bool(ad and re.search(r'\bCami',ad))
# yolun iki yanındaki boşluk, binanın bütün kenarı boyunca ölçülür (yalnız köşelere bakınca yolu kesen uzun binalar kaçıyordu)
def yolbos(p):
    c=np.array(shapely.segmentize(p,2.).exterior.coords);e,j=ag.query(c);sol=((c-P[j])*np.c_[-T_[j,1],T_[j,0]]).sum(1)<0
    return e-Wd[j]-np.where(sol&(s_[j]>OTO[0])&(s_[j]<OTO[1]),17.5,0),j,sol
for d,i,q,h,k,ad,cl in BIN:
    s=gs[i];uzak=150
    if ad and ('Çamlıca Televizyon' in ad or 'Büyük Çamlıca Camii'==ad):adlar[ad]=tuple(q[:-1].mean(0));continue
    if d>1500 and not(h and h>90):continue
    p=Polygon(q)
    if not p.is_valid:p=p.buffer(0)
    if p.is_empty or p.geom_type!='Polygon' or p.area<28:continue
    cx,cz=p.centroid.x,p.centroid.y;H=kat(d,p.area,cx,cz,s,k,h)
    if ad=='Beylerbeyi Sarayı':OZEL.append((ad,p));continue
    if ad in BICIM:H=BICIM[ad][0]
    kiyi=s>15990 and d<140 and ((cx-P[i*20,0])*-T_[i*20,1]+(cz-P[i*20,1])*T_[i*20,0])>0
    if kiyi:H=5.2 if p.area<900 else 6.4
    if d<uzak:
        p=p.simplify(.9)
        bos,j,sol=yolbos(p)
        if bos.min()<5 and viy[j[bos.argmin()]] and dem(cx,cz)+H<y[j[bos.argmin()]]-6:pass
        elif bos.min()<5:
            if bos.min()<-7:continue
            # yol genişledi: binayı yoldan dışarı kaydır
            t=j[bos.argmin()];n=np.array([-T_[t,1],T_[t,0]])*(-1 if sol[bos.argmin()] else 1)*(5.2-bos.min());p=shapely.affinity.translate(p,*n);cx+=n[0];cz+=n[1]
            if yolbos(p)[0].min()<4.4:continue
        c=np.array(shapely.geometry.polygon.orient(p,1).exterior.coords)[:-1]
        tb=zemin(c[:,0],c[:,1]);y0=tb.min()-1.2;top=zemin(cx,cz)+H
        if su(cx,cz):continue
        tg.polygon([((a-gx0)/2,(b-gz0)/2) for a,b in c],fill=float(top))
        yak=np.array(gor[max(0,i-9):i+10]);typ=random.choices([0,1,2,3,4],[5,5,3.5,.3 if H<34 else 4,.7])[0];ren=np.array(random.choice(RENK))*rr(.9,1.06);ou=random.randrange(8)/8;ov=random.randrange(8)/8;top=max(top,tb.max()+3)
        if cami_mi(ad,cl) and p.area>90:CAMI.append((p,cx,cz,float(tb.min()),s,0));nb+=1;continue
        if ad in BICIM:typ=BICIM[ad][1];ren=np.array(BICIM[ad][2])
        for a in range(len(c)):
            A_,B_=c[a],c[(a+1)%len(c)];l=np.hypot(*(B_-A_))
            if l<.5:continue
            n=np.array([(B_-A_)[1],-(B_-A_)[0]])/l;mid=(A_+B_)/2# orient(+1) xz düzleminde: dış yön
            if ((yak-mid)@n).max()<1:continue
            dk=0;dy,ji=ag.query(mid)
            if kiyi:# sahildeki alçak yapılar: beyaz duvar, boydan boya cam, taşan saçak
                yo=float(zemin(mid[0],mid[1]))-.2;N3=(n[0],0,n[1]);A_,B_=B_,A_
                for y0_,y1_,c_ in((y0,yo+.9,(.95,.95,.93)),(yo+.9,yo+3.4,(.20,.29,.34)),(yo+3.4,top,(1.05,1.05,1.03))):dort(DUZ,s,(A_[0],y0_,A_[1]),(B_[0],y0_,B_[1]),(B_[0],y1_,B_[1]),(A_[0],y1_,A_[1]),[(0,0),(l/6,0),(l/6,.3),(0,.3)],c_,N3)
                for q_ in np.arange(1.6,l-.4,3.2):
                    w_=(B_-A_)/l;m0=A_+w_*(q_-.12)+n*.05;m1=A_+w_*(q_+.12)+n*.05;dort(DUZ,s,(m0[0],yo+.9,m0[1]),(m1[0],yo+.9,m1[1]),(m1[0],yo+3.4,m1[1]),(m0[0],yo+3.4,m0[1]),[(0,0),(.05,0),(.05,.3),(0,.3)],(1.05,1.05,1.03),N3,kucuk=1)
                w_=n*1.1;dort(DUZ,s,(A_[0],top,A_[1]),(B_[0],top,B_[1]),(B_[0]+w_[0],top-.25,B_[1]+w_[1]),(A_[0]+w_[0],top-.25,A_[1]+w_[1]),[(0,0),(l/6,0),(l/6,.2),(0,.2)],(.35,.52,.66),(0,1,0),cift=1);continue
            if s>12300 and dy-Wd[ji]<16 and H>9 and l>3 and ((P[ji]-mid)@n)>2:dk=4.4
            A_,B_=B_,A_;yb=max(y0,0);yo=float(zemin(mid[0],mid[1]))-.2;ww=max(1,round(l/3.2))/8
            if dk:
                nu_=max(1,round(l/6))/8;dort(DUKKAN,s,(A_[0],yo,A_[1]),(B_[0],yo,B_[1]),(B_[0],yo+dk,B_[1]),(A_[0],yo+dk,A_[1]),[(ou,0),(ou+nu_,0),(ou+nu_,.995),(ou,.995)],(1.,1.,1.),(n[0],0,n[1]));yb=yo+dk
            nn=isik(np.array([n[0],0,n[1]]))*ren;vv=(top-yb)/25.6;ov2=round(ov*8)/8
            ekle((CEPHE,typ),s,[(A_[0],yb,A_[1]),(B_[0],yb,B_[1]),(B_[0],top,B_[1]),(A_[0],top,A_[1])],[(ou,ov2),(ou+ww,ov2),(ou+ww,ov2+vv),(ou,ov2+vv)],np.array([nn*.78,nn*.78,nn,nn]),QI)
        cr=np.array(random.choice(CAT))*rr(.85,1.1)
        if not kiyi and H<34 and 60<p.area<520 and len(c)<=6 and random.random()<.62:
            # kiremit kırma çatı
            M=p.minimum_rotated_rectangle;m_=np.array(M.exterior.coords)[:4];a,b=np.hypot(*(m_[1]-m_[0])),np.hypot(*(m_[2]-m_[1]))
            if a<b:m_=np.roll(m_,-1,axis=0);a,b=b,a
            if p.area/(a*b)>.86:
                o=m_.mean(0);m_=o+(m_-o)*1.05;ex=(m_[1]-m_[0])/a;r0,r1=o-ex*(a-b)/2,o+ex*(a-b)/2;hh=b*.24;v=lambda q,yy:(q[0],yy,q[1]);cr=np.array(random.choice(CAT[:3]))*rr(.85,1.1)
                for t in([v(m_[0],top),v(m_[1],top),v(r1,top+hh),v(r0,top+hh)],[v(m_[2],top),v(m_[3],top),v(r0,top+hh),v(r1,top+hh)],[v(m_[1],top),v(m_[2],top),v(r1,top+hh),v(r1,top+hh)],[v(m_[3],top),v(m_[0],top),v(r0,top+hh),v(r0,top+hh)]):
                    t=[np.array(z) for z in t];n=np.cross(t[1]-t[0],t[3]-t[0]);n=n if n[1]>0 else -n;dort(CATI,s,*t,[(0,0),(a/4,0),(a/4-.5,b/6),(.5,b/6)],cr,n)
                nb+=1;continue
        tr=shapely.constrained_delaunay_triangles(p);V=[];
        for t in tr.geoms:V+=[(a,top,b) for a,b in list(t.exterior.coords)[:3]]
        V=np.array(V);ekle(DUZ,s,V,np.c_[V[:,0],V[:,2]]/9%16,isik(np.array([0,1.,0]))*np.array(CAT[3+random.randrange(3)])*rr(.8,1.1),np.arange(len(V)));nb+=1
    else:
        if cami_mi(ad,cl) and ad!='Büyük Mecidiye Camii' and p.area>90 and not su(cx,cz):CAMI.append((p,cx,cz,float(dem(cx,cz))-1,s,1));continue
        kopru=s>2500 and s<6600
        if not kopru and d>(420 if s<12300 else 330) and not(h and h>60):continue
        if kopru and d>700 and random.random()<.35:continue
        if p.area<(60 if d<500 else 110):continue
        m_=np.array(p.minimum_rotated_rectangle.exterior.coords)[:4]
        if len(m_)<4 or su(cx,cz):continue
        if shapely.geometry.LinearRing(m_).is_ccw is False:m_=m_[::-1]
        y0=float(dem(cx,cz))-4;top=y0+4+H;typ=random.choice([0,0,1,1,1,2,2]) if H<40 else random.choice([3,3,2]);ren=np.array(random.choice(RENK))*rr(.92,1.06);typ,ren=(BICIM[ad][1],np.array(BICIM[ad][2])) if ad in BICIM else (typ,ren);yak=gor[max(0,i-22):i+23];ks=kose_(cx,cz);ou=random.randrange(8)/8
        far=dict(uz=1,kose=ks)
        for a in range(4):
            A_,B_=m_[a],m_[(a+1)%4];l=np.hypot(*(B_-A_));n=np.array([(B_-A_)[1],-(B_-A_)[0]])/max(l,.1)
            if ((yak-(A_+B_)/2)@n).max()<1:continue
            A_,B_=B_,A_;nn=isik(np.array([n[0],0,n[1]]))*ren;ww=max(1,round(l/3.2))/8;ekle((CEPHE,typ),s,[(A_[0],y0,A_[1]),(B_[0],y0,B_[1]),(B_[0],top,B_[1]),(A_[0],top,A_[1])],[(ou,ou),(ou+ww,ou),(ou+ww,ou+(H+4)/25.6),(ou,ou+(H+4)/25.6)],nn,QI,**far)
        if top<gy[i]+40:
            cr=np.array(random.choice(CAT[:4]))*rr(.85,1.08);ekle(DUZ,s,[(a,top,b) for a,b in m_],[(0,0),(1,0),(1,1),(0,1)],isik(np.array([0,1.,0]))*cr,QI,**far)
        ny+=1
print('yakın bina',nb,'uzak',ny)
TP=np.array(tepe)
def golge(x,yy,z):
    x,yy,z=map(lambda a:np.asarray(a,float),(x,yy,z));o=np.zeros(x.shape)
    for t in np.arange(3,75,3.):
        X=((x+GN[0]*t-gx0)/2).astype(int);Z=((z+GN[2]*t-gz0)/2).astype(int);o=np.maximum(o,TP[Z.clip(0,gh-1),X.clip(0,gw-1)]>yy+GN[1]*t+.3)
    return 1-.42*o
# ——— yol
def serit(tex,s0,s1,ad,D,YY,U,vs,renk=1.,gol=False,nrm=None,cift=0,ok=None,dek=0,bol=132.):
    """D(s)->[n] enine konumlar; YY enine yükseklik farkı"""
    a=s0
    while a<s1-.01:
        b=min(s1,a+bol);n=max(1,int(math.ceil((b-a)/ad)));S=np.linspace(a,b,n+1);d=np.array([D(s) for s in S]);m=d.shape[1]
        X,Y0,Z,tx,tz=at(np.repeat(S[:,None],m,1),d);Y1=Y0+np.asarray(YY);uv=np.stack([np.broadcast_to(np.asarray(U,float),d.shape),np.repeat(((S-a)/vs+(a/vs)%1)[:,None],m,1)],-1)
        V=np.stack([X,Y1,Z],-1);c=np.ones(d.shape)*1.
        if nrm is None:N_=np.zeros(V.shape);N_[...,1]=1
        else:
            nn=np.asarray(nrm,float);N_=np.stack([-tz*nn[:,0],np.broadcast_to(nn[:,1],d.shape),tx*nn[:,0]],-1)
        C=isik(N_)*np.asarray(renk)
        if gol:C=C*golge(X,Y1,Z)[...,None]
        I=[]
        for i in range(n):
            if ok is not None and not ok((S[i]+S[i+1])/2):continue
            for k in range(m-1):o=i*m+k;I+=[o,o+1,o+m,o+1,o+m+1,o+m]
        if I:ekle(tex,a+.1,V,uv,C,I,cift=cift,dek=dek)
        a=b
S0,S1=-ON+4,SON-4;Wf=lambda s:float(W(s));vi=lambda s:bool(viy[min(len(viy)-1,max(0,int((s+ON)/2)))]);oto=lambda s:OTO[0]<s<OTO[1]
YR=(1.12,1.12,1.13)
for a_,b_,t_ in((S0,S0+528,YOL),(S0+528,12400,YOL),(12400,S1,SEHIR_)):serit(t_,a_,b_,4,lambda s:[k*(Wf(s)+.25) for k in(-1,-.5,0,.5,1)],0,[0,.25,.5,.75,1],36,YR,gol=True)
# karşı yön
kd=lambda s:Wf(s)+1.7;kw=14.5;acik=lambda s:min(1,max(.02,min((s-OTO[0])/160,(OTO[1]-s)/160)))
serit(YOL,*OTO,8,lambda s:[-kd(s)-kw*acik(s),-kd(s)-kw*acik(s)/2,-kd(s)],0,[1,.5,0],36,(1.08,1.08,1.09),gol=True)
# bariyer: iç yüz + üst + dış yüz
def bariyer(f,q,a,b,ok=None,renk=(1.12,1.1,1.06),gol=True):
    pr=[(.2,0,0),(.38,.28,.3),(.46,.92,.92),(.68,.92,1.),(.72,.0,.05)];nn=[(-q,.25),(-q,.5),(-q,.6),(q*.3,1),(q,.2)]
    if q<0:pr=pr[::-1];nn=nn[::-1]
    serit(BARI,a,b,8,lambda s:[f(s)+q*p[0] for p in pr],[p[1] for p in pr],[p[2] for p in pr],4,renk,nrm=nn,cift=1,ok=ok,gol=gol)
DZ=lambda s:KU0-420<s<KU1+420 or s>16950;SH=lambda s:s<OTO[0] or s>=12350;ORTA=lambda s:not DZ(s) and not SH(s)
bariyer(Wf,1,S0,S1,ok=lambda s:ORTA(s) and vi(s));bariyer(lambda s:-Wf(s),-1,S0,S1,ok=oto)
# ince direk: yola bakan tek yüz
def direk(s,x,y0,z,w,h,tx,tz,renk):
    a=np.array([-tz,0,tx])*w*.5+np.array([tx,0,tz])*w*.6;o=np.array([x,y0,z],float);U=np.array([0,h,0]);dort(DUZ,s,o-a,o+a,o+a+U,o-a+U,[(0,0),(.1,0),(.1,.2),(0,.2)],renk,(-tz*.3,.6,tx*.3),kucuk=1,cift=1)
# oto korkuluk: dalgalı çelik ray ve direkler
def celik(f,q,a,b,ok):
    serit(DUZ,a,b,8,lambda s:[f(s)+q*t for t in(.30,.22,.34,.22,.30)],[.42,.50,.60,.70,.78],[0,.2,.4,.6,.8],8,(.98,1.,1.02),nrm=[(-q,-.5),(-q,.7),(-q,-.35),(-q,.7),(-q,.9)],cift=1,ok=ok)
    for s in np.arange(a+3,b,4):
        if not ok(s):continue
        x,yy,z,tx,tz=at(s,f(s)+q*.42);direk(s,x,yy-.4,z,.18,1.18,tx,tz,(.62,.65,.68))
celik(Wf,1,S0,S1,lambda s:ORTA(s) and not vi(s));celik(lambda s:-kd(s)-kw*acik(s),-1,*OTO,lambda s:not vi(s));bariyer(lambda s:-kd(s)-kw*acik(s),-1,*OTO,ok=vi)
# şehirde bordür taşı ve yaya korkuluğu
def yaya(q,ok):
    serit(BARI,S0,S1,8,lambda s:[q*(Wf(s)+t) for t in((.12,.2,.62) if q>0 else(.62,.2,.12))],[0,.2,.2] if q>0 else[.2,.2,0],[0,.08,.25],4,(1.12,1.1,1.05),nrm=[(-q,.3),(-q*.5,1),(0,1)] if q>0 else[(0,1),(-q*.5,1),(-q,.3)],cift=1,ok=ok,gol=True)
    for y0,y1 in((1.02,1.12),(.30,.36)):serit(DUZ,S0,S1,8,lambda s:[q*(Wf(s)+.42)]*2,[y0,y1],[0,.1],8,(.36,.47,.42),nrm=[(-q,.5)]*2,cift=1,ok=ok)
    for s in np.arange(S0,S1-2.4,2.4):
        if not ok(s):continue
        V=[]
        for t,yy in((0,.28),(2.4,.28),(2.4,1.1),(0,1.1)):x,y_,z,*_=[float(k) for k in at(s+t,q*(Wf(s+t)+.42))];V.append((x,y_+yy,z))
        ekle(KORK,s,V,[(0,0),(1,0),(1,1),(0,1)],(1.05,1.05,1.05),QI,cift=1,al=1,kucuk=1)
yaya(1,lambda s:SH(s) and not DZ(s));yaya(-1,SH)
# sahilde ve köprüde korkuluk
def korkuluk(f,a,b,renk,h=1.1,ok=None):
    for yy in(.42,.8,1.18):serit(DUZ,a,b,12,lambda s:[f(s),f(s)],[yy,yy+.1],[0,.02],8,renk,nrm=[(1,.6),(1,.6)],cift=1,ok=ok)
    for s in np.arange(a+2,b,4):
        if ok and not ok(s):continue
        x,yy,z,tx,tz=at(s,f(s));direk(s,x,yy+.15,z,.14,1.15,tx,tz,renk)
for a_,b_,rn in((KU0-424,KU1+424,(.75,.77,.8)),(16944,S1,(.86,.89,.92))):
    korkuluk(lambda s:Wf(s)+.5,a_,b_,rn);serit(BARI,a_,b_,8,lambda s:[Wf(s)+.2,Wf(s)+.26,Wf(s)+.9],[0,.22,.22],[0,.1,.4],4,(1.1,1.08,1.04),nrm=[(-1,.4),(-.4,1),(0,1)],cift=1,gol=True)
# Caddebostan bisiklet yolu
serit(BISI,16960,S1,8,lambda s:[Wf(s)+6.2,Wf(s)+8.6],.06,[0,1],8,(1.05,1.05,1.05),gol=True,ok=lambda s:not vi(s))
# kaldırımlar
kal=lambda s:not vi(s)
serit(KALD,12350,S1,8,lambda s:[Wf(s)+(2.75 if not DZ(s) else .7),Wf(s)+4.2,Wf(s)+5.8],.02,[0,1.05,2.1],2.4,(1.0,.97,.93),gol=True,ok=kal);serit(KALD,12350,S1,8,lambda s:[-Wf(s)-5.8,-Wf(s)-4.2,-Wf(s)-2.75],.02,[0,1.05,2.1],2.4,(1.0,.97,.93),gol=True,ok=kal)
for q in(-1,1):serit(SOKAK,S0,S1,8,lambda s:sorted([q*(Wf(s)+.55),q*(Wf(s)+2.8)]),.015,[0,.45],5,(1.08,1.08,1.08),gol=True,ok=lambda s:SH(s) and not(q>0 and DZ(s)) and kal(s))
serit(KALD,S0,OTO[0],8,lambda s:[Wf(s)+2.75,Wf(s)+5.8],.02,[0,2.1],2.4,1,gol=True)
serit(KALD,S0,OTO[0],8,lambda s:[-Wf(s)-5.8,-Wf(s)-2.75],.02,[0,2.1],2.4,1,gol=True)
# orta refüjde çim
serit(DUZ,*OTO,8,lambda s:[-kd(s),-Wf(s)-.6],.05,[0,.2],9,(.62,.66,.50))
# ——— tabliye altı: köprü ve viyadük ayakları
def araliklar(m):
    d=np.flatnonzero(np.diff(np.r_[0,m.astype(int),0]));return[(s_[a],s_[min(b,len(s_)-1)]) for a,b in zip(d[::2],d[1::2])]
VA=araliklar(viy);print('viyadük',VA)
for a,b in VA:
    a=max(a,S0);b=min(b,S1);L_=lambda s:-kd(s)-kw-1 if oto(s) else -Wf(s)-1;R_=lambda s:Wf(s)+1
    serit(BARI,a,b,12,lambda s:[L_(s),L_(s)],[-3.2,.0],[0,.5],8,(1.0,1.0,1.02),nrm=[(-1,0),(-1,0)],cift=1);serit(BARI,a,b,12,lambda s:[R_(s),R_(s)],[-3.2,.0],[0,.5],8,(1.0,1.0,1.02),nrm=[(1,0),(1,0)],cift=1)
    serit(BARI,a,b,12,lambda s:[L_(s),R_(s)],-3.2,[0,6],8,(.5,.52,.55),nrm=[(0,-1),(0,-1)],cift=1)
    for s in np.arange(a+15,b,42):
        if KU0-5<s<KU1+5:continue
        for d_ in((L_(s)+R_(s))/2-9,(L_(s)+R_(s))/2+9):
            x,yy,z,tx,tz=at(s,d_);g0=float(dem(x,z))-2
            if yy-3.2-g0>2:kutu(BETON,s,x,g0,z,3.2,yy-3.2-g0,2.2,tx,tz,(1.02,1.,.97))
# ——— 15 Temmuz Şehitler Köprüsü
c=(KU0+KU1)/2;GRI=(.80,.84,.87);dl=-Wf(c)-1.7-kw-3.4;dr=Wf(c)+3.4;kab=[]
for s in(KU0,KU1):
    for d_ in(dl,dr):
        x,yy,z,tx,tz=at(s,d_)
        for k in range(8):kutu(DUZ,s,x,-3+21*k,z,5.2-.18*k,21,7-.3*k,tx,tz,np.array(GRI)*(1-.02*(k%2)))
    for yy in(52,104,160):
        a=np.array(at(s,dl)[0:3]);b=np.array(at(s,dr)[0:3]);a[1]=b[1]=yy;x,_,z,tx,tz=at(s,(dl+dr)/2);kutu(DUZ,s,x,yy,z,dr-dl,5,4.5,tx,tz,GRI,alt=True)
KY_=lambda s:165-(165-74)*(1-((s-c)/537)**2) if KU0<=s<=KU1 else None
def kablo(s):
    if s<KU0:return max(float(at(s)[1])+1,165-(KU0-s)/400*(165-62))
    if s>KU1:return max(float(at(s)[1])+1,165-(s-KU1)/400*(165-60))
    return KY_(s)
for d_ in(dl,dr):
    S=np.arange(KU0-396,KU1+397,17.9)
    for a,b in zip(S,S[1:]):
        p,q=[(float(at(t,d_)[0]),kablo(t),float(at(t,d_)[2])) for t in(a,b)];cubuk(DUZ,a,p,q,.42,GRI)
    for s in np.arange(KU0+13,KU1-8,13.4):
        x,yy,z,tx,tz=at(s,d_);cubuk(DUZ,s,(x,float(yy),z),(x,kablo(s),z),.085,(.72,.76,.8),kucuk=1)
# ——— zemin
HU=20.;cx0,cz0=np.floor(P.min(0)/HU)*HU-240;nx,nz=((P.max(0)+240-[cx0,cz0])/HU).astype(int)+1
XX,ZZ=np.meshgrid(cx0+np.arange(nx)*HU,cz0+np.arange(nz)*HU);dd,ii=ag.query(np.c_[XX.ravel(),ZZ.ravel()]);dd=dd.reshape(XX.shape);ii=ii.reshape(XX.shape)
YYs=np.where(dd<330,0,0.);k=dd<330;YYs[k]=zemin(XX[k],ZZ[k])
# yeşil alan
YE=[]
for l in json.load(open('land_use.json')):
    if l['subtype'] in('park','cemetery','horticulture') or l['class'] in('grass','recreation_ground','military','university'):
        for pl in([l['g']['coordinates']] if l['g']['type']=='Polygon' else l['g']['coordinates'] if l['g']['type']=='MultiPolygon' else []):YE.append(Polygon([xy(p) for p in pl[0]]).buffer(0))
YE=shapely.union_all(YE);shapely.prepare(YE);yes=lambda x,z:shapely.contains_xy(YE,x,z)
def zrenk(x,z,s=None,d=None):
    n=np.sin(x/37)*np.cos(z/29)*.06+np.sin(x/11+z/17)*.04;g=yes(x,z)
    if s is not None:g=g|((s>1300)&(s<12300)&(d<70))|((s>16950)&(d<45))
    kuru=.5+.5*np.sin(x/53+np.sin(z/71)*2)*np.cos(z/47);a=np.array([.56,.63,.39])*(1-kuru[...,None])+np.array([.67,.66,.44])*kuru[...,None];b=np.array([.80,.79,.77]);w=np.where(g,1.,0.)
    if s is not None:w=np.maximum(w,np.where((s>250)&(s<12350),np.clip((330-d)/200,.25,.85),0))# yol çevresi çıplak beton değil: kuru ot ve toprak
    return (a*w[...,None]+b*(1-w[...,None]))*(1+n[...,None])
RG=zrenk(XX,ZZ,s_[ii],dd);gz_,gx_=np.gradient(YYs,HU);NN=np.stack([-gx_,np.ones_like(gx_),-gz_],-1);CC=isik(NN)*RG;CC[k]*=golge(XX[k],YYs[k],ZZ[k])[...,None]
tri=0;hc=defaultdict(list)
for j in range(nz-1):
    for i in range(nx-1):
        q=[(j,i),(j,i+1),(j+1,i+1),(j+1,i)];D_=[dd[a] for a in q]
        if min(D_)>200 or max(D_)>329 or all(YYs[a]<=-4.9 for a in q):continue
        hc[int(s_[ii[j,i]]//130)].append((j,i))
for ks,L_ in hc.items():
    ix={};V=[];U=[];C=[];I=[]
    for j,i in L_:
        f=[]
        for a in((j,i),(j,i+1),(j+1,i+1),(j+1,i)):
            if a not in ix:ix[a]=len(V);V.append((XX[a],YYs[a],ZZ[a]));U.append(((XX[a]-cx0)/10-(ks*0),(ZZ[a]-cz0)/10));C.append(CC[a])
            f.append(ix[a])
        I+=[f[0],f[3],f[1],f[1],f[3],f[2]]
    U=np.array(U);U-=np.floor(U.min(0));ekle(CIM,ks*130+.1,V,U*.999,np.array(C)*1.18,I)
# yan sokaklar ve kavşak kolları: gerçek yerlerinde, araziye serili
def yerY(x,z):
    fx=(np.asarray(x)-cx0)/HU;fz=(np.asarray(z)-cz0)/HU;i=np.clip(fx.astype(int),0,nx-2);j=np.clip(fz.astype(int),0,nz-2);u=fx-i;w=fz-j;a,b,c_,d=YYs[j,i],YYs[j,i+1],YYs[j+1,i],YYs[j+1,i+1]
    return np.where(u+w<1,a+(b-a)*u+(c_-a)*w,d+(c_-d)*(1-u)+(b-d)*(1-w))
GS=dict(residential=6.,tertiary=8.,secondary=10.5,primary=11.,trunk=10.,motorway=11.,living_street=5.,service=4.2,unclassified=6.,pedestrian=5.);ns=0;YANT=[]
for sg in json.load(open('segment.json')):
    w=GS.get(sg['class'])
    if not w or sg['subtype']!='road' or(sg['level_rules'] and any((r_['value'] or 0)!=0 for r_ in sg['level_rules'])):continue
    if sg['subclass'] in('link',):w=6.5
    p=np.array([xy(q) for q in sg['g']['coordinates']]);L_=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    if L_[-1]<6:continue
    n=max(1,int(round(L_[-1]/8)));t=np.linspace(0,L_[-1],n+1);x=np.interp(t,L_,p[:,0]);z=np.interp(t,L_,p[:,1]);e,i=ag.query(np.c_[x,z])
    if e.min()>150:continue
    sol=((x-P[i,0])*-T_[i,1]+(z-P[i,1])*T_[i,0])<0;ic=e-Wd[i]-np.where(sol&(s_[i]>OTO[0])&(s_[i]<OTO[1]),16.4,0)
    var=(ic>w*.5+(.9 if 1 else 0))&(e<155)&~su(x,z)&~(viy[i]&(e<45));tx=np.gradient(x);tz=np.gradient(z);l=np.hypot(tx,tz)+1e-9;tx/=l;tz/=l
    X=np.stack([x+tz*w/2,x-tz*w/2],1);Z=np.stack([z-tx*w/2,z+tx*w/2],1);Y=yerY(X,Z)+.13;Y=np.maximum(Y,yerY(x,z)[:,None]+.08)
    if np.abs(np.diff(Y[:,0])).max(initial=0)>3:continue
    I=[]
    for k in range(n):
        if var[k] and var[k+1] and(k and var[k-1] or k+2<=n and var[k+2]):o=k*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
    if not I:continue
    if sg['class'] in('residential','tertiary','living_street','secondary'):YANT+=[(float(x[k]),float(z[k]),float(tx[k]),float(tz[k]),w,float(s_[i[k]]),float(ic[k])) for k in range(n) if var[k]]
    ns+=len(I)//3;c_=golge(X,Y,Z)[...,None]*isik(np.array([0,1.,0]))*np.array([1.05,1.05,1.05]);ekle(SOKAK,float(np.clip(s_[i[n//2]],S0,S1)),np.stack([X,Y,Z],-1),np.stack([np.tile([0,w/5],(n+1,1)),np.repeat((t/5%8)[:,None] if n<3 else (t/5)[:,None]-np.floor(t[0]/5),2,1)],-1),c_,I,cift=1,dek=1)
print('sokak üçgen',ns)
# uzak arazi: 100 m; adalar dahil
def uzakarazi(x0,x1,z0,z1,h,renk,mask):
    xs=np.arange(x0,x1+h,h);zs=np.arange(z0,z1+h,h);X,Z=np.meshgrid(xs,zs);Y=dem(X,Z);S=su(X,Z);d,i=ag.query(np.c_[X.ravel(),Z.ravel()]);d=d.reshape(X.shape);Y=np.where(S|(Y<.6),-9,Y-2.2);gz,gx=np.gradient(Y,h);C=isik(np.stack([-gx,np.ones_like(gx),-gz],-1))*renk(X,Z);hh=defaultdict(list)
    for j in range(len(zs)-1):
        for i in range(len(xs)-1):
            q=[(j,i),(j,i+1),(j+1,i+1),(j+1,i)]
            if max(Y[a] for a in q)<-8 or not mask(d[j,i],X[j,i],Z[j,i]):continue
            hh[kose_(X[j,i],Z[j,i])].append(q)
    for ks,L_ in hh.items():
        ix={};V=[];U=[];Cc=[];I=[]
        for q in L_:
            f=[]
            for a in q:
                if a not in ix:ix[a]=len(V);V.append((X[a],Y[a],Z[a]));U.append((X[a]/60,Z[a]/60));Cc.append(C[a])
                f.append(ix[a])
            I+=[f[0],f[3],f[1],f[1],f[3],f[2]]
        U=np.array(U);U-=np.floor(U.min(0));ekle(CIM,0,V,U*.98,np.array(Cc)*1.15,I,uz=1,kose=ks)
uzakarazi(P[:,0].min()-2600,P[:,0].max()+2600,P[:,1].min()-1500,P[:,1].max()+1500,100,lambda x,z:zrenk(x,z)*np.array([.93,.93,.93]),lambda d,x,z:130<d<2500)
uzakarazi(-3000,9500,8000,18500,170,lambda x,z:np.broadcast_to(np.array([.50,.60,.38]),x.shape+(3,)),lambda d,x,z:d>2500 and z>9500)
def silindir(tex,x,z,Y,R,renk,n=14,s=0,**k):
    for (y0,r0),(y1,r1),c_ in zip(zip(Y,R),zip(Y[1:],R[1:]),renk):
        V=[];U=[];C=[];I=[]
        for i in range(n+1):
            a=i/n*6.28318;nn=isik(np.array([math.cos(a),(r0-r1)/max(1,y1-y0),math.sin(a)]))*np.array(c_)
            for yy,r in((y0,r0),(y1,r1)):V.append((x+math.cos(a)*r,yy,z+math.sin(a)*r));U.append((i/n*4,yy/12%1+(yy-y0)/12*0));C.append(nn)
            if i<n:o=i*2;I+=[o,o+1,o+2,o+1,o+3,o+2]
        ekle(tex,s,V,U,np.array(C),I,cift=1,**k)
hat=LineString(P);UST=[]
for sg in json.load(open('segment.json')):
    if sg['class'] in('footway','primary','secondary','tertiary','residential','trunk','motorway','standard_gauge','light_rail','pedestrian','steps') and sg['level_rules'] and any((r['value'] or 0)>0 for r in sg['level_rules']):
        l=LineString([xy(p) for p in sg['g']['coordinates']]);q=l.intersection(hat)
        for p in(q.geoms if hasattr(q,'geoms') else[q]):
            if p.is_empty or p.geom_type!='Point':continue
            i=int(hat.project(p)/hat.length*(len(P)-1));e,i=ag.query((p.x,p.y));s=s_[i];f=l.project(p);a,b=l.interpolate(max(0,f-3)),l.interpolate(f+3);t=np.array([b.x-a.x,b.y-a.y]);t/=max(1e-6,np.hypot(*t));cr=abs(t[0]*T_[i,1]-t[1]*T_[i,0])
            if cr<.55 or viy[i] or s<150 or s>BITIS-60 or any(abs(s-u)<70 for u,*_ in UST):continue
            yaya=sg['class'] in('footway','pedestrian','steps');UST.append((s,p.x,p.y,t,yaya,sg['class']))
print('üst geçit',[(round(u[0]),u[4]) for u in UST])
UST_S=UST
# ——— tanınan yerler: konumlar gerçek veriden, biçimler sadeleştirilmiş
REZ=[];AGEK=[];DURAK_ARAC=[];RT=random.Random(11)
def dolu(x,z):
    for cx_,cz_,hw,hl,tx,tz in REZ:
        a,b=x-cx_,z-cz_
        if abs(a*-tz+b*tx)<hw and abs(a*tx+b*tz)<hl:return True
    return False
def rez(s,d,hw,hl):q=[float(k) for k in at(s,d)];REZ.append((q[0],q[2],hw,hl,q[3],q[4]))
def bina_yok(s,d,r_=1):
    q=at(s,d);X=int((float(q[0])-gx0)/2);Z=int((float(q[2])-gz0)/2);return TP[max(0,Z-r_):Z+r_+1,max(0,X-r_):X+r_+1].max()<-90
yer3=lambda s,d,h=0.:(lambda q:np.array([float(q[0]),float(q[1])+h,float(q[2])]))(at(s,d))
yery=lambda s,d:(lambda q:float(zemin(np.array([float(q[0])]),np.array([float(q[2])]))[0]))(at(s,d))
TBL=Image.new('RGB',(1024,1024),'#777');tbd=ImageDraw.Draw(TBL);TBN={}
STIL={'metrobus':('#23272c','white','#d3202a'),'mavi':('#124a92','white',None),'tas':('#c9c0ad','#3a342b',None),'beyaz':('#f2f3f3','#12427e',None),'kahve':('#6b3b1c','white',None)}
def tabela(metin,stil,oran):# yazı levhanın gerçek en-boy oranında çizilir, sonra satıra sığdırılır
    k=(metin,round(oran,1))
    if k in TBN:return TBN[k]
    i=len(TBN);yy=i*64;b_,f_,k_=STIL[stil];w=int(96*oran);im=Image.new('RGB',(w,96),b_);dr=ImageDraw.Draw(im);n=70;pay=96 if k_ else 0
    while dr.textlength(metin,font=yazi(n))>w-pay-44:n-=1
    if k_:dr.rounded_rectangle((14,12,86,84),12,fill=k_);dr.text((50,48),'M',font=yazi(58),fill='white',anchor='mm')
    dr.text(((w+pay)/2,49),metin,font=yazi(n),fill=f_,anchor='mm');TBL.paste(im.resize((1024,64),Image.LANCZOS),(0,yy));TBN[k]=(1-(yy+63)/1024,1-(yy+1)/1024);return TBN[k]
def pano(s,sol_,sag_,h,metin,stil):# sol_, sag_: okuyanın solundaki ve sağındaki alt köşe
    v0,v1=tabela(metin,stil,float(np.hypot(*(sag_-sol_)[[0,2]]))/h);U=np.array([0,h,0]);dort(TABELA,s,sol_,sag_,sag_+U,sol_+U,[(0,v0),(1,v0),(1,v1),(0,v1)],(1.05,)*3,(0,1,0))
def suruc(s,d0,d1,y0,h,metin,stil,ayakli=True):# sürücüye bakan levha
    a,b=yer3(s,d0),yer3(s,d1);g=max(yery(s,d0),yery(s,d1));a[1]=b[1]=max(g,float(at(s)[1])-1)+y0;pano(s,a,b,h,metin,stil);tx,tz=[float(k) for k in at(s)[3:]]
    m=(a+b)/2;kutu(DUZ,s,m[0]+tx*.12,a[1]-.06,m[2]+tz*.12,abs(d1-d0)+.2,h+.12,.14,tx,tz,(.40,.43,.46))
    if ayakli:
        for q in(a,b):kutu(DUZ,s,q[0]+tx*.12,g-1,q[2]+tz*.12,.22,a[1]-g+1,.22,tx,tz,(.55,.58,.6))
    rez(s,(d0+d1)/2,abs(d1-d0)/2+2.5,5)
# metrobüs durakları: karşı yolun dış yanında, kendi şeridi ve peronuyla
DURAK=[('Zincirlikuyu',911),('Altunizade',6804),('Acıbadem',7888),('Uzunçayır',9900),('Göztepe Köprüsü',11640)]
for ad,s0 in DURAK:
    Bd=lambda s:kd(s)+kw
    yerler=sorted(np.arange(-240,241,10),key=abs);uy=next((s0+a for a in yerler if all(not vi(q) and bina_yok(q,-(Bd(q)+5),2) for q in np.arange(s0+a-70,s0+a+71,8)) and not any(abs(u[0]-(s0+a))<62 for u in UST_S)),None)
    if uy is None:print('durak yeri yok',ad);continue
    s0=float(uy);print('durak',ad,s0)
    serit(SOKAK,s0-84,s0+84,8,lambda s:[-(Bd(s)+4.5),-(Bd(s)+.75)],.035,[0,.75],5,(1.05,1.05,1.05),gol=True)
    for q in np.arange(s0-84,s0+85,12):rez(q,-(Bd(q)+5),6.5,7.5)
    for k_,q in enumerate(np.arange(s0-35,s0+36,10)):
        x,yy,z,tx,tz=[float(v) for v in at(q,-(Bd(q)+6.4))];kutu(BARI,q,x,yy-.6,z,3.4,.95,10.1,tx,tz,(1.05,1.04,1.02))
        kutu(DUZ,q,x,yy+3.35,z,4.3,.2,10.1,tx,tz,(.86,.88,.90),alt=True)
        for e in(-1.4,1.0):p_=yer3(q,-(Bd(q)+6.4+e));kutu(DUZ,q,p_[0],yy+.35,p_[2],.16,3.,.16,tx,tz,(.45,.48,.52),kucuk=1)
        p_=yer3(q,-(Bd(q)+7.95));kutu(DUZ,q,p_[0],yy+.7,p_[2],.08,2.2,9.2,tx,tz,(.42,.60,.68))
        if k_%2:p_=yer3(q,-(Bd(q)+7.2));kutu(DUZ,q,p_[0],yy+.35,p_[2],.5,.45,3.,tx,tz,(.55,.40,.28),kucuk=1)
    a,b=[yer3(q,-(Bd(q)+4.2),3.5) for q in(s0-7,s0+7)];pano(s0,a,b,.88,ad.replace('i','İ').upper(),'metrobus')
    a,b=[yer3(s0-40.2,-(Bd(s0-40.2)+k_),3.5) for k_ in(8.6,4.2)];pano(s0-40,a,b,.55,ad.replace('i','İ').upper(),'metrobus')
    for q in(s0-18,s0+14):
        x,yy,z,tx,tz=[float(v) for v in at(q,-(Bd(q)+2.6))];DURAK_ARAC.append([round(q,1),12,round(x,2),round(yy+.05,2),round(z,2),round(math.atan2(tx,tz)+math.pi,3)])
# Zincirlikuyu Mezarlığı: cadde boyunca taş duvar, kapı ve serviler
for l in json.load(open('land_use.json')):
    if not(l['names'] and l['names'].get('primary')=='Zincirlikuyu Mezarlığı'):continue
    MZ=Polygon([xy(p) for p in l['g']['coordinates'][0]]).buffer(.5);shapely.prepare(MZ);SS=np.arange(-192,520,4.);DD=[]
    for s in SS:
        dd_=[d for d in np.arange(Wf(s)+6.4,Wf(s)+40,.8) if shapely.contains_xy(MZ,*[float(k) for k in at(s,d)[::2]][:2])];d=dd_[0] if dd_ else None
        DD.append(d if d is not None and all(bina_yok(s,q,1) for q in np.arange(d-1,d+7,2)) else None)
    print('mezar',[(int(s),None if not any(shapely.contains_xy(MZ,*[float(k) for k in at(s,d)[::2]][:2]) for d in range(12,200,2)) else next(d for d in range(12,200,2) if shapely.contains_xy(MZ,*[float(k) for k in at(s,d)[::2]][:2])),bina_yok(s,20,3)) for s in SS[::5]])
    ok=[i for i in range(len(SS)-1) if DD[i] and DD[i+1] and abs(DD[i]-DD[i+1])<4.5];uzun=[];_o=[]
    for i in ok:
        if _o and i!=_o[-1]+1:uzun.append(_o);_o=[]
        _o.append(i)
    uzun.append(_o);en=max(uzun,key=len);print('mezarlık duvarı',[(SS[u[0]],SS[u[-1]]) for u in uzun if u]);kp=en[len(en)//2] if en else None
    TAS=(.98,.93,.82)
    for i in ok:
        if kp is not None and abs(i-kp)<=1:continue
        a,b=yer3(SS[i],DD[i]),yer3(SS[i+1],DD[i+1]);a[1],b[1]=yery(SS[i],DD[i]),yery(SS[i+1],DD[i+1]);m=(a+b)/2;t=b-a;L_=float(np.hypot(t[0],t[2]));h0,h1=min(a[1],b[1])-.6,max(a[1],b[1])+2.3
        kutu(BARI,SS[i],m[0],h0,m[2],.45,h1-h0,L_+.05,t[0]/L_,t[2]/L_,TAS,m=4.);kutu(BARI,SS[i],m[0],h1,m[2],.75,.18,L_+.05,t[0]/L_,t[2]/L_,(1.1,1.06,.96));rez(SS[i]+2,DD[i],2.2,2.5)
        for k_ in(3.6,8.):
            if RT.random()<.85:AGEK.append((SERVI,SS[i]+RT.uniform(0,4),DD[i]+k_+RT.uniform(-.7,.7),RT.uniform(9,13.5)))
    if kp is not None:
        s=float(SS[kp]+2);d=(DD[kp]+DD[kp+1])/2;g0=yery(s,d);x,_y,z,tx,tz=[float(k) for k in at(s,d)]
        for e in(-1,1):p_=yer3(s+e*4.9,d);kutu(BARI,s,p_[0],g0-1,p_[2],2.2,7.4,2.2,tx,tz,TAS,m=4.);kutu(BARI,s,p_[0],g0+6.4,p_[2],2.7,.35,2.7,tx,tz,(1.1,1.06,.96))
        kutu(BARI,s,x,g0+4.5,z,1.7,1.9,9.8,tx,tz,TAS,m=4.,alt=True);kutu(BARI,s,x,g0+6.4,z,2.1,.3,9.8,tx,tz,(1.1,1.06,.96));a,b=yer3(s+3.7,d-.9),yer3(s-3.7,d-.9);a[1]=b[1]=g0+4.9;pano(s,a,b,1.05,'ZİNCİRLİKUYU MEZARLIĞI','tas');rez(s,d+3,8,9)
    break
# 15 Temmuz Şehitler Makamı: Anadolu girişinde beş kemerli taş kubbe, 9,5 m yüksek, 11 m geniş
for s in np.arange(4960.,5120,10):
    d=float(Wf(s))+18
    if not bina_yok(s,d,8):continue
    x,_y,z,tx,tz=[float(k) for k in at(s,d)];g0=_y-.5;KT=(1.10,1.07,1.0);rez(s,d,17,17);print('makam',s,d);silindir(BARI,x,z,[yery(s,d)-3,g0],[14.5,14.5],[(.92,.90,.86)],n=20,s=s);silindir(BARI,x,z,[g0,g0+.02],[14.5,.1],[(1.0,.97,.92)],n=20,s=s)
    silindir(BARI,x,z,[g0-.1,g0+.35,g0+.36],[9,9,.1],[(.95,.93,.9),(1.05,1.03,1.)],n=20,s=s)
    for k_ in range(5):a=k_*1.2566+.3;kutu(DUZ,s,x+math.cos(a)*4.7,g0+.3,z+math.sin(a)*4.7,1.5,5.2,2.3,-math.sin(a),math.cos(a),KT,m=4.)
    silindir(DUZ,x,z,[g0+4.6,g0+5.5,g0+7.2,g0+8.7,g0+9.5],[5.6,5.6,4.7,2.9,.1],[KT]*4,n=10,s=s);break
# Nakkaştepe'nin eteğinde Beylerbeyi Sarayı: köprüden sola bakınca kıyıda
for ad,p in OZEL:
    if ad!='Beylerbeyi Sarayı':continue
    p=p.simplify(1.5);cx_,cz_=p.centroid.x,p.centroid.y;b_=max(2.,float(dem(cx_,cz_)));f=dict(uz=1,kose=kose_(cx_,cz_));c_=np.array(shapely.geometry.polygon.orient(p,1).exterior.coords)
    for A_,B_ in zip(c_,c_[1:]):
        l=float(np.hypot(*(B_-A_)));
        if l<1:continue
        n=np.array([(B_-A_)[1],-(B_-A_)[0]])/l;A_,B_=B_,A_;N3=(n[0],0,n[1]);q=lambda u,yy,o=0.:(A_[0]+(B_[0]-A_[0])*u+n[0]*o,yy,A_[1]+(B_[1]-A_[1])*u+n[1]*o)
        dort(DUZ,4416,q(0,b_-4),q(1,b_-4),q(1,b_+14),q(0,b_+14),[(0,0),(1,0),(1,1),(0,1)],(1.10,1.07,.98),N3,**f)
        m_=int(l//4.4)
        for k_ in range(m_):
            for h_ in(1.6,8.):u0,u1=(k_+.28)/m_,(k_+.72)/m_;dort(DUZ,4416,q(u0,b_+h_,.12),q(u1,b_+h_,.12),q(u1,b_+h_+4.,.12),q(u0,b_+h_+4.,.12),[(0,0),(.1,0),(.1,.3),(0,.3)],(.24,.29,.33),N3,**f)
    tr=shapely.constrained_delaunay_triangles(p);V=np.array([(a,b_+14,b) for t in tr.geoms for a,b in list(t.exterior.coords)[:3]]);ekle(DUZ,4416,V,np.c_[V[:,0],V[:,2]]/9%16,isik(np.array([0,1.,0]))*np.array([.62,.65,.68]),np.arange(len(V)),**f)
    p2=p.buffer(-7)
    if not p2.is_empty:
        m_=np.array(p2.minimum_rotated_rectangle.exterior.coords)[:4];o_=m_.mean(0);e_=m_[1]-m_[0];a=float(np.hypot(*e_));e_/=a;kutu(DUZ,4416,o_[0],b_+14,o_[1],float(np.hypot(*(m_[2]-m_[1])))*.7,3.2,a*.7,e_[0],e_[1],(.60,.63,.67),**f)
    RM=p.buffer(18).difference(p.buffer(2));print('saray',round(cx_),round(cz_),b_)
# yol kenarı adları
suruc(10905.,Wf(10905)+7,Wf(10905)+20,2.2,1.3,'İSTANBUL MEDENİYET ÜNİVERSİTESİ','beyaz')
suruc(11420.,Wf(11420)+7,Wf(11420)+16,2.5,1.2,'M4 GÖZTEPE METRO','metrobus')
suruc(16385.,Wf(16385)+7,Wf(16385)+16,2.3,1.3,'CADDEBOSTAN PLAJI','beyaz')
suruc(18868.,Wf(18868)+10.5,Wf(18868)+19.5,2.4,1.3,'BOSTANCI İSKELESİ','beyaz')
# Caddebostan Plajı: gerçek kıyı boyunca kum, şemsiye ve şezlong
def kiyi_(s):return next((d for d in np.arange(Wf(s)+8,230,1.) if su(*[np.array([float(k)]) for k in at(s,d)[::2]][:2])[0]),None)
KS=np.arange(16396,16900,6.);KD=[kiyi_(s) for s in KS];KD=np.array([k if k else np.nan for k in KD]);KD=gf(np.where(np.isnan(KD),np.nanmedian(KD),KD),1.5)
for i in range(len(KS)-1):
    V=[];
    for s,dc in((KS[i],KD[i]),(KS[i+1],KD[i+1])):
        for t in(17,12,7,2,-6):
            q=yer3(s,dc-t);g=max(float(yerY(np.array([q[0]]),np.array([q[2]]))[0]),-.6);y_=np.interp(t,[-6,2,7,17],[-.7,.35,.9,1.8]);V.append((q[0],max(y_,min(g,3.)+.14) if t>0 else y_,q[2]))
    I=[]
    for k_ in range(4):I+=[k_,k_+5,k_+1,k_+1,k_+5,k_+6]
    ekle(DUZ,float(KS[i]),V,[(v_[0]/9%1,v_[2]/9%1) for v_ in V],isik(np.array([0,1.,0]))*np.array([1.02,.95,.76]),I,cift=1)
    REZ.append((*[float(k) for k in at(KS[i]+3,KD[i]-8)[::2]][:2],11,4,*[float(k) for k in at(KS[i]+3)[3:]]))
    for t in(12.5,7.5):
        if RT.random()<.8:
            s=KS[i]+RT.uniform(0,5);q=yer3(s,KD[i]-t);y_=np.interp(t,[2,7,17],[.35,.9,1.8]);y_=max(y_,min(3,float(yerY(np.array([q[0]]),np.array([q[2]]))[0]))+.14);rn=RT.choice([(1.1,1.1,1.08),(.85,.16,.13),(.12,.36,.66),(1.05,.72,.15)])
            silindir(DUZ,q[0],q[2],[y_+2.05,y_+2.65],[1.5,.08],[rn],n=8,s=s);tx,tz=[float(k) for k in at(s)[3:]];kutu(DUZ,s,q[0],y_,q[2],.09,2.3,.09,tx,tz,(.9,.9,.88),kucuk=1)
            for e in(-1.1,1.1):p_=yer3(s+e,KD[i]-t);kutu(DUZ,s,p_[0],y_+.12,p_[2],1.9,.22,.65,tx,tz,(1.1,1.1,1.1),kucuk=1)
# ——— ağaçlar
AG=[];RY=random.Random(7)
def agac(tur,x,yy,z,H,ww,s,c=1.,uz=None):
    if dolu(x,z) or yerY(x,z)<.35:return
    if any(t-34<s<t+3 and 0<(x-q[0])*-q[4]+(z-q[2])*q[3]<Wf(s)+21 for t in(10905,11420,16385,18868) for q in[[float(k) for k in at(s,0)]]):return# yer adı levhalarının önü açık kalsın
    a=rr(0,3.14);t=c*rr(.86,1.08);V=[];U=[];C=[];I=[]
    for q in(0,1.5708):
        X,Z=math.cos(a+q)*ww/2,math.sin(a+q)*ww/2;o=len(V);V+=[(x-X,yy,z-Z),(x+X,yy,z+Z),(x+X,yy+H,z+Z),(x-X,yy+H,z-Z)];U+=[(0.004,0.004),(.996,0.004),(.996,.996),(.004,.996)];C+=[(.72*t,)*3]*2+[(t,t,t)]*2;I+=list(QI+o)
    ekle(tur,s,V,U,np.array(C)*np.array([1.0,1.0,.94]),I,cift=1,al=1)
def dik(s,d,tur=None):
    x,yy,z,tx,tz=at(s,d);x,z=float(x),float(z)
    if su(x,z):return
    e,j=ag.query((x,z))
    if e<Wd[j]+1.3 or viy[j]:return
    X=int((x-gx0)/2);Z=int((z-gz0)/2);g0=float(zemin(np.array([x]),np.array([z]))[0])
    if TP[Z,X]>-90:return
    tur=tur or random.choices([AGAC,SERVI],[5,1])[0];h=rr(7,10.5) if tur!=SERVI else rr(7,12);agac(tur,x,g0-.2,z,h,h*(.92 if tur==AGAC else .34 if tur==SERVI else .8),s,.72 if golge(x,g0+6,z)<.9 else 1.);AG.append((x,z))
for s in np.arange(-190,SON-10,11.5):
    s=s+rr(-2,2)
    if SEHIR[0]-200<s<SEHIR[1]+200:
        for e in(1,-1):
            if random.random()<.8:dik(s,e*(Wf(s)+3.9),AGAC)
    elif s>SEHIR[1]:
        if random.random()<.75:dik(s,-(Wf(s)+4.),random.choice([AGAC,AGAC,PALM]))
        for _ in range(3):
            if random.random()<.7:dik(s+rr(-5,5),Wf(s)+rr(3,48),random.choices([AGAC,PALM,SERVI],[4,3,1])[0])
        if random.random()<.5:dik(s,-(Wf(s)+rr(7,40)))
    else:
        for _ in range(3):
            if random.random()<.75:dik(s+rr(-6,6),Wf(s)+3+rr(0,1)**1.4*62)
            if random.random()<.75:dik(s+rr(-6,6),-(Wf(s)+21+rr(0,1)**1.4*60))
YB=YE.intersection(shapely.union_all([LineString(P[a:a+400]).buffer(190) for a in range(0,len(P),390)]));B_=YB.bounds;n_=0
for _ in range(60000):
    x,z=rr(B_[0],B_[2]),rr(B_[1],B_[3])
    if n_>1500:break
    if not yes(x,z):continue
    e,j=ag.query((x,z))
    if e<190 and shapely.contains_xy(YB,x,z):dik(s_[j],float((x-P[j,0])*-T_[j,1]+(z-P[j,1])*T_[j,0]));n_+=1
# yan sokak boyunca ağaçlar
_r=random.getstate();random.seed(7)
def bos(x,z,rr_):
    X=int((x-gx0)/2);Z=int((z-gz0)/2);return TP[max(0,Z-rr_):Z+rr_+1,max(0,X-rr_):X+rr_+1].max()<-90
YAG=cKDTree(np.array([(q[0],q[1]) for q in YANT]));YW=np.array([q[4] for q in YANT])
for k,(x,z,tx,tz,w,s,ic) in enumerate(YANT):
    if ic>110 or RY.random()<.45:continue
    e=RY.choice((-1,1));x+=-tz*e*(w/2+1.6)+RY.uniform(-2,2)*tx;z+=tx*e*(w/2+1.6)+RY.uniform(-2,2)*tz;q,j=YAG.query((x,z));m,o=ag.query((x,z))
    if q<YW[j]/2+.8 or m<Wd[o]+(18 if OTO[0]<s_[o]<OTO[1] else 5) or su(x,z) or viy[o] or not bos(x,z,1):continue
    g0=float(zemin(np.array([x]),np.array([z]))[0]);h=RY.uniform(5.5,8.5);agac(AGAC,x,g0-.2,z,h,h*.92,float(np.clip(s,S0,S1)),.8 if golge(x,g0+5,z)<.9 else 1.);AG.append((x,z))
random.setstate(_r)
# şevlerde çalı ve sık ağaç: E-5 kenarı. Kendi rastgelesi var, oyun nesnelerinin yeri değişmesin
RC=random.Random(11);_r=random.getstate();nc=0
def cali(s,d,H,ww,c):
    x,_,z,_,_=[float(q) for q in at(s,d)];e,j=ag.query((x,z))
    if su(x,z) or viy[j] or e<Wd[j]+1.6 or dolu(x,z) or yerY(x,z)<.35 or TP[int((z-gz0)/2),int((x-gx0)/2)]>-90:return 0
    g0=float(zemin(np.array([x]),np.array([z]))[0])-.25;a=RC.uniform(0,3.14);t=c*(.72 if golge(x,g0+2,z)<.9 else 1.);V=[];U=[];C=[];I=[]
    for q in(0,1.5708):
        X,Z=math.cos(a+q)*ww/2,math.sin(a+q)*ww/2;o=len(V);V+=[(x-X,g0,z-Z),(x+X,g0,z+Z),(x+X,g0+H,z+Z),(x-X,g0+H,z-Z)];U+=[(.004,.36),(.996,.36),(.996,.996),(.004,.996)];C+=[(.66*t,.72*t,.60*t)]*2+[(t*1.04,t,.86*t)]*2;I+=list(QI+o)
    ekle(AGAC,s,V,U,np.array(C),I,cift=1,al=1,kucuk=1);return 1
for s in np.arange(340,12300,6.5):
    for e in(1,-1):
        ic=Wf(s)+(2.6 if e>0 else 19.5)
        for _ in range(2):
            if RC.random()<.62:nc+=cali(s+RC.uniform(-3,3),e*(ic+RC.random()**1.6*26),RC.uniform(1.1,2.6),RC.uniform(2.2,4.6),RC.uniform(.82,1.12))
random.seed(12)
for s in np.arange(1250,12250,9.):
    for e in(1,-1):
        if RC.random()<.8:dik(s+RC.uniform(-4,4),e*(Wf(s)+(10 if e>0 else 27)+RC.random()*48))
random.setstate(_r);print('çalı',nc)
print('ağaç',len(AG))
# ——— lambalar, üst geçitler, levhalar
for s in np.arange(20,SON-20,46):
    dd_=[(Wf(s)+1.5,1)] if not oto(s) else [(-Wf(s)-.85,0)]
    for d_,q in dd_:
        x,yy,z,tx,tz=at(s,d_);kutu(DUZ,s,x,yy,z,.16,10,.16,tx,tz,(.55,.58,.6),kucuk=1)
        for e in((-1,) if q else(1,-1)):
            a=at(s,d_+e*2.6);kutu(DUZ,s,(x+a[0])/2,yy+9.9,(z+a[2])/2,2.8,.1,.12,tx,tz,(.55,.58,.6),kucuk=1);kutu(DUZ,s,a[0],yy+9.8,a[2],.8,.12,.3,tx,tz,(.9,.9,.88),kucuk=1)
# ayak yeri: tabliye boyunca, yolun kenar uzaklığı `hedef` olana kadar yürünür. Eğik geçen üst geçitlerin ayağı böylece yola düşmez
def ayak(x,z,t,hedef):
    yn=1 if hedef>0 else -1;k=0.
    while k<70:
        q=np.array([x,z])+t*k*yn;e,i=ag.query(q);d=(q[0]-P[i,0])*-T_[i,1]+(q[1]-P[i,1])*T_[i,0]
        if d*yn>=abs(hedef):return k*yn,q,i
        k+=.15
    return None
KOPRU_ARAC=[]
for s,x,z,t,yaya,cl in UST:
    yy=float(at(s)[1])+(6.6 if not yaya else 6.2);ray=cl in('standard_gauge','light_rail');w=3.6 if yaya else 10 if ray else 12;sg=1 if t@np.array([-T_[int((s+ON)/2),1],T_[int((s+ON)/2),0]])>0 else -1;t=t*sg
    hs=max(abs(t@T_[int((s+ON)/2)]),0)*w/2# eğik tabliyede ayağın yola doğru taşan yarısı
    sag=ayak(x,z,t,Wf(s)+(3.4 if yaya else 4.2)+.8);sol_=ayak(x,z,t,-(kd(s)+kw+3.) if oto(s) else -(Wf(s)+4.2));orta=ayak(x,z,t,-(Wf(s)+1.22)) if oto(s) else None
    if not sag or not sol_:continue
    R1,L1=sag[0]+hs+5,-sol_[0]+hs+5;o=np.array([x,z])+t*(R1-L1)/2;l=R1+L1;BE=(1.05,1.03,.98)
    kutu(BETON,s,o[0],yy,o[1],w,1.1 if not yaya else .55,l,t[0],t[1],BE if not yaya else (.92,.94,.96),alt=True)
    for e in(-1,1):
        n=np.array([-t[1],t[0]])*e*(w/2-.1)
        if yaya:
            for h_ in(.95,1.45,1.95):kutu(DUZ,s,o[0]+n[0],yy+h_-.4,o[1]+n[1],.08,.08,l,t[0],t[1],(.35,.55,.8))
            for k_ in np.arange(-l/2,l/2+.1,3.):kutu(DUZ,s,o[0]+n[0]+t[0]*k_,yy+.5,o[1]+n[1]+t[1]*k_,.1,1.1,.1,t[0],t[1],(.35,.55,.8),kucuk=1)
        else:kutu(BETON,s,o[0]+n[0],yy+1.1,o[1]+n[1],.25,.9,l,t[0],t[1],BE)
    # ayaklar yola paralel durur
    for q in(sag,sol_,orta):
        if not q:continue
        _,q_,i=q;tx,tz=T_[i];g0=min(float(zemin(np.array([q_[0]]),np.array([q_[1]]))[0]),float(at(s)[1]))-1.;kutu(BETON,s,q_[0],g0,q_[1],.7 if q is orta or yaya else 1.1,yy-g0+.05,(1.2 if yaya else 3.2 if q is orta else 5.),tx,tz,(1.,.98,.94))
    if not yaya:# iki uçta toprağa oturan kenar ayak
        for k_ in(R1-.9,-L1+.9):q_=np.array([x,z])+t*k_;g0=float(zemin(np.array([q_[0]]),np.array([q_[1]]))[0])-1.;kutu(BETON,s,q_[0],g0,q_[1],w,yy-g0+.05,1.8,t[0],t[1],(.98,.96,.92))
    if ray:# Marmaray treni
        kutu(DUZ,s,o[0],yy+1.1,o[1],7.4,.25,l,t[0],t[1],(.42,.40,.38))
        for m_ in range(3):
            q_=o+t*(m_-1)*17.4+np.array([-t[1],t[0]])*1.9
            for y0_,h_,w_,c_ in((1.7,.9,2.95,(.96,.97,.98)),(2.6,.95,2.96,(.10,.13,.16)),(3.55,.75,2.95,(.96,.97,.98)),(1.95,.28,3.0,(.10,.42,.62))):kutu(DUZ,s,q_[0],yy+y0_,q_[1],w_,h_,16.8,t[0],t[1],c_)
    elif not yaya:
        for m_ in range(3):
            e=1 if m_%2 else -1;k_=RY.uniform(-l*.36,l*.36);q_=o+t*k_+np.array([-t[1],t[0]])*2.6*e;KOPRU_ARAC.append([round(float(s),1),RY.choice([0,1,2,4,7,9,10]),round(float(q_[0]),2),round(yy+1.13,2),round(float(q_[1]),2),round(math.atan2(t[0],t[1])+(0 if e<0 else math.pi),3)])
LV=[('otoyol',300,'15 Temmuz Şehitler\nKöprüsü','O-1'),('mavi',700,'Zincirlikuyu\nBeşiktaş','D100'),('otoyol',2050,'Köprü\nANADOLU','O-1'),('otoyol',KU0-560,'15 Temmuz Şehitler Köprüsü\n1,5 km','E80'),('kahve',KU0-210,'Boğaziçi\nBosphorus',''),('sari',KU1+330,'Asya kıtasına hoş geldiniz\nWelcome to Asia',''),('otoyol',6100,'Altunizade\nÜsküdar','O-1'),('otoyol',7300,'Acıbadem\nKadıköy','O-1'),('otoyol',8900,'Kadıköy  E-5\nAnkara','O-1'),('mavi',10050,'Göztepe\nKartal','D100'),('mavi',11150,'Göztepe\nBostancı','D100'),('mavi',12050,'Caddebostan\nBağdat Caddesi',''),('mavi',13900,'Caddebostan\nErenköy',''),('mavi',15600,'Bağdat Caddesi\nCaddebostan',''),('kahve',16850,'Caddebostan\nSahili',''),('mavi',18000,'Suadiye\nBostancı',''),('mavi',18790,'Bostancı\nİskele','')]
ATL=Image.new('RGB',(1024,2048),'#777');dr_=ImageDraw.Draw(ATL);RK={'otoyol':('#0f6b3c','white'),'mavi':('#124a92','white'),'kahve':('#6b3b1c','white'),'sari':('#e9b51f','#111')}
for i,(tr,s,yz_,no) in enumerate(LV):
    x,yy=(i%2)*512,(i//2)*224;b_,f_=RK[tr];dr_.rounded_rectangle((x+3,yy+3,x+508,yy+220),16,fill=b_,outline=f_,width=6);L_=yz_.split('\n');n=66
    while max(dr_.textlength(t,font=yazi(n)) for t in L_)>(450 if not no else 455):n-=2
    for j,t in enumerate(L_):dr_.text((x+30,yy+(112 if len(L_)==1 else 72+j*82)),t,font=yazi(n),fill=f_,anchor='lm')
    if no:dr_.rounded_rectangle((x+405,yy+16,x+495,yy+58),8,fill='#c22' if no[0]=='E' else '#0a5c33' if no[0]=='O' else '#0d3b78',outline='white',width=3);dr_.text((x+450,yy+37),no,font=yazi(30),fill='white',anchor='mm')
    s=float(s)
    if any(abs(s-u[0])<26 for u in UST):s+=48
    w=Wf(s);p=lambda d_,h:np.array([float(at(s,d_)[0]),float(at(s,d_)[1])+h,float(at(s,d_)[2])]);a,b=(-8.6,8.6) if tr!='sari' else(-9.,9.);v0=1-(yy+224)/2048;v1=1-yy/2048;u0=x/1024+.004;u1=x/1024+.496;hh=(b-a)*224/512
    dort(LEVHA,s,p(a,7.2),p(b,7.2),p(b,7.2+hh),p(a,7.2+hh),[(u0,v0),(u1,v0),(u1,v1),(u0,v1)],(1.05,1.05,1.05),(0,1,0))# tek yüz: arkadan yazı aynadan okunuyordu
    x_,y_,z_,tx,tz=at(s+.3,0.)
    for e in(-w-1.1,w+1.1):q=at(s+.3,e);kutu(DUZ,s,q[0],q[1],q[2],.42,7.4+hh,.42,tx,tz,(.62,.65,.68))
    for h_ in(7.3,7+hh):kutu(DUZ,s,x_,y_+h_,z_,2*w+2.4,.35,.35,tx,tz,(.62,.65,.68))
# viraj okları ve panolar
Kk=np.gradient(np.unwrap(np.arctan2(T_[:,0],T_[:,1])),2);Kk=gf(Kk,4)# + = sola? işaret aşağıda sağa göre
for s in np.arange(-150,SON-20,11):
    k_=Kk[int((s+ON)/2)]
    if abs(k_)<1/95:continue
    e=1 if k_>0 else -1# heading artıyorsa (x→z)... dış kenar
    x,yy,z,tx,tz=at(s,0);x2=at(s+20,0);dis=-1 if ((x2[0]-x)*-tz+(x2[2]-z)*tx)>0 else 1
    a,b=[np.array([float(q) for q in at(s+t,dis*(Wf(s)+.95))[:3]]) for t in(-.75,.75)];w_=np.array([-tz,0,tx])*dis*.6;a=a-w_*0;yk=np.array([0,1.5,0]);up=np.array([0,1.35,0]);sg=(0,1) if dis<0 else(1,0)
    sola=dis>0;q0,q1=(a,b)
    # sürücü dış kenara bakar: dis>0 ise soldan sağa = ileri→ters
    U=[(0,0),(1,0),(1,1),(0,1)]# ok yolun döndüğü yanı gösterir
    dort(OK,s,q0+up,q1+up,q1+up+yk,q0+up+yk,U,(1.05,1.05,1.05),(0,1,0),cift=1)
ai=0
for s in np.arange(-120,SON-30,5):
    k_=abs(Kk[int((s+ON)/2)])
    if not(k_>1/160 or -60<s<70 or BITIS-60<s<BITIS+60) :continue
    for e in((1,-1) if s<70 or s>BITIS-60 else(1 if random.random()<.5 else -1,)):
        a,b=[np.array([float(q) for q in at(t,e*(Wf(t)+.45))[:3]]) for t in(s+.15,s+4.85)];ai+=1;i=(int(s)//5)%8;u0,v0=(i%2)*.5,1-((i>>1)+1)*.25;y0=np.array([0,.94,0]);y1=np.array([0,1.86,0]);U=[(u0+.5,v0),(u0,v0),(u0,v0+.25),(u0+.5,v0+.25)]
        if e<0:a,b=b,a
        # yola bakan yüzden doğru okunsun
        if e>0:U=[U[0],U[1],U[2],U[3]]
        dort(AFIS,s,b+y0 if e<0 else a+y0,a+y0 if e<0 else b+y0,a+y1 if e<0 else b+y1,b+y1 if e<0 else a+y1,U if e>0 else[(u0,v0),(u0+.5,v0),(u0+.5,v0+.25),(u0,v0+.25)],(1,1,1),(0,1,0),cift=1)
# ——— başlangıç ve bitiş kapısı
KISA_S=12720.;KAPI=[(0.,'ZİNCİRLİKUYU'),(KISA_S,'GÖZTEPE'),(float(BITIS),'BOSTANCI')]
KPT=Image.new('RGB',(1024,384),'#e7e5df');kg=ImageDraw.Draw(KPT)
for i,(s,ad) in enumerate(KAPI):
    for Y_ in range(4):
        for X_ in range(6):
            if(X_+Y_)%2:kg.rectangle((X_*32,i*128+Y_*32,X_*32+31,i*128+Y_*32+31),fill='#15171a');kg.rectangle((1024-192+X_*32,i*128+Y_*32,1024-161+X_*32,i*128+Y_*32+31),fill='#15171a')
    n=100
    while kg.textlength(ad,font=yazi(n))>600:n-=2
    kg.text((512,i*128+66),ad,font=yazi(n),fill='#a3281d' if i==2 else '#15171a',anchor='mm')
    w=Wf(s)+.6;x,yy,z,tx,tz=at(s,0.)
    for e in(-1,1):
        q=at(s,e*(w+.9));kutu(DUZ,s,q[0],q[1],q[2],1.1,9.6,1.1,tx,tz,(.30,.33,.36))
    kutu(DUZ,s,x,yy+7.,z,2*w+3,2.4,.5,tx,tz,(.30,.33,.36),alt=True)
    for q_ in(-.3,.3):
        p=lambda d_,h:np.array([float(at(s+q_,d_)[0]),float(yy)+h,float(at(s+q_,d_)[2])]);v0,v1=1-(i+1)/3+.003,1-i/3-.003;U=[(0,v0),(1,v0),(1,v1),(0,v1)];U=U if q_<0 else[(1,v0),(0,v0),(0,v1),(1,v1)];dort('kapi',s,p(-w-1,7.1),p(w+1,7.1),p(w+1,9.3),p(-w-1,9.3),U,(1.05,)*3,(0,1,0),cift=1)
    p=lambda d_,t:np.array([float(at(s+t,d_)[0]),float(yy)+.03,float(at(s+t,d_)[2])]);dort(DAMA,s,p(-Wf(s),-1),p(Wf(s),-1),p(Wf(s),1),p(-Wf(s),1),[(0,0),(1,0),(1,1),(0,1)],(1,1,1),(0,1,0),dek=1)
# ——— oynanış: rampalar, engeller, güç sıraları
RAMP=[(700,-5),(1750,5),(2700,-4.5),(6350,5),(7050,-5),(8150,0),(9350,5),(11350,-5),(12150,4.5),(13450,-4),(15300,0),(17350,-5),(18350,5),(19150,-4.5)];RL=[]
kaps=[k[0] for k in KAPI]
for s,d_ in RAMP:
    s=float(s)
    # düz bir yere it; levha ve üst geçitten uzak
    for t in range(0,500,10):
        if s+t>BITIS-170:continue
        q=slice(int((s+t+ON)/2)-15,int((s+t+ON)/2)+50)
        if np.abs(Kk[q]).max()<1/260 and not any(-30<u[0]-(s+t)<95 for u in UST) and not any(-20<l[1]-(s+t)<75 for l in LV) and not any(-60<k_-(s+t)<110 for k_ in kaps):s+=t;break
    else:continue
    L_,w,h=19,4.6,2.7;RL.append(dict(s=round(s),l=L_,d=d_,w=w,h=h));n=10;gr=lambda u:h*u*u*(1.55-.55*u)
    for i in range(n):
        a,b=i/n,(i+1)/n;q=lambda u,e,g=None:(lambda t:np.array([float(t[0]),float(t[1])+(gr(u)+.02 if g is None else g),float(t[2])]))(at(s+u*L_*.9999,d_+e*w));dort(RAMPA,s,q(a,-1),q(a,1),q(b,1),q(b,-1),[(0,a*4.7%1),(1,a*4.7%1),(1,a*4.7%1+.47),(0,a*4.7%1+.47)],(1,1,1),(0,1,0),cift=1)
        for e in(-1,1):r=(-T_[int((s+ON)/2),1]*e,0,T_[int((s+ON)/2),0]*e);dort(DUZ,s,q(a,e,-.1),q(b,e,-.1),q(b,e),q(a,e),[(0,0),(.5,0),(.5,.3),(0,.3)],(.34,.35,.36),r,cift=1)
    dort(DUZ,s,q(1,-1,-.1),q(1,1,-.1),q(1,1),q(1,-1),[(0,0),(1,0),(1,.3),(0,.3)],(.3,.31,.32),(0,.3,0),cift=1)
SOL=[];HZ=[];random.seed(77)# görünüm değişince engellerin yeri değişmesin
def bosmu(s,g=45):return not any(-g<s-r['s']<g+50 for r in RL) and not any(abs(s-k_)<120 for k_ in kaps) and not any(abs(s-o['s'])<60 for o in SOL)
for s in list(range(560,int(BITIS)-150,390)):
    s=s+random.randrange(-60,60)
    if not bosmu(s):continue
    kk=abs(Kk[int((s+ON)/2)]);t=random.random();w=Wf(s)
    if KU0<s<KU1:t=.9
    if t<.42 and kk<1/200:SOL.append(dict(k='blok',s=s,d=round(random.choice([-1,1])*rr(.35,.6)*w,1),w=1.4,l=3.2))
    elif t<.78:SOL.append(dict(k='varil',s=s,d=round(rr(-.6,.6)*w,1)));SOL.append(dict(k='varil',s=s+5,d=round(rr(-.6,.6)*w,1))) if random.random()<.5 else None
    else:HZ.append(dict(k='yag',s=s,d=round(rr(-.45,.45)*w,1),r=3.8))
varil=[];reds=[]
for i,o in enumerate(SOL):
    x,yy,z,tx,tz=[float(q) for q in at(o['s'],o['d'])]
    if o['k']=='varil':varil.append([i,round(x,2),round(yy,2),round(z,2),i%6])
    else:
        r=np.array([-tz,0,tx]);f=np.array([tx,0,tz]);c0=np.array([x,yy,z]);U=np.array([0,1.05,0])
        for n,a,l,w in((r,f,3.2,1.4),(-r,-f,3.2,1.4),(f,-r,2.8,1.6),(-f,r,2.8,1.6)):q=c0+n*w;dort(BLOK,o['s'],q-a*l/2,q+a*l/2,q+a*l/2+U,q-a*l/2+U,[(0,0),(1,0),(1,1),(0,1)],(1,1,1),n)
        dort(BLOK,o['s'],*[c0+r*a*1.4+f*b*1.6+U for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,.1),(.1,.1),(.1,.2),(0,.2)],(1,1,1),(0,1,0));reds.append([round(x,2),round(yy+1.35,2),round(z,2)])
for o in HZ:
    V=[];x,yy,z,tx,tz=[float(q) for q in at(o['s'],o['d'])];eg=(float(at(o['s']+4,o['d'])[1])-float(at(o['s']-4,o['d'])[1]))/8# yokuşta leke yolun eğimine yatar
    V.append((x,yy+.035,z));
    # yağ birikintisi: kenarı asfalta karışır, içinde hafif gökkuşağı parıltısı
    N_=28;C_=[(.10,.10,.13)];I_=[]
    for t_,ren in((.34,None),(.62,(.075,.075,.085)),(.86,(.10,.10,.105)),(1.06,(.30,.30,.305))):
        for k_ in range(N_):
            a=k_/N_*6.283;f=o['r']*t_*(.84+.10*math.sin(a*3+x)+.07*math.sin(a*5+z)+.03*math.sin(a*9));V.append((x+math.cos(a)*f,yy+.035+(math.cos(a)*tx+math.sin(a)*tz)*f*eg,z+math.sin(a)*f));C_.append(ren or tuple(.13+.055*math.sin(a*2+p_) for p_ in(0,2.1,4.2)))
    for k_ in range(N_):
        q_=(k_+1)%N_;I_.append((0,1+k_,1+q_))
        for h_ in range(3):b_=1+h_*N_;I_+=[(b_+k_,b_+N_+k_,b_+N_+q_),(b_+k_,b_+N_+q_,b_+q_)]
    ekle(DUZ,o['s'],V,np.zeros((len(V),2)),np.array(C_),I_,dek=1,cift=1)
ROW=[s for s in range(130,int(BITIS)-60,235) if not any(-6<s-r['s']<r['l']+22 for r in RL) and not any(abs(s-o['s'])<10 for o in SOL)]
# ——— simge yapılar
for ad,(x,z) in adlar.items():
    b_=float(dem(x,z));f=dict(uz=1,kose=kose_(x,z));print(ad,round(x),round(z),b_)
    if 'Televizyon' in ad:silindir(DUZ,x,z,[b_-5,b_+45,b_+150,b_+158,b_+178,b_+214,b_+222,b_+290,b_+369],[13,8,7.5,13,17,17,9,3.2,.6],[(.95,.96,.98)]*3+[(.62,.68,.74),(.55,.62,.70),(.95,.96,.98),(.9,.9,.92),(.95,.5,.45)],n=16,**f)
    else:
        BEY=(1.02,1.0,.95);kutu(DUZ,0,x,b_-6,z,84,30,84,1,0,BEY,**f);silindir(DUZ,x,z,[b_+24,b_+36,b_+48,b_+60,b_+70,b_+74],[20,20,18.5,14,6,.2],[BEY,(.62,.66,.70),(.62,.66,.70),(.62,.66,.70),(.62,.66,.70)],**f)
        for a,b in((-32,-32),(32,-32),(32,32),(-32,32)):silindir(DUZ,x+a,z+b,[b_+20,b_+30,b_+38,b_+44],[10,10,7,.2],[BEY,(.62,.66,.70),(.62,.66,.70)],n=10,**f)
        for a,b,h_ in((-50,-50,107),(50,-50,107),(50,50,107),(-50,50,107),(-50,100,90),(50,100,90)):silindir(DUZ,x+a,z+b,[b_-6,b_+h_*.62,b_+h_*.64,b_+h_*.82,b_+h_],[2.6,2.2,3.4,1.9,.1],[BEY,BEY,BEY,(.62,.66,.70)],n=8,**f)
# Ortaköy Camii (Büyük Mecidiye): köprünün ayağında
for d,i,q,h,k,ad,cl in BIN:
    if ad=='Büyük Mecidiye Camii':
        x,z=q[:-1].mean(0);B0=2.;F=dict(uz=1,kose=kose_(x,z));BEY=(1.06,1.03,.97);kutu((CEPHE,1),0,x,B0-3,z,22,20,22,.9,.43,BEY,**F);silindir(DUZ,x,z,[B0+16,B0+20,B0+26,B0+30,B0+32],[9.5,9.5,8,4,.2],[BEY,(.66,.69,.72),(.66,.69,.72),(.66,.69,.72)],**F)
        for a in(-13,13):silindir(DUZ,x+a,z-9,[B0-3,B0+27,B0+28,B0+36,B0+43],[1.5,1.2,2,1,.1],[BEY,BEY,BEY,(.6,.64,.68)],n=8,**F)
        break
# ——— camiler: yerleri ve büyüklükleri gerçek veriden, biçimleri sade (kübik gövde, kasnak, kurşun kubbe, minare)
_c=c;KRS=(.60,.65,.69);RM=random.Random(5)
def minare(x,z,y0,H,s,r,ren,**k):silindir(DUZ,x,z,[y0-2,y0+H*.60,y0+H*.61,y0+H*.65,y0+H*.80,y0+H],[r*1.2,r,r*1.7,r*1.7,r*.8,.05],[ren]*4+[KRS],n=5,s=s,**k) if k else silindir(DUZ,x,z,[y0-2,y0+H*.20,y0+H*.23,y0+H*.60,y0+H*.61,y0+H*.645,y0+H*.65,y0+H*.80,y0+H],[r*1.35,r*1.35,r,r*.94,r*1.7,r*1.7,r*.8,r*.8,.05],[ren]*7+[KRS],n=8,s=s,**k)
for p,x,z,y0,s,uzk in CAMI:
    m=np.array(p.minimum_rotated_rectangle.exterior.coords)[:4];a,b=np.hypot(*(m[1]-m[0])),np.hypot(*(m[2]-m[1]));q=min(1.,math.sqrt(p.area/(a*b))) if p.area<.8*a*b else 1.
    if a<b:t=(m[2]-m[1])/b;a,b=b,a
    else:t=(m[1]-m[0])/a
    a=min(a*q,40);b=min(b*q,34);g=np.array([-t[1],t[0]]);x,z=p.centroid.x,p.centroid.y
    kose4=lambda f:Polygon([(x+t[0]*u*a*f/2+g[0]*v_*b*f/2,z+t[1]*u*a*f/2+g[1]*v_*b*f/2) for u,v_ in((-1,-1),(1,-1),(1,1),(-1,1))])
    f=next((f for f in(1,.85,.7,.55) if yolbos(kose4(f))[0].min()>4),0)# dikdörtgen yola taşarsa küçült
    if not f:print('cami yola sığmadı',s);continue
    a*=f;b*=f;k=dict(uz=1,kose=kose_(x,z)) if uzk else {};B=tuple(np.array(RM.choice([(1.04,1.0,.92),(1.0,.99,.96),(.98,.93,.84)])));h=min(11,max(5.5,b*.5));R=min(b*.40,10);sk=0 if uzk else s
    kutu(DUZ,sk,x,y0-2,z,b,h+2,a,t[0],t[1],B,**k);kutu(DUZ,sk,x,y0+h,z,b*1.03,.5,a*1.03,t[0],t[1],tuple(np.array(B)*1.04),**k);kutu(DUZ,sk,x,y0+h,z,R*2.1,R*.42,R*2.1,t[0],t[1],B,**k)
    yk_=y0+h+R*.42;aa=np.linspace(0,1.5,4 if uzk else 6);silindir(DUZ,x,z,[yk_,yk_+R*.32]+[yk_+R*.32+math.sin(q_)*R*.86 for q_ in aa[1:]]+[yk_+R*1.55],[R,R*1.02]+[math.cos(q_)*R*1.02 for q_ in aa[1:]]+[.04],[B]+[KRS]*7,n=8 if uzk else 14,s=sk,**k)
    if not uzk:
        for e in(-1,1):# kubbe kasnağı ve gövde pencereleri
            for i in range(max(2,int(a/3.4))):
                u=(i+.5)/max(2,int(a/3.4))-.5
                for yy0,hh in((1.4,1.9),(h-2.4,1.5)):
                    if hh+yy0<h-.4:c=np.array([x,z])+t*u*a+g*e*(b/2+.03);kutu(DUZ,s,c[0],y0+yy0,c[1],.12,hh,1.1,t[0],t[1],(.22,.30,.36),kucuk=1)
        for i in(-1,0,1):c=np.array([x,z])+t*(a/2+1.6)*1+g*i*b*.3;kutu(DUZ,s,c[0],y0-1,c[1],b*.28,5,3.2,t[0],t[1],B) if yolbos(Point(*c).buffer(4))[0].min()>3 else None
    Hm=min(46,max(19,b*1.9))
    for i in range(2 if p.area>620 else 1):c=np.array([x,z])+t*(a/2-1.)*(1 if i==0 else -1)+g*(b/2-1.);minare(c[0],c[1],y0+h*.4,Hm,sk,min(1.5,max(.85,b*.05)),B,**k)
print('cami',len(CAMI))
# ——— köprüden görünen tarihî siluet: gerçek yer ve yükseklikte, sade biçim
def ly(la,lo):x,z=xy((lo,la));return x,z,max(1.,float(dem(x,z)))
def ulu(la,lo,R,hk,mins,Hm,gen):# büyük selatin camisi: gövde, yarım kubbeler, ana kubbe, minareler
    x,z,b=ly(la,lo);f=dict(uz=1,kose=kose_(x,z));B=(.93,.90,.85);kutu(DUZ,0,x,b-6,z,gen,hk*.45+6,gen,1,0,B,**f);kutu(DUZ,0,x,b+hk*.45,z,gen*.62,hk*.17,gen*.62,1,0,B,**f)
    for a_,c in((-1,0),(1,0),(0,-1),(0,1)):silindir(DUZ,x+a_*R*1.1,z+c*R*1.1,[b+hk*.40,b+hk*.52,b+hk*.64,b+hk*.70],[R*.85,R*.8,R*.45,.1],[B,KRS,KRS],n=10,**f)
    silindir(DUZ,x,z,[b+hk*.6,b+hk*.70,b+hk*.86,b+hk*.96,b+hk],[R,R,R*.78,R*.4,.1],[B,KRS,KRS,KRS],n=16,**f)
    for a_,c,q in mins:minare(x+a_*gen*.56,z+c*gen*.56,b,Hm*q,0,2.1,B,**f)
D4=[(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]
ulu(41.0086,28.9802,16,55,D4,60,76);ulu(41.0054,28.9768,12,43,D4+[(-1,2.2,.86),(1,2.2,.86)],64,64);ulu(41.0162,28.9640,14,53,[(-1,-1,1),(1,-1,1),(-1,-2,.74),(1,-2,.74)],76,62);ulu(41.0172,28.9718,9,36,[(-1,-1,1),(1,-1,1)],52,44)
x,z,b=ly(41.02565,28.97415);f=dict(uz=1,kose=kose_(x,z));silindir(DUZ,x,z,[b-5,b+40,b+41,b+50,b+51,b+66],[8.5,8.2,8.8,8.8,9.4,.1],[(.80,.74,.64)]*4+[(.42,.46,.50)],n=16,**f)# Galata Kulesi
x,z,_=ly(41.0211,29.0041);f=dict(uz=1,kose=kose_(x,z));silindir(DUZ,x,z,[-3,1.6,1.61],[26,24,.1],[(.72,.70,.64)]*2,n=14,**f);kutu(DUZ,0,x,1,z,24,8,16,1,0,(1.08,1.06,1.),**f);kutu(DUZ,0,x,1,z,8,17,8,1,0,(1.1,1.08,1.02),**f);silindir(DUZ,x,z,[18,20,23,28],[4.6,4.6,2.6,.1],[(1.05,1.03,.98),KRS,KRS],n=8,**f)# Kız Kulesi
def saray(a,b,g,h,ren,kl):# kıyı sarayı: uzun beyaz cephe
    A_,B_=np.array(xy(a[::-1])),np.array(xy(b[::-1]));m=(A_+B_)/2;t=(B_-A_)/np.hypot(*(B_-A_));l=float(np.hypot(*(B_-A_)));f=dict(uz=1,kose=kose_(*m));kutu((CEPHE,1),0,m[0],-1,m[1],g,h+3,l,t[0],t[1],ren,**f);kutu((CEPHE,1),0,m[0],-1,m[1],g*1.25,h+10,l*kl,t[0],t[1],ren,**f);kutu(DUZ,0,m[0],h+9,m[1],g*1.3,1.5,l*kl*1.03,t[0],t[1],(1.05,1.03,.98),**f)
saray((41.0383,28.9985),(41.0403,29.0031),40,15,(1.14,1.12,1.05),.20);saray((41.0435,29.0152),(41.0444,29.0179),38,16,(1.14,1.12,1.05),.3)# Dolmabahçe, Çırağan
x,z,b=ly(41.0394,28.9925);kutu((CEPHE,3),0,x,b-8,z,44,150,26,.8,.6,(.80,.92,1.02),uz=1,kose=kose_(x,z))# Süzer Plaza
uzakarazi(-9000,-3000,-6500,2300,160,lambda x,z:np.broadcast_to(np.array([.66,.67,.58]),x.shape+(3,)),lambda d,x,z:d>2350)
RM=random.Random(9);nk=0
for _ in range(9000):# karşı kıyıların kent dokusu: yerleri temsilî küçük bloklar
    if nk>=1900:break
    x,z=RM.uniform(-8600,-2600),RM.uniform(-6200,2200);d=ag.query((x,z))[0]
    if d<1500 or su(x,z):continue
    b=float(dem(x,z))
    if b<2.5 or abs(x+5174)<420 and abs(z-55)<420:continue
    w,l,h=RM.uniform(16,34),RM.uniform(22,52),RM.uniform(11,21)*(1.7 if z<-3600 and RM.random()<.12 else 1);a=RM.uniform(0,3.14);c=np.array(RM.choice(RENK))*RM.uniform(.9,1.08);g=np.array([math.cos(a),math.sin(a)]);q=np.array([-g[1],g[0]]);m=np.array([x,z]);v=np.array([-924-x,-3717-z]);k=dict(uz=1,kose=kose_(x,z));tex=(CEPHE,RM.choice([0,1,2]))
    for n_,e,W_,D_2 in((g,q,l,w),(q,g,w,l)):# yalnız köprüye bakan iki yüz ve çatı
        n_=n_ if n_@v>0 else -n_;o=m+n_*D_2/2;A_,B_=o-e*W_/2,o+e*W_/2;dort(tex,0,(A_[0],b-5,A_[1]),(B_[0],b-5,B_[1]),(B_[0],b+h,B_[1]),(A_[0],b+h,A_[1]),[(0,0),(W_/25.6,0),(W_/25.6,(h+5)/25.6),(0,(h+5)/25.6)],tuple(c),np.array([n_[0],0,n_[1]]),cift=1,**k)
    nk+=1
print('siluet bloğu',nk)
# Boğaz sırtlarındaki korular: uzak ağaç kümeleri
nk=0
for _ in range(30000):
    if nk>=2600:break
    i=RM.randrange(int((KU0-1500+ON)/2),int((KU1+1900+ON)/2));d=RM.uniform(170,1500)*RM.choice((-1,1));x,z=float(P[i,0]-T_[i,1]*d),float(P[i,1]+T_[i,0]*d)
    if ag.query((x,z))[0]<160 or su(x,z) or not(yes(x,z) or RM.random()<.10):continue
    b=float(dem(x,z))
    if b<2:continue
    H_=RM.uniform(9,15);w=H_*RM.uniform(1.,1.5);t=RM.uniform(.72,1.);a=RM.uniform(0,3.14);V=[];U=[];C=[];I=[]
    for q in(0,1.5708):X,Z=math.cos(a+q)*w/2,math.sin(a+q)*w/2;o=len(V);V+=[(x-X,b-3,z-Z),(x+X,b-3,z+Z),(x+X,b-3+H_,z+Z),(x-X,b-3+H_,z-Z)];U+=[(.004,.25),(.996,.25),(.996,.996),(.004,.996)];C+=[(.6*t,.66*t,.56*t)]*2+[(t,t,.9*t)]*2;I+=list(QI+o)
    ekle(AGAC,0,V,U,np.array(C),I,cift=1,al=1,uz=1,kose=kose_(x,z));nk+=1
print('koru',nk);c=_c
# dev bayrak: Anadolu yakası girişinde
FB=Image.new('RGB',(384,256),'#c8102e');fd=ImageDraw.Draw(FB);fd.ellipse((64,64,192,192),fill='white');fd.ellipse((94,77,196,179),fill='#c8102e');cx_,cy_=205,128;fd.polygon([(cx_+(28 if k%2==0 else 10.7)*math.cos(math.pi+k*math.pi/5),cy_+(28 if k%2==0 else 10.7)*math.sin(math.pi+k*math.pi/5)) for k in range(10)],fill='white')
for s,d_,h_ in((KU1+470,Wf(KU1)+30,58),(BITIS+20,-26,24),(8420,Wf(8420)+22,46)):
    x,yy,z,tx,tz=[float(q) for q in at(s,d_)];g0=float(dem(x,z));T0=yy+h_;kutu(DUZ,s,x,g0,z,.7,T0-g0,.7,tx,tz,(.95,.95,.95));wf=h_*.44;rv=np.array([-tz,0,tx])
    for k_ in range(6):
        p=lambda u:np.array([x,0,z])+rv*wf*u+np.array([tx,0,tz])*math.sin(u*7)*wf*.055;a,b=k_/6,(k_+1)/6;y0,y1=T0-wf*2/3-1,T0-1;q0,q1=p(a),p(b);dort(BAYRAK,s,q0+[0,y0-a*wf*.06,0],q1+[0,y0-b*wf*.06,0],q1+[0,y1-b*wf*.06,0],q0+[0,y1-a*wf*.06,0],[(a,0),(b,0),(b,1),(a,1)],np.array([1.,1,1])*(1+.12*math.cos(a*7)),(0,1,0),cift=1)
# serviler: mezarlık duvarının arkasında sık sıra
REZ_=REZ;REZ=[]
for tur,s,d,h in AGEK:
    if not bina_yok(s,d,0):continue
    q=yer3(s,d);agac(tur,q[0],yery(s,d)-.2,q[2],h,h*.30,s,1.);AG.append((q[0],q[2]))
REZ=REZ_
# kıyı: mendirek, iskele, marina ve Bostancı vapur iskelesi. Yerleri gerçek veriden
def tekne(x,z,tx,tz,tur,rn,**k):
    kutu(DUZ,k.get('s',0),x,-.5,z,2.6,1.5,8.,tx,tz,rn,**{a:b for a,b in k.items() if a!='s'});kutu(DUZ,k.get('s',0),x-tx*.6,1.,z-tz*.6,1.8,1.,3.2,tx,tz,(1.08,1.08,1.06),**{a:b for a,b in k.items() if a!='s'})
    if tur:kutu(DUZ,k.get('s',0),x+tx*.8,1.,z+tz*.8,.13,11.,.13,tx,tz,(1.,1.,1.),**{a:b for a,b in k.items() if a!='s'})
def vapur(x,z,tx,tz,sn):
    for y_,w,h,l,c_ in((-1,11,3.2,50,(.99,.98,.95)),(2.2,11.05,.5,50.1,(.12,.12,.13)),(2.7,9.8,2.5,44,(1.08,1.06,1.)),(5.2,10.2,.25,46,(.9,.9,.88)),(5.45,8.,2.2,28,(1.08,1.06,1.))):kutu(DUZ,sn,x,y_,z,w,h,l,tx,tz,c_)
    for y_,l,w in((3.2,41,9.9),(6.,26,8.1)):kutu(DUZ,sn,x,y_,z,w,1.05,l,tx,tz,(.17,.22,.26))
    silindir(DUZ,x,z,[7.6,11.4,12.6],[1.5,1.4,1.4],[(1.05,.78,.12),(.10,.10,.11)],n=10,s=sn)
KYI=[]
for l in json.load(open('infrastructure.json')):
    if l['class'] not in('pier','breakwater','ferry_terminal') or l['g']['type'] not in('LineString','Polygon'):continue
    c_=l['g']['coordinates'];c_=c_[0] if l['g']['type']=='Polygon' else c_;q=np.array([xy(p) for p in c_]);e,i=ag.query(q.mean(0));sn=float(s_[i])
    if e>240 or sn<15900 or (q.mean(0)-P[i])@np.array([-T_[i,1],T_[i,0]])<0 or yolbos(LineString(q).buffer(1.6) if l['g']['type']=='LineString' else Polygon(q).buffer(0))[0].min()<9:continue
    KYI.append((l['class'],l['g']['type'],q,min(sn,S1-2),(l['names'] or {}).get('primary') if l['names'] else None))
IS=[]
for cl,tp,q,sn,ad in KYI:
    if cl=='pier' and tp=='LineString':
        for a,b in zip(q,q[1:]):
            t=b-a;L_=float(np.hypot(*t));m=(a+b)/2
            if L_>1:kutu(BETON,sn,m[0],.75,m[1],3.,.55,L_+1.5,t[0]/L_,t[1]/L_,(1.08,1.05,1.));[kutu(BETON,sn,*(lambda w_:(w_[0],-3.,w_[1]))(a+t*k_/L_),.6,3.8,.6,t[0]/L_,t[1]/L_,(.8,.78,.75),kucuk=1) for k_ in np.arange(2,L_,6)]
    elif cl in('pier','ferry_terminal') and Polygon(q).area<6000:
        po=Polygon(q).buffer(0);
        if po.geom_type!='Polygon':continue
        ust_=1.35
        if cl=='pier' or not ad:
            c_=np.array(shapely.geometry.polygon.orient(po,1).exterior.coords)
            for a,b in zip(c_,c_[1:]):n=np.array([(b-a)[1],-(b-a)[0]]);n=n/max(.01,np.hypot(*n));dort(BETON,sn,(b[0],-3,b[1]),(a[0],-3,a[1]),(a[0],ust_,a[1]),(b[0],ust_,b[1]),[(0,0),(1,0),(1,.6),(0,.6)],(.95,.93,.9),(n[0],0,n[1]))
            V=np.array([(a,ust_,b) for t in shapely.constrained_delaunay_triangles(po).geoms for a,b in list(t.exterior.coords)[:3]]);ekle(BETON,sn,V,np.c_[V[:,0],V[:,2]]/6%16,isik(np.array([0,1.,0]))*np.array([1.05,1.02,.97]),np.arange(len(V)),cift=1)
        if cl=='ferry_terminal':IS.append((ad,po,sn))
    elif cl=='breakwater':
        po=Polygon(q).buffer(0) if tp=='Polygon' else LineString(q).buffer(3.5);B_=po.bounds
        for _ in range(int(po.area/7)):
            x,z=RT.uniform(B_[0],B_[2]),RT.uniform(B_[1],B_[3])
            if po.contains(Point(x,z)):a=RT.uniform(0,3.1);g=RT.uniform(.62,.9);kutu(BETON,sn,x,-1.5,z,RT.uniform(1.6,2.8),RT.uniform(2.,3.3),RT.uniform(1.6,3.),math.cos(a),math.sin(a),(g,g*.98,g*.94))
# tarihi vapur iskelesi binası: krem duvar, yüksek pencereler, kiremit kırma çatı
for ad,po,sn in IS:
    if ad or po.area>1500:continue
    m_=np.array(po.minimum_rotated_rectangle.exterior.coords)[:4];a,b=np.hypot(*(m_[1]-m_[0])),np.hypot(*(m_[2]-m_[1]))
    if a<b:m_=np.roll(m_,-1,axis=0);a,b=b,a
    o=m_.mean(0);ex=(m_[1]-m_[0])/a;ez=(m_[2]-m_[1])/b;a,b=min(a,26.),min(b,11.);KR=(1.10,1.02,.84);kutu(DUZ,sn,o[0],1.3,o[1],b,6.8,a,ex[0],ex[1],KR);print('iskele binası',round(sn),round(float(a)),round(float(b)))
    for e in(-1,1):
        for k_ in np.arange(-a/2+1.9,a/2-1,2.7):
            for h_,hh in((1.7,2.6),(5.1,2.)):p_=o+ex*k_+ez*e*(b/2+.03);kutu(DUZ,sn,p_[0],h_,p_[1],.1,hh,1.25,ex[0],ex[1],(.20,.27,.30))
    q=lambda u,w_,yy:np.array([*(o+ex*u+ez*w_),yy])[[0,2,1]];A2,B2,H2=a/2+1.1,b/2+1.1,8.1;r2=A2-B2
    for t in([q(-A2,-B2,H2),q(A2,-B2,H2),q(r2,0,H2+3),q(-r2,0,H2+3)],[q(A2,B2,H2),q(-A2,B2,H2),q(-r2,0,H2+3),q(r2,0,H2+3)],[q(A2,-B2,H2),q(A2,B2,H2),q(r2,0,H2+3),q(r2,0,H2+3)],[q(-A2,B2,H2),q(-A2,-B2,H2),q(-r2,0,H2+3),q(-r2,0,H2+3)]):
        n=np.cross(t[1]-t[0],t[3]-t[0]);n=n if n[1]>0 else -n;dort(CATI,sn,*t,[(0,0),(a/4,0),(a/4-.5,1.2),(.5,1.2)],(.86,.43,.30),n,cift=1)
    break
# bağlı vapurlar: denizin içinde ve iskelelere yakın ilk uygun yer
ISK=shapely.union_all([Polygon(q).buffer(0) if tp=='Polygon' else LineString(q).buffer(2) for cl,tp,q,*_ in KYI if cl=='pier' or cl=='ferry_terminal' and _[1] is None]);VP=[]
for s in np.arange(18890,19170,8.):
    for d in(64,78,92,106):
        x,z=[float(k) for k in at(s,d)[::2]][:2];tx,tz=[float(k) for k in at(s)[3:]];r2=np.array([-tz,tx]);g=LineString([np.array([x,z])-r2*26,np.array([x,z])+r2*26]).buffer(6.5)
        if not SU.contains(g) or g.intersects(ISK) or ISK.distance(g)>9 or any(g.distance(v_)<14 for v_ in VP):continue
        VP.append(g);vapur(x,z,r2[0],r2[1],float(s));break
print('bağlı vapur',len(VP))
nt=0
for l in json.load(open('land_use.json')):
    if l['class']!='marina' or l['g']['type']!='Polygon':continue
    po=Polygon([xy(p) for p in l['g']['coordinates'][0]]).buffer(0);e,i=ag.query([po.centroid.x,po.centroid.y])
    if e>260:continue
    yat='Kayık' not in str(l['names']);sn=float(s_[i]);B_=po.bounds;tx,tz=T_[i];r2=np.array([-tz,tx])
    for u in np.arange(-120,121,4.6 if yat else 4.):
        for w_ in np.arange(-90,91,13. if yat else 11.):
            x,z=np.array([po.centroid.x,po.centroid.y])+T_[i]*u+r2*w_
            if RT.random()<.12 or not po.contains(Point(x,z)) or not SU.contains(Point(x,z).buffer(3.6)) or ISK.distance(Point(x,z))<5:continue
            nt+=1;tekne(float(x),float(z),float(r2[0]),float(r2[1]),yat,RT.choice([(1.08,1.08,1.08),(1.08,1.08,1.08),(.12,.25,.45)]) if yat else RT.choice([(1.05,1.05,1.05),(.10,.36,.62),(.75,.16,.12),(.12,.45,.30)]),s=sn)
print('marina teknesi',nt)
# tekneler ve vapurlar
for _ in range(46):
    if random.random()<.5:x,z=float(at(c+rr(-420,420))[0])+rr(-900,900),float(at(c)[2])+rr(-900,900)
    else:s=rr(16900,SON);x,_y,z=[float(q) for q in at(s,rr(90,900))[:3]]
    if not su(x,z) or SU.boundary.distance(Point(x,z))<40:continue
    a=rr(0,6.28);tx,tz=math.cos(a),math.sin(a);f=dict(uz=1,kose=kose_(x,z))
    if random.random()<.35:# şehir hatları vapuru
        kutu(DUZ,0,x,-1,z,11,4.5,52,tx,tz,(.98,.97,.93),**f);kutu(DUZ,0,x,3.5,z,9.5,3,44,tx,tz,(1.05,1.03,.95),**f);kutu(DUZ,0,x,6.5,z,8,2.6,26,tx,tz,(1.05,1.03,.95),**f);silindir(DUZ,x,z,[9,15],[1.5,1.4],[(.95,.75,.2)],n=8,**f)
    else:
        kutu(DUZ,0,x,-1,z,3,2.6,10,tx,tz,(1.05,1.05,1.05),**f);p=np.array([x,2.,z]);ekle(DUZ,0,[p,p+[0,13,0],p+[tx*5,1,tz*5]],[(0,0),(0,1),(1,0)],(1.1,1.1,1.08),[0,1,2],cift=1,**f)
# ——— trafik ve park etmiş arabalar: az çokgenli ağlar, oyun tek tek çizer
ARAC=[]
def arac(ust,W_,bel,renk,camlar,far=1,tekerler=(),alt=.28,serit_=None,tabela=None):
    # ust: önden arkaya (z,y) çizgisi. bel: gövdenin en geniş yüksekliği
    V=[];I=[]
    def yuz(q,c,n):
        k=len(V);n=np.array(n,float);n/=np.linalg.norm(n);l=.42+.16*n[1]+.42*max(0,n@np.array([.35,.8,.48]))
        for p in q:V.append([*p,.5,.5,*[min(1,float(x)*l*.62) for x in c],1])
        for a in range(1,len(q)-1):I.extend([k,k+a,k+a+1])
    en=lambda y:W_/2*(1-(.19 if ust[-1][1]>.0 and max(q[1] for q in ust)<1.9 else .025)*max(0,(y-bel))/.55) if y>bel else W_/2*(1-.05*(bel-y))
    for k,((z0,y0),(z1,y1)) in enumerate(zip(ust,ust[1:])):
        c=(.10,.13,.16) if k in camlar else renk;yuz([(-en(y0),y0,z0),(en(y0),y0,z0),(en(y1),y1,z1),(-en(y1),y1,z1)],c,(0,abs(z0-z1)+.01,(y1-y0)*(1 if z0>z1 else 1)))
    for e in(-1,1):
        for(z0,y0),(z1,y1) in zip(ust,ust[1:]):
            b0,b1=min(y0,bel),min(y1,bel)
            if abs(z0-z1)<.02:continue
            yuz([(e*en(alt),alt,z0),(e*en(alt),alt,z1),(e*en(b1),b1,z1),(e*en(b0),b0,z0)],renk,(e,.1,0))
            if serit_ :yuz([(e*(en(b0)+.012),bel*.72,z0),(e*(en(b0)+.012),bel*.72,z1),(e*(en(b0)+.012),bel*.86,z1),(e*(en(b0)+.012),bel*.86,z0)],serit_,(e,.1,0))
            if y0>bel+.02 or y1>bel+.02:
                yuz([(e*en(bel),bel,z0),(e*en(bel),bel,z1),(e*en(y1),y1,z1),(e*en(y0),y0,z0)],renk,(e,.4,0));m=.1
                if abs(z0-z1)>.5:
                    zz=lambda t:z0+(z1-z0)*t;h=lambda t:y0+(y1-y0)*t;N_=max(1,round(abs(z0-z1)/1.5))
                    for a in range(N_):
                        t0,t1=(a+.05)/N_,(a+.95)/N_;f=lambda y:e*(en(y)+.015);ya,yb=max(bel+.06,h(t0)-.12),max(bel+.06,h(t1)-.12);yuz([(f(bel+.05),bel+.05,zz(t0)),(f(bel+.05),bel+.05,zz(t1)),(f(yb),yb,zz(t1)),(f(ya),ya,zz(t0))],(.10,.13,.16),(e,.3,0))
        for z in tekerler:
            q=[(e*(W_/2+.02),.33+.33*math.sin(a),z+.33*math.cos(a)) for a in np.linspace(0,6.283,9)[:-1]];yuz(q,(.07,.07,.075),(e,.3,0));q=[(e*(W_/2+.035),.33+.18*math.sin(a),z+.18*math.cos(a)) for a in np.linspace(0,6.283,7)[:-1]];yuz(q,(.6,.61,.63),(e,.3,0))
    zf,zr=ust[0][0]+.02,ust[-1][0]-.02;yf=max(.55,ust[1][1]*.86 if ust[1][1]<1.2 else .75)
    for e in(-1,1):
        yuz([(e*W_*.26,yf-.1,zf),(e*W_*.46,yf-.1,zf),(e*W_*.46,yf+.08,zf),(e*W_*.26,yf+.08,zf)],(3,3,2.8),(0,.3,1));yr=yf+.12;yuz([(e*W_*.28,yr-.1,zr),(e*W_*.47,yr-.1,zr),(e*W_*.47,yr+.09,zr),(e*W_*.28,yr+.09,zr)],(2.2,.12,.08),(0,.3,-1))
    yuz([(-.27,.42,zf),(.27,.42,zf),(.27,.54,zf),(-.27,.54,zf)],(2,2,2),(0,.3,1))
    if tabela:
        (z,y,c)=tabela
        for dz,n in((.14,(0,.2,1)),(-.14,(0,.2,-1))):yuz([(-.3,y,z+dz),(.3,y,z+dz),(.3,y+.22,z+dz),(-.3,y+.22,z+dz)],c,n)
    yuz([(-W_/2,.05,zf-.2),(W_/2,.05,zf-.2),(W_/2,.05,zr+.2),(-W_/2,.05,zr+.2)],(.05,.05,.055),(0,-1,0))
    ARAC.append((np.array(V,'<f4'),np.array(I,'<u2'),abs(zf-zr)))
SED=[(2.2,.30),(2.2,.62),(2.05,.78),(1.0,.93),(.25,1.42),(-1.0,1.44),(-1.65,1.02),(-2.15,.98),(-2.2,.6),(-2.2,.3)];HAT=[(1.95,.3),(1.95,.66),(1.75,.82),(.95,.96),(.25,1.48),(-1.35,1.50),(-1.85,1.02),(-1.92,.6),(-1.92,.3)]
SUV=[(2.25,.36),(2.25,.8),(2.05,1.0),(1.0,1.12),(.4,1.68),(-1.75,1.70),(-2.15,1.15),(-2.2,.7),(-2.2,.36)]
for c_ in((.92,.92,.91),(.62,.64,.66),(.13,.14,.16),(.55,.10,.10)):arac(SED,1.78,.93,c_,(3,5),tekerler=(1.35,-1.35))
for c_ in((.90,.90,.89),(.16,.27,.45),(.66,.20,.14)):arac(HAT,1.72,.96,c_,(3,5),tekerler=(1.2,-1.2))
for c_ in((.86,.87,.88),(.20,.22,.24)):arac(SUV,1.9,1.12,c_,(3,5),tekerler=(1.4,-1.4))
arac(SED,1.78,.93,(1.0,.72,.05),(3,5),tekerler=(1.35,-1.35),tabela=(-.3,1.45,(1.4,1.35,1.1)))# taksi 9
arac([(2.9,.4),(2.9,1.0),(2.65,1.25),(2.2,2.35),(-2.8,2.4),(-2.95,1.2),(-2.95,.4)],2.05,1.25,(.98,.80,.18),(2,4),tekerler=(1.9,-1.9),serit_=(.15,.35,.65))# dolmuş 10
arac([(6.,.35),(6.,1.1),(5.85,3.05),(-5.9,3.08),(-6.,1.1),(-6.,.35)],2.5,1.1,(.72,.10,.12),(1,3),tekerler=(3.6,-3.2),serit_=(.95,.95,.94))# otobüs 11
arac([(9.1,.35),(9.1,1.1),(8.9,3.1),(-8.9,3.1),(-9.1,1.1),(-9.1,.35)],2.55,1.1,(.80,.82,.84),(1,3),tekerler=(6.4,.4,-5.6),serit_=(.78,.10,.14))# metrobüs 12
arac([(4.2,.5),(4.2,1.3),(4.05,2.5),(2.4,2.55),(2.35,3.3),(-4.2,3.3),(-4.2,.5)],2.4,1.3,(.88,.88,.86),(1,),tekerler=(3.0,-2.6))# kamyon 13
# kaldırım kenarına park etmiş arabalar
PARK=[];AT=cKDTree(np.array(AG))
for s in np.arange(-150,SON-40,5.7):
    if not SH(s):continue
    for e in(-1,1):
        if e>0 and DZ(s) or random.random()<.42 or any(abs(s-k_[0])<16 for k_ in KAPI):continue
        x,yy,z,tx,tz=[float(q) for q in at(s,e*(Wf(s)+1.72))]
        if AT.query((x,z))[0]<2.7:continue
        PARK.append([round(float(s),1),random.choice([0,0,0,1,1,2,3,4,4,5,6,7,8,9]),round(x,2),round(yy+.03,2),round(z,2),round(math.atan2(tx,tz)*1+(0 if e>0 else math.pi)+rr(-.03,.03),3)])
for k,(x,z,tx,tz,w,s,ic) in enumerate(YANT):
    if ic<7 or ic>62 or w<5.5 or w>9 or RY.random()<.55 or s>SON-40:continue
    e=RY.choice((-1,1));x+=-tz*e*(w/2-.7);z+=tx*e*(w/2-.7)
    if AT.query((x,z))[0]<2 or not bos(x,z,1):continue
    PARK.append([round(s,1),RY.choice([0,0,0,1,1,2,3,4,4,5,6,7,8,9]),round(x,2),round(float(yerY(x,z))+.14,2),round(z,2),round(math.atan2(tx,tz)+(0 if e<0 else math.pi),3)])
PARK+=KOPRU_ARAC+DURAK_ARAC;PARK.sort(key=lambda q:q[0])
print('park',len(PARK),'araç üçgen',[len(a[1])//3 for a in ARAC])
# ——— dokular
def oku(i):
    b=open(KOK+f'public/v/h/p{i}.bin','rb').read();n=struct.unpack('<I',b[:4])[0];H=json.loads(b[4:4+n]);o=4+n+(4-(4+n)%4)%4;return H,lambda x:b[o+x[0]:o+x[0]+x[1]]
H1,b1=oku(1);H0,b0=oku(2)
def jpg(im,q=80):f=io.BytesIO();im.convert('RGB').save(f,'JPEG',quality=q,optimize=True);return f.getvalue(),im.size
hz=lambda H,b,j:((b(H['tex'][j]['d']),(H['tex'][j]['w'],H['tex'][j]['h'])),b(H['tex'][j]['a']) if H['tex'][j]['a'] else None)
v=lambda n,sz:jpg(Image.open(KOK+'public/v/'+n+'.jpg').resize(sz,Image.LANCZOS))
def cephe(n):
    im=Image.open(KOK+'public/v/'+n+'.jpg').convert('RGB').resize((512,512),Image.LANCZOS);a=np.asarray(im).astype(float);return jpg(Image.fromarray(np.clip(a*(150/max(60,a.mean()))**.8,0,255).astype('uint8')))
cat=np.zeros((128,128,3));yy_,xx_=np.mgrid[0:128,0:128];tk=(.72+.28*np.abs(np.sin(xx_/128*math.pi*8)))*(.8+.2*((yy_%16)/16));cat[:]=(tk*255*(.95+rng.random((128,128))*.05))[...,None]
DOKU={DUZ:hz(H1,b1,0),YOL:(jpg(YD.DOKU['yol'](),84),None),SEHIR_:(jpg(YD.DOKU['sehir'](),84),None),SOKAK:(jpg(YD.sokak(),80),None),BISI:(jpg(YD.bisiklet(),80),None),BARI:(jpg(YD.beton(),82),None),KORK:tuple(jpg(q,80) if i==0 else jpg(q,80)[0] for i,q in enumerate(YD.korkuluk())),BETON:hz(H1,b1,4),AGAC:hz(H1,b1,2),PALM:hz(H1,b1,1),SERVI:hz(H1,b1,3),CIM:hz(H1,b1,8),RAMPA:hz(H1,b1,9),BLOK:hz(H1,b1,10),OK:hz(H1,b1,13),AFIS:hz(H1,b1,7),DAMA:hz(H1,b1,16),KALD:hz(H0,b0,6),DUKKAN:(jpg(YD.dukkan().resize((2048,256),Image.LANCZOS),80),None),LEVHA:(jpg(ATL,84),None),TABELA:(jpg(TBL,86),None),'kapi':(jpg(KPT.resize((1024,512)),84),None),BAYRAK:(jpg(FB.resize((256,128)),85),None),CATI:(jpg(Image.fromarray(cat.astype('uint8'))),None)}
for i in range(3):DOKU[(CEPHE,i)]=(jpg(YD.apartman(i),78),None)
DOKU[(CEPHE,3)]=(cephe('c2'),None);DOKU[(CEPHE,4)]=(cephe('c3'),None)
# gökyüzü: güneşi bizim yönümüze döndür
gk=np.asarray(Image.open(io.BytesIO(b1(H1['tex'][-1]['d']))).convert('RGB'));sa=H1['sun'];aci=(math.atan2(GN[2],GN[0])-math.atan2(sa[2],sa[0]))/6.283185;gk=np.roll(gk,int(round(aci*gk.shape[1])),axis=1)
# ——— paket
Bf=[];of=0
def add(b):
    global of
    o=of;Bf.append(b+b'\0'*(-len(b)%4));of+=len(b)+(-len(b)%4);return[o,len(b)]
adl=sorted({k[3] for k in G},key=str);T=[];ti={}
for a in adl:(d,sz),al=DOKU[a];ti[a]=len(T);T.append(dict(ad=str(a),w=sz[0],h=sz[1],d=add(d),a=add(al) if al else None,r=1 if a==KORK else 0))
# köşe konumu 16 bit: her 1,5 km'lik bölgenin kendi ölçeği var
def bolge(k):return('u',k[6]) if k[0] else('y',k[6]//10)
bs={}
for k,g in G.items():
    v_=np.concatenate(g.v);g.v=v_;g.i=np.concatenate(g.i);lo,hi=v_[:,:3].min(0),v_[:,:3].max(0);b=bs.setdefault(bolge(k),[lo,hi]);b[0]=np.minimum(b[0],lo);b[1]=np.maximum(b[1],hi)
bi={b:i for i,b in enumerate(bs)};BL=[];bv=[];bi_=[];n=0;parc=[];ntri=0
def kapa():
    global bv,bi_,n
    if bv:BL.append((n,np.concatenate(bv),np.concatenate(bi_)));bv=[];bi_=[];n=0
io_=0
for k in sorted(G,key=lambda k:(k[1],k[2],k[0],ti[k[3]],k[4],k[5],bi[bolge(k)],k[6])):
    g=G[k];lo,hi=bs[bolge(k)];sc=np.maximum(hi-lo,1e-3);q=np.empty((len(g.v),16),np.uint8);p=np.round((g.v[:,:3]-lo)/sc*65535-32768).clip(-32768,32767).astype('<i2');uv=np.round(g.v[:,3:5]*1024).clip(-32768,32767).astype('<i2');cc=np.round(g.v[:,5:]*127.5).clip(0,255).astype(np.uint8)
    r=np.zeros((len(g.v),8),'<i2');r[:,:3]=p;r[:,4:6]=uv;q[:]=r.view(np.uint8).reshape(-1,16);q[:,12:15]=cc;q[:,15]=255
    # aynı köşeleri birleştir
    uq,inv=np.unique(q.view('V16').ravel(),return_inverse=True)
    # sıra korunsun: önbellek dostu
    ilk=np.full(len(uq),1<<30);np.minimum.at(ilk,inv,np.arange(len(inv)));sr=np.argsort(ilk);ters=np.empty_like(sr);ters[sr]=np.arange(len(sr));q=np.frombuffer(uq[sr].tobytes(),np.uint8).reshape(-1,16);I=ters[inv][g.i]
    if n+len(q)>65000:kapa();io_=0
    if len(q)>65000:raise SystemExit(('büyük parça',k,len(q)))
    bb=np.r_[g.v[:,:3].min(0),g.v[:,:3].max(0)];parc.append(dict(b=len(BL),o=io_,n=len(I),t=ti[k[3]],k=k[5],c=k[4],d=k[1],a=k[2],bb=[round(float(x),1) for x in bb],z=bi[bolge(k)],u=k[0]));bv.append(q);bi_.append((I+n).astype('<u2'));n+=len(q);io_+=len(I);ntri+=len(I)//3
kapa();bl=[dict(n=a,v=add(b.tobytes()),i=add(c_.tobytes())) for a,b,c_ in BL]
sis=[.70,.78,.84];T.append(dict(ad='gok',w=2048,h=512,d=add(jpg(Image.fromarray(gk),86)[0]),a=None))
H=dict(v=2,ad='istanbul',lo=[0,0,0],hi=[1,1,1],bolge=[[((h_+l_)/2).round(4).tolist(),((h_-l_)/2).round(5).tolist()] for l_,h_ in bs.values()],uvK=1024,parc=parc,sis=sis,sisK=.00042,sisU=.00016,uzak=9000,deniz=0.,lamps=[],reds=reds,smoke=[],varil=varil,sun=GN.round(4).tolist(),isik=dict(sun=[1.12,.99,.83],ust=H1['isik']['ust'],alt=H1['isik']['alt'],exp=.7),tri=ntri,bl=bl,tex=T,trafik=dict(m=[dict(v=add(a.tobytes()),i=add(b_.tobytes()),n=len(b_),l=round(float(l),1)) for a,b_,l in ARAC],park=PARK,oto=[OTO[0]+180,OTO[1]-180],ic=1.7),vr=dict(v=add(b0(H0['vr']['v'])),i=add(b0(H0['vr']['i'])),d=add(b0(H0['vr']['d']))))
j=json.dumps(H,ensure_ascii=False,separators=(',',':')).encode();o=struct.pack('<I',len(j))+j;o+=b'\0'*(-len(o)%4);open(KOK+'public/v/h/p3.bin','wb').write(o+b''.join(Bf));print('p3',round((len(o)+of)/1e6,2),'MB',ntri,'üçgen',len(parc),'parça',len(json.dumps(parc))//1000,'KB başlık; köşe',sum(b[0] for b in BL))
top=defaultdict(int)
for p in parc:top[(T[p['t']]['ad'],p['u'])]+=p['n']//3
print(dict(top))
# ——— oyunun okuyacağı pist verisi: her 10 metrede bir nokta (cm)
S=np.arange(0,int((SON-6)//10)*10+1,10.);X=np.stack([np.asarray(q) for q in at(S)[:3]],1);son=X[-1];on=np.stack([np.asarray(q) for q in at(np.arange(-190,0,10.))[:3]],1);l=np.hypot(*(on[0]-son)[[0,2]]);m_=int(l//10);don=son+(on[0]-son)*np.linspace(0,1,m_+1)[1:-1,None];Q=np.round(np.r_[X,don,on]*100).astype(int);dq=np.diff(np.r_[[[0,0,0]],Q],axis=0)
js=dict(id='istanbul',theme='sahil',bitis=int(BITIS),kisa=int(KISA_S),w=[[round(float(a)),b] for a,b in WN],ramps=RL,solids=SOL,hazards=HZ,rows=ROW)
open(KOK+'src/istanbul.js','w').write('// uretim/istanbul.py üretir, elle değiştirme. Güzergâh: © OpenStreetMap katkıcıları (ODbL), Overture Maps\nexport const IST='+json.dumps(js,separators=(',',':'))+';\n// her 10 metrede bir nokta, santimetre farkları: x,y,z\nIST.N="'+' '.join(','.join(map(str,r)) for r in dq)+'";\n')
np.savez('son.npz',P=P,y=y,s=s_)
