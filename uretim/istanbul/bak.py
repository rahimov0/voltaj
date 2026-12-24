import json,math,numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter1d as gf
d=np.load('dem.npz');D=d['D'];n=2**int(d['Z']);O=(29.045,41.012);KX=111320*math.cos(math.radians(O[1]));KY=110950
def dem(x,z):
    lon=O[0]+np.asarray(x)/KX;lat=O[1]-np.asarray(z)/KY
    X=((lon+180)/360*n-d['x0'])*256-.5;Y=((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n-d['y0'])*256-.5
    X=np.asarray(X,float);return map_coordinates(D,[np.atleast_1d(Y),np.atleast_1d(X)],order=1,mode='nearest').reshape(X.shape)
if __name__=='__main__':
    P=np.load('xz.npy');y=dem(P[:,0],P[:,1]);L=np.arange(len(P))*2
    print([(int(a),round(float(b))) for a,b in zip(L[::125],y[::125])])
    from shapely.geometry import shape,LineString,Point
    B=json.load(open('building.json'));C=[]
    from scipy.spatial import cKDTree
    t=cKDTree(P[::5]);h=0;nf=0
    for b in B:
        g=b['g'];c=g['coordinates'][0] if g['type']=='Polygon' else g['coordinates'][0][0];c=np.array(c)[:,:2].mean(0);C.append(((c[0]-O[0])*KX,-(c[1]-O[1])*KY));
    q,_=t.query(np.array(C))
    for r in(30,60,130,250,500,1000):print(r,(q<r).sum(),'yükseklik',sum(1 for b,k in zip(B,q) if k<r and b['height']),'kat',sum(1 for b,k in zip(B,q) if k<r and b['num_floors']))
    for b,k in zip(B,q):
        a=(b['names'] or {}).get('primary') if b['names'] else None
        if a and ((b['height'] or 0)>140 or any(w in a for w in('Çamlıca','Ortaköy','Beylerbeyi Sarayı','Zorlu','Büyük Mecidiye'))):print(a,b['height'],round(k))
