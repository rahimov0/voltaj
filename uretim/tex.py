import numpy as np,cv2
O='/home/claude/neon/public/v/';rs=np.random.RandomState(11);N=1024
def noise(n,beta,seed,lo=0,hi=None):
    r=np.random.RandomState(seed);f=np.fft.fftfreq(n)*n;fx,fy=np.meshgrid(f,f);k=np.hypot(fx,fy);k[0,0]=1;a=k**(-beta/2.)
    if lo:a=a*(k>lo)
    if hi:a=a*(k<hi)
    x=np.fft.ifft2(np.fft.fft2(r.randn(n,n))*a).real;x-=x.mean();return x/x.std()
def wb(x,s):
    p=int(s*4)+2;return cv2.GaussianBlur(cv2.copyMakeBorder(x,p,p,p,p,cv2.BORDER_WRAP),(0,0),s)[p:-p,p:-p]
def nrm(h,s):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s;l=np.sqrt(dx*dx+dy*dy+1);return np.dstack([-dx/l,dy/l,1/l])*.5+.5
def save(n,a,q=84): cv2.imwrite(O+n+'.jpg',(np.clip(a,0,1)*255).astype(np.uint8)[...,::-1] if a.ndim==3 else (np.clip(a,0,1)*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,q])
c=lambda h:np.array([int(h[i:i+2],16)/255. for i in(1,3,5)])
# asfalt: agrega taneleri + katran; 4 m karo. RGB=albedo, ayrı normal, A yerine pürüz ayrı kanal
fine=noise(N,.35,1,hi=360);agg=wb(noise(N,0,2),2.2);agg/=agg.std();mac=noise(N,2.2,3,hi=12)
st=(agg>.85).astype(float);st=cv2.GaussianBlur(st,(0,0),.8)
alb=.235+.022*fine+.075*st*(.6+.4*noise(N,0,5).clip(-1,1))+.014*mac
cr=np.zeros((N,N));r=np.random.RandomState(9)
for k in range(5):
    p=r.rand(2)*N;d=r.rand()*6.28;pts=[]
    for i in range(150):
        d+=r.randn()*.32;p=p+np.array([np.cos(d),np.sin(d)])*7;pts.append(p.copy())
    for a,b in zip(pts,pts[1:]):
        for ox in(-N,0,N):
            for oy in(-N,0,N):cv2.line(cr,(int(a[0]%N+ox),int(a[1]%N+oy)),(int(a[0]%N+ox+b[0]-a[0]),int(a[1]%N+oy+b[1]-a[1])),1.,1+int(r.rand()<.3),cv2.LINE_AA)
cr=cv2.GaussianBlur(cr,(0,0),.7);alb=alb*(1-.55*cr.clip(0,1));rgb=np.dstack([alb*1.0,alb*.99,alb*.965]);save('asfalt',rgb,82)
save('asfalt_n',nrm(agg*.5+fine*.25-cr*2.2,.42),82)
# beton
f2=noise(N,1.5,21,hi=300);f3=noise(N,2.6,22,hi=10);pit=(wb(noise(N,0,23),1.6)*3.2>1.25).astype(float);v=np.cumsum(noise(N,1.8,24,hi=120),0);v/=np.abs(v).max()
a=.56+.03*f2+.035*f3-.12*pit*.5;save('beton',np.dstack([a,a*.985,a*.95]),82)
# cepheler ----------------------------------------------------------
class F:
    def __init__(s,col,rough=.85):
        s.a=np.ones((N,N,3))*c(col);s.r=np.ones((N,N))*rough;s.m=np.zeros((N,N));s.h=np.zeros((N,N));s.e=np.zeros((N,N))
    def box(s,x,y,w,h,col=None,r=None,m=None,z=None,e=None,k=1.,bev=0):
        x0,y0,x1,y1=[int(round(q)) for q in(x,y,x+w,y+h)]
        for ox in(0,N):
            X0,X1=max(0,x0-ox),min(N,x1-ox)
            if X1<=X0:continue
            for oy in(0,N):
                Y0,Y1=max(0,y0-oy),min(N,y1-oy)
                if Y1<=Y0:continue
                q=np.s_[Y0:Y1,X0:X1]
                if col is not None:s.a[q]=(s.a[q]*(1-k)+np.array(col)*k)
                if r is not None:s.r[q]=r
                if m is not None:s.m[q]=m
                if z is not None:s.h[q]=z
                if e is not None:s.e[q]=e
    def glass(s,x,y,w,h,z=-3,lit=0,blind=None):
        g=np.linspace(.055,.11,max(1,int(h)))[:,None];x0,y0=int(x),int(y);x1,y1=min(N,int(x+w)),min(N,int(y+h));s.box(x,y,w,h,c('#1a2229'),.07,.55,z,lit)
        if blind:s.box(x,y,w,h*blind,c('#b9b09c')*(.7+.3*rs.rand()),.7,0,z+.4,lit*1.)
    def out(s,n,w=1.,ns=.35,seed=1):
        g=noise(N,1.9,seed,hi=200);d=noise(N,2.4,seed+1,hi=14);wl=(s.m<.3)
        st=noise(N,1.2,seed+2,hi=90);st=cv2.blur(st,(1,161),borderType=cv2.BORDER_REFLECT);st/=st.std()
        a=s.a*(1+(.05*g+.06*d-.055*st.clip(0,3))[...,None]*w*wl[...,None]);ao=wb(s.h,7)-s.h;a*=(1-(ao*.055).clip(0,.45))[...,None]
        save(n,a,83);save(n+'_n',nrm(wb(s.h,.8)+.12*g*wl,ns),82);save(n+'_o',np.dstack([s.e,(s.r+.05*g*wl).clip(.04,1),s.m]),84)
def bricks(f,cols,mort,bw=11,bh=4):
    r=np.random.RandomState(5)
    f.a[:]=c(mort);f.h[:]=-.6
    for j in range(N//bh):
        for i in range(-1,N//bw+1):
            x=i*bw+(j%2)*bw//2;k=c(cols[r.randint(len(cols))])*(.82+.36*r.rand());f.box(x,j*bh,bw-1,bh-1,k,.88,0,0)
P=128
def lit(p=.1):return (.35+.65*rs.rand()) if rs.rand()<p else 0
# 1 tugla apartman
f=F('#7a4a3a');bricks(f,['#7d4636','#8a5140','#6e3d31','#94604c'],'#8d8378')
for j in range(8):
    f.box(0,j*P+118,N,7,c('#b3a792'),.8,0,2.2)
    for i in range(8):
        x,y=i*P+36,j*P+22;L=lit();f.box(x-7,y-10,70,10,c('#b8ac97'),.8,0,2.4);f.box(x-6,y+74,68,8,c('#c2b7a3'),.8,0,3.2);f.box(x,y,56,74,c('#e4ded0'),.55,0,-1.4);b=rs.choice([0,0,.3,.5,.75])
        f.glass(x+4,y+4,48,31,-3.2,L,min(1,b*2) or None);f.glass(x+4,y+39,48,31,-2.6,L,max(0,b*2-1) or None);f.box(x+27,y+4,2,66,c('#dcd6c8'),.55,0,-2)
f.out('c0',1,.34,31)
# 2 kirec tasi klasik
f=F('#b7a88c')
for j in range(8):
    for q in range(6):
        f.box(0,j*P+q*21.3+20,N,1.4,c('#7f745f'),.9,0,-1.1)
    for i in range(18):f.box(i*57+(j%2)*28,j*P,1.3,P,c('#8a7e68'),.9,0,-.9)
    f.box(0,j*P,N,9,c('#cdbfa3'),.8,0,4);f.box(0,j*P+9,N,4,c('#8e826b'),.9,0,1.5)
    for i in range(8):
        x,y=i*P+40,j*P+28;L=lit(.12);f.box(x-9,y-9,66,92,c('#cbbd9f'),.8,0,1.8);f.box(x-13,y-14,74,7,c('#d6c9ad'),.8,0,4.2);f.box(x-12,y+81,72,6,c('#d6c9ad'),.8,0,4);f.box(x,y,48,80,c('#3b332a'),.6,0,-2);f.glass(x+3,y+3,20,52,-3.6,L,rs.choice([0,.25,.6]) or None);f.glass(x+25,y+3,20,52,-3.6,L,rs.choice([0,.25,.6]) or None);f.glass(x+3,y+59,42,18,-3.6,L)
        if j%2:
            f.box(x-10,y+56,68,3,c('#22201d'),.5,.4,4)
            for k in range(12):f.box(x-9+k*5.8,y+58,1.6,24,c('#22201d'),.5,.4,3.4)
f.out('c1',1,.34,41)
# 3 cam giydirme
f=F('#39434a',.4)
for j in range(8):
    for i in range(16):
        x,y=i*64,j*P;L=lit(.16);t=.85+.3*rs.rand();f.box(x,y,64,P,c('#4a5a63')*t,.06,.82,-.6+rs.rand()*.5,0);f.box(x,y+34,64,94,c('#33434d')*t,.045,.85,-.6+rs.rand()*.5,L*.8)
        f.box(x,y,3.4,P,c('#8c9296'),.35,.7,2.6)
    f.box(0,j*P+32,N,3.4,c('#7f868a'),.35,.7,2);f.box(0,j*P,N,4,c('#8c9296'),.35,.7,2.3)
f.out('c2',.5,.3,51)
# 4 beton ofis, serit pencere
f=F('#97928a')
for j in range(8):
    y=j*P;f.box(0,y,N,54,c('#a19b90'),.86,0,3)
    for i in range(8):f.box(i*P,y,2,54,c('#57534c'),.9,0,.6)
    f.box(0,y+54,N,3,c('#4b4843'),.9,0,0)
    for i in range(16):f.glass(i*64+2,y+58,59,66,-3.4,lit(.14),rs.choice([0,0,.4,.8]) or None);f.box(i*64-1.5,y+56,4,70,c('#2d3033'),.5,.4,-1.5)
f.out('c3',1.25,.34,61)
# 5 siva, panjurlu (akdeniz) : renk tint ile degisir
f=F('#d8d0c2')
for j in range(8):
    f.box(0,j*P+122,N,4,c('#c5bcab'),.85,0,1)
    for i in range(8):
        x,y=i*P+44,j*P+26;L=lit(.08);sh=c(['#4d6b5c','#5b6f7d','#7a5b43'][(i//2+j)%3]);f.box(x-5,y-5,50,80,c('#ece6da'),.8,0,1.2);f.box(x,y,40,70,c('#f2eee4'),.6,0,-1);f.glass(x+3,y+3,16,64,-3,L,.4 if rs.rand()<.3 else None);f.glass(x+21,y+3,16,64,-3,L)
        if rs.rand()<.8:
            for q in(-23,42):
                f.box(x+q,y-1,20,72,sh,.7,0,2.4)
                for k in range(16):f.box(x+q+2,y+2+k*4.3,16,1.4,sh*.55,.8,0,1.6)
        if (i+j*3)%4==0:
            f.box(x-26,y+72,92,6,c('#cfc6b5'),.8,0,6)
            for k in range(19):f.box(x-25+k*5,y+44,1.4,29,c('#2a2a2a'),.5,.4,4.6)
            f.box(x-26,y+42,92,2.6,c('#2a2a2a'),.5,.4,5)
f.out('c4',1,.32,71)
# 6 sanayi: oluklu sac + pencere bandi
f=F('#8a8f8c',.55);xx=np.arange(N);f.h+=1.7*np.sin(xx/N*2*np.pi*64)[None,:];f.a*=(1+.05*np.sin(xx/N*2*np.pi*64+.8))[None,:,None];f.m[:]=.25
for j in(1,5):
    f.box(0,j*P-10,N,P+20,c('#5f625f'),.8,0,1.5)
    for i in range(16):f.glass(i*64+5,j*P,54,P-4,-2,lit(.3));f.box(i*64+31,j*P,3,P-4,c('#4b4e4c'),.7,.2,0);f.box(i*64+5,j*P+58,54,3,c('#4b4e4c'),.7,.2,0)
for j in(3,7):f.box(0,j*P+60,N,6,c('#6d706d'),.6,.3,2.5)
ru=noise(N,1.6,82,hi=60);ru=cv2.blur(ru,(3,121));ru/=ru.std();k=(ru-.9).clip(0,1)[...,None]*(f.m<.4)[...,None];f.a=f.a*(1-k*.75)+c('#6b3a1e')*k*.75
f.out('c5',1.6,.3,81)
# 7 dukkan seridi: 2048x512, 8 dukkan
M=2048;H=512;a=np.ones((H,M,3))*c('#3a3632');e=np.zeros((H,M));r=np.ones((H,M))*.7;m=np.zeros((H,M));h=np.zeros((H,M))
def B(x,y,w,hh,col,rr=.7,mm=0,z=0,ee=0):
    q=np.s_[int(y):int(y+hh),int(x):int(x+w)];a[q]=col;r[q]=rr;m[q]=mm;h[q]=z;e[q]=ee
tc=['#23423a','#5a1f1c','#1d2c45','#6b5a3a','#2b2b2d','#3d2a4a','#7a4a22','#244a52']
for i in range(8):
    x=i*256;B(x,0,256,H,c('#8d8474')*(.8+.3*rs.rand()),.85,0,2);B(x+12,16,232,70,c(tc[i])*1.1,.45,0,5)
    B(x+14,96,228,400,c('#1b1c1d'),.4,.3,0);d=rs.randint(3);warm=np.array([1.,.78,.5]) if i%3 else np.array([.86,.93,1.])
    for k in range(3):
        X=x+20+k*74;dw=(k==d);gy=104;gh=384 if dw else 330
        yy=np.linspace(0,1,gh)[:,None,None];bg=np.ones((gh,68,3))*warm*(.16+.34*np.exp(-((yy-.18)/.32)**2))
        rr2=np.random.RandomState(i*9+k)
        for q in range(9):
            w0=rr2.randint(6,20);h0=rr2.randint(24,120);x0=rr2.randint(0,68-w0);y0=gh-h0-rr2.randint(0,40);bg[max(0,y0):y0+h0,x0:x0+w0]*=rr2.rand(3)*.9+.25
        for q in range(3):bg[int(gh*(.35+.2*q)):int(gh*(.35+.2*q))+3]*=.45
        bg=cv2.GaussianBlur(bg,(0,0),1.6);a[gy:gy+gh,X:X+68]=bg;r[gy:gy+gh,X:X+68]=.08;m[gy:gy+gh,X:X+68]=.3;h[gy:gy+gh,X:X+68]=-3;e[gy:gy+gh,X:X+68]=.62
        if not dw:B(X-2,gy+gh,72,54,c(tc[i])*.8,.6,0,1.5)
        else:B(X+58,gy+190,4,40,c('#c9c4b8'),.3,.9,1)
    if i in(1,4,6):  # tente
        for q in range(16):B(x+8+q*15,86,15,58,c('#d9d2c4') if q%2 else c(tc[i])*1.5,.85,0,9)
    if i in(2,):  # kapali kepenk
        B(x+14,96,228,400,c('#6d7072'),.5,.5,0)
        for q in range(33):B(x+14,96+q*12,228,3,c('#404345'),.6,.4,-2)
g=noise(M,1.8,91,hi=260)[:H];a*=(1+.05*g[...,None]);save('dukkan',a,84);save('dukkan_o',np.dstack([e,r.clip(.04,1),m]),84);save('dukkan_n',nrm(cv2.GaussianBlur(h,(0,0),.8),.35),80)
# yaprak kumesi (alfa) 512
def leaves(n,cols,cnt,ln,wd,seed,spread):
    S2=1024;im=np.zeros((S2,S2,4),np.float32);r=np.random.RandomState(seed)
    base=np.array(c('#38461f'))
    for k in range(cnt):
        an=r.rand()*6.28;rad=r.rand()**.62*spread*(.72+.28*np.sin(an*5+1)*np.cos(an*3));x=S2/2+np.cos(an)*rad*S2/2;y=S2/2+np.sin(an)*rad*S2/2*.92;t=an+r.randn()*.9;l=ln*(.6+.7*r.rand());co=c(cols[r.randint(len(cols))])*(.55+.6*k/cnt)*(1.12-.35*y/S2)
        cv2.ellipse(im,((x,y),(l,wd*(.7+.5*r.rand())),np.degrees(t)),(float(co[0]),float(co[1]),float(co[2]),1.),-1,cv2.LINE_AA)
    im=cv2.resize(im,(512,512),interpolation=cv2.INTER_AREA);al=im[...,3:];rgb=np.where(al>.01,im[...,:3]/np.maximum(al,.01),base);out=np.dstack([rgb[...,::-1],al]);cv2.imwrite(O+n+'.png',(out.clip(0,1)*255).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,9])
leaves('yaprak',['#4f6a2a','#5f7a33','#3f5a24','#6d8238'],1500,50,21,3,.97)
# palmiye yapragi
S2=1024;im=np.zeros((S2//2,S2,4),np.float32);r=np.random.RandomState(8)
for k in range(110):
    u=k/109;x=20+u*980;L=230*np.sin(min(1,u*1.25+.12)*np.pi*.93)**.7+14
    for s in(-1,1):
        co=c('#5d7434')*(.7+.5*r.rand());x2=x+L*.62;y2=256+s*L*.78;cv2.line(im,(int(x),256),(int(x2),int(np.clip(y2+r.randn()*8,4,508))),(float(co[0]),float(co[1]),float(co[2]),1.),7,cv2.LINE_AA)
cv2.line(im,(0,256),(1000,256),(.45,.42,.2,1.),9,cv2.LINE_AA);im=cv2.resize(im,(512,256),interpolation=cv2.INTER_AREA);al=im[...,3:];rgb=np.where(al>.01,im[...,:3]/np.maximum(al,.01),c('#5d7434'));cv2.imwrite(O+'palmiye.png',(np.dstack([rgb[...,::-1],al]).clip(0,1)*255).astype(np.uint8),[cv2.IMWRITE_PNG_COMPRESSION,9])
for a_,b_,sz in(('Grass001_1K_Color','cim',512),('Rock020_1K_Color','kaya',1024),('Rock020_1K_Normal','kaya_n',512)):
    i=cv2.imread('ref/'+a_+'.jpg');cv2.imwrite(O+b_+'.jpg',cv2.resize(i,(sz,sz),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,80])
