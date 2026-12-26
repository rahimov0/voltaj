"""Motor kaydından devir izini çıkarır, sonra devir devir döngü örneği keser.
python3 -I coz.py iz <ses> <silindir> [en_az] [en_cok] → devir izi ve tayf resmi"""
import numpy as np,subprocess,sys
SR=44100
def oku(p,a=0,s=None):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(s)] if s else [])+['-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    x=np.frombuffer(r,'<f4').astype(float).copy();return x-x.mean() if len(x) else x
HOP=512;W=8192;R=np.exp(np.arange(np.log(550),np.log(9800),.006))
def tayf(x):
    n=max(1,(len(x)-W)//HOP);w=np.hanning(W);i=np.arange(n)[:,None]*HOP+np.arange(W);return np.abs(np.fft.rfft(x[i]*w,W*2,axis=1)) if n<9000 else np.concatenate([np.abs(np.fft.rfft(x[i[a:a+2000]]*w,W*2,axis=1)) for a in range(0,n,2000)])
def iz(x,ns,lo=600,hi=9500,ceza=9.,yarim=.15):
    """her kare için devir: ateşleme frekansının katlarına düşen enerji, aralara düşenden ne kadar çok"""
    S=np.concatenate([tayf(x)]) ;d=SR/(W*2);L=np.log(S[:,:int(5000/d)]+1e-7)
    k=np.ones(301)/301;ort=np.stack([np.convolve(l,k,'same') for l in L]);L=np.clip(L-ort,-1.5,5)
    q=(R>=lo)&(R<=hi);r=R[q];f=r/120*ns;m=np.arange(1,9);G=np.zeros((len(L),len(r)));T=np.zeros(len(r))
    for k_ in m:
        for of,ag in((0,1.),(.5,-yarim)):
            b=(k_-of)*f/d;ok=b<L.shape[1]-2;i=np.clip(b.astype(int),0,L.shape[1]-2);u=b-i;w=ag/k_**.9;G+=np.where(ok,(L[:,i]*(1-u)+L[:,i+1]*u)*w,0);T+=np.where(ok,abs(w),0)
    G/=T**.8
    n=len(r);D=np.abs(np.arange(n)[:,None]-np.arange(n)[None]);C=-ceza*(D*.006/.05)**1.5;C[D>40]=-1e3
    s=G[0].copy();P=np.zeros((len(G),n),int)
    for t in range(1,len(G)):a=s[None]+C;P[t]=a.argmax(1);s=a.max(1)+G[t]
    o=np.zeros(len(G),int);o[-1]=s.argmax()
    for t in range(len(G)-1,0,-1):o[t-1]=P[t,o[t]]
    return r[o],G[np.arange(len(G)),o],S
def resim(p,x,S,rp,g,ns,ad):
    from PIL import Image,ImageDraw
    d=SR/(W*2);H=int(1200/d);A=np.log(S[:,:H].T[::-1]+1e-6);A=(A-np.percentile(A,20))/(np.percentile(A,99.7)-np.percentile(A,20));im=Image.fromarray(np.uint8(np.clip(A,0,1)*255)).convert('RGB').resize((1500,440));q=ImageDraw.Draw(im);n=len(rp)
    for t in range(0,n,max(1,n//1500)):
        X=t/n*1500;c=(255,60,60) if g[t]>1.5 else (90,90,255)
        for k in(1,2):Y=440-rp[t]/120*ns*k/1200*440;q.point((X,Y),fill=c);q.point((X,Y-1),fill=c)
    q.text((5,5),ad,fill='yellow');im.save(p)
if __name__=='__main__' and sys.argv[1]=='iz':
    x=oku(sys.argv[2]);ns=int(sys.argv[3]);rp,g,S=iz(x,ns,*[float(q) for q in sys.argv[4:6]]);resim('/tmp/w/ses/iz.png',x,S,rp,g,ns,sys.argv[2]);print(len(x)/SR,'s',np.percentile(rp,[5,25,50,75,95]).round(),'uyum',np.median(g).round(2))
def bukul(x,rp,hedef):
    """kaydı, devir hep `hedef` olacak biçimde yeniden örnekler; yanında her örneğin kaynak zamanı"""
    t=(np.arange(len(rp))*HOP+W/2);v=np.interp(np.arange(len(x)),t,rp)/hedef;f=np.concatenate([[0],np.cumsum(v)]);n=int(f[-1]);s=np.interp(np.arange(n),f,np.arange(len(f)));i=np.clip(s.astype(int),0,len(x)-2);u=s-i;return x[i]*(1-u)+x[i+1]*u,s
def dongu(x,rp,g,hedef,tut,en=.16,sure=.8,tohum=1,yon=0):
    """hedef devire yakın bütün parçalardan, dalgaları hizalayarak (WSOLA) kesintisiz bir döngü örer
    tut: kare maskesi; yon: 1 devir yükselirken (gazda), -1 düşerken (gaz kesik)"""
    from scipy.ndimage import uniform_filter1d as uf
    eg=np.gradient(uf(np.log(rp),9));m=tut&(np.abs(np.log(rp/hedef))<en)&(g>np.percentile(g,25))
    if yon:m2=m&(eg*yon>-.0004);m=m2 if m2.sum()>14 else m
    if m.sum()<4:return None
    X,s=bukul(x,rp,hedef);kare=np.clip(((s-W/2)/HOP).round().astype(int),0,len(rp)-1);iyi=m[kare];cev=SR*120/hedef;gr=int(max(2*cev,.07*SR));h=gr//2
    # kesintisiz iyi koşular
    d=np.flatnonzero(np.diff(np.r_[0,iyi.astype(int),0]));K=[(a,b) for a,b in zip(d[::2],d[1::2]) if b-a>gr*1.2]
    if not K:K=[(max(0,(a+b)//2-gr),min(len(X),(a+b)//2+gr)) for a,b in zip(d[::2],d[1::2])]
    P=[a+k for a,b in K for k in range(0,max(1,b-a-gr),h)];rn=np.random.RandomState(tohum);H=np.hanning(2*h+1)[:2*h];N=int(sure*SR/h)*h;kay=int(cev/2)+1
    e=lambda q:np.sqrt((q**2).mean())+1e-9;ref=np.median([e(X[p:p+2*h]) for p in P])
    def al(p):
        q=X[p:p+2*h];q=np.pad(q,(0,2*h-len(q)));return q*np.clip(ref/e(q),.5,2)
    o=np.zeros(N+2*h);p=P[rn.randint(len(P))];o[:2*h]+=al(p)*H;son=p
    for j in range(1,N//h+1):
        kuy=X[son+h:son+2*h];kuy=np.pad(kuy,(0,h-len(kuy)));# önceki parçanın doğal devamı
        if j==N//h:break
        dev=son+h
        ad=[dev] if any(a<=dev<b-gr for a,b in K) and rn.rand()<.8 else [P[rn.randint(len(P))] for _ in range(6)]
        en_=(-9,ad[0])
        for a in ad:
            if a==dev:en_=(1,a);break
            lo=max(0,a-kay);q=X[lo:a+kay+h]
            if len(q)<h+8:continue
            c=np.correlate(q,kuy,'valid');nn=np.sqrt(np.convolve(q**2,np.ones(h),'valid')*(kuy**2).sum())+1e-9;c=c/nn;i=c.argmax()
            if c[i]>en_[0]:en_=(c[i],lo+i)
        son=en_[1];o[j*h:j*h+2*h]+=al(son)*H
    # sonu başa bağla: son parçanın sönen yarısı, ilk parçanın dalgası uyan yerden (k<=0) yükselen başıyla karışır
    kz=lambda q:np.clip(ref/e(X[q:q+2*h]),.5,2);kuy=X[son+h:son+2*h];kuy=np.pad(kuy,(0,h-len(kuy)))
    lo=max(0,p-2*kay);q=X[lo:p+h];c=np.correlate(q,kuy,'valid')/np.sqrt(np.convolve(q**2,np.ones(h),'valid')+1e-9);k=lo+int(c.argmax())
    don=X[k:p+h]*kz(p);don[:h]*=H[:h];don[:h]+=al(son)[h:]*H[h:]
    return np.concatenate([don,o[h:N]])
