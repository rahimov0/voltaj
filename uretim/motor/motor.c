// Dört zamanlı motorun sesini ateşleme düzeni ve boru boylarından üretir (dalga kılavuzu). Kaydı olmayan araçlar ve eksik devirler için.
// motor anahtar=değer ... cikti=dosya (44.1 kHz, 32 bit kayan). Açılar 720 derecelik çevrimde ateşleme anı, bank her silindirin egzoz kolu
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define SR 44100
#define OS 2
#define FS (SR*OS)
typedef struct{float*a,*b,al,be,l0,l1,d;int n,p;}WG;
static WG wg(float ms,float al,float be,float d){WG w;memset(&w,0,sizeof w);w.n=(int)(ms*.001f*FS)+1;w.a=calloc(w.n,4);w.b=calloc(w.n,4);w.al=al;w.be=be;w.d=d;return w;}
static inline void yol(WG*w,float x0,float x1,float*y0,float*y1){float c1=w->b[w->p],c0=w->a[w->p];w->l0+=w->d*(c0-w->l0);w->l1+=w->d*(c1-w->l1);c0=w->l0*.996f;c1=w->l1*.996f;w->a[w->p]=tanhf(c1*w->al+x0);w->b[w->p]=tanhf(c0*w->be+x1);w->p=(w->p+1)%w->n;*y0=c1*(1-fabsf(w->al));*y1=c0*(1-fabsf(w->be));}
static unsigned R=12345;static inline float rn(){R=R*1664525u+1013904223u;return (int)R/2147483648.f;}
static int C;static char**V;static const char*al(const char*k){size_t n=strlen(k);for(int i=1;i<C;i++)if(!strncmp(V[i],k,n)&&V[i][n]=='=')return V[i]+n+1;return 0;}
static float f(const char*k,float d){const char*s=al(k);return s?atof(s):d;}
static int dizi(const char*k,float*o){const char*s=al(k);int n=0;while(s&&*s&&n<16){o[n++]=strtof(s,(char**)&s);if(*s==',')s++;else break;}return n;}
typedef struct{float f,q,x1,x2,y1,y2,b0,a1,a2;}BP;// tınlayan gövde: dizel vuruntusu, supap sesi
static BP bp(float f,float q){BP b;memset(&b,0,sizeof b);float w=2*M_PI*f/FS,a=sinf(w)/(2*q),n=1+a;b.b0=a/n;b.a1=-2*cosf(w)/n;b.a2=(1-a)/n;return b;}
static inline float bs(BP*b,float x){float y=b->b0*(x-b->x2)-b->a1*b->y1-b->a2*b->y2;b->x2=b->x1;b->x1=x;b->y2=b->y1;b->y1=y;return y;}
int main(int c,char**v){C=c;V=v;float ac[16],bn[16]={0};int nc=dizi("aci",ac);dizi("bank",bn);
 float rpm=f("rpm",3000),yuk=f("yuk",1),ko=f("kol",4),kf=f("kolfark",.05),to=f("toplayici",7),ku=f("kuyruk",10),fc=f("parlak",3600),diz=f("dizel",0),sup=f("supap",.05),em=f("emme",.2),duz=f("duzensiz",.07),tur=f("turbo",0),kom=f("kompresor",0),kod=f("kompdis",11.7),bas=f("bas",1),sure=f("sure",.8),xb=f("xboru",0);
 WG ex[16],in[16],cb[2],tp[2],tq[2];int B[16],nb=1;for(int i=0;i<nc;i++){B[i]=bn[i]>.5;if(B[i])nb=2;ex[i]=wg(ko*(1+kf*((i*7)%5-2)),.8,.06,.72f-.25f*tur);in[i]=wg(1.3*(1+.04f*((i*3)%5-2)),.8,-.55,.72);}
 for(int b=0;b<2;b++){cb[b]=wg(to*(b?1.06:1),.12,-.32,.72);tp[b]=wg(ku*(b?1.04:1),.18,-.55,.7f);tq[b]=wg(ku*.37f*(b?1.05:1),.1,-.4,.6f);}
 BP kn[3]={bp(1350,5),bp(2350,6),bp(3900,5)},sv[2]={bp(3300,4),bp(6100,4)};
 double cyc=rpm/120.;int N=(int)round(sure*cyc);if(N<6)N=6;int len=(int)round(N/cyc*SR),xf=SR/6;double ph=0,dp=cyc/FS;long warm=FS,tot=warm+(long)(len+xf)*OS;float*out=calloc(len+xf,4);
 float cx[2]={0},nl=0,nl2=0,jit[16]={0},kv[16],lA=0,lB=0,h1=0,h2=0,tb=0,hp=0,hx=0,acc=0;double kp=0;for(int i=0;i<nc;i++)kv[i]=1+rn()*duz*.8f;
 for(long t=0;t<tot;t++){ph+=dp;if(ph>=1){ph-=1;for(int i=0;i<nc;i++)jit[i]=rn()*duz;}float o=0,ik=0,sum[2]={0},vur=0,tik=0;nl+=.25f*(rn()-nl);nl2+=.02f*(rn()-nl2);
  for(int i=0;i<nc;i++){float p=ph-ac[i]/720.f+.5f;p-=floorf(p);// p=.5 ateşleme
   float ev=p>.69f&&p<.985f?sinf((p-.69f)/.295f*M_PI):0,iv=p<.27f?sinf(p/.27f*M_PI):0,q=p-.5f;if(q<0)q+=1;
   float yan=q<.5f?expf(-q*9.f)*(1-expf(-q*(diz>0?420.f:160.f))):0,dar=ev*expf(-fmaxf(0,p-.69f)*13.f)*kv[i]*(1+jit[i])*(.22f+.78f*yuk),pis=cosf(4*M_PI*p)*.05f,y0,y1,a0,a1;
   ex[i].al=.82f-.55f*ev;yol(&ex[i],dar*2.3f+pis*ev+ev*nl*(.10f+.10f*tur)*(rpm/7000),cx[B[i]]*.10f*ev,&y0,&y1);sum[B[i]]+=y1;
   in[i].al=.85f-.6f*iv;yol(&in[i],-(pis*3.f+.25f*yuk)*iv*.8f+iv*nl*.18f*yuk,0,&a0,&a1);ik+=a1;o+=yan*.012f*yuk;
   if(q<.012f)vur+=(1-q/.012f)*(.6f+.4f*yuk)*(1+jit[i]*2)*rn();
   float u=fmodf(p+.31f,.5f);if(u<.004f)tik+=rn()*(1-u/.004f);}
  if(nb>1&&xb>0){float a=sum[0],b=sum[1];sum[0]=a*(1-xb*.5f)+b*xb*.5f;sum[1]=b*(1-xb*.5f)+a*xb*.5f;}// iki kol arasında bağlantı borusu
  for(int b=0;b<nb;b++){float y0,y1,z0,z1,w0,w1;yol(&cb[b],sum[b]*(.62f-.2f*tur)*(4.f*nb/(nc+4.f)+.35f),0,&y0,&y1);cx[b]=y0;yol(&tp[b],y1,0,&z0,&z1);yol(&tq[b],z1,0,&w0,&w1);o+=(z1*.6f+w1*.8f)*(b?.9f:1.f);}
  o+=ik*em*(.35f+.65f*yuk);o+=nl2*.05f*(rpm/7000);
  float k=1-expf(-2*M_PI*fc*(.55f+.45f*yuk)/FS);h1+=(2*M_PI*190/FS)*(o-h1);float oo=o-(.78f-.3f*bas)*h1;h2+=(2*M_PI*900/FS)*(oo-h2);oo+=2.f*(oo-h2);lA+=k*(oo-lA);lB+=fminf(1,k*1.6f)*(lA-lB);float s=lB;
  if(diz>0)s+=diz*.9f*(bs(&kn[0],vur)+.8f*bs(&kn[1],vur)+.45f*bs(&kn[2],vur));s+=sup*(bs(&sv[0],tik)+.7f*bs(&sv[1],tik));
  if(kom>0){kp+=rpm/60.*kod/FS;kp-=floor(kp);s+=kom*.03f*yuk*(sinf(2*M_PI*kp)+.45f*sinf(4*M_PI*kp)+.2f*sinf(6*M_PI*kp))*(1+.3f*nl);}
  acc+=s;if(t%OS==OS-1){float x=acc/OS;acc=0;hp=.9965f*(hp+x-hx);hx=x;if(t>=warm)out[(t-warm)/OS]=hp;}}
 for(int i=0;i<xf;i++){float u=(float)i/xf;out[i]=out[i]*u+out[len+i]*(1-u);}
 double r=0;for(int i=0;i<len;i++)r+=out[i]*out[i];r=sqrt(r/len)+1e-9;float g=.17/r;for(int i=0;i<len;i++)out[i]=tanhf(out[i]*g*1.15f)/1.15f;FILE*o=fopen(al("cikti"),"wb");fwrite(out,4,len,o);fclose(o);return 0;}
