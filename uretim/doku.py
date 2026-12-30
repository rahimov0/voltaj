# 7.32: asıl modellerin (vinish.dev, CC BY 4.0) dokulu parçalarını çıkarır: ızgara ağı ve gösterge ekranı. python3 -I uretim/doku.py <glb klasörü> <çıktı: public/v/d>
# Ekranlar tek büyük sayfada 512x256'lık kutulardır; araca yalnız kendi kullandığı kutular yan yana konur
import sys,struct,json,io,os
import numpy as np
from PIL import Image
KL,CK=sys.argv[1:3];AR=['grand-tourer','muscle-coupe','luxury-suv','rear-engine-sports-coupe','hot-hatchback','sport-sedan','boxy-off-roader','mid-engine-supercar','electric-fastback','executive-sedan','retro-city-car','luxury-limousine']
AG={'Mesh_Hex':('altigen','hex'),'Mesh_Chrome':('elmas','diamond'),'Mesh_Square':('kare','sq'),'Screens':('ekran','screens')}
CT={5126:'<f4',5123:'<u2',5125:'<u4'};N={'SCALAR':1,'VEC2':2,'VEC3':3}
for m,ad in enumerate(AR):
    b=open(os.path.join(KL,ad+'.glb'),'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);B=b[28+n:]
    def img(a):
        i=next(i for i in j['images'] if i['name']==a);v=j['bufferViews'][i['bufferView']];o=v.get('byteOffset',0);return Image.open(io.BytesIO(B[o:o+v['byteLength']]))
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t=np.dtype(CT[a['componentType']]);c=N[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride') or t.itemsize*c
        return np.stack([np.frombuffer(B,t,c,o+k*s) for k in range(a['count'])])
    H={'g':[]};D=[];body=next(x for x in j['nodes'] if x['name']=='Body')
    for p in j['meshes'][body['mesh']]['primitives']:
        q=AG.get(j['materials'][p['material']]['name'])
        if not q:continue
        g,res=q;P,Nr,U=[acc(p['attributes'][k]).copy() for k in('POSITION','NORMAL','TEXCOORD_0')];I=acc(p['indices']).ravel()
        if g=='ekran':
            P=P+Nr*.006;kk=[];hangi=np.zeros(len(P),int)
            for t in I.reshape(-1,3):
                c=U[t].mean(0);k=(int(c[0]*2),int(c[1]*4))
                if k not in kk:kk.append(k)
                hangi[t]=kk.index(k)
            S=Image.new('RGB',(512*len(kk),256));E=img(res).convert('RGB')
            for i,(x,y) in enumerate(kk):S.paste(E.crop((x*512,y*256,x*512+512,y*256+256)),(512*i,0))
            U=np.array([[(u*2-kk[h][0]+h)/len(kk),v*4-kk[h][1]] for (u,v),h in zip(U,hangi)]);H['e']='ekran'+''.join('_%d%d'%k for k in kk)+'.jpg';S.save(os.path.join(CK,H['e']),quality=88)
        else:img(res).convert('RGBA').getchannel('A').save(os.path.join(CK,g+'.png'),optimize=True)
        H['g'].append([g,len(P),len(I)]);D+=[P.astype('<f4').tobytes(),Nr.astype('<f4').tobytes(),U.astype('<f4').tobytes(),I.astype('<u4').tobytes()]
    h=json.dumps(H).encode();h+=b' '*(-len(h)%4);open(os.path.join(CK,'%d.bin'%m),'wb').write(struct.pack('<I',len(h))+h+b''.join(D))
