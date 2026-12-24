import json,math,heapq,collections
S=json.load(open('segment.json'))
O=(29.045,41.012);KX=111320*math.cos(math.radians(O[1]));KY=110950
xy=lambda p:((p[0]-O[0])*KX,-(p[1]-O[1])*KY)
HZ={'motorway':1,'trunk':1.05,'primary':1.3,'secondary':1.5,'tertiary':1.9,'motorway_link':1.2,'trunk_link':1.25,'primary_link':1.5,'residential':3.5,'unclassified':3,'secondary_link':1.6,'tertiary_link':2}
G=collections.defaultdict(list);C={}
for s in S:
    if s['subtype']!='road':continue
    c=s['class']+('_link' if s.get('subclass')=='link' else '')
    if c not in HZ:continue
    g=s['g']['coordinates'];P=[xy(p) for p in g];D=[0]
    for a,b in zip(P,P[1:]):D.append(D[-1]+math.dist(a,b))
    f=b_=True
    for a in s['access_restrictions'] or []:
        w=a.get('when') or {}
        if a['access_type']=='denied' and not w.get('mode') and not w.get('using') and not w.get('recognized') and not w.get('during') and not w.get('vehicle'):
            if w.get('heading')=='backward':b_=False
            elif w.get('heading')=='forward':f=False
            else:f=b_=False
    cn=sorted(s['connectors'],key=lambda c:c['at'])
    def pt(t):
        d=t*D[-1]
        for i in range(len(D)-1):
            if D[i+1]>=d:u=(d-D[i])/max(1e-9,D[i+1]-D[i]);return (P[i][0]+(P[i+1][0]-P[i][0])*u,P[i][1]+(P[i+1][1]-P[i][1])*u)
        return P[-1]
    for a,b in zip(cn,cn[1:]):
        A,B=a['at']*D[-1],b['at']*D[-1];q=[pt(a['at'])]+[P[i] for i in range(len(P)) if A<D[i]<B]+[pt(b['at'])]
        C[a['connector_id']]=q[0];C[b['connector_id']]=q[-1];ad=(s['names'] or {}).get('primary') if s['names'] else None
        if f:G[a['connector_id']].append((b['connector_id'],(B-A)*HZ[c],q,ad,c))
        if b_:G[b['connector_id']].append((a['connector_id'],(B-A)*HZ[c],q[::-1],ad,c))
def yakin(ll,cls=None):
    p=xy(ll);return min((k for k in C if G[k] and (not cls or any(e[4] in cls for e in G[k]))),key=lambda k:math.dist(C[k],p))
def yol(a,b):
    d={a:0};pv={};h=[(0,a)]
    while h:
        x,k=heapq.heappop(h)
        if k==b:break
        if x>d[k]:continue
        for e in G[k]:
            y=x+e[1]
            if y<d.get(e[0],1e18):d[e[0]]=y;pv[e[0]]=(k,e);heapq.heappush(h,(y,e[0]))
    o=[]
    while b!=a:k,e=pv[b];o.append(e);b=k
    return o[::-1]
if __name__=='__main__':
    W=[((29.0100,41.0740),None),((29.0344,41.0453),['motorway','trunk']),((29.0605,40.9925),['trunk']),((29.0640,40.9655),None),((29.0965,40.9515),None)]
    R=[];K=[yakin(*w) for w in W]
    for a,b in zip(K,K[1:]):R+=yol(a,b)
    son=None;L=0;t=0
    for e in R:
        l=sum(math.dist(p,q) for p,q in zip(e[2],e[2][1:]))
        if (e[3],e[4])!=son:
            if son:print(round(t),round(L),son)
            son=(e[3],e[4]);L=0
        L+=l;t+=l
    print(round(t),round(L),son)
    P=[]
    for e in R:P+=e[2] if not P else e[2][1:]
    json.dump(P,open('rota.json','w'))
