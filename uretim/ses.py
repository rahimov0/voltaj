import numpy as np,subprocess,json,struct
SR=22050;A='node_modules/sfx-brain-kit/audio/'
def rd(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',A+p+'.wav','-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout;return np.frombuffer(r,'<i2')/32768.
def lp(x,f):
    X=np.fft.rfft(x);fr=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(fr/f)**4)**.5,len(x))
def hp(x,f):
    X=np.fft.rfft(x);fr=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*((fr/f)**2/(1+(fr/f)**4)**.5),len(x))
def bp(n,f,q,rs):  # dongulu bant gurultusu
    X=np.fft.rfft(rs.randn(n));fr=np.fft.rfftfreq(n,1/SR);return np.fft.irfft(X*np.exp(-.5*((fr-f)/(f/q))**2),n)
def nm(x,p=.9): return x/np.abs(x).max()*p
def cut(x,t,f=.15):
    x=x[:int(t*SR)].copy();k=min(len(x),int(f*SR));x[-k:]*=np.linspace(1,0,k)**1.5;return x
def mix(*a):
    n=max(len(x)+int(d*SR) for x,g,d in a);o=np.zeros(n)
    for x,g,d in a:
        i=int(d*SR);o[i:i+len(x)]+=x*g
    return np.tanh(o*1.1)
def sp(x,r):  # hiz degistir
    i=np.arange(0,len(x)-1,r);return np.interp(i,np.arange(len(x)),x)
B='booms-and-bass/';I='impacts/';W='whooshes/';C='cinematic-hits/'
rs=np.random.RandomState(4);E=lambda t,a: np.exp(-np.arange(int(t*SR))/SR*a)
deb=hp(rs.randn(int(.9*SR)),1800)*E(.9,6)*.12
clang=lambda f,t,a:sum(np.sin(2*np.pi*f*m*np.arange(int(t*SR))/SR+m)*np.exp(-np.arange(int(t*SR))/SR*(a+m*3)) for m in(1,2.76,5.4,8.9))*.16
S={}
fire=lp(rs.randn(int(1.7*SR)),900)*E(1.7,2.6);fire=nm(fire,.7)
S['patla']=nm(cut(mix((nm(rd(B+'boom-hit-strong')),1,0),(nm(rd(C+'cinematic-metal-big')),.45,.02),(fire,.8,0),(deb,1,.12)),1.8,.6))
S['patla2']=nm(cut(mix((nm(rd(B+'boom-hit-medium')),1,0),(cut(fire,.8,.5),.7,0),(cut(deb,.5),.7,.05)),1.0,.4))
S['carp']=nm(cut(mix((nm(rd(I+'impact-heavy-hard')),1,0),(clang(310,.35,14),.8,0),(cut(deb,.3),1.4,0)),.45))
S['carp2']=nm(cut(mix((nm(rd(I+'impact-medium-hard')),1,0),(clang(470,.25,20),.6,0)),.32))
n=int(.5*SR);S['surt']=nm((bp(n,2300,1.6,rs)+bp(n,900,2,rs)*.8)*(.6+.4*np.abs(lp(rs.randn(n),40)*9).clip(0,1))*np.hanning(n)**.4)
S['inis']=nm(cut(mix((nm(rd(I+'impact-deep-firm')),1,0),(nm(rd('mechanical/mechanical-latch-heavy')),.35,.03)),.5))
S['al']=nm(cut(mix((nm(rd('shimmers/shimmer-short-soft')),.8,0),(nm(rd('mechanical/mechanical-switch-light')),.4,0)),.5))
S['fuze']=nm(cut(mix((nm(rd(W+'whoosh-medium-hard')),1,0),(nm(rd(B+'boom-hit-soft')),.8,0),(nm(lp(rs.randn(int(1.0*SR)),2600)*E(1.0,3.4)),.55,.02)),1.0,.4))
S['atis']=nm(cut(mix((nm(rd(I+'impact-light-hard')),1,0),(nm(rd('swishes-and-zips/swish-hard')),.6,0),(hp(rs.randn(int(.12*SR)),1500)*E(.12,40)*.5,1,0)),.28,.1))
S['dalga']=nm(cut(mix((nm(rd(B+'bass-sub-drop-short')),1,0),(nm(rd(W+'whoosh-medium-hard')),.8,0),(nm(rd(B+'boom-hit-medium')),.6,0)),1.0,.4))
S['simsek']=nm(cut(mix((nm(rd(C+'cinematic-thunder-big')),1,0),(hp(rs.randn(int(.25*SR)),2500)*E(.25,16)*.5,1,0)),1.9,.8))
nz=lp(rs.randn(int(1.9*SR)),1900);nz=hp(nz,160);t=np.arange(len(nz))/SR;S['nitro']=nm(mix((nm(nz*np.minimum(1,t*14)*np.exp(-t*1.3)),1,0),(nm(rd(W+'whoosh-slow-hard')),.6,0),(nm(rd(B+'boom-hit-soft')),.5,0)))
S['kalkan']=nm(cut(rd('shimmers/shimmer-medium-soft'),.9,.4),.6);S['kirik']=nm(cut(mix((nm(rd('foley/foley-glass-touch')),1,0),(clang(1700,.3,16),.5,0),(cut(deb,.4),1.5,0)),.5),.7)
S['mayin']=nm(cut(rd('mechanical/mechanical-lock-heavy'),.4));S['tamir']=nm(cut(rd('mechanical/mechanical-ratchet-heavy'),.9,.2))
S['gec']=nm(cut(rd(W+'whoosh-fast-medium'),.4),.8);S['say']=nm(cut(rd('tones/tone-ding-low'),.5,.3),.7);S['basla']=nm(cut(rd('tones/tone-ding-high'),.8,.4),.8);S['tur']=nm(cut(rd('notifications/notification-success-soft'),.7,.3),.6);S['bitis']=nm(cut(rd('logo-stings/sting-warm-short'),2.2,.6),.8);S['uyari']=nm(cut(rd('notifications/notification-alert-soft'),.35,.1),.7);S['kilit']=nm(cut(rd('mechanical/mechanical-switch-heavy'),.2),.6);S['vites']=nm(cut(mix((lp(rd('mechanical/mechanical-latch-heavy'),1800),1,0),(nm(lp(rs.randn(int(.12*SR)),700)*E(.12,30)),.5,0)),.16),.7)
n=int(1.2*SR);S['varil']=nm(cut(mix((S['patla'],1,0),(clang(180,.6,7),.8,0)),1.5,.5))
# donguler
L={}
n=int(1.6*SR);t=np.arange(n)/SR;wob=lp(rs.randn(n),6)*22
ph=lambda f,d:2*np.pi*(np.round(f*1.6)/1.6*t+d*np.cumsum(wob)/SR*0+d*np.sin(2*np.pi*t*np.round(9*1.6)/1.6)*.02)
sk=sum(a*np.sin(ph(f,d)+rs.rand()*6)*(1+.5*np.sin(2*np.pi*np.round(r*1.6)/1.6*t+rs.rand()*6)) for f,a,d,r in((880,.5,30,31),(1010,.42,42,23),(1190,.3,55,37),(1760,.16,60,29),(2330,.08,70,19)))
L['lastik']=nm(np.tanh(sk*.9)*.55+nm(bp(n,1300,1.8,rs))*.5+nm(bp(n,3100,2,rs))*.16,.8)
n=int(2.6*SR);L['ruzgar']=nm(bp(n,420,1.1,rs)+bp(n,1200,1,rs)*.35,.8);L['yol']=nm(bp(n,110,1.3,rs)+bp(n,260,1.5,rs)*.5,.8)
def loopnoise(f,n,m):
    e=.6+.4*np.sin(2*np.pi*np.arange(n)/n*m-1);return nm((bp(n,f,.8,rs)+.4*bp(n,f*4,1,rs))*e,.7)
L['deniz']=loopnoise(380,int(5.2*SR),1);L['sehir']=loopnoise(150,int(4*SR),2)
out=[];blob=b'';off=0
def add(k,x,tp):
    global blob;b=(np.clip(x,-1,1)*32000).astype('<i2').tobytes();out.append({'k':k,'t':tp,'o':len(blob)//2,'n':len(b)//2});blob+=b
for k in S: add(k,S[k],'s')
for k in L: add(k,L[k],'l')
import glob
for f in sorted(glob.glob('snd/e*.raw')): add(f[4:-4],np.fromfile(f,'<i2')/32768.,'l')
h=json.dumps(out).encode();h+=b' '*((4-(8+len(h))%4)%4);open('/home/claude/neon/public/v/ses.bin','wb').write(struct.pack('<II',len(h),SR)+h+blob);print(len(blob),{o['k']:round(o['n']/SR,2) for o in out})
