import os,requests,math,numpy as np,io
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
Z=14;n=2**Z
tx=lambda lon:(lon+180)/360*n
ty=lambda lat:(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
b=tuple(map(float,os.environ['KUTU'].split(','))) if 'KUTU' in os.environ else (49.77,40.32,49.91,40.42)
x0,x1=int(tx(b[0])),int(tx(b[2]));y0,y1=int(ty(b[3])),int(ty(b[1]))
def g(a):
    r=requests.get(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{Z}/{a[0]}/{a[1]}.png',timeout=30).content;q=np.array(Image.open(io.BytesIO(r)).convert('RGB')).astype(float);return a,q[...,0]*256+q[...,1]+q[...,2]/256-32768
T=[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]
D=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
with ThreadPoolExecutor(12) as e:
    for (x,y),q in e.map(g,T):D[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=q
np.savez('dem.npz',D=D,x0=x0,y0=y0,Z=Z);print(D.shape,D.min(),D.max(),len(T))
