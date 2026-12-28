import os,sys,io,json,requests,time,xml.etree.ElementTree as ET
import pyarrow.parquet as pq, pyarrow as pa
from concurrent.futures import ThreadPoolExecutor
from shapely import wkb
from shapely.geometry import mapping
H='https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/';REL='release/2026-12-16.0/'
B=tuple(map(float,os.environ['KUTU'].split(','))) if 'KUTU' in os.environ else (49.795,40.335,49.885,40.395) # batı,güney,doğu,kuzey
S=requests.Session();S.mount('https://',requests.adapters.HTTPAdapter(pool_maxsize=40,max_retries=4))
def ls(p):
    r=S.get(H,params={'list-type':'2','prefix':REL+p,'max-keys':'1000'}).text;n={'a':'http://s3.amazonaws.com/doc/2006-03-01/'}
    return [(c.find('a:Key',n).text,int(c.find('a:Size',n).text)) for c in ET.fromstring(r).findall('a:Contents',n)]
class F(io.RawIOBase):
    def __init__(s,k,n):s.k=k;s.n=n;s.p=0;s.tail=None
    def seekable(s):return True
    def readable(s):return True
    def tell(s):return s.p
    def seek(s,o,w=0):s.p=o if w==0 else s.p+o if w==1 else s.n+o;return s.p
    def read(s,n=-1):
        if n<0:n=s.n-s.p
        if n==0:return b''
        a=s.p;b=min(s.n,a+n)
        if s.tail and a>=s.tail[0]:d=s.tail[1][a-s.tail[0]:b-s.tail[0]]
        else:
            d=S.get(H+s.k,headers={'Range':f'bytes={a}-{b-1}'}).content
        s.p=b;return d
    def on(s):
        a=max(0,s.n-1500000);s.tail=(a,S.get(H+s.k,headers={'Range':f'bytes={a}-{s.n-1}'}).content);return s
def meta(k,n):
    f=F(k,n).on();m=pq.ParquetFile(f);md=m.metadata;ix={md.schema.column(i).path:i for i in range(len(md.schema))};o=[]
    for g in range(md.num_row_groups):
        r=md.row_group(g);s=lambda c:r.column(ix['bbox.'+c]).statistics
        if s('xmin').min<B[2] and s('xmax').max>B[0] and s('ymin').min<B[3] and s('ymax').max>B[1]:o.append(g)
    return k,n,o,m
def al(p,cols,out):
    t=time.time();fs=ls(p)
    with ThreadPoolExecutor(24) as e:R=[r for r in e.map(lambda a:meta(*a),fs) if r[2]]
    print(p,len(fs),'dosya',sum(len(r[2]) for r in R),'grup',round(time.time()-t),flush=True)
    def oku(a):
        k,n,g,_=a;f=F(k,n).on();return pq.ParquetFile(f,pre_buffer=True).read_row_group(g,columns=cols+['bbox','geometry'],use_threads=False)
    rows=[]
    with ThreadPoolExecutor(8) as e:
        for T in e.map(oku,[(r[0],r[1],g,0) for r in R for g in r[2]]):
            b=T.column('bbox').combine_chunks()
            import pyarrow.compute as pc
            m=pc.and_(pc.and_(pc.less(b.field('xmin'),B[2]),pc.greater(b.field('xmax'),B[0])),pc.and_(pc.less(b.field('ymin'),B[3]),pc.greater(b.field('ymax'),B[1])))
            for r in T.filter(m).to_pylist():
                r['g']=mapping(wkb.loads(r.pop('geometry')));r.pop('bbox');rows.append(r)
    json.dump(rows,open(out+'.json','w'),default=str);print(out,len(rows),round(time.time()-t),flush=True)
J={'segment':('theme=transportation/type=segment/',['id','subtype','class','subclass','names','road_flags','level_rules','connectors','access_restrictions']),
'building':('theme=buildings/type=building/',['height','num_floors','names','class']),
'water':('theme=base/type=water/',['subtype','class','names']),
'land':('theme=base/type=land/',['subtype','class','names','elevation']),
'land_use':('theme=base/type=land_use/',['subtype','class','names']),
'infrastructure':('theme=base/type=infrastructure/',['subtype','class','names','height'])}
k=sys.argv[1];al(*J[k],k)
