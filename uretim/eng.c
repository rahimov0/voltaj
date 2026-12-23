// Dört zamanlı motorun emme/egzoz borularını dalga kılavuzu ile benzeten ses üreteci
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define SR 44100
#define OS 2
#define FS (SR*OS)
typedef struct{float*a,*b;int n,p;float al,be,l0,l1,d;}WG;
static WG wg(float ms,float al,float be){WG w;w.n=(int)(ms*.001f*FS)+1;w.a=calloc(w.n,4);w.b=calloc(w.n,4);w.p=0;w.al=al;w.be=be;w.l0=w.l1=0;w.d=.72f;return w;}
// x0,x1 giriş -> y0,y1 çıkış
static inline void wgs(WG*w,float x0,float x1,float*y0,float*y1){float c1=w->b[w->p],c0=w->a[w->p];w->l0+=w->d*(c0-w->l0);w->l1+=w->d*(c1-w->l1);c0=w->l0*.997f;c1=w->l1*.997f;w->a[w->p]=tanhf(c1*w->al+x0);w->b[w->p]=tanhf(c0*w->be+x1);w->p=(w->p+1)%w->n;*y0=c1*(1-fabsf(w->al));*y1=c0*(1-fabsf(w->be));}
static unsigned R=12345;static inline float rn(){R=R*1664525u+1013904223u;return (int)R/2147483648.f;}
int main(int c,char**v){// tip rpm yük çıktı
 int type=atoi(v[1]);float rpm=atof(v[2]),load=atof(v[3]);
 static const float O4[]={0,.25,.5,.75},O8[]={0,.125,.25,.375,.5,.625,.75,.875},O6[]={0,1/6.f,2/6.f,3/6.f,4/6.f,5/6.f},O10[]={0,.1,.2,.3,.4,.5,.6,.7,.8,.9};
 int nc=type==0?4:type==1?8:type==2?6:10;const float*O=type==0?O4:type==1?O8:type==2?O6:O10;
 // V8: çapraz krank, iki bankın ateşleme sırası düzensiz (homurtu)
 int bank[10]={0};if(type==1){int b[]={0,1,1,0,1,0,0,1};memcpy(bank,b,sizeof b);}else if(type==2){for(int i=0;i<6;i++)bank[i]=i%2;}else if(type==3){for(int i=0;i<10;i++)bank[i]=i%2;}
 float exl[]={3.4,4.6,4.2,2.6},col[]={5.2,8.4,7.6,3.9},tail[]={7.5,11.5,10.5,5.4};
 WG ex[10],in[10],cb[2],tp[2];for(int i=0;i<nc;i++){ex[i]=wg(exl[type]*(1+.05f*((i*7)%5-2)),.8,.06);in[i]=wg(1.3*(1+.04f*((i*3)%5-2)),.8,-.55);}
 for(int b=0;b<2;b++){cb[b]=wg(col[type]*(b?1.06:1),.12,-.32);tp[b]=wg(tail[type]*(b?1.04:1),.18,-.55);}
 double cyc=rpm/120.0;int N=(int)round(.8*cyc);if(N<8)N=8;int len=(int)round(N/cyc*SR),xf=SR/6;double ph=0,dp=cyc/FS;int warm=FS*1;long tot=warm+(long)(len+xf)*OS;float*out=calloc(len+xf,4);
 float cx[2]={0},lp=0,hp=0,hpx=0,nl=0,nl2=0,jit[10]={0},lpA=0,lpB=0;float acc=0;
 for(long t=0;t<tot;t++){ph+=dp;if(ph>=1){ph-=1;for(int i=0;i<nc;i++)jit[i]=rn()*.07f;}float o=0,intk=0,sum[2]={0};
  nl+=.25f*(rn()-nl);nl2+=.02f*(rn()-nl2);
  for(int i=0;i<nc;i++){float p=ph+O[i];p-=floorf(p);float ev=p>.70f&&p<.985f?sinf((p-.70f)/.285f*M_PI):0,iv=p<.27f?sinf(p/.27f*M_PI):0;
   // yanma basıncı: hızlı yükseliş, üstel düşüş; egzoz açılınca darbe boruya boşalır
   float fire=p>.5f?expf(-(p-.5f)*9.f)*(1-expf(-(p-.5f)*160.f)):0;float blow=ev*expf(-fmaxf(0,p-.70f)*13.f)*(1.f+jit[i])*(.35f+.65f*load);
   float pis=cosf(4*M_PI*p)*.05f;float y0,y1;
   ex[i].al=.82f-.55f*ev;wgs(&ex[i],blow*2.2f+pis*ev+ev*nl*.10f*(rpm/7000),cx[bank[i]]*.10f*ev,&y0,&y1);sum[bank[i]]+=y1;
   float a0,a1;in[i].al=.85f-.6f*iv;wgs(&in[i],-(pis*3.f+.25f*load)*iv*.8f+iv*nl*.18f*load,0,&a0,&a1);intk+=a1;o+=fire*.012f*load;}
  for(int b=0;b<2;b++){float y0,y1,z0,z1;wgs(&cb[b],sum[b]*.62f,0,&y0,&y1);cx[b]=y0;wgs(&tp[b],y1,0,&z0,&z1);o+=z1*(b?.92f:1.f);}
  o+=intk*(.10f+.16f*load);o+=nl2*.05f*(rpm/7000);
  // susturucu ve kabin: iki kademe yumuşak alçak geçiren
  float fc=(type==3?5200:type==0?4400:type==1?3700:3300)*(.55f+.45f*load);float k=1-expf(-2*M_PI*fc/FS);static float h1=0,h2=0;h1+=(2*M_PI*190/FS)*(o-h1);float oo=o-.72f*h1;h2+=(2*M_PI*900/FS)*(oo-h2);oo+=2.3f*(oo-h2);lpA+=k*(oo-lpA);lpB+=k*1.6f*(lpA-lpB);acc+=lpB;
  if(t>=warm&&(t-warm)%OS==OS-1){long q=(t-warm)/OS;float x=acc/OS;acc=0;hp=.9965f*(hp+x-hpx);hpx=x;out[q]=hp;}else if(t%OS==OS-1&&t<warm){float x=acc/OS;acc=0;hp=.9965f*(hp+x-hpx);hpx=x;}}
 for(int i=0;i<xf;i++){float u=(float)i/xf;out[i]=out[i]*sqrtf(u)*0+out[i]*u+out[len+i]*(1-u);}
 double r=0;for(int i=0;i<len;i++)r+=out[i]*out[i];r=sqrt(r/len);float g=.17/r,pk=0;for(int i=0;i<len;i++){float x=tanhf(out[i]*g*1.15f)/1.15f;out[i]=x;if(fabsf(x)>pk)pk=fabsf(x);}
 // 22.05 kHz'e indir
 FILE*f=fopen(v[4],"wb");int m=len/2;for(int i=0;i<m;i++){float x=.25f*out[(2*i-1+len)%len]+.5f*out[2*i]+.25f*out[(2*i+1)%len];short s=(short)(x*30000);fwrite(&s,2,1,f);}fclose(f);fprintf(stderr,"%d %.0f %.1f n=%d rms-in=%.3f pk=%.2f\n",type,rpm,load,m,r,pk);return 0;}
