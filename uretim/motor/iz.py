import subprocess,numpy as np,sys
from scipy.signal import stft
SR=22050
def oku(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(r,'<f4').astype(float)
def sirt(x,t0,t1,lo,hi,tau,fa):
    """en güçlü sürekli perde çizgisi; tau anında fa Hz'e bağlı"""
    n=4096;q,t,S=stft(x,SR,nperseg=2048,noverlap=2048-256,nfft=16384,window='hann');s=(q>=lo)&(q<=hi);L=np.log(abs(S[s])+1e-6);q=q[s];L-=L.max(0);k=(t>=t0)&(t<=t1);L=L[:,k];t=t[k];N=len(t);a=np.argmin(abs(t-tau));c=np.zeros(N,int);c[a]=np.argmin(abs(q-fa))
    def yur(sira):
        # viterbi, bir yöne
        D=np.full((len(sira),len(q)),-1e9);B=np.zeros((len(sira),len(q)),int);D[0,c[a]]=0;W=6
        for i in range(1,len(sira)):
            v=D[i-1];best=np.full(len(q),-1e9);arg=np.zeros(len(q),int)
            for d in range(-W,W+1):
                w=np.roll(v,d);w[:d if d>0 else 0]=-1e9
                if d<0:w[d:]=-1e9
                w=w-.02*d*d;m=w>best;best[m]=w[m];arg[m]=(np.arange(len(q))-d)[m]
            D[i]=best+L[:,sira[i]];B[i]=arg
        j=int(D[-1].argmax())
        for i in range(len(sira)-1,-1,-1):c[sira[i]]=j;j=B[i,j]
    ca=c[a]
    if a<N-1:yur(list(range(a,N)))
    c[a]=ca
    if a>0:yur(list(range(a,-1,-1)))
    return t,q[c]
if __name__=='__main__':
    for f,t0,t1,lo,hi,tau,fa in[('a2',0,6.4,55,330,5.5,290),('a1',0,6.4,55,330,5.5,280),('v12a',.3,6,60,330,5.5,290),('f6a',.4,5.5,120,320,4.5,262),('f6b',0,5.75,80,330,5,285),('t4a',.05,5.05,90,240,4,185),('i6b',0,5.2,60,230,4.5,165),('k4b',.3,7.4,60,200,6.5,140),('dzb',.5,5.2,60,200,4,125),('bbb',.4,7.3,50,150,4,105)]:
        x=oku(f+'.mp3');t,q=sirt(x,t0,t1,lo,hi,tau,fa);print(f,' '.join(f'{q[np.argmin(abs(t-z))]:.0f}' for z in np.arange(t0,t1,.4)))
