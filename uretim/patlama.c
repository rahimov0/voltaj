// Patlama benzetimi: 3B ızgarada ateş + duman akışı, sonra ışın yürütmeyle 36 kare. Çıktı: R saydamlık, G ısı, B ışık
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define X 120
#define Y 132
#define Z 120
#define ID(i,j,k) ((i)+X*((j)+Y*(k)))
#define NN (X*Y*Z)
static float *u,*v,*w,*u0,*v0,*w0,*d,*d0,*t,*t0_,*p,*q,*dv,*cx,*cy,*cz,*cm;
#define A(a) a=calloc(NN,4)
static inline float cl(float a,float b,float c){return a<b?b:a>c?c:a;}
static float sm(const float*f,float x,float y,float z){x=cl(x,.5f,X-1.51f);y=cl(y,.5f,Y-1.51f);z=cl(z,.5f,Z-1.51f);int i=x,j=y,k=z;float a=x-i,b=y-j,c=z-k;const float*g=f+ID(i,j,k);
 return (1-c)*((1-b)*((1-a)*g[0]+a*g[1])+b*((1-a)*g[X]+a*g[X+1]))+c*((1-b)*((1-a)*g[X*Y]+a*g[X*Y+1])+b*((1-a)*g[X*Y+X]+a*g[X*Y+X+1]));}
static unsigned rs=7;static float rn(){rs=rs*1664525u+1013904223u;return (rs>>8)/16777216.f;}
static float h3(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777216.f;}
static float vn(float x,float y,float z){int i=floorf(x),j=floorf(y),k=floorf(z);float a=x-i,b=y-j,c=z-k;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);float r=0;for(int n=0;n<8;n++){int dx=n&1,dy=n>>1&1,dz=n>>2;r+=h3(i+dx,j+dy,k+dz)*(dx?a:1-a)*(dy?b:1-b)*(dz?c:1-c);}return r;}
static void adv(float*o,const float*s,float dt,float dis){
 for(int k=1;k<Z-1;k++)for(int j=1;j<Y-1;j++)for(int i=1;i<X-1;i++){int n=ID(i,j,k);o[n]=dis*sm(s,i-dt*u0[n],j-dt*v0[n],k-dt*w0[n]);}}
int main(int ac,char**av){A(u);A(v);A(w);A(u0);A(v0);A(w0);A(d);A(d0);A(t);A(t0_);A(p);A(q);A(dv);A(cx);A(cy);A(cz);A(cm);
 float C=X/2.f,CY=34;const int S=132,FR=36,R=256;rs=ac>2?atoi(av[2]):7;float off=rn()*100;
 // başlangıç: düzensiz ateş topu + birkaç fışkıran kol
 float jx[7],jy[7],jz[7];for(int q=0;q<7;q++){float a=rn()*6.283f,e=.15f+rn()*1.1f;jx[q]=cosf(a)*cosf(e);jy[q]=sinf(e);jz[q]=sinf(a)*cosf(e);}
 for(int k=1;k<Z-1;k++)for(int j=1;j<Y-1;j++)for(int i=1;i<X-1;i++){float x=i-C,y=j-CY,z=k-C,l=sqrtf(x*x+y*y+z*z)+1e-3f;float n=vn(i*.11f+off,j*.11f,k*.11f)*.65f+vn(i*.25f+off,j*.25f,k*.25f)*.35f;float r=8.5f+n*9.f;float a=0;for(int q=0;q<7;q++){float c=(x*jx[q]+y*jy[q]+z*jz[q])/l;if(c>.86f)a=fmaxf(a,(c-.86f)/.14f);}r*=1+.55f*a;int m=ID(i,j,k);if(l<r){float s=1-l/r;s=fminf(1,s*3);d[m]=1.5f*s;t[m]=(1.25f+.5f*n)*s;float V=(5.4f+5.2f*a)*(.5f+n)*fminf(1,l/5);u[m]=x/l*V;v[m]=y/l*V+.6f;w[m]=z/l*V;}}
 unsigned char*img=calloc(6*R*6*R*3,1);int fr=0;
 float *L=malloc(NN*4);
 for(int s=0;s<S;s++){float dt=s<14?1.05f:1.0f;float ex=s<15?.15f*(1-s/15.f):0;
  memcpy(u0,u,NN*4);memcpy(v0,v,NN*4);memcpy(w0,w,NN*4);float dm=s<16?.93f:.985f;
  adv(u,u0,dt,dm);adv(v,v0,dt,dm);adv(w,w0,dt,dm);memcpy(d0,d,NN*4);memcpy(t0_,t,NN*4);adv(d,d0,dt,s<60?.999f:.982f);adv(t,t0_,dt,s<30?.984f:.955f);
  for(int n=0;n<NN;n++){v[n]+=dt*(t[n]*.066f-.004f*d[n]);if(t[n]<.55f&&t[n]>.1f)d[n]+=.022f*t[n];}
  // girdap güçlendirme
  for(int k=1;k<Z-1;k++)for(int j=1;j<Y-1;j++)for(int i=1;i<X-1;i++){int n=ID(i,j,k);cx[n]=.5f*((w[n+X]-w[n-X])-(v[n+X*Y]-v[n-X*Y]));cy[n]=.5f*((u[n+X*Y]-u[n-X*Y])-(w[n+1]-w[n-1]));cz[n]=.5f*((v[n+1]-v[n-1])-(u[n+X]-u[n-X]));cm[n]=sqrtf(cx[n]*cx[n]+cy[n]*cy[n]+cz[n]*cz[n]);}
  for(int k=2;k<Z-2;k++)for(int j=2;j<Y-2;j++)for(int i=2;i<X-2;i++){int n=ID(i,j,k);if(d[n]<.01f)continue;float a=cm[n+1]-cm[n-1],b=cm[n+X]-cm[n-X],c=cm[n+X*Y]-cm[n-X*Y],l=1/(sqrtf(a*a+b*b+c*c)+1e-4f);a*=l;b*=l;c*=l;float e=.52f*dt;u[n]+=e*(b*cz[n]-c*cy[n]);v[n]+=e*(c*cx[n]-a*cz[n]);w[n]+=e*(a*cy[n]-b*cx[n]);}
  for(int k=1;k<Z-1;k++)for(int j=1;j<Y-1;j++)for(int i=1;i<X-1;i++){int n=ID(i,j,k);if(j<CY-9){float f=v[n]<0?0:1;v[n]*=f;}dv[n]=-.5f*(u[n+1]-u[n-1]+v[n+X]-v[n-X]+w[n+X*Y]-w[n-X*Y])+ex*fminf(1,t[n]);}
  for(int it=0;it<22;it++){for(int k=1;k<Z-1;k++)for(int j=1;j<Y-1;j++){int n=ID(1,j,k);for(int i=1;i<X-1;i++,n++)q[n]=(dv[n]+p[n-1]+p[n+1]+p[n-X]+p[n+X]+p[n-X*Y]+p[n+X*Y])*(1/6.f);}float*x=p;p=q;q=x;}
  for(int k=1;k<Z-1;k++)for(int j=1;j<Y-1;j++)for(int i=1;i<X-1;i++){int n=ID(i,j,k);u[n]-=.5f*(p[n+1]-p[n-1]);v[n]-=.5f*(p[n+X]-p[n-X]);w[n]-=.5f*(p[n+X*Y]-p[n-X*Y]);}
  // kare zamanları: başta sık, sonra seyrek
  int want=(int)(powf(fr/35.f,1.45f)*(S-4))+2;if(s>=want&&fr<FR){
   for(int k=0;k<Z;k++)for(int i=0;i<X;i++){float a=0;for(int j=Y-1;j>=0;j--){int n=ID(i,j,k);int s2=ID(i<X-1?i+1:i,j<Y-1?j+1:j,k);float b=j<Y-1?L[s2]:0;L[n]=b+d[n]*.17f;}}
   for(int py=0;py<R;py++)for(int px=0;px<R;px++){float x=C+((px+.5f)/R-.5f)*104,y=8+20*(fr/35.f)+(1-(py+.5f)/R)*104,T=1,H=0,B=0;for(float z=1;z<Z-1&&T>.01f;z+=.8f){float D=sm(d,x,y,z);if(D<.004f)continue;D+=D*(vn(x*.42f+fr*.1f,y*.42f-fr*.25f,z*.42f)-.5f)*1.1f;if(D<0)continue;float a=1-expf(-D*.34f),e=sm(t,x,y,z);float sh=expf(-sm(L,x,y,z));B+=T*a*(.16f+.84f*sh);H+=T*a*cl(e*1.0f,0,1.6f);T*=1-a;}
    float al=1-T;float ed=cl(fminf(fminf(px,R-1-px),fminf(py,R-1-py))/30.f,0,1);unsigned char*o=img+3*((fr/6*R+py)*6*R+fr%6*R+px);o[0]=255*cl(al*ed,0,1);o[1]=255*cl(H/(al+1e-3f)*.72f,0,1);o[2]=255*cl(B/(al+1e-3f),0,1);}
   fr++;}}
 FILE*f=fopen(av[1],"wb");fprintf(f,"P6\n%d %d\n255\n",6*R,6*R);fwrite(img,1,6*R*6*R*3,f);fclose(f);printf("kare %d\n",fr);}
