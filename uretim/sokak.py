"""Gerçek yan sokakları haritaya serer (uretim/susa/kur.py çağırır).
Her sokak: orta çizgisi haritadan, yüksekliği araziden. Ana yola bağlanan ağzı yolun kenarına kadar iner; çok dik, havada kalan, üst üste binen ve
hiçbir yere bağlanmayan kısa parçalar çizilmez."""
import math,json
import numpy as np
from scipy.spatial import cKDTree
DIK,BOSLUK,KISA=.27,1.6,90. # en çok eğim, en çok şerit altı boşluğu (m), bağlantısız kalırsa atılan boy (m)
yum=lambda q,n=1:[q:=np.convolve(np.r_[q[0],q,q[-1]],[.25,.5,.25],'valid') for _ in range(n)][-1]
def ince(d,yakin):
    """düğüm yerleri: 4 m arayla, ana yola yakın yerde 1 m arayla"""
    t=np.arange(0,d+3.9,4.);t[-1]=max(d,t[-2]+.5);y=yakin(t);o=[t[0]]
    for i in range(len(t)-1):o+=list(np.linspace(t[i],t[i+1],5 if min(y[i],y[i+1])<9 else 2)[1:])
    return np.array(o)
def ser(G,doku,ust=.16):
    """G: kur.py'nin adları. doku(sınıf, noktalar): her düğümün dokusu"""
    kenar,zem,sy,dort,golge,noktalar,YANGEN,TX,TZ,Y=[G[k] for k in('kenar','zem','sy','dort','golge','noktalar','YANGEN','TX','TZ','Y')];S=[]
    ham=[s for s in json.load(open('segment.json')) if s['subtype']=='road' and s['class'] in YANGEN]
    ham.sort(key=lambda s:-YANGEN[s['class']]);YER=[];n=0;at_=dict(dik=0,bosluk=0,cakisan=0,kopuk=0,yolda=0);aa,bb=np.meshgrid([0,.25,.5,.75,1.],[0,.5,1.]);aa,bb=aa.ravel()[:,None],bb.ravel()[:,None]
    for s in ham:
        q=noktalar(s['g']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];w=YANGEN[s['class']]
        if d[-1]<4:continue
        yer=lambda t:np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])]
        if kenar(*yer(np.arange(0,d[-1]+3.9,4.)).T)[0].min()>200:continue
        t=ince(float(d[-1]),lambda t:kenar(*yer(t).T)[0]);K=yer(t);T=np.gradient(K,t,axis=0);T/=np.maximum(np.hypot(*T.T),1e-6)[:,None]
        nn=np.c_[-T[:,1],T[:,0]];L,R=K-nn*w,K+nn*w;e0,kj=kenar(*K.T);eL,eR=kenar(*L.T)[0],kenar(*R.T)[0];em=np.minimum(np.minimum(eL,eR),e0)
        yL,yR,yK=zem(*L.T)+ust,zem(*R.T)+ust,zem(*K.T)+ust
        yM=np.maximum((yL+yR)/2,yK);eg=np.clip((yR-yL)/2,-.22*w,.22*w);yM=np.maximum(yM,np.maximum(yL+eg,yR-eg));yM,eg=yum(yM),yum(eg)
        # ağız: ana yolun kenarında onun yüksekliğinde başlar, on iki metrede arazinin yüksekliğine çıkar
        def ucu(e,y,z):
            f=np.clip(e/12,0,1);f=f*f*(3-2*f);h=Y[kj]+np.interp(e,[-1.2,-.05,.5],[-.12,-.02,.05]);return np.where(e>1.5,np.maximum(h*(1-f)+y*f,np.minimum(z-ust+.07,h+.5+f*9)),h)
        yA,yB=ucu(eL,yM-eg,yL),ucu(eR,yM+eg,yR);yO=(yA+yB)/2;bL,bR=yA-yL,yB-yR
        u=[f['between'] or[0,1] for f in(s.get('road_flags') or[]) if set(f['values'])&{'is_tunnel','is_bridge'}];ok=(np.maximum(np.maximum(eL,eR),e0)>-.4)&(em<205)
        for a,b in u:ok&=~((t/d[-1]>=a)&(t/d[-1]<=b))
        # ana yolun kendisi ve onunla yan yana giden parça
        kos=(np.abs(T[:,0]*TX[kj]+T[:,1]*TZ[kj])>.82)&(em<13);ok&=~(yum(kos.astype(float),2)>.6)
        g=np.abs(np.gradient(yO,t));g=np.array([g[max(0,i-2):i+3].mean() for i in range(len(t))]);a=ok&(g>DIK);at_['dik']+=int(a.sum());ok&=~a;a=ok&(np.maximum(bL,bR)>BOSLUK);at_['bosluk']+=int(a.sum());ok&=~a
        # daha geniş bir sokağın üstüne binen parça
        if YER:
            ag,B=cKDTree(np.concatenate([o[0] for o in YER])),np.concatenate([o[1] for o in YER]);D,I=ag.query(K);c=(D<B[I,2]*.85+w*.25)&(np.abs((T*B[I,:2]).sum(1))>.88);k=0
            while k<len(c):
                j=k
                while j<len(c) and c[j]:j+=1
                if j>k and t[j-1]-t[k]<7:c[k:j]=False
                k=max(j,k+1)
            a=ok&c;at_['cakisan']+=int(a.sum());ok&=~a
        # yolun içine taşan ve yoldan yüksek duran yüz çizilmez, sokak orada bölünür
        kop=np.zeros(len(t),bool)
        for i in np.where(ok[:-1]&ok[1:]&(em[:-1]<8))[0]:
            V=np.array([(L[i,0],yA[i],L[i,1]),(R[i,0],yB[i],R[i,1]),(R[i+1,0],yB[i+1],R[i+1,1]),(L[i+1,0],yA[i+1],L[i+1,1])]);N_=(V[0]*(1-aa)+V[1]*aa)*(1-bb)+(V[3]*(1-aa)+V[2]*aa)*bb;e_,j_=kenar(N_[:,0],N_[:,2])
            if ((e_<-.15)&(N_[:,1]>Y[j_]+.06)).any():kop[i]=True;at_['yolda']+=1
        # kesintisiz parçalar
        k=0
        while k<len(t):
            j=k
            while j<len(t) and ok[j]:
                j+=1
                if kop[j-1]:break
            if j-k>1:S.append(dict(s=s,w=w,t=t[k:j],K=K[k:j],T=T[k:j],nn=nn[k:j],L=L[k:j],R=R[k:j],yA=yA[k:j],yB=yB[k:j],bL=bL[k:j],bR=bR[k:j],em=em[k:j],id=len(S)))
            k=max(j,k+1)
        i=np.where(ok)[0]
        if len(i):YER.append((K[i],np.c_[T[i],np.full(len(i),w)]))
    # birbirine değen parçalar bir öbek; ana yola da değmeyen kısa öbek atılır
    P=np.concatenate([o['K'] for o in S]);N=np.concatenate([np.full(len(o['K']),o['id']) for o in S]);G_=np.concatenate([np.full(len(o['K']),o['w']) for o in S]);ag=cKDTree(P);kok=list(range(len(S)))
    def bul(i):
        while kok[i]!=i:kok[i]=kok[kok[i]];i=kok[i]
        return i
    for o in S:
        for p in(o['K'][0],o['K'][-1]):
            for j in ag.query_ball_point(p,9.):
                if np.hypot(*(P[j]-p))<G_[j]+3:kok[bul(o['id'])]=bul(int(N[j]))
    boy={};agz={}
    for o in S:r=bul(o['id']);boy[r]=boy.get(r,0)+float(o['t'][-1]-o['t'][0]);agz[r]=agz.get(r,0) or bool(o['em'].min()<.6)
    cik=[]
    for o in S:
        r=bul(o['id'])
        if boy[r]<(55. if agz[r] else KISA):at_['kopuk']+=len(o['t']);continue
        cik.append(o);t,K,L,R,yA,yB=o['t'],o['K'],o['L'],o['R'],o['yA'],o['yB'];tx=doku(o['s']['class'],K)
        for i in range(len(t)-1):
            V=np.array([(L[i,0],yA[i],L[i,1]),(R[i,0],yB[i],R[i,1]),(R[i+1,0],yB[i+1],R[i+1,1]),(L[i+1,0],yA[i+1],L[i+1,1])])
            x0=t[i]/26;x1=t[i+1]/26;q=math.floor(x0);a_,b_=(.2,.8) if tx[i]=='iz' else(.1,.9);k=sy(*K[i]);v=V;V=[tuple(q) for q in V];n+=1
            dort(tx[i],k,*V,[(a_,x0-q),(b_,x0-q),(b_,x1-q),(a_,x1-q)],(1-.42*golge(v[:,0],v[:,2])[:,None])*np.ones(3),(0,1,0),dek=0)
            for p,r_,b0,b1,ys in((V[0],V[3],o['bL'][i],o['bL'][i+1],-1),(V[1],V[2],o['bR'][i],o['bR'][i+1],1)):
                if max(b0,b1)<.12 or min(kenar(np.array([p[0],r_[0]]),np.array([p[2],r_[2]]))[0])<max(b0,b1)*1.7+1.:continue# etek ana yola taşmaz
                nx=o['nn'][i]*ys;q0,q1=max(b0,0)+.4,max(b1,0)+.4;v0,v1=t[i]/5,t[i+1]/5;v1-=math.floor(v0);v0-=math.floor(v0);G['kenarlik'](k,(p,r_,(r_[0]+nx[0]*q1*1.7,r_[1]-q1,r_[2]+nx[1]*q1*1.7),(p[0]+nx[0]*q0*1.7,p[1]-q0,p[2]+nx[1]*q0*1.7)),(v0,v1,q0/2.6,q1/2.6),(nx[0]*.6,1,nx[1]*.6))
    print('yan sokak parçası',n,'şerit',len(cik),'boy',round(sum(float(o['t'][-1]-o['t'][0]) for o in cik)),'m; atılan düğüm',at_);return cik
