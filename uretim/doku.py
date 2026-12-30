# 7.32 denemesi: asıl modelin (vinish.dev, CC BY 4.0) dokularını ve dokulu parçalarını çıkarır. python3 -I uretim/doku.py <glb klasörü> <çıktı: public/v/d>
# kabartma.jpg: 5 karelik şerit (lastik, deri, delikli deri, plastik, karbon); kırmızı ve yeşil = normal, mavi = renk oynaması (ortalaması 128)
import sys,struct,json,io,os
import numpy as np
from PIL import Image
KL,CK=sys.argv[1:3];AR={0:'grand-tourer'}
def oku(ad):
    b=open(os.path.join(KL,ad+'.glb'),'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);B=b[28+n:]
    def img(a):
        i=next(i for i in j['images'] if i['name']==a);v=j['bufferViews'][i['bufferView']];o=v.get('byteOffset',0);return Image.open(io.BytesIO(B[o:o+v['byteLength']]))
    CT={5126:'<f4',5123:'<u2',5125:'<u4'};N={'SCALAR':1,'VEC2':2,'VEC3':3}
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t=np.dtype(CT[a['componentType']]);c=N[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride') or t.itemsize*c
        return np.stack([np.frombuffer(B,t,c,o+k*s) for k in range(a['count'])])
    return j,img,acc
j,img,acc=oku('grand-tourer')
S=Image.new('RGB',(256,1280))
for k,(n,c) in enumerate([('rubber_normal','rubber'),('leatherCream_normal','leatherCream'),('perfCream_normal','perfCream'),('trim_normal','trim'),('carbon_normal','carbon')]):
    a=np.asarray(img(n).convert('RGB').resize((256,256))).astype(float);l=np.asarray(img(c).convert('L').resize((256,256))).astype(float)
    a=a.copy();a[...,2]=np.clip(l/l.mean()*128,0,255);S.paste(Image.fromarray(a.astype('uint8')),(0,256*k))
S.save(os.path.join(CK,'kabartma.jpg'),quality=86,subsampling=0)
for a,o in(('hex','altigen'),('diamond','elmas')):img(a).convert('RGBA').getchannel('A').save(os.path.join(CK,o+'.png'),optimize=True)
E=img('screens').convert('RGB')
for m,ad in AR.items():
    j,_,acc=oku(ad);H={};D=[];b=next(n for n in j['nodes'] if n['name']=='Body')
    for p in j['meshes'][b['mesh']]['primitives']:
        n=j['materials'][p['material']]['name'];g={'Mesh_Hex':'altigen','Mesh_Chrome':'elmas','Screens':'ekran'}.get(n)
        if not g:continue
        P,N,U,I=[acc(p['attributes'][k]) for k in('POSITION','NORMAL','TEXCOORD_0')]+[acc(p['indices']).ravel()]
        U=U.copy()
        if g=='ekran':
            s=int(U[:,1].min()*4+.01);P=P+N*.006;E.crop((0,s*256,1024,s*256+256)).save(os.path.join(CK,'ekran%d.jpg'%s),quality=88);U[:,1]=U[:,1]*4-s;H['e']=s
        H[g]=[len(P),len(I)];D+=[P.astype('<f4').tobytes(),N.astype('<f4').tobytes(),U.astype('<f4').tobytes(),I.astype('<u4').tobytes()]
    h=json.dumps(H).encode();h+=b' '*(-len(h)%4);open(os.path.join(CK,'%d.bin'%m),'wb').write(struct.pack('<I',len(h))+h+b''.join(D))
