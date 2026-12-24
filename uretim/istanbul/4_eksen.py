import json,math,numpy as np
from scipy.ndimage import gaussian_filter1d as gf
P=np.array(json.load(open('rota.json')));d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
u=np.r_[True,np.diff(d)>1e-6];P=P[u];d=d[u]
s=np.arange(170,d[-1]-30,2.);X=np.interp(s,d,P[:,0]);Z=np.interp(s,d,P[:,1])
# önce kavşak kırıklarını al, sonra viraj yarıçapını denetle
def yum(X,Z,sig):return gf(X,sig/2,mode='nearest'),gf(Z,sig/2,mode='nearest')
A=yum(X,Z,9);B=yum(X,Z,24)
def egri(X,Z):
    dx,dz=np.gradient(X),np.gradient(Z);h=np.unwrap(np.arctan2(dx,dz));return gf(np.gradient(h)/np.hypot(dx,dz),4)
k=np.abs(egri(*A));w=gf(np.clip(k*40-.5,0,1),20);w=np.clip(w*3,0,1)
X=A[0]*(1-w)+B[0]*w;Z=A[1]*(1-w)+B[1]*w
for _ in range(40):
    k=np.abs(egri(X,Z));m=gf((k>1/36.).astype(float),10);m=np.clip(m*4,0,1)
    if k.max()<=1/35.:break
    q=yum(X,Z,12);X=X*(1-m)+q[0]*m;Z=Z*(1-m)+q[1]*m
print('min R',1/np.abs(egri(X,Z)).max())
if __name__=='__main__':
    L=np.r_[0,np.cumsum(np.hypot(np.diff(X),np.diff(Z)))];print(L[-1]);np.save('xz.npy',np.c_[X,Z])
    k=np.abs(egri(X,Z));i=0
    while i<len(k):
        if k[i]>1/90:
            j=i
            while j<len(k) and k[j]>1/90:j+=1
            print('viraj',round(L[i]),round(L[j-1]),'R',round(1/k[i:j].max()));i=j
        i+=1
    from scipy.spatial import cKDTree
    t=cKDTree(np.c_[X,Z]);S=set()
    for a,b in t.query_pairs(26):
        if abs(L[a]-L[b])>90:S.add((round(L[min(a,b)]/50)*50,round(L[max(a,b)]/50)*50))
    print('yakın geçiş',sorted(S))
    from PIL import Image,ImageDraw
    im=Image.new('RGB',(1500,1500),'white');g=ImageDraw.Draw(im);x0,z0=X.min()-300,Z.min()-300;K=1500/max(np.ptp(X)+600,np.ptp(Z)+600)
    for w_ in json.load(open('water.json')):
        t=w_['g']['type'];c=w_['g']['coordinates']
        from rota import xy
        for pl in ([c] if t=='Polygon' else c if t=='MultiPolygon' else []):
            q=[((x-x0)*K,(z-z0)*K) for x,z in map(xy,pl[0])];g.polygon(q,fill='#9cf')
            for h in pl[1:]:g.polygon([((x-x0)*K,(z-z0)*K) for x,z in map(xy,h)],fill='white')
    g.line([((x-x0)*K,(z-z0)*K) for x,z in zip(X,Z)],fill='red',width=4)
    for a in range(0,int(L[-1]),1000):
        i=np.searchsorted(L,a);g.text(((X[i]-x0)*K+6,(Z[i]-z0)*K),str(a//1000),fill='black',font_size=20)
    im.save('harita.png')
