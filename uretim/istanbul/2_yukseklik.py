import requests,math,numpy as np,io
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
Z=13;n=2**Z
tx=lambda lon:(lon+180)/360*n
ty=lambda lat:(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
x0,x1=int(tx(28.95)),int(tx(29.17));y0,y1=int(ty(41.10)),int(ty(40.84))
def g(a):
    r=requests.get(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{Z}/{a[0]}/{a[1]}.png',timeout=30).content;q=np.array(Image.open(io.BytesIO(r)).convert('RGB')).astype(float);return a,q[...,0]*256+q[...,1]+q[...,2]/256-32768
T=[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]
D=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
with ThreadPoolExecutor(12) as e:
    for (x,y),q in e.map(g,T):D[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=q
np.savez('dem.npz',D=D,x0=x0,y0=y0,Z=Z);print(D.shape,D.min(),D.max(),len(T))
