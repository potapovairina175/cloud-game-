// SDF -> pixel sprites. x=right y=up z=forward (character space)
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct{float x,y,z;}V; typedef struct{V x,y,z;}M;
#define R static inline
R V v(float a,float b,float c){V r={a,b,c};return r;}
R V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} R V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
R V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);} R float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
R float len(V a){return sqrtf(dot(a,a));} R V nrm(V a){return mul(a,1/(len(a)+1e-9f));}
R V crs(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
R V mix(V a,V b,float t){return add(a,mul(sub(b,a),t));}
R float cl(float x,float a,float b){return x<a?a:x>b?b:x;} R float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
R V tr(M m,V p){return add(add(mul(m.x,p.x),mul(m.y,p.y)),mul(m.z,p.z));}
R V itr(M m,V p){return v(dot(m.x,p),dot(m.y,p),dot(m.z,p));}
R M mm(M a,M b){M r={tr(a,b.x),tr(a,b.y),tr(a,b.z)};return r;}
R M eul(float yaw,float pit,float rol){float c,s;
 c=cosf(yaw);s=sinf(yaw);M A={v(c,0,-s),v(0,1,0),v(s,0,c)};
 c=cosf(pit);s=sinf(pit);M B={v(1,0,0),v(0,c,s),v(0,-s,c)};
 c=cosf(rol);s=sinf(rol);M C={v(c,-s,0),v(s,c,0),v(0,0,1)};return mm(A,mm(B,C));}
R M fr(V y,V zh){M m;m.y=nrm(y);m.x=nrm(crs(m.y,zh));m.z=crs(m.x,m.y);return m;}
static float h3(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&65535)/65535.f;}
static float ns(V p,float f){p=mul(p,f);int X=floorf(p.x),Y=floorf(p.y),Z=floorf(p.z);float a=p.x-X,b=p.y-Y,c=p.z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
 #define L(a,b,t) ((a)+((b)-(a))*(t))
 return L(L(L(h3(X,Y,Z),h3(X+1,Y,Z),a),L(h3(X,Y+1,Z),h3(X+1,Y+1,Z),a),b),L(L(h3(X,Y,Z+1),h3(X+1,Y,Z+1),a),L(h3(X,Y+1,Z+1),h3(X+1,Y+1,Z+1),a),b),c);}

enum{CONE,BOX,ELL,RING,BLADE,CLOTH,CYL,HELMP,SKULLP,JAWP,CLEAV,FACEP,DEMP,GODP,MASKP};
enum{STEEL,MAIL,GOLD,CAPEM,LEATH,BONE,HORN,BLADEM,HELM,PAUL,CHEST,SKULL,RUSTB,WOOD,RUST,EMB,SHROUD,SINEW,FUR,GRIP,LEGP,FOOTP,TABM,CONC,GIRD,REBAR,RED,BLK,ELFC,ELFK,HAIR,ELS,ELG,SKIN,FACE,LEAG,SABRE,BOWM,GLOVE,CLEM,BPL,FLESH,GFACE,BHAIR,FURB,CLEB,GORE,CLOAK,SHLD,CRYS,FURR,BARK,EBONE,FEAT,IRON,DBONE,GSK,HRT,PLT,DEMF,GODF,GSKL,GMSK,FUNG,GLOWG,ROOTM};
typedef struct{int t,mat,grp;V c;M m;float a,b,d,e,f,g;V bc;float br;int part,cap;}P;static int KD=0,ND=8,SK;typedef struct{V o;M m;int ok;}BFR;static BFR BF[40];static void rec(int i,V o,M m){BF[i]=(BFR){o,m,1};}
static int CAPID=-1;static int PT=127,PCS=0,nw=0;static V WD[16];
#define NPR 1500
static int KIND;static int KIND_GOD=0,KIND_CULT=0,KIND_WOOD=0,KIND_WILD=0;/* wild: an elf the forest has taken */
static P pr[NPR];static int np,G,GN;
static P*put(int t,int mat,V c,M m,float a,float b,float d,float e,float f,float g,float br){P*p=&pr[np++];*p=(P){t,mat,G,c,m,a,b,d,e,f,g,c,br,PT,CAPID};return p;}
static P*cone(int mat,V a,V b,float r1,float r2,V zh){float l=len(sub(b,a))+1e-5f;if(fabsf(r1-r2)>l*.95f)r2=r1-(r1>r2?1:-1)*l*.95f;P*p=put(CONE,mat,a,fr(sub(b,a),zh),l,r1,r2,0,0,0,0);p->bc=mix(a,b,.5);p->br=l/2+fmaxf(r1,r2);return p;}
static P*box(int mat,V c,M m,float x,float y,float z,float r){return put(BOX,mat,c,m,x,y,z,r,0,0,sqrtf(x*x+y*y+z*z));}
static P*ell(int mat,V c,M m,float x,float y,float z,float cut){return put(ELL,mat,c,m,x,y,z,cut,0,0,fmaxf(x,fmaxf(y,z)));}
static P*ring(int mat,V c,M m,float rx,float rz,float r,float hy){return put(RING,mat,c,m,rx,rz,r,hy,-9,0,fmaxf(rx,rz)+r+hy);}
static P*cyl(int mat,V c,M m,float r1,float r2,float h,float zs){return put(CYL,mat,c,m,r1,r2,h,zs,0,0,sqrtf(h*h+fmaxf(r1,r2)*fmaxf(r1,r2)));}
static P*blade(int mat,V c,M m,float w,float t,float l,float tip){P*p=put(BLADE,mat,c,m,w,t,l,tip,0,0,0);p->bc=add(c,mul(m.y,l/2));p->br=l/2+w;return p;}
// simulated cloth
#define NC 17
#define NR 11
typedef struct{int nc,nr,mat,free,on;float L,w0,w1,rg;V p[NC][NR],q[NC][NR],a[NC],l[NC][NR];M f;V c;}CL;static CL cs[5];static int ncs;
typedef struct{V a,b;float r;}CP;static CP caps[24];static int ncp;static void capc(V a,V b,float r){caps[ncp++]=(CP){a,b,r};}
static float h1(int i){return h3(i,17,5);}
static float rag(float u,float am){float s=u*7.3f;float t=fabsf(s-floorf(s)-.5f)*2;return am*(.35f*t+.55f*h1((int)floorf(u*9+40))+.25f*h1((int)floorf(u*23+90)));}
R float smn(float a,float b,float k){float h=fmaxf(k-fabsf(a-b),0)/k;return fminf(a,b)-h*h*k*.25f;} R float smx(float a,float b,float k){return -smn(-a,-b,k);}
R float ele(V q,V r){V a=v(q.x/r.x,q.y/r.y,q.z/r.z);float k0=len(a),k1=len(v(a.x/r.x,a.y/r.y,a.z/r.z));return k0*(k0-1)/(k1+1e-6f);}
R float capd(V p,V a,V b,float r){V pa=sub(p,a),ba=sub(b,a);float h=cl(dot(pa,ba)/dot(ba,ba),0,1);return len(sub(pa,mul(ba,h)))-r;}
R float slitf(V q){return fmaxf(fmaxf(fabsf(q.y-.014f-fabsf(q.x)*.24f)-.0105f,fabsf(q.x)-.080f),.035f-q.z);}
static float cfu,cfs;
static float sd(const P*p,V w){V q=itr(p->m,sub(w,p->c));switch(p->t){
 case CONE:{float x=sqrtf(q.x*q.x+q.z*q.z),y=q.y,l=p->a,r1=p->b,r2=p->d,b=(r1-r2)/l,a=sqrtf(fmaxf(1-b*b,0)),k=-x*b+y*a;
  if(k<0)return sqrtf(x*x+y*y)-r1;if(k>a*l)return sqrtf(x*x+(y-l)*(y-l))-r2;return x*a+y*b-r1;}
 case BOX:if(p->mat==CONC){float r=p->e,X=fabsf(q.x)-p->a+r,Y=fabsf(q.y)-p->b+r,Z=fabsf(q.z)-p->d+r;float d=len(v(fmaxf(X,0),fmaxf(Y,0),fmaxf(Z,0)))+fminf(fmaxf(X,fmaxf(Y,Z)),0)-r;if(d>.05f)return d-.0f;float m=fmaxf(X,fmaxf(Y,Z)),mn=fminf(X,fminf(Y,Z)),md=X+Y+Z-m-mn;float ed=ss(-.045f,.0f,md);V w2=add(q,mul(p->c,0));float c=ns(add(w2,v(p->a*31,p->b*17,p->d*23)),19)*.65f+ns(w2,47)*.35f;return (d+ed*.026f*ss(.665f,.80f,c))*.85f;}
  {float r=p->e,x=fabsf(q.x)-p->a+r,y=fabsf(q.y)-p->b+r,z=fabsf(q.z)-p->d+r;return len(v(fmaxf(x,0),fmaxf(y,0),fmaxf(z,0)))+fminf(fmaxf(x,fmaxf(y,z)),0)-r;}
 case ELL:{float d=fmaxf(ele(q,v(p->a,p->b,p->d)),p->e-q.y);if(p->mat==FURR&&d<.08f){V n=v(q.x*42,q.y*19,q.z*42);d-=.026f*ns(n,1)+.012f*ns(q,30)-.014f;d*=.62f;}return d;}
 case RING:{float k=sqrtf(q.x*q.x/(p->a*p->a)+q.z*q.z/(p->b*p->b))-1;k*=fminf(p->a,p->b);float y=fmaxf(fabsf(q.y)-p->e,0);float d=sqrtf(k*k+y*y)-p->d;if(p->mat==FUR||p->mat==FURB){V n=v(q.x*60,q.y*34,q.z*60);d-=.020f*ns(n,1)+.014f*ns(q,24)-.012f;d*=.6f;}if(p->f>-5&&q.z>0)d=fmaxf(d,p->f-fabsf(q.x));return d;}
 case CYL:{float x=sqrtf(q.x*q.x+q.z*q.z*p->e*p->e),t=cl((q.y+p->d)/(2*p->d),0,1),r=p->a+(p->b-p->a)*t;float a=(x-r)*.9f,b=fabsf(q.y)-p->d;return fminf(fmaxf(a,b),0)+sqrtf(fmaxf(a,0)*fmaxf(a,0)+fmaxf(b,0)*fmaxf(b,0))-.002f;}
 case BLADE:{q.x-=p->f*q.y*q.y;float x=fabsf(q.x),z=fabsf(q.z),W=p->a*(1-.22f*cl(q.y/p->d,0,1)),T=p->b;float d=(x*T+z*W-W*T)/sqrtf(W*W+T*T);d=fmaxf(d,z-T*.62f);float e=(x*p->e+(q.y-p->d)*W)/sqrtf(W*W+p->e*p->e);return fmaxf(d,fmaxf(e,-q.y));}
 case CLEAV:{float Wd=p->a,L=p->d;float t=p->b*cl((Wd-q.x)/.085f,.02f,1);float d=fmaxf(fabsf(q.z)-t,fmaxf(q.x-Wd,-.105f-q.x));d=fmaxf(d,fmaxf(-q.y,(q.y-L+(Wd-q.x)*.55f)*.88f));float sl=fmaxf(fabsf(q.x+.035f)-.022f,fabsf(q.y-L*.70f)-.12f);d=fmaxf(d,-sl);if(p->mat==CLEB){float se=q.y*7.5f;se-=floorf(se);d=fmaxf(d,q.x-Wd+.030f*se);d=fmaxf(d,-.075f-q.x+.03f*fabsf(sinf(q.y*9)));}float c=ns(q,17)*.6f+ns(q,43)*.4f;d+=.016f*ss(.64f,.80f,c)*ss(-.05f,-.105f,q.x);d+=.016f*ss(.60f,.8f,ns(q,26))*ss(Wd-.03f,Wd,q.x);return d*.75f;}
 case HELMP:{float ax=fabsf(q.x);float d=ele(sub(q,v(0,.018,-.012)),v(.106,.134,.130));d=fmaxf(d,-.125f-q.y);
   float wz=(q.z-(.158f-ax*.80f-fmaxf(-.06f-q.y,0)*.55f-fmaxf(q.y+.01f,0)*.9f))*.70f;float wd=fmaxf(fmaxf(wz,fmaxf(q.y-.075f,-.142f-q.y)),fmaxf(ax-.101f,-q.z));d=smn(d,wd,.016f);
   float cr=fmaxf(fmaxf(ax-.007f,ele(sub(q,v(0,.018,-.012)),v(.118,.150,.146))),.0f-q.y);d=smn(d,cr,.012f);
   d=smn(d,fmaxf(fabsf(q.y-.050f-ax*.24f)-.006f,fmaxf(ele(sub(q,v(0,.018,-.012)),v(.112,.140,.141)),-q.z+.0f)),.006f);
   return fmaxf(d,-slitf(q));}
 case SKULLP:{float S=p->a;q=mul(q,1/S);float ax=fabsf(q.x);V m=v(ax,q.y,q.z);float d=ele(sub(q,v(0,.030,-.014)),v(.076,.082,.096));
   d=smn(d,ele(sub(q,v(0,-.046,.044)),v(.043,.050,.046)),.030f);d=smn(d,capd(m,v(0,.012,.082),v(.043,.006,.066),.0115f),.016f);
   d=smn(d,capd(m,v(.044,-.036,.062),v(.070,-.020,-.006),.0085f),.012f);
   d=smx(d,-ele(sub(m,v(.0315,-.013,.082)),v(.0215,.0185,.034)),.007f);
   d=smx(d,-ele(sub(q,v(0,-.046,.092)),v(.0115,.018,.022)),.005f);d=smx(d,-ele(sub(m,v(.090,-.004,.036)),v(.024,.030,.034)),.014f);
   d=smx(d,-ele(sub(m,v(.056,-.070,.036)),v(.022,.026,.030)),.012f);
   {float k=(sqrtf(q.x*q.x/(.036f*.036f)+(q.z-.036f)*(q.z-.036f)/(.046f*.046f))-1)*.036f;float y=fmaxf(fabsf(q.y+.090f)-.007f,0);float t=fmaxf(sqrtf(k*k+y*y)-.0062f,.030f-q.z);d=smn(d,t,.006f);}
   return d*S*.9f;}
 case FACEP:{float S=p->a;q=mul(q,1/S);V m=v(fabsf(q.x),q.y,q.z);float d=ele(sub(q,v(0,.026,-.014)),v(.073,.090,.090));
   d=smn(d,ele(sub(q,v(0,-.048,.020)),v(.050,.060,.054)),.030f);d=smn(d,ele(sub(q,v(0,-.096,.058)),v(.020,.017,.017)),.020f);d=smn(d,capd(m,v(.046,-.078,.018),v(.056,-.030,-.004),.010f),.016f);
   d=smx(d,-ele(sub(m,v(.0305,.004,.092)),v(.0200,.0125,.0235)),.010f);d=smx(d,-ele(sub(m,v(p->mat==GFACE?.066f:.071f,-.050,.050)),v(.0205,.030,.034)),.022f);d=smx(d,-ele(sub(m,v(.092,.030,.040)),v(.022,.032,.036)),.020f);
   d=smn(d,capd(m,v(.032,-.017,.076),v(.066,-.006,.028),.0110f),.013f);d=smn(d,capd(m,v(.007,.0225,.0850),v(.053,.0330,.0560),.0112f),.010f);
   d=smn(d,capd(q,v(0,.018,.084),v(0,-.021,.1010),.0078f),.009f);d=smn(d,ele(sub(m,v(.0085,-.0245,.0905)),v(.0078,.0062,.0090)),.006f);
   if(p->mat==GFACE){d=smn(d,capd(m,v(0,-.0520,.0840),v(.0250,-.0520,.0700),.0082f),.006f);d=smx(d,-capd(m,v(0,-.0540,.0950),v(.0270,-.0520,.0790),.0014f),.002f);}else{d=smn(d,capd(m,v(0,-.0480,.0885),v(.0190,-.0530,.0770),.0050f),.006f);d=smn(d,capd(m,v(0,-.0600,.0860),v(.0165,-.0585,.0770),.0054f),.006f);d=smx(d,-capd(m,v(0,-.0540,.0960),v(.0235,-.0565,.0790),.0026f),.003f);}
   d=fminf(d,len(sub(m,v(.0292,.0040,.0640)))-.0118f);d=smn(d,capd(m,v(.0165,.0125,.0790),v(.0440,.0165,.0665),.0052f),.004f);d=smn(d,capd(m,v(.0170,-.0050,.0765),v(.0430,-.0035,.0660),.0040f),.004f);return d*.9f*S;}
 case DEMP:{float S=p->a;q=mul(q,1/S);V m=v(fabsf(q.x),q.y,q.z);float d=ele(sub(q,v(0,.026,-.018)),v(.069,.084,.088));
   d=smn(d,ele(sub(q,v(0,-.050,.020)),v(.047,.064,.056)),.028f);d=smn(d,capd(q,v(0,-.092,.052),v(0,-.106,.070),.0110f),.030f);d=smn(d,capd(m,v(.048,-.080,.014),v(.058,-.028,-.006),.0105f),.016f);
   d=smx(d,-ele(sub(m,v(.070,-.050,.052)),v(.022,.036,.036)),.018f);d=smx(d,-ele(sub(m,v(.096,.034,.040)),v(.024,.034,.036)),.018f);
   {V e=sub(m,v(.0325,.0030,.0930));float c=.906f,t=.423f;V k=v(e.x*c+e.y*t,-e.x*t+e.y*c,e.z);d=smx(d,-ele(k,v(.0235,.0110,.0270)),.008f);}
   d=smn(d,capd(m,v(.034,-.020,.074),v(.071,.008,.020),.0118f),.016f);d=smn(d,capd(m,v(.0040,.0070,.0950),v(.0630,.0500,.0520),.0125f),.013f);d=smn(d,capd(m,v(.0070,.0290,.0880),v(.0480,.0700,.0560),.0058f),.012f);
   d=smn(d,capd(q,v(0,.022,.090),v(0,-.017,.1110),.0066f),.014f);d=smn(d,ele(sub(q,v(0,-.0270,.1100)),v(.0075,.0095,.0085)),.006f);d=smn(d,ele(sub(m,v(.0110,-.0245,.0945)),v(.0085,.0065,.0110)),.005f);
   d=smn(d,capd(m,v(.0140,-.0270,.0880),v(.0410,-.0580,.0600),.0060f),.018f);
   d=smn(d,capd(m,v(0,-.0430,.0920),v(.0330,-.0420,.0720),.0062f),.012f);d=smn(d,capd(m,v(0,-.0750,.0820),v(.0290,-.0620,.0660),.0062f),.012f);
   d=smx(d,-ele(sub(m,v(0,-.0580,.0850)),v(.0330,.0120,.0300)),.004f);d=smx(d,-capd(m,v(.024,-.0550,.0850),v(.0400,-.0440,.0680),.0042f),.004f);
   d=fminf(d,len(sub(m,v(.0310,.0030,.0650)))-.0118f);d=smn(d,capd(m,v(.0140,-.0010,.0830),v(.0490,.0205,.0640),.0056f),.003f);d=smn(d,capd(m,v(.0160,-.0110,.0790),v(.0480,.0060,.0650),.0046f),.003f);return d*.85f*S;}
 /* a face to be worshipped: long planes, high bones, a mouth that does not explain itself */
 case GODP:{float S=p->a;q=mul(q,1/S);V m=v(fabsf(q.x),q.y,q.z);float d=ele(sub(q,v(0,.030,-.016)),v(.0695,.085,.089));
   d=smn(d,ele(sub(q,v(0,-.044,.021)),v(.0480,.0640,.0560)),.026f);d=smn(d,capd(m,v(.0500,-.0600,.0080),v(.0210,-.0985,.0560),.0112f),.017f);d=smn(d,ele(sub(q,v(0,-.1010,.0600)),v(.0190,.0135,.0150)),.013f);d=smn(d,capd(m,v(.0530,-.0580,.0040),v(.0590,-.0140,-.0100),.0100f),.014f);
   d=smx(d,-ele(sub(m,v(.0690,-.0490,.0540)),v(.0200,.0320,.0350)),.020f);d=smx(d,-ele(sub(m,v(.0920,.0340,.0420)),v(.0220,.0330,.0360)),.020f);
   {V e=sub(m,v(.0310,.0060,.0930));float c=.978f,t=.208f;V k=v(e.x*c+e.y*t,-e.x*t+e.y*c,e.z);d=smx(d,-ele(k,v(.0205,.0108,.0245)),.008f);}
   d=smn(d,capd(m,v(.0340,-.0165,.0730),v(.0610,-.0040,.0300),.0074f),.030f);d=smn(d,capd(m,v(.0075,.0190,.0890),v(.0530,.0375,.0560),.0092f),.009f);d=smn(d,ele(sub(q,v(0,.0300,.0790)),v(.0170,.0130,.0100)),.014f);
   d=smn(d,capd(q,v(0,.0190,.0880),v(0,-.0190,.1050),.0062f),.008f);d=smn(d,ele(sub(q,v(0,-.0245,.1055)),v(.0074,.0070,.0080)),.005f);d=smn(d,ele(sub(m,v(.0086,-.0270,.0930)),v(.0064,.0050,.0085)),.004f);
   d=smn(d,capd(m,v(0,-.0495,.0920),v(.0200,-.0525,.0795),.0044f),.005f);d=smn(d,capd(m,v(0,-.0588,.0890),v(.0165,-.0580,.0785),.0050f),.007f);d=smx(d,-capd(m,v(0,-.0543,.0985),v(.0250,-.0532,.0800),.0018f),.003f);d=smx(d,-ele(sub(q,v(0,-.0730,.0980)),v(.0150,.0060,.0120)),.008f);
   d=fminf(d,len(sub(m,v(.0302,.0052,.0650)))-.0120f);d=smn(d,capd(m,v(.0150,.0100,.0815),v(.0460,.0185,.0650),.0047f),.003f);d=smn(d,capd(m,v(.0160,-.0040,.0780),v(.0450,.0030,.0655),.0038f),.003f);return d*.88f*S;}
 /* a face that is not a face: one smooth plate, a blade of a nose, no mouth */
 case MASKP:{float S=p->a;q=mul(q,1/S);V m=v(fabsf(q.x),q.y,q.z);float d=ele(sub(q,v(0,.022,-.012)),v(.0700,.0920,.0920));
   d=smn(d,ele(sub(q,v(0,-.040,.018)),v(.0520,.0760,.0620)),.030f);d=smn(d,ele(sub(q,v(0,-.0500,-.020)),v(.0440,.0560,.0480)),.024f);
   d=smn(d,capd(m,v(.0500,-.0540,.0040),v(.0125,-.1090,.0590),.0092f),.018f);d=smn(d,ele(sub(q,v(0,-.1105,.0610)),v(.0145,.0130,.0150)),.015f);
   d=smx(d,-ele(sub(m,v(.0720,-.0590,.0500)),v(.0230,.0380,.0380)),.024f);d=smx(d,-ele(sub(m,v(.0920,.0360,.0440)),v(.0220,.0340,.0360)),.022f);
   d=smn(d,capd(m,v(.0350,-.0150,.0745),v(.0590,.0010,.0330),.0072f),.020f);
   d=smn(d,capd(m,v(.0070,.0175,.0865),v(.0320,.0265,.0775),.0060f),.013f);d=smn(d,capd(m,v(.0320,.0265,.0775),v(.0530,.0330,.0530),.0036f),.018f);
   d=smn(d,capd(q,v(0,.0240,.0860),v(0,-.0160,.0870),.0050f),.014f);
   {V e=sub(m,v(.0325,.0050,.0890));float c=.951f,t=.309f;V k=v(e.x*c+e.y*t,-e.x*t+e.y*c,e.z);d=smx(d,-ele(k,v(.0235,.0084,.0220)),.0075f);}
   {V e=sub(m,v(.0060,-.0205,.0920));V k=v(e.x*.94f+e.y*.34f,-e.x*.34f+e.y*.94f,e.z);d=smx(d,-ele(k,v(.0021,.0068,.0080)),.0035f);}
   {float my=-.0610f+8.0f*q.x*q.x,r=sqrtf((q.x/.0368f)*(q.x/.0368f)+((q.y-my)/.0190f)*((q.y-my)/.0190f));float lip=fmaxf(fabsf(r-1.f)*.0170f-.0034f,.034f-q.z);d=smn(d,fmaxf(lip,d-.0034f),.011f);
    r=sqrtf((q.x/.0348f)*(q.x/.0348f)+((q.y-my)/.0160f)*((q.y-my)/.0160f));d=smx(d,-fmaxf((r-1.f)*.0150f,.034f-q.z),.0035f);}
   return d*.72f*S;}
 case JAWP:{float S=p->a;q=mul(q,1/S);float ax=fabsf(q.x);V m=v(ax,q.y,q.z);float z=q.z-.024f;float k=(sqrtf(q.x*q.x/(.043f*.043f)+z*z/(.060f*.060f))-1)*.043f;
   float y=fmaxf(fabsf(q.y+.130f)-.011f,0);float d=fmaxf(sqrtf(k*k+y*y)-.009f,-z);d=smn(d,ele(sub(q,v(0,-.136,.078)),v(.020,.013,.013)),.012f);d=smn(d,capd(m,v(.044,-.126,.022),v(.060,-.045,-.006),.0088f),.014f);
   {float k2=(sqrtf(q.x*q.x/(.035f*.035f)+z*z/(.052f*.052f))-1)*.035f;float y2=fmaxf(fabsf(q.y+.112f)-.007f,0);d=smn(d,fmaxf(sqrtf(k2*k2+y2*y2)-.0058f,.005f-z),.005f);}return d*S*.9f;}
 case CLOTH:{CL*c=&cs[(int)p->a];float fu=.5f,best=9,ss0=0,ex=0;for(int it=0;it<3;it++){float F=fu*(c->nc-1);int i=F;if(i>c->nc-2)i=c->nc-2;float t=F-i;V A=mix(c->l[i][0],c->l[i+1][0],t);float xl=0,xr=0;best=1e9;
    for(int j=1;j<c->nr;j++){V B=mix(c->l[i][j],c->l[i+1][j],t);float dy=B.y-A.y,dz=B.z-A.z,py=q.y-A.y,pz=q.z-A.z;float h=(py*dy+pz*dz)/(dy*dy+dz*dz+1e-9f);h=cl(h,0,1);float ey=py-dy*h,ez=pz-dz*h,D=ey*ey+ez*ez;if(D<best){best=D;ss0=(j-1+h)/(c->nr-1);xl=c->l[0][j-1].x+(c->l[0][j].x-c->l[0][j-1].x)*h;xr=c->l[c->nc-1][j-1].x+(c->l[c->nc-1][j].x-c->l[c->nc-1][j-1].x)*h;}A=B;}
    if(it<2){float n=(q.x-xl)/(xr-xl+1e-5f);fu=cl(n,0,1);}ex=fmaxf(fmaxf(xl-q.x,q.x-xr),0);
    if(it==0){float wv=c->w1*2*(sinf(fu*31+1.3f)*.6f+sinf(fu*17+ss0*3)*.5f);q.z-=.042f*wv*ss(0,.5f,ss0);}}
   cfu=fu;cfs=ss0;float d=sqrtf(best+ex*ex)-.0085f;float L=(1-ss0-rag(fu,c->rg))*c->L;return fmaxf(d,-L)*.62f;}
 }return 9;}
// relief that only bends the normal
static void fuv(const P*p,V q,float*u,float*w){float ax=fabsf(q.x)/p->a,ay=fabsf(q.y)/p->b,az=fabsf(q.z)/p->d;if(p->t==CLEAV){*u=q.x;*w=q.y;return;}if(ax>ay&&ax>az){*u=q.z;*w=q.y;}else if(ay>az){*u=q.x;*w=q.z;}else{*u=q.x;*w=q.y;}}
static float tie(float u,float w){float a=u/.125f,b=w/.15f;a=(a-floorf(a)-.5f)*.125f;b=(b-floorf(b)-.5f)*.15f;return sqrtf(a*a+b*b);}
static float scale(V q,float*k){float a=atan2f(q.x,q.z)*5.1f,b=q.y*24;int rw=(int)floorf(b);a+=(rw&1)*.5f;float fa=a-floorf(a)-.5f,fb=b-rw;*k=h3((int)floorf(a),rw,3);return fb-2.2f*fa*fa;}
static float relief(const P*p,V w){V q=itr(p->m,sub(w,p->c));float n=ns(q,55);switch(p->mat){
 case CHEST:{float ax=fabsf(q.x);float r=.0010f*n;if(q.z>0){r+=.006f*ss(.022f,.0f,ax);float a=atan2f(ax,q.y+.24f);if(q.y>-.05f)r+=.0026f*sinf(a*34)*ss(.05f,.10f,ax)*ss(.19f,.10f,fabsf(q.y));}else r+=.0022f*sinf(q.x*95)*ss(.2f,.1f,fabsf(q.y));return r;}
 case PAUL:{float a=atan2f(q.x,q.z);return .0032f*fabsf(sinf(a*5))*ss(.02f,.07f,q.y-p->e)+.0010f*n-.004f*(fabsf(q.y-p->e-.026f)<.005f);}
 case LEGP:{return .0045f*ss(.022f,0,fabsf(q.x))*(q.z>0)+.0012f*n;}
 case FOOTP:{return .0045f*fabsf(sinf(q.y*62))+.0008f*n;}
 case MAIL:{float a=atan2f(q.x,q.z)*sqrtf(q.x*q.x+q.z*q.z)*150,b=q.y*150;return .0042f*(sinf(a+(((int)floorf(b/3.1416f))&1)*1.57f)*sinf(b));}
 case HELM:{float ax=fabsf(q.x);float r=.0008f*n;if(q.z>.05f&&q.y<-.035f&&q.y>-.118f&&ax>.014f){float s=sinf(ax*210);r-=.004f*(s>0);}return r;}
 case LEATH:case GRIP:return p->mat==GRIP?.0026f*sinf(q.y*190+atan2f(q.x,q.z)):.0022f*n;
 case GMSK:if(p->t!=MASKP)return 0;{V k=mul(q,1/p->a);float ax=fabsf(k.x);float r=.0007f*ns(q,120)+.0010f*ns(q,52);if(k.z>.03f){r+=.0008f*sinf((k.y-.55f*ax)*300)*ss(.022f,.008f,fabsf(k.y+.028f))*ss(.012f,.022f,ax);r+=.0012f*sinf((k.y+.10f*ax)*330)*ss(.022f,.008f,fabsf(k.y-.062f))*ss(.060f,.030f,ax);}return r;}case GSKL:return .0016f*ns(q,70)+.0014f*ns(q,150);case GODF:return .0005f*ns(q,95)+.0008f*ns(q,40);case DEMF:{V k=mul(q,1/p->a);float ax=fabsf(k.x),h=.0013f*ns(q,95)+.0016f*ns(q,48)-.0020f*ss(.62f,.74f,ns(q,36));if(p->t==DEMP&&k.z>.02f){h-=.0022f*ss(.0028f,.0f,fabsf(fabsf(fmodf(k.y-.10f*ax+1.f,.0115f))-.0057f))*ss(.020f,.004f,ax)*(k.y>-.012f&&k.y<.030f);h-=.0018f*ss(.0022f,.0f,fabsf(fmodf(k.y+.5f*ax*ax*8+1.f,.0130f)-.0065f))*(k.y>.050f&&k.y<.092f);}return h;}case PLT:{float k=.0005f*n;if(p->t==ELL&&p->e>-5)k+=.0024f*ss(.0075f,.004f,q.y-p->e);return k;}case HRT:return .0050f*ss(.09f,.0f,fabsf(ns(q,30)*.7f+ns(q,64)*.3f-.5f))+.002f*ns(q,70);case DBONE:case GSK:return .0024f*ns(q,85)-.0036f*ss(.60f,.72f,ns(q,34));case BONE:case SKULL:return .0016f*ns(q,90)-.0030f*ss(.66f,.75f,ns(q,38));
 case SINEW:return .003f*sinf(atan2f(q.x,q.z)*4+q.y*30);
 case HORN:if(KIND_GOD){float t=cl((q.y/p->a)*p->g+p->f,0,1);float L=p->g>.01f?p->a/p->g:.05f;return .0010f*n+(L>.3f?.0021f:.0011f)*sinf(t*cl(L*230.f,10,118)+ns(q,30)*1.6f)*ss(.92f,.70f,t);}return .0028f*sinf(q.y*260)+.002f*n;
 case RUST:case RUSTB:return .0030f*ns(q,65)+.0020f*ns(q,24);
 case WOOD:{float s=q.x*17;s-=floorf(s);return -.004f*(s<.10f)+.0018f*ns(v(q.x*24,q.y*5,1),3);}
 case BLADEM:return -.004f*(fabsf(q.x)<p->a*.24f&&q.y<p->d*.72f);
 case CAPEM:case SHROUD:case TABM:return .0016f*ns(q,85)+.004f*ns(q,16);
 case STEEL:return .0011f*n;
 case CONC:{float u,t;fuv(p,q,&u,&t);float b=t/.105f;b-=floorf(b);float a=-.0024f*(b<.09f)+.0006f*ns(v(u*5,floorf(t/.105f)*3.1f,1),7)+.0007f*ns(q,60);a-=.007f*(tie(u,t)<.0125f)*(p->a>.07f||p->b>.07f);return a-.002f*ss(.76f,.84f,ns(q,34));}
 case SHLD:return .0010f*n-.004f*(fabsf(fabsf(q.x)-.012f)<.003f&&fabsf(q.y)<p->b*.8f);case FUNG:return .0030f*ns(q,30)+.006f*ns(q,9);case ROOTM:return .0105f*ns(v(atan2f(q.x,q.z)*4,q.y*16,1),1)+.0025f*ns(q,50);case BARK:if(KIND_WOOD){float a=atan2f(q.x,q.z),r=fabsf(ns(v(a*3.2f+ns(q,9)*1.2f,q.y*5,1),2)-.5f);return .016f*ss(.0f,.22f,r)+.010f*ns(v(a*9,q.y*14,2),1)+.004f*ns(q,45);}return .010f*ns(v(atan2f(q.x,q.z)*5,q.y*7,1),1)+.004f*ns(q,40);case EBONE:return .0022f*ns(q,60)-.004f*ss(.66f,.75f,ns(q,26));case CLEB:return .0030f*ns(q,30)+.0014f*n-.005f*(fabsf(q.x-.02f-.018f*sinf(q.y*11))<.008f);case BPL:{float r=.0012f*ns(q,34)+.0008f*n;float e=q.y-p->e;if(p->t==ELL&&p->e>-5){float a=atan2f(q.x,q.z);r+=.0052f*ss(.017f,.009f,e)-.0034f*ss(.006f,.0f,fabsf(e-.023f));float u=a*3.5f;u-=floorf(u);r+=.0040f*ss(.36f,.0f,fabsf(u-.5f))*ss(.026f,.048f,e);float rv=a*4.4f;rv-=floorf(rv);if(fabsf(e-.0095f)<.005f&&fabsf(rv-.5f)<.06f)r+=.0040f;}
   else if(p->t==ELL)r+=.0050f*ss(.014f,.0f,fabsf(q.x))+.0026f*sinf(q.y*62)*ss(.02f,.05f,fabsf(q.x));else if(p->t==CONE)r+=.0030f*ss(.55f,.8f,ns(v(atan2f(q.x,q.z)*2.4f,q.y*9,1),1.6f));return r;}
 case IRON:{float r=.0010f*ns(q,40);if(p->t==CYL)r+=.0035f*ss(p->d-.004f,p->d,fabsf(q.y));return r;}
 case FEAT:{float x=fabsf(q.x);return .0030f*ss(.004f,.0f,x)+.0018f*sinf((q.y-x*1.6f)*330);}
 case FLESH:if(KIND_GOD)return .0009f*n+.0030f*ss(.030f,.0f,fabsf(ns(w,9)-.5f))*ss(.50f,.62f,ns(add(w,v(4,1,2)),5));{float vn=fabsf(ns(q,11)-.5f),sc=fabsf(q.x*.8f+q.y*.6f-.03f+.012f*ns(q,20));return .0014f*sinf(atan2f(q.x,q.z)*14+ns(q,8)*5)+.0040f*ss(.040f,.0f,vn)*ss(.45f,.60f,ns(add(q,v(4,1,2)),6))+.0007f*n-.0040f*ss(.0045f,.0f,sc)*(p->a>.05f);}
 case GFACE:return .0006f*n-.0016f*ss(.010f,.0f,fabsf(fabsf(q.x)-.017f-.10f*(q.y-.05f)))*(q.y>.036f&&q.y<.085f&&q.z>.03f);case GORE:return .006f*ns(q,45);case CLOAK:return .0015f*ns(q,85)+.004f*ns(q,16);case BHAIR:{if(KIND_GOD)return .0022f*ns(v(q.x*230,q.y*9,q.z*230),1);float a=atan2f(q.x,q.z);return .0045f*ns(v(a*9+q.x*90,q.y*5,1),1.0f);}
 case CLEM:return q.x>p->a-.085f?.0010f*n:.003f*ns(q,45)-.004f*(fabsf(fabsf(q.x+.035f)-.05f)<.004f);
 case GIRD:return .0016f*n+.0014f*ns(q,24);case REBAR:return .0035f*(sinf(q.y*420+atan2f(q.x,q.z))>.2f);
 case BLK:case ELFK:case ELFC:return .0015f*ns(q,85)+.004f*ns(q,16);case HAIR:{float a=atan2f(q.x,q.z);return .0045f*ns(v(a*9+q.x*90,q.y*5,1),1.0f)*1.0f;}
 case ELS:{float k,h=scale(q,&k);return p->g==2?.0005f*n:.0040f*ss(-.4f,.9f,h);}case LEAG:{float a=atan2f(q.x,q.z);return .0022f*n+.0062f*(ns(v(a*1.6f,q.y*13+.9f*sinf(a*2),2),1.0f)-.5f)+.0022f*(fabsf(sinf(q.y*46+a*1.5f))<.12f);}
 }return 0;}
static const float K=.020f;static int cur[NPR],nc;static int REL=0;
static float map(V p,int*id){float d=9;int b=-1;for(int i=0;i<nc;i++){const P*q=&pr[cur[i]];V e=sub(p,q->bc);float bd=dot(e,e),lim=q->br+.05f+fmaxf(d,0);if(bd>lim*lim&&d<8)continue;
  float s=sd(q,p);if(REL&&s<.012f)s-=relief(q,p);if(b>=0&&q->grp>0&&pr[b].grp==q->grp){float k_=q->mat==FLESH?(q->g>0?q->g:.040f):q->mat==BHAIR||q->mat==HAIR?.010f:K;float h=fmaxf(k_-fabsf(s-d),0)/k_;float m=fminf(s,d)-h*h*k_*.25f;if(s<d)b=cur[i];d=m;}else if(s<d){d=s;b=cur[i];}}
 if(id)*id=b;return d;}
static V col;static int flag; // 1 matte 2 metal 3 emissive 4 satin
static void paint_(const P*p,V w,float edge,float ao);
static void paint(const P*p,V w,float edge,float ao){paint_(p,w,edge,ao);
 if(KIND_WOOD&&(flag!=3||p->mat==FLESH)){if(p->mat==FLESH&&flag==3)col=v(.10f,.10f,.10f);/* hide and wool of the beast folk: 11 black bull, 12 rust-grey goat, 13 dirty white */float n_=ns(w,24),b_=ns(add(w,v(3,1,2)),8),l=(col.x+col.y+col.z)/3;
  if(p->mat==FURR)col=mul(KIND==11?v(.140f,.100f,.078f):KIND==12?v(.215f,.150f,.105f):v(.270f,.245f,.205f),.30f+3.6f*l);
  else if(p->mat==FLESH){flag=6;col=mul(KIND==11?v(.185f,.120f,.098f):KIND==12?v(.215f,.155f,.122f):v(.200f,.155f,.135f),.40f+2.9f*l);if(b_>.60f)col=mix(col,v(.055f,.010f,.010f),.40f*ss(.60f,.74f,b_));}
  else if(p->mat==RUSTB||p->mat==SABRE)col=mix(col,v(.150f,.030f,.020f),.55f*ss(.50f,.66f,n_));}
 if(KIND_WILD&&flag!=3){float n_=ns(w,24),b_=ns(add(w,v(3,1,2)),8),c_=ns(add(w,v(5,2,7)),46),l=(col.x+col.y+col.z)/3;int m=p->mat;
  if(m==ELS||m==ELG||m==SHLD){col=mix(col,mul(v(.120f,.098f,.060f),.4f+4.2f*l),.72f);if(b_>.46f){flag=1;col=mix(col,mul(v(.060f,.098f,.040f),.55f+1.1f*c_),ss(.46f,.60f,b_));}}
  else if(m==LEAG||m==GLOVE){col=mix(col,mul(v(.075f,.070f,.046f),.5f+n_),.62f);if(b_>.56f)col=mix(col,mul(v(.050f,.088f,.036f),.6f+c_),.8f*ss(.56f,.68f,b_));}
  else if(m==HAIR)col=mix(col,mul(v(.105f,.125f,.066f),.6f+.8f*n_),.74f);
  else if(m==SKIN||m==FACE)col=mix(col,mul(v(.27f,.31f,.235f),1.4f*l+.35f),.55f);
  else if(m==SABRE)col=mix(col,mul(v(.16f,.13f,.09f),.5f+n_),.45f*ss(.42f,.62f,b_));}
if(!KIND_GOD&&KIND_CULT&&flag!=3){float l=(col.x+col.y+col.z)/3,n_=ns(w,24),b_=ns(add(w,v(3,1,2)),7);if(p->mat==ELS||p->mat==LEAG||p->mat==GLOVE){flag=1;col=mul(v(.050f,.0085f,.0090f),.35f+1.9f*l*(.6f+.8f*n_));if(b_>.55f)col=mix(col,v(.020,.008,.008),.8f*ss(.55f,.7f,b_));}else if(p->mat==ELFK){flag=1;col=mul(v(.036f,.0065f,.0072f),.45f+.9f*n_);if(edge>0)col=mix(col,v(.085,.018,.018),edge*.5f);col=mix(col,v(.012,.006,.006),.75f*ss(.60f,.2f,ao));}else if(p->mat==ELG)col=mul(v(.15f,.10f,.06f),.5f+.8f*n_);else if(p->mat==SKIN)col=mix(mul(col,.55f),v(.09,.006,.007),.6f*ss(.45f,.65f,b_));}if(KIND_GOD&&flag!=3){if(p->mat==BPL||p->mat==PLT||p->mat==IRON||p->mat==FEAT)col=mul(col,.34f);else if(p->mat==CLOAK)col=mul(col,.3f);else if(p->mat==SKULL||p->mat==BONE)col=mul(col,.36f);else if(p->mat==GRIP)col=mul(col,.6f);else if(p->mat==CLEB){V q=itr(p->m,sub(w,p->c));float ex=q.x-(p->a-.080f);col=mul(col,ex>.056f?.85f:ex>0?.40f:.26f);}}}
static void paint_(const P*p,V w,float edge,float ao){V q=itr(p->m,sub(w,p->c));float n=ns(add(q,v(3,7,p->mat)),30),n2=ns(q,80),big=ns(add(q,v(9,1,4)),10),st=ns(v(q.x*3,q.y*.5f,q.z*3),40);
 V gold=v(.56,.38,.16);flag=2;
 #define C(a,b,c) col=v(a,b,c)
 #define SC(k) col=mul(col,k)
 #define MX(a,b,c,t) col=mix(col,v(a,b,c),t)
 float grime=ss(.62f,.15f,ao);int plate=0;
 switch(p->mat){
 case STEEL:case CHEST:case PAUL:case HELM:case LEGP:case FOOTP:plate=1;C(.285,.295,.33);
  if(p->mat==PAUL){float y=q.y-p->e;if(y<.022f){col=gold;}float a=atan2f(q.x,q.z)*10/3.14159f;a-=floorf(a);if(y>.011f&&y<.024f&&fabsf(a-.5f)<.12f)C(.85,.66,.34);}
  if(p->mat==CHEST&&q.z>0){float ax=fabsf(q.x),ar=fabsf(q.y-.095f+ax*.55f);if(ar<.0075f&&ax<.18f)col=gold;float d=sqrtf(q.x*q.x+(q.y-.03f)*(q.y-.03f));if(fabsf(d-.040f)<.006f||(d<.040f&&(fabsf(q.x)<.0055f||fabsf(q.y-.03f)<.0055f)))col=gold;}
  if(p->mat==CHEST&&q.z<0&&fabsf(q.x)<.006f)SC(.4f);
  if(p->mat==HELM){if(slitf(q)<.004f){float ax=fabsf(q.x);if(q.z<.062f){float k=ss(.036f,.0f,fabsf(ax-.036f));if(k>.10f){col=mix(v(.75,.12,.02),v(1,.80,.36),k);flag=3;return;}}C(.03,.02,.02);flag=1;return;}
    float ax=fabsf(q.x);if(q.z>.05f&&q.y<-.035f&&q.y>-.118f&&ax>.014f&&sinf(ax*210)>.25f)SC(.22f);if(ax<.0085f&&q.y>.05f)col=gold;}
  if((p->t==CYL||p->t==ELL)&&p->g==1){float y=p->t==CYL?q.y+p->d:q.y-p->e;if(y<.013f)col=gold;}
  break;
 case MAIL:{plate=2;C(.23,.23,.25);float a=atan2f(q.x,q.z)*sqrtf(q.x*q.x+q.z*q.z)*150,b=q.y*150;SC(.62f+.6f*(sinf(a+(((int)floorf(b/3.1416f))&1)*1.57f)*sinf(b)>-.1f));break;}
 case GOLD:plate=3;col=gold;break;
 case CAPEM:case TABM:case SHROUD:{flag=1;CL*c=&cs[(int)p->a];sd(p,w);float t=cfs,u=cfu;if(p->mat==SHROUD){C(.21,.215,.185);if(big>.5f)MX(.13,.10,.08,.6f);}else{C(.34,.040,.048);MX(.20,.022,.034,big);}
   SC(.80f+.36f*n2);if(p->mat!=SHROUD){float e=fminf(u,1-u)*c->w1*2;if(e>.016f&&e<.034f&&n>.22f)C(.46,.32,.14);if(p->mat==TABM&&t>.30f&&t<.66f){float x=(u-.5f)*2*c->w1*1.1f,y=(t-.47f)*c->L;float d=sqrtf(x*x+y*y);if(fabsf(d-.046f)<.007f||(fabsf(x)<.006f&&fabsf(y)<.10f))C(.52,.37,.17);}}
   float dirt=ss(.45f,1.0f,t+.35f*(big-.5f));MX(.115,.080,.065,dirt*.80f);return;}
 case FUR:flag=1;C(.17,.135,.115);SC(.55f+.95f*ns(v(q.x*60,q.y*34,q.z*60),1));MX(.36,.32,.29,.45f*ss(.55f,.85f,n));return;
 case LEATH:flag=4;C(.205,.120,.072);SC(.70f+.55f*n);if(edge>0)MX(.42,.28,.18,edge*.7f);if(grime>0)SC(1-.4f*grime);return;
 case GRIP:flag=4;C(.15,.085,.055);SC(.7f+.6f*(sinf(q.y*190+atan2f(q.x,q.z))>0));return;
 case BONE:flag=4;C(.66,.585,.435);SC(.74f+.40f*n);if(big>.48f)MX(.30,.215,.125,.62f*ss(.48f,.7f,big));MX(.17,.105,.060,grime*.85f);if(ns(q,38)>.68f)SC(.62f);if(edge>0)MX(.88,.82,.67,cl(edge,0,.55));return;
 case SKULL:{flag=4;V k=mul(q,1/p->a);float ax=fabsf(k.x);C(.310,.275,.215);SC(.70f+.42f*n);if(big>.45f)MX(.150,.115,.080,.55f*ss(.5f,.72f,big));MX(.15,.090,.055,grime*.92f);
   V m=sub(v(ax,k.y,k.z),v(.0315,-.013,.082));float so=len(v(m.x/.0215f,m.y/.0185f,m.z/.034f));if(p->t==SKULLP&&so<1.10f&&k.z<.071f){float r=sqrtf(m.x*m.x+m.y*m.y);if(r<0){flag=3;return;}C(.030,.022,.022);flag=1;return;}
   float ty=p->t==SKULLP?k.y+.090f:k.y+.112f;if(fabsf(ty)<.0125f&&k.z>.034f){float a=atan2f(k.x,k.z-.028f)*7.5f;a-=floorf(a);C(.50,.43,.31);if(a<.24f)C(.10,.07,.05);SC(.8f+.3f*n);}
   float cr=fabsf(k.x-.022f-.02f*ns(k,60)+(k.y-.06f)*.4f);if(p->t==SKULLP&&cr<.0035f&&k.y>.02f)C(.12,.08,.05);if(edge>0)MX(.54,.49,.40,cl(edge,0,.45));MX(.085,.060,.045,.8f*ss(.56f,.70f,ns(add(q,v(2,5,1)),17)));return;}
 case SINEW:flag=4;C(.24,.090,.065);SC(.7f+.6f*n);return;
 case HORN:if(KIND_GOD){flag=4;float t=cl((q.y/p->a)*p->g+p->f,0,1),L=p->g>.01f?p->a/p->g:.05f,rg=sinf(t*cl(L*230.f,10,118)+n*1.6f);C(.050,.043,.043);SC(.62f+.55f*n);MX(.105,.092,.082,.75f*ss(.10f,.55f,t));if(rg<-.25f)SC(.52f);if(ns(q,60)>.68f)SC(.55f);MX(.046,.0040,.0045,.94f*ss(.66f,.86f,t+.10f*(n-.5f)));if(edge>0)MX(.20,.17,.15,edge*.35f);MX(.012,.008,.008,grime*.85f);return;}
 {flag=4;float t=cl((q.y/p->a)*p->g+p->f,0,1);C(.052,.046,.048);SC(.62f+.7f*n);float s=sinf(q.y*260);if(s<-.3f&&!KIND_GOD)SC(.55f);MX(.40,.355,.29,.85f*t*t*t);if(edge>0)MX(.44,.39,.33,edge*.40f);return;}
 case BLADEM:{C(.55,.57,.62);SC(.80f+.30f*st);float ax=fabsf(q.x),W=p->a*(1-.22f*cl(q.y/p->d,0,1));if(ax>W*.72f){C(.86,.88,.93);if(n2>.76f)SC(.5f);}if(ax<W*.26f&&q.y<p->d*.73f){C(.10,.085,.09);float s=q.y*9.5f,k=s-floorf(s);int g=(int)floorf(s);float m1=fabsf(q.x-(k-.35f)*.030f*(g&1?1:-1));if(q.y>.05f&&k<.72f&&(ax<.0045f||m1<.0045f||(h1(g)>.5f&&fabsf(k-.36f)<.06f))){C(1.0,.44,.10);flag=3;return;}}if(big>.66f&&ax<W*.7f)MX(.20,.10,.08,.5f);return;}
 case RUSTB:{C(.36,.35,.34);float r=ss(.40f,.60f,ns(q,20)*.6f+n*.4f);MX(.27,.135,.070,r*.9f);if(fabsf(q.x)>p->a*.72f)MX(.62,.60,.57,.6f*(1-r));if(r>.5f)flag=4;SC(.8f+.35f*n2);return;}
 case RUST:{C(.29,.275,.27);float r=ss(.36f,.62f,big*.5f+n*.5f);MX(.255,.125,.066,r*.88f);if(r>.55f)flag=4;SC(.78f+.4f*n2);if(edge>0)MX(.62,.57,.53,cl(edge,0,.55));SC(1-.45f*grime);return;}
 case WOOD:{flag=1;C(.27,.175,.108);float s=q.x*17,k=s-floorf(s);SC(.65f+.6f*ns(v(q.x*24,q.y*4,floorf(s)),3));if(k<.10f)C(.05,.035,.03);float r=sqrtf(q.x*q.x+q.y*q.y);
   if(r>.216f||(r<.118f&&r>.100f)||(fabsf(q.y)<.012f&&r>.1f)){flag=2;C(.33,.31,.30);if(n>.5f)MX(.26,.13,.07,.8f);float a=atan2f(q.x,q.y)*8/3.14159f;a-=floorf(a);if(r>.216f&&fabsf(a-.5f)<.10f)C(.6,.57,.53);}
   else if(q.z>0){float a=atan2f(q.x,q.y);if(fabsf(sinf(a*2))<.20f&&r>.12f)MX(.36,.10,.08,.75f);}if(fabsf(q.x*.8f+q.y*.6f-.05f)<.004f&&q.z>0)C(.42,.30,.19);return;}
 case CONC:{flag=1;float u,t;fuv(p,q,&u,&t);float pk=h1((int)floorf(t/.105f)+(int)(p->a*900)+(int)(p->d*700));C(.50,.495,.475);SC(.86f+.13f*pk+.10f*n);float b=t/.105f;b-=floorf(b);if(b<.09f)SC(.80f);
   float stn=ns(v(u*34,t*2.6f,p->a*50),1);MX(.115,.108,.100,.62f*ss(.56f,.88f,stn)*(.4f+.6f*big));if(ns(v(u*46+9,t*3.1f,p->b*40),1)>.80f)MX(.27,.125,.055,.62f);float th=tie(u,t);if((p->a>.07f||p->b>.07f)&&th<.0125f)SC(.28f);else if((p->a>.07f||p->b>.07f)&&th<.017f)SC(1.18f);
   if(ns(q,34)>.79f)SC(.66f);if(edge>0)MX(.66,.645,.61,cl(edge,0,.60));MX(.085,.078,.075,grime*.80f);if(w.y<.40f)MX(.20,.165,.14,ss(.40f,.02f,w.y)*.5f);return;}
 case GIRD:{C(.125,.125,.135);SC(.8f+.4f*n);if(big>.52f)MX(.20,.095,.045,.7f*ss(.52f,.7f,big));if(edge>0)MX(.62,.62,.64,cl(edge,0,.55));MX(.04,.035,.035,grime*.8f);return;}
 case REBAR:flag=4;C(.27,.125,.060);SC(.6f+.8f*n);if(sinf(q.y*420+atan2f(q.x,q.z))>.2f)SC(1.4f);return;
 case SHLD:{flag=2;C(.205,.200,.190);SC(.65f+.6f*n);if(big>.5f)MX(.13,.070,.045,.7f*ss(.5f,.66f,big));if(st>.76f)SC(1.5f);float ex=q.x/p->a,ey=q.y/p->b,e=sqrtf(ex*ex+ey*ey);if(e>.90f){C(.30,.21,.095);}else if(q.z>0){float ax=fabsf(q.x);if(ax<.008f)C(.33,.235,.10);else{float yy=(q.y+.6f)*9;int rw=(int)floorf(yy);float ly=(yy-rw-.5f)/9,lx=ax-.075f-fabsf(ly)*.2f;float u=lx*.8f+(ly-ax*.35f)*.6f,w_=(ly-ax*.35f)*.8f-lx*.6f;if(fabsf(q.y)<p->b*.70f&&u*u/(.050f*.050f)+w_*w_/(.017f*.017f)<1)C(.035,.036,.042);}}if(n>.72f&&big>.5f)SC(.6f);if(edge>0)MX(.62,.61,.60,edge*.7f);MX(.10,.09,.08,grime*.8f);return;}
 case CRYS:C(.45,.75,1.);if(n>.5f)C(.80,.95,1.);flag=3;return;
 case FURR:flag=1;C(.245,.180,.125);SC(.50f+1.0f*ns(v(q.x*42,q.y*19,q.z*42),1));MX(.44,.37,.28,.55f*ss(.55f,.85f,n));MX(.10,.075,.055,.5f*ss(.45f,.7f,big));MX(.05,.035,.03,grime*.7f);return;
 case BARK:{if(KIND_WOOD){flag=1;float a=atan2f(q.x,q.z),r=fabsf(ns(v(a*3.2f+ns(q,9)*1.2f,q.y*5,1),2)-.5f),f=ns(v(a*9,q.y*14,2),1);C(.118,.092,.072);SC(.40f+1.05f*f);if(r<.09f)C(.020,.015,.014);else if(r<.15f)SC(.6f);if(big>.60f)MX(.075,.105,.048,.7f*ss(.60f,.74f,big));if(st>.80f&&r>.2f)MX(.21,.18,.145,.5f);if(edge>0)MX(.27,.225,.175,edge*.55f);MX(.020,.015,.014,grime*.9f);return;}flag=1;C(.185,.140,.100);float b=ns(v(atan2f(q.x,q.z)*5,q.y*7,1),1);SC(.55f+.9f*b);if(big>.52f)MX(.13,.21,.085,.75f*ss(.52f,.66f,big));if(edge>0)MX(.40,.33,.25,edge*.5f);MX(.045,.035,.03,grime*.8f);return;}
 case GLOWG:flag=3;C(.30,1.,.52);if(n>.55f)C(.70,1.,.72);return;
 case ROOTM:{flag=1;C(.120,.092,.074);float b=ns(v(atan2f(q.x,q.z)*4,q.y*16,1),1);SC(.45f+1.0f*b);if(big>.55f)MX(.10,.135,.065,.55f*ss(.55f,.70f,big));if(edge>0)MX(.29,.235,.185,edge*.6f);MX(.022,.016,.014,grime*.9f);return;}
 case FUNG:{flag=4;float h=q.y/fmaxf(p->b,.01f);if(h>-.05f){C(.086,.040,.050);SC(.60f+.7f*n);if(big>.5f)MX(.045,.026,.038,.8f*ss(.5f,.66f,big));if(ns(q,24)>.70f)MX(.34,.33,.24,.85f);if(h<.10f)MX(.16,.135,.095,.8f);}else{float a=atan2f(q.x,q.z);C(.175,.150,.110);SC(.45f+.7f*(sinf(a*64)>-.1f));MX(.20,.62,.36,.30f);}MX(.05,.035,.035,grime*.6f);return;}
 case EBONE:{flag=4;C(.70,.635,.50);SC(.78f+.35f*n);if(big>.5f)MX(.30,.22,.14,.55f*ss(.5f,.72f,big));MX(.13,.085,.055,grime*.92f);if(p->g==7&&q.y>0){float d1=len(v((fabsf(q.x)-.058f)/.026f,(q.y-p->a*.12f)/.034f,0));if(d1<.42f){if(KIND_CULT)C(.05,.006,.006);else{C(.80,1.,.35);flag=3;}return;}if(d1<1.25f){C(.05,.04,.03);return;}}if(edge>0)MX(.92,.87,.74,edge*.5f);return;}
 case BPL:{flag=5;C(.070,.068,.078);SC(.70f+.55f*n);float rg=ns(v(q.x*2.2f,q.y*.55f,q.z*2.2f),16);if(rg>.60f)MX(.135,.128,.140,.55f*ss(.60f,.75f,rg));if(big>.62f)MX(.040,.036,.040,.62f*ss(.62f,.76f,big));if(st>.80f)MX(.24,.235,.25,.55f);
   if(p->t==ELL&&p->e>-5){float e=q.y-p->e,a=atan2f(q.x,q.z);if(e<.015f){if(KIND_GOD)C(.115,.100,.098);else C(.235,.205,.180);SC(.70f+.6f*n);float rv=a*4.4f;rv-=floorf(rv);if(fabsf(e-.0095f)<.005f&&fabsf(rv-.5f)<.06f)C(.44,.37,.27);}else if(e<.027f)SC(.35f);else{float u=a*3.5f;u-=floorf(u);if(fabsf(u-.5f)<.07f)MX(.21,.20,.215,.7f);if(fabsf(u-.5f)>.40f)SC(.50f);}}
   if(edge>0)MX(.62,.585,.57,cl(edge*1.1f,0,.75));MX(.020,.014,.015,grime*.92f);return;}
 case IRON:{flag=5;if(p->t==BLADE){C(.046,.042,.048);SC(.7f+.6f*n);if(fabsf(q.x)>p->a*.55f&&n>.45f)MX(.26,.24,.25,.7f);if(edge>0)MX(.30,.28,.29,cl(edge,0,.35));return;}C(.120,.104,.096);SC(.65f+.7f*n);if(big>.5f)MX(.20,.085,.045,.6f*ss(.5f,.7f,big));if(edge>0)MX(.44,.39,.34,cl(edge,0,.55));MX(.02,.014,.012,grime*.9f);return;}
 case FEAT:{flag=4;float x=fabsf(q.x),b=sinf((q.y-x*1.6f)*330);C(.052,.047,.056);SC(.62f+.55f*n+.35f*(b>0));if(x<.0038f)C(.17,.155,.155);MX(.115,.10,.155,.45f*ss(.3f,.9f,q.y/p->b+.2f*big));MX(.014,.010,.012,grime*.7f);return;}
 case FLESH:if(KIND_GOD){flag=7;C(.150,.148,.152);SC(.84f+.26f*n);MX(.088,.086,.092,.60f*ss(.46f,.76f,big));MX(.016,.010,.012,grime*.92f);if(edge>0)MX(.27,.265,.265,edge*.45f);SC(1-.42f*ss(1.02f,.62f,w.y));{float yy=w.y+.20f*(ns(v(w.x*30,w.y*2.2f,w.z*30),1)-.5f)+.10f*(ns(w,14)-.5f),b=ss(.42f,.20f,yy),b2=ss(.24f,.05f,yy);MX(.088,.0055,.0065,b*.92f);MX(.050,.0030,.0040,b2*.55f*ss(.35f,.7f,n));}return;}{flag=6;C(.150,.141,.142);SC(.72f+.42f*n);MX(.060,.055,.062,.85f*ss(.42f,.70f,big));float vn=fabsf(ns(q,11)-.5f);if(!KIND_GOD&&vn<.034f)MX(.030,.024,.034,.90f*ss(.034f,.010f,vn)*ss(.34f,.55f,ns(add(q,v(4,1,2)),6)));{V hc=sub(w,v(-.010f,1.325f,.116f));float hd_=len(hc),hv=fabsf(ns(w,12)*.7f+ns(w,27)*.3f-.5f),rr=.19f+.18f*ns(add(w,v(3,1,7)),7);if(w.z>.0f&&fabsf(w.x)<.28f&&hd_<rr&&hv<.0075f*(1-.45f*hd_/rr)){C(.92,.075,.020);SC(1-.62f*hd_/rr);flag=3;return;}if(w.z>.0f&&hd_<rr&&hv<.034f)MX(.030,.018,.020,.85f);}float sc=fabsf(q.x*.8f+q.y*.6f-.03f+.012f*ns(q,20));if(!KIND_GOD&&sc<.0055f&&p->a>.05f)MX(.040,.030,.034,.85f);if(edge>0)MX(.46,.385,.37,edge*.45f);MX(.040,.024,.026,grime*.92f);return;}
 case DBONE:{flag=4;C(.335,.300,.245);SC(.66f+.55f*n);if(big>.42f)MX(.110,.090,.075,.80f*ss(.42f,.66f,big));if(st>.74f)SC(.62f);if(ns(q,38)>.70f)SC(.45f);if(edge>0)MX(.66,.61,.52,cl(edge,0,.60));MX(.030,.024,.022,grime*.95f);return;}
 case GSK:{flag=4;V k=mul(q,1/p->a);float ax=fabsf(k.x);C(.250,.228,.200);SC(.66f+.50f*n);if(big>.45f)MX(.120,.100,.088,.75f*ss(.45f,.68f,big));MX(.045,.038,.040,.92f*ss(.018f,.090f,k.y+.035f*(big-.5f)));MX(.040,.032,.032,.75f*ss(.050f,.080f,ax));
   if(p->t==SKULLP){V m=sub(v(ax,k.y,k.z),v(.0315,-.013,.082));float so=len(v(m.x/.0215f,m.y/.0185f,m.z/.034f));if(so<1.12f&&k.z<.076f){C(.010,.007,.008);flag=1;return;}if(so<2.1f)MX(.022,.016,.018,.94f*ss(2.1f,1.1f,so));if(fabsf(ax-.034f-.006f*sinf(k.y*70))<.0075f*(1.15f+k.y*6)&&k.y<-.02f)MX(.016,.012,.013,.92f);if(ax<.016f&&k.y<-.026f&&k.y>-.070f&&k.z>.06f)C(.014,.010,.010);
     float c1=fabsf(k.x-.012f-.030f*ns(k,34)+(k.y-.05f)*.35f);if(c1<.0024f&&k.y>-.004f)C(.018,.012,.012);float c2=fabsf(ax-.040f-.020f*ns(v(k.x*3,k.y,k.z),40)+.10f*k.y);if(c2<.0020f&&k.y<.0f&&k.y>-.075f)C(.022,.014,.014);}
   MX(.022,.016,.016,grime*.95f);if(edge>0)MX(.52,.48,.42,cl(edge,0,.50));return;}
 /* the face of the adversary: living skin, burnt dark, with fire kept behind it */
 case DEMF:{flag=6;V k=mul(q,1/p->a);float ax=fabsf(k.x),y=k.y;C(.098,.062,.060);SC(.55f+.70f*n);if(big>.36f)MX(.040,.031,.035,.85f*ss(.38f,.64f,big));if(ns(q,62)>.70f)SC(.62f);{float vn=fabsf(ns(q,13)-.5f);if(vn<.030f)MX(.030,.018,.026,.85f*ss(.030f,.010f,vn));}
   if(p->t==DEMP){MX(.040,.024,.028,.88f*ss(.045f,.095f,y));MX(.036,.020,.024,.80f*ss(.050f,.078f,ax));
     if(k.z>.01f){float d=len(sub(v(ax,y,k.z),v(.0310,.0030,.0650)));V e=v(ax-.0310f,y-.0035f,0);float u=e.x*.906f+e.y*.423f,w_=-e.x*.423f+e.y*.906f;
       if(d<.0132f&&k.z>.066f){if(fabsf(u)<.0150f&&fabsf(w_)<.0062f){C(1.,.34,.05);if(fabsf(u)<.0050f)C(1.,.74,.22);if(fabsf(u)<.0013f){C(.03,.0,.0);flag=4;return;}flag=3;return;}C(.020,.010,.012);flag=4;return;}
       float es=u*u/(.030f*.030f)+w_*w_/(.0170f*.0170f);if(es<1.5f)MX(.018,.010,.014,.94f*ss(1.5f,.6f,es));
       {float my=y+.058f;float ms=ax*ax/(.036f*.036f)+my*my/(.0125f*.0125f);if(ms<1.f&&k.z<.0835f){C(.55,.050,.012);SC(.35f+.5f*n);if(k.z<.070f)flag=3;else{C(.040,.008,.010);flag=4;}return;}if(ms<2.2f)MX(.050,.016,.020,.85f);}
       float cr=fabsf(ns(q,17)*.7f+ns(q,41)*.3f-.5f);float er=len(v((ax-.034f)*.8f,y-.002f,0));if(cr<.022f)MX(.022,.012,.014,.80f);if(y>.012f&&y<.060f&&ax<.012f)MX(.120,.034,.030,.35f);if(er<.036f)MX(.085,.018,.020,.50f);}}
   MX(.020,.010,.013,grime*.92f);if(edge>0)MX(.27,.185,.175,edge*.55f);return;}
 case GMSK:if(p->t==CONE){flag=p->g==5?9:4;float t=cl(q.y/p->a,0,1);C(.46,.425,.360);SC(.86f+.20f*n);MX(.30,.21,.13,.42f*ss(.55f,.10f,t));MX(.130,.020,.018,.75f*ss(.16f,.0f,t));MX(.10,.03,.02,grime*.35f);return;}{flag=8;C(.152,.149,.152);SC(.90f+.16f*n);MX(.100,.096,.102,.45f*ss(.46f,.76f,big));MX(.040,.028,.030,grime*.62f);if(edge>0)MX(.27,.265,.265,edge*.45f);return;}
 case GSKL:{flag=8;C(.120,.0085,.0070);SC(.55f+.75f*n);if(big>.42f)MX(.034,.0045,.005,.85f*ss(.42f,.68f,big));if(ns(q,48)>.66f)SC(.45f);MX(.030,.003,.004,grime*.92f);if(edge>0)MX(.40,.060,.030,edge*.65f);return;}
 case GODF:{flag=7;C(.074,.064,.066);SC(.86f+.24f*n);if(big>.50f)MX(.040,.034,.038,.55f*ss(.50f,.74f,big));MX(.016,.010,.012,grime*.90f);if(edge>0)MX(.21,.18,.18,edge*.45f);return;}
 /* forged plate: blackened, scratched, bright only where it was struck */
 case PLT:{flag=5;C(.082,.080,.090);SC(.80f+.30f*n);if(st>.78f)MX(.21,.205,.22,.55f);if(big>.60f)MX(.050,.042,.042,.6f*ss(.60f,.74f,big));if(p->t==ELL&&p->e>-5&&q.y-p->e<.0065f)C(.26,.245,.24);if(edge>0)MX(.56,.54,.54,cl(edge*1.1f,0,.72));MX(.016,.013,.015,grime*.92f);return;}
 case HRT:{flag=4;C(.120,.012,.014);SC(.6f+.8f*n);float vn=fabsf(ns(q,30)*.7f+ns(q,64)*.3f-.5f);if(vn<.030f){C(1.,.13,.035);SC(1-vn*16);flag=3;}else if(vn<.07f)MX(.30,.02,.015,.8f);return;}
 case GFACE:{flag=6;C(.335,.312,.312);SC(.88f+.12f*n);MX(.30,.155,.155,grime*.85f);float ax=fabsf(q.x),y=q.y;if(q.z>.01f){float d=len(sub(v(ax,y,q.z),v(.0292,.0040,.0640)));if(d<.0130f&&q.z>.070f){float ir=len(v(ax-.0292f,y-.0040f,0));if(ir<.0078f){C(1.,.30,.06);if(ir<.0036f)C(1.,.80,.36);flag=3;}else{C(.12,.03,.03);flag=4;}return;}
    float ex=(ax-.031f)/.026f,ey=(y-.004f)/.0170f,e=ex*ex+ey*ey;if(e<1.4f)MX(.075,.038,.042,ss(1.4f,.55f,e)*.86f);if(y>-.030f&&ns(v(q.x*52,y*5+3,1),1)>.60f+.22f*ss(.09f,-.02f,y))MX(.21,.012,.014,.88f);
    float tr_=fabsf(ax-.031f-.004f*sinf(y*90)+.05f*y);if(tr_<.0042f&&y<.0f&&y>-.088f+.6f*ax*(q.x>0))MX(.055,.020,.026,.90f);if(tr_<.0100f&&tr_>.0042f&&y<-.005f&&y>-.045f&&n>.55f)MX(.16,.07,.075,.6f);
    if(ax<.0285f&&fabsf(y+.0545f-.10f*ax)<.0096f){float tt=q.x*150,tk=tt-floorf(tt);C(.47,.40,.28);SC(.75f+.4f*n);if(tk<.20f||fabsf(y+.0545f-.10f*ax)<.0016f)C(.030,.010,.010);if(n>.60f)MX(.24,.018,.018,.8f);return;}if(ax<.036f&&fabsf(y+.0545f)<.0150f)MX(.20,.040,.042,.8f);if(ax<.014f&&y<-.064f&&n2>.30f)MX(.22,.012,.014,.9f);
    if(y>.036f&&y<.085f&&fabsf(ax-.017f-.10f*(y-.05f))<.0030f)C(.20,.09,.10);float sc=fabsf(q.x-.040f+(y+.01f)*.55f);if(q.x>.02f&&sc<.0030f&&y>-.055f&&y<.045f)MX(.42,.18,.17,.8f);}
    if(edge>0)MX(.62,.59,.585,edge*.35f);return;}
 case BHAIR:{if(KIND_GOD){flag=10;C(.0150,.0132,.0146);MX(.004,.003,.003,grime*.7f);return;}flag=4;C(.058,.050,.057);SC(.6f+.9f*ns(v(atan2f(q.x,q.z)*9+q.x*90,q.y*5,1),1));if(p->t==CLOTH){sd(p,w);SC(.6f+.8f*ns(v(cfu*30,cfs*3,2),1));}if(edge>0)MX(.16,.15,.17,edge*.6f);return;}
 case FURB:flag=1;C(.075,.066,.070);SC(.45f+1.1f*ns(v(q.x*60,q.y*34,q.z*60),1));MX(.19,.175,.18,.45f*ss(.55f,.85f,n));return;
 case CLOAK:{flag=1;sd(p,w);float t=cfs,u=cfu;C(.062,.052,.060);MX(.115,.030,.036,big*.75f);SC(.78f+.45f*n2);float e=fminf(u,1-u);if(e<.03f)C(.12,.10,.095);MX(.17,.135,.12,.55f*ss(.6f,1.05f,t+.35f*(big-.5f)));return;}
 case CLEB:{flag=5;C(.105,.100,.112);SC(.62f+.65f*n);if(big>.56f)MX(.060,.052,.054,.65f*ss(.56f,.7f,big));if(st>.74f)MX(.27,.265,.28,.5f);float ex=q.x-(p->a-.080f);if(ex>0){flag=2;C(.31,.305,.33);SC(.66f+.55f*ns(v(q.x*3,q.y*46,q.z),2));if(ex>.030f)MX(.62,.61,.64,.85f);float bl=ns(v(q.x*9,q.y*7,1),2.2f);MX(.085,.078,.082,.85f*ss(.54f,.66f,bl));if(edge>0)MX(.86,.85,.88,cl(edge,0,.7));return;}if(fabsf(ex)<.010f)SC(.40f);
   float vv=fabsf(q.x-.02f-.018f*sinf(q.y*11));if(vv<.0065f&&q.y>.04f&&q.y<p->d*.84f){C(1.,.13,.04);if(vv<.0025f)C(1.,.45,.16);flag=3;return;}if(vv<.018f)MX(.022,.018,.020,.9f);
   {float yy=q.y*13;int g=(int)floorf(yy);float k=yy-g-.5f,x=q.x+.068f;if(q.y>.05f&&q.y<p->d*.8f&&fabsf(k)<.36f&&fabsf(x)<.018f&&(fabsf(x-(k*.03f)*(g&1?1:-1))<.0036f||(h1(g)>.5f&&fabsf(k-.1f)<.05f)||(h1(g+9)>.6f&&fabsf(x+.012f)<.0032f)))C(.020,.016,.018);}
   if(edge>0)MX(.62,.60,.62,cl(edge,0,.65));MX(.02,.014,.014,grime*.7f);return;}
 case GORE:{flag=4;C(.46,.030,.032);SC(.62f+.75f*n);if(ns(q,60)>.62f)C(.70,.20,.17);if(ns(q,22)>.68f)C(.16,.010,.014);return;}
 case RED:C(1.,.11,.03);if(n>.45f)C(1.,.42,.16);flag=3;return;
 case CLEM:{if(q.x>p->a-.085f){C(.46,.47,.49);SC(.72f+.5f*ns(v(q.x*3,q.y*46,q.z),2));if(q.x>p->a-.022f)C(.90,.91,.93);if(n>.72f&&big>.5f)MX(.24,.07,.04,.7f);return;}flag=1;C(.44,.435,.42);SC(.84f+.2f*n);if(q.x<p->a-.080f&&q.x>p->a-.100f){flag=2;C(.16,.15,.15);}if(tie(q.x+.03f,q.y)<.014f)SC(.25f);
   if(fabsf(q.x-.040f)<.0055f&&q.y>.05f&&q.y<p->d*.86f&&sinf(q.y*26)>-.55f){C(1.,.17,.05);flag=3;return;}if(ns(v(q.x*40,q.y*4,1),1)>.7f)MX(.24,.11,.05,.7f);if(edge>0)MX(.66,.64,.6,cl(edge,0,.55));MX(.07,.06,.055,grime*.85f);return;}
 case BLK:case ELFK:case ELFC:{flag=1;CL*c=&cs[(int)p->a];sd(p,w);float t=cfs,u=cfu,e=fminf(u,1-u)*(c->w0+(c->w1-c->w0)*t)*2;if(p->mat==BLK){C(.088,.080,.082);MX(.15,.125,.115,big*.7f);SC(.75f+.5f*n2);float dirt=ss(.45f,1,t+.3f*(big-.5f));MX(.23,.20,.18,dirt*.6f);if(fabsf(sinf(t*c->L*5.2f))<.05f)SC(.6f);return;}
   if(p->mat==ELFK){C(.085,.165,.105);MX(.045,.10,.085,big);if(KD==2){C(.060,.115,.27);MX(.040,.060,.16,big);}if(KD==3){C(.155,.085,.27);MX(.080,.045,.17,big);}if(KD==5){C(.075,.095,.085);MX(.040,.050,.055,big);}if(KD==6){C(.34,.070,.060);MX(.20,.035,.045,big);}if(KD==7){C(.62,.60,.54);MX(.50,.44,.34,big);}if(KD==8){C(.72,.70,.64);MX(.55,.46,.30,big);}SC(.8f+.35f*n2);if(e<.016f)C(.62,.47,.20);}
   else{C(.72,.72,.67);SC(.84f+.22f*n2);if(e<.014f)C(.70,.52,.22);else{float x=(u-.5f)*2*(c->w0+(c->w1-c->w0)*t),y=t*c->L;float st=fabsf(x);float yy=y*15;int row=(int)floorf(yy);float ly=(yy-row-.5f)/15;float lx=st-.030f-fabsf(ly)*.4f;if(t>.12f&&(st<.0045f||(lx*lx/(.020f*.020f)+(ly+st*.35f)*(ly+st*.35f)/(.011f*.011f)<1))){C(.12,.34,.21);if(KD==2)C(.10,.18,.42);if(KD==3)C(.34,.16,.52);if(KD==4)C(.50,.07,.07);if(KD==6)C(.46,.07,.06);if(KD==7||KD==8)C(.62,.44,.16);}}MX(.36,.31,.25,.55f*ss(.75f,1.05f,t+.2f*big));}return;}
 case HAIR:{flag=4;C(.52,.42,.255);if(KD==3)C(.72,.74,.80);if(KD==2)C(.42,.27,.15);if(KD==4)C(.33,.105,.050);if(KD==5)C(.10,.09,.085);if(KD==6)C(.20,.13,.085);if(KD==7)C(.56,.53,.46);if(KD==8)C(.62,.61,.58);SC(.62f+.75f*ns(v(atan2f(q.x,q.z)*9+q.x*90,q.y*5,1),1));if(p->t==CLOTH){sd(p,w);SC(.7f+.55f*ns(v(cfu*26,cfs*3,2),1));}SC(.52f);{float L_=(col.x+col.y+col.z)/3;col=mix(col,v(L_,L_,L_*.97f),.45f);}MX(.16,.10,.06,grime*.6f);return;}
 case ELS:{flag=5;if(p->g==2){C(.170,.176,.190);if(p->t==ELL&&fabsf(q.x)<.0045f&&p->e<-5)C(.43,.30,.125);float y=q.y-p->e;if(p->t==ELL&&p->e>-5&&y<.012f)C(.43,.30,.125);if(p->t==CYL&&fabsf(q.y)>p->d-.009f)C(.43,.30,.125);}else{float k,h=scale(q,&k);C(.165,.172,.185);SC(.78f+.36f*k);if(h<.0f)SC(.42f);if(k>.86f)C(.42,.30,.13);if(p->t==ELL&&q.z>0&&fabsf(q.x)<.008f)C(.46,.33,.14);}SC(.72f+.5f*n);if(big>.56f)MX(.15,.085,.055,.60f*ss(.56f,.72f,big));if(st>.80f)SC(1.35f);if(edge>0)MX(.60,.62,.66,cl(edge,0,.55));MX(.028,.028,.033,grime*.92f);return;}
 case ELG:C(.30,.200,.080);SC(.70f+.55f*n);if(big>.58f)MX(.10,.15,.11,.45f);if(edge>0)MX(.86,.68,.36,cl(edge,0,.7));MX(.05,.028,.014,grime*.9f);return;
 case LEAG:flag=4;C(.105,.150,.100);if(KD==2)C(.075,.095,.150);if(KD==3)C(.120,.085,.175);if(KD==4)C(.235,.055,.055);if(KD==5)C(.070,.080,.078);if(KD==6)C(.150,.060,.055);if(KD==7)C(.44,.41,.35);if(KD==8)C(.30,.26,.20);{float L_=(col.x+col.y+col.z)/3;col=mul(mix(col,v(L_,L_*.96f,L_*.92f),.50f),.60f);}SC(.50f+.90f*n);if(big>.55f)MX(.065,.048,.038,.7f*ss(.55f,.7f,big));{float a=atan2f(q.x,q.z);if(fabsf(sinf(q.y*46+a*1.5f))<.12f)SC(.55f);}if(edge>0)MX(.30,.33,.25,edge*.45f);MX(.018,.020,.018,grime*.88f);return;
 case GLOVE:flag=4;C(.130,.080,.050);SC(.62f+.7f*n);if(fabsf(sinf(q.y*70))<.16f)SC(.45f);if(big>.55f)MX(.075,.045,.032,.6f);if(edge>0)MX(.30,.20,.13,edge*.6f);MX(.02,.013,.01,grime*.85f);return;
 case SKIN:case FACE:{flag=6;C(.375,.335,.310);if(KD==5||KD==1)C(.33,.295,.270);SC(.84f+.26f*n);MX(.13,.085,.085,grime*.88f);if(big>.52f)MX(.20,.165,.165,.55f*ss(.52f,.68f,big));if(p->mat==FACE){V k=mul(q,1/p->a);float ax=fabsf(k.x),y=k.y;if(k.z>.01f){float d=len(sub(v(ax,y,k.z),v(.0292,.0040,.0640)));if(d<.0130f&&k.z>.066f&&y<.0115f&&y>-.0035f){float ir=len(v(ax-.0292f,y-.0045f,0));C(.10,.11,.12);flag=4;if(ir<.0082f){C(.42,.62,.72);if(ir<.0040f)C(.85,.96,1.);flag=3;}return;}
     float ex=(ax-.031f)/.021f,ey=(y-.004f)/.0125f,e=ex*ex+ey*ey;if(e<1.6f)MX(.060,.042,.048,ss(1.6f,.55f,e)*.90f);if(ax>.008f&&ax<.052f&&fabsf(y-.0265f-.16f*(ax-.008f))<.0042f)MX(.20,.12,.07,.85f);if(ax<.022f&&fabsf(y+.0545f)<.0032f)C(.16,.045,.045);else if(ax<.020f&&fabsf(y+.0545f)<.0100f)MX(.19,.085,.090,.75f);
     if(ax>.030f&&ax<.060f&&y<-.010f&&y>-.040f)MX(.15,.10,.10,.5f);if(ax>.020f&&fabsf(y+.030f-(ax-.040f)*.9f)<.0030f&&ax<.066f)MX(.045,.050,.060,.85f);if(ax<.0030f&&y>.030f&&y<.080f)MX(.045,.050,.060,.8f);if(big>.60f)MX(.20,.125,.095,.55f*ss(.60f,.72f,big));}if(edge>0)MX(.68,.52,.43,edge*.3f);}return;}
 case SABRE:{C(.42,.43,.46);SC(.72f+.45f*st);if(big>.60f)MX(.13,.055,.035,.7f);float x=q.x-p->f*q.y*q.y;if(fabsf(x)<.0055f&&q.y<p->d*.7f)C(.74,.55,.24);if(x>p->a*.45f)C(.72,.73,.76);return;}
 case BOWM:flag=4;C(.20,.140,.085);SC(.6f+.7f*n);if(fabsf(q.y-p->a*.5f)<.012f){flag=2;C(.72,.53,.22);}return;
 case EMB:C(1,.46,.12);flag=3;return;}
 // plate wear: brushed steel, dark patina in recesses, rust specks, bright worn edges
 float s1=ns(v(q.x*7+q.y*2,q.y*.8f,q.z*7),22);SC(.84f+.14f*n+.16f*st);if(plate==1){float pt=ss(.50f,.74f,big);MX(.150,.150,.170,pt*.45f);if(n2*.4f+big*.6f>.70f)MX(.22,.115,.07,.55f);if(s1>.80f)SC(1.25f);if(w.y<.55f)MX(.15,.115,.09,ss(.55f,.04f,w.y)*.55f*(.4f+n));}
 MX(.055,.048,.050,grime*.88f);if(edge>0){if(plate==3||col.x>col.z*1.7f)MX(.95,.74,.42,cl(edge,0,.65));else MX(.84,.87,.93,cl(edge,0,.62));}
}
typedef struct{V pel;float py,pp,pr,cy,cp,cr,hy,hp;V fl,fr;float tl,tR,yl,yr;V gr,bd,lh;float lw,sw,ph,ex,rp,ry,jaw;V bl;float dr;}Pose;
#define NF (int)(sizeof(Pose)/4)
static V ik(V a,V*t,float l1,float l2,V pole){V d=sub(*t,a);float L=len(d);if(L>(l1+l2)*.997f){d=mul(d,(l1+l2)*.997f/L);*t=add(a,d);L=(l1+l2)*.997f;}V n=mul(d,1/L);float x=(l1*l1-l2*l2+L*L)/(2*L),h=sqrtf(fmaxf(l1*l1-x*x,0));V p=nrm(sub(pole,mul(n,dot(pole,n))));return add(a,add(mul(n,x),mul(p,h)));}
static V X_={1,0,0},Y_={0,1,0},Z_={0,0,1};static float BHK=0;
static void clo(int i,int mat,int nc_,int nr,float L,float w0,float w1,float rg){CL*c=&cs[i];c->nc=nc_;c->nr=nr;c->mat=mat;c->L=L;c->w0=w0;c->w1=w1;c->rg=rg;put(CLOTH,mat,v(0,0,0),(M){X_,Y_,Z_},i,0,0,0,0,0,1);if(i>=ncs)ncs=i+1;}
static M bladeM(Pose*p,M Cm){V y=nrm(p->bd);V h=nrm(add(mul(Z_,ss(.35f,.8f,fabsf(y.y))),mul(Y_,1-ss(.35f,.8f,fabsf(y.y)))));if(BHK>0)h=nrm(mix(h,tr(Cm,X_),ss(.1f,.9f,p->lw)));return fr(y,h);}
#define CH(a,b,c) add(ch,tr(Cm,v(a,b,c)))
#define PE(a,b,c) add(p.pel,tr(Pm,v(a,b,c)))
#define HD(a,b,c) add(hd,tr(Hm,v(a,b,c)))
static M handf(V W_,V E,V y){y=nrm(y);V bk=sub(sub(W_,E),mul(y,dot(sub(W_,E),y)));return fr(y,nrm(bk));}
static int HS_,HE_;
static void lbox(int mat,V a,V b,float t0,float t1,float hx,float hz,V zf,V off){M m=fr(sub(a,b),zf);V c=mix(a,b,(t0+t1)*.5f);box(mat,add(c,tr(m,off)),m,hx,len(sub(b,a))*(t1-t0)*.5f,hz,.007f);}
static void fist(int mat,V W_,V E,M B,float k_){V bk=nrm(sub(sub(W_,E),mul(B.y,dot(sub(W_,E),B.y))));box(mat,sub(W_,mul(bk,.030f*k_)),fr(B.y,bk),.040f*k_,.050f*k_,.018f*k_,.009f);for(int k=0;k<4;k++){V c=add(W_,mul(B.y,(k-1.5f)*.0245f*k_));ring(mat,c,B,.030f*k_,.030f*k_,.0135f*k_,.0);}}
static void openh(int mat,V W_,V E,V zf,float s,float k_){V dn=nrm(sub(W_,E));M h=fr(mul(dn,-1),zf);G=++GN;
 #define HA(a_,b_,c_) add(W_,add(mul(h.x,-s*(a_)*k_),add(mul(dn,(b_)*k_),mul(h.z,(c_)*k_))))
 P*q=ell(mat,HA(.002f,.018f,.002f),h,.0185f*k_,.050f*k_,.041f*k_,-9);q->g=.016f;q=ell(mat,HA(.012f,.012f,.030f),h,.0165f*k_,.034f*k_,.019f*k_,-9);q->g=.014f;cone(mat,HA(0,-.030f,0),HA(0,.010f,0),.027f*k_,.030f*k_,zf)->g=.016f;
 for(int k=0;k<4;k++){float c=(1.5f-k)*.0225f,l=k==0||k==3?.88f:1.f;if(k==3)l=.78f;V a=HA(-.004f,.052f-.004f*abs(k-1),c),b=HA(.010f,.052f+.036f*l,c*1.18f),d=HA(.032f,.052f+.056f*l,c*1.22f),e=HA(.050f,.052f+.060f*l,c*1.20f);cone(mat,a,b,.0122f*k_,.0108f*k_,zf)->g=.007f;cone(mat,b,d,.0108f*k_,.0098f*k_,zf)->g=.007f;cone(mat,d,e,.0098f*k_,.0085f*k_,zf)->g=.007f;ell(mat,a,h,.0135f*k_,.0125f*k_,.0125f*k_,-9)->g=.008f;ell(mat,b,h,.0118f*k_,.0118f*k_,.0112f*k_,-9)->g=.006f;}
 cone(mat,HA(.010f,.004f,.036f),HA(.026f,.034f,.052f),.0150f*k_,.0120f*k_,zf)->g=.012f;cone(mat,HA(.026f,.034f,.052f),HA(.040f,.056f,.046f),.0118f*k_,.0092f*k_,zf)->g=.007f;G=0;}
static void rebar(V a,V d,V bend,float l){V b=add(a,mul(d,l*.6f)),c=add(b,add(mul(d,l*.4f),mul(bend,l*.35f)));cone(REBAR,a,b,.0085,.0085,X_);cone(REBAR,b,c,.0085,.0080,X_);}
static void hornc(int mat,V a,V b,V c,V d,float r0,int n){V l=a;G=++GN;for(int i=1;i<=n;i++){float t=i/(float)n,u=1-t;V q=add(add(mul(a,u*u*u),mul(b,3*u*u*t)),add(mul(c,3*u*t*t),mul(d,t*t*t)));P*h=cone(mat,l,q,r0*powf(1-(i-1)/(float)n,.8f)+.0018f,r0*powf(u,.8f)+.0018f,Z_);h->f=(i-1)/(float)n;h->g=1.f/n;l=q;}G=0;}
static void thorn(int mat,V a,V b,V c,V d,float r0,int n){V l=a;G=++GN;for(int i=1;i<=n;i++){float t=i/(float)n,u=1-t,u0=1-(i-1)/(float)n;V q=add(add(mul(a,u*u*u),mul(b,3*u*u*t)),add(mul(c,3*u*t*t),mul(d,t*t*t)));P*h=cone(mat,l,q,r0*powf(u0,1.15f)+.0004f,r0*powf(u,1.15f)+.0004f,Z_);h->f=(i-1)/(float)n;h->g=1.f/n;l=q;}G=0;}
static void shard(int mat,V c,M m,float x,float y,float z){ell(mat,c,m,x,y,z,-9);}
static void god(Pose p){KIND_GOD=1;np=0;G=0;GN=20;ncp=0;ncs=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);V ch=add(p.pel,add(tr(Pm,v(0,.10,0)),tr(Cm,v(0,.27,.0))));rec(0,p.pel,Pm);rec(2,ch,Cm);rec(1,mix(p.pel,ch,.5),eul((p.py+p.cy)*.5f,(p.pp+p.cp)*.5f,(p.pr+p.cr)*.5f));
 V hd=add(CH(0,.270,.030),tr(Hm,v(0,.112,.014)));rec(3,hd,Hm);rec(19,hd,Hm);
 capc(PE(0,0,-.01),CH(0,.0,-.03),.19);capc(CH(-.17,.08,-.03),CH(.17,.08,-.03),.175);
 // one skin over bone, muscle and tendon. Large masses first, then what lies on them
 #define SG 5
 #define HG 19
 #define FE(c_,m_,x_,y_,z_,g_) ell(FLESH,c_,m_,x_,y_,z_,-9)->g=g_
 G=SG;FE(CH(0,.030,-.004),Cm,.156,.190,.108,.040f);FE(mix(PE(0,.05,-.002),CH(0,-.10,.0),.5f),Cm,.120,.190,.076,.034f);FE(PE(0,-.020,-.004),Pm,.150,.110,.108,.040f);
 for(int s=-1;s<=1;s+=2){
  FE(CH(s*.079f,.078,.070),mm(Cm,eul(s*.36f,-.06,s*.20f)),.094,.066,.046,.013f);FE(CH(s*.090f,.128,.052),mm(Cm,eul(s*.45f,-.45,s*.16f)),.088,.042,.036,.018f);FE(CH(s*.150f,.108,.044),mm(Cm,eul(s*.7f,0,s*.55f)),.060,.044,.036,.018f);
  FE(CH(s*.132f,-.005,-.030),mm(Cm,eul(0,0,s*.20f)),.044,.180,.064,.040f);FE(CH(s*.086f,-.080,-.050),mm(Cm,eul(s*.4f,0,s*.24f)),.050,.200,.034,.045f);
  cone(FLESH,CH(s*.190f,.146,-.026),CH(s*.040f,.232,-.024),.040,.042,Z_)->g=.024f;FE(CH(s*.072f,.075,-.092),mm(Cm,eul(s*.25f,.1,s*.40f)),.072,.082,.030,.014f);FE(CH(s*.050f,.165,-.078),mm(Cm,eul(s*.2f,.35,s*.5f)),.080,.052,.032,.020f);
  cone(FLESH,PE(s*.032f,.02,-.088),CH(s*.036f,.02,-.100),.030,.028,Z_)->g=.012f;
  for(int k=0;k<4;k++)FE(CH(s*(.143f-.007f*k),.020f-.038f*k,.052f+.006f*k),mm(Cm,eul(s*.80f,0,s*.62f)),.036,.0150,.019,.009f);
  FE(mix(PE(s*.098f,.06,.012),CH(s*.108f,-.12,.020),.5f),mm(Cm,eul(s*.5f,0,s*.10f)),.036,.110,.050,.022f);FE(PE(s*.112f,.050,.028),mm(Pm,eul(s*.5f,0,s*.55f)),.050,.032,.040,.016f);
  {static const float ya[4]={-.062f,-.112f,-.163f,-.222f};for(int k=0;k<4;k++)FE(CH(s*(.0345f-.002f*(k==3)),ya[k],.0905f+.006f*(k<3)-.004f*k),mm(Cm,eul(s*.30f,k==3?.10f:0,s*(k<1?.18f:0))),.0360f-.002f*k,k==3?.046f:.0265f,.0185,k==3?.014f:.0085f);}
  FE(PE(s*.074f,-.070,-.050),Pm,.078,.084,.068,.022f);
  cone(FLESH,CH(s*.012f,.176,.062),CH(s*.185f,.172,.004),.0125,.0135,Z_)->g=.013f;cone(FLESH,HD(s*.050f,-.052,-.018),CH(s*.014f,.180,.058),.0185,.0120,Z_)->g=.012f;}
 cone(FLESH,CH(0,.150,-.014),HD(0,-.050,-.014),.058,.050,Z_)->g=.022f;FE(mix(CH(0,.18,.03),HD(0,-.06,.02),.5f),Cm,.018,.030,.020,.016f);G=0;
 // the crest runs from the crown down the whole spine
 for(int i=0;i<9;i++){float t=i/8.f;V c=mix(PE(0,.04,-.106),CH(0,.215,-.112),t);c=add(c,tr(Cm,v(0,0,-.022f*sinf(t*3.1f))));G=++GN;ell(HORN,c,Cm,.024,.021,.022,-9)->g=.012f;hornc(HORN,c,add(c,tr(Cm,v(0,.012f,-.045f*(1-.45f*t)))),add(c,tr(Cm,v(0,.050f,-.062f*(1-.5f*t)))),add(c,tr(Cm,v(0,.085f-.03f*t,-.060f*(1-.5f*t)))),.0150f-.003f*t,6);G=0;}
 // belt, trophies and faulds
 for(int k=0;k<2;k++)ell(BPL,PE(0,.030f-.050f*k,-.002),Pm,.176f+.008f*k,.078,.146f+.006f*k,-.030);cyl(IRON,PE(0,.064,0),Pm,.166,.162,.020,1.14);put(SKULLP,SKULL,PE(0,.050,.150),mm(Pm,eul(0,.12,0)),.62,0,0,0,0,0,.085);
 for(int s=-1;s<=1;s+=2){hornc(HORN,PE(s*.036f,.085,.150),PE(s*.085f,.085,.170),PE(s*.112f,.125,.165),PE(s*.094f,.175,.168),.014f,6);
  for(int k=0;k<2;k++){float a=s*(.62f+.72f*k);M m=mm(Pm,mm(eul(a,0,0),eul(0,-.30f,0)));V c=PE(sinf(a)*.232f,-.052f-.010f*k,cosf(a)*.205f);shard(BPL,c,m,.050,.098f-.010f*k,.013);cyl(IRON,add(c,tr(m,v(0,.062,.014))),mm(m,eul(0,1.57,0)),.010,.007,.005,1);}}
 clo(1,CLOAK,11,11,.95,.225,.440,.33);for(int i=0;i<11;i++){float a=(i-5)/5.f*1.30f;cs[1].a[i]=PE(sinf(a)*.186f,.010,cosf(a)*.158f);}
 for(int s=-1;s<=1;s+=2){V h=PE(s*.105f,-.03,0);V an=s<0?p.fl:p.fr;an.x+=s*.012f;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0),Ff=eul(yw,0,0);V kn=ik(h,&an,.45,.45,tr(Ff,v(s*.12f,0,1)));capc(h,kn,.118);capc(kn,an,.10);M T=fr(sub(h,kn),Ff.z),S=fr(sub(kn,an),Ff.z);rec(s<0?12:13,h,T);rec(s<0?14:15,kn,S);rec(s<0?16:17,an,F);
  #define TP(t,a_,b_) add(mix(h,kn,t),add(mul(T.x,s*(a_)),mul(T.z,b_)))
  #define SP(t,a_,b_) add(mix(kn,an,t),add(mul(S.x,s*(a_)),mul(S.z,b_)))
  G=SG;cone(FLESH,h,kn,.090,.054,Ff.z)->g=.030f;FE(TP(.40f,.004,.044),T,.046,.180,.046,.016f);FE(TP(.46f,.052,.016),T,.042,.172,.056,.016f);FE(TP(.76f,-.036,.030),mm(T,eul(0,0,s*.12f)),.033,.068,.038,.012f);FE(TP(.80f,.034,.030),T,.028,.056,.034,.012f);FE(TP(.24f,-.050,.004),T,.050,.120,.062,.024f);FE(TP(.48f,.022,-.046),T,.038,.170,.044,.014f);FE(TP(.48f,-.026,-.044),T,.036,.165,.042,.014f);cone(FLESH,kn,mix(kn,an,.3f),.052,.054,Ff.z)->g=.020f;FE(SP(.28f,.020,-.036),S,.036,.092,.040,.014f);FE(SP(.28f,-.022,-.034),S,.034,.098,.040,.014f);G=0;
  /* bare legs: the shin bone, the tendon of the heel, a broken shackle */
  G=SG;cone(FLESH,mix(kn,an,.20f),mix(kn,an,.97f),.052,.036,Ff.z)->g=.020f;cone(FLESH,SP(.05f,-.004,.030),SP(.90f,-.004,.018),.024,.018,Ff.z)->g=.012f;cone(FLESH,SP(.50f,0,-.036),SP(.98f,0,-.034),.022,.015,Ff.z)->g=.012f;FE(add(kn,mul(S.z,.030f)),S,.034,.038,.030,.014f);G=0;
  ring(IRON,add(an,mul(S.y,.052f)),mm(S,eul(0,.10f*s,.12f)),.056,.060,.0085,.006);if(s>0)for(int k=0;k<4;k++)ring(IRON,add(an,add(mul(S.x,.066f+.004f*k),mul(S.y,.036f-.026f*k))),mm(S,eul(k&1?1.57f:0,1.45f,0)),.013,.018,.0042,0);
  #define FT(a_,b_,c_) add(an,tr(F,v(a_,b_,c_)))
  G=++GN;cone(FLESH,FT(0,.050,-.006),FT(0,-.030,-.008),.035,.038,Y_)->g=.02f;FE(FT(0,-.060,-.046),F,.034,.036,.040,.020f);FE(FT(-s*.002f,-.043,.045),mm(F,eul(0,.36f,0)),.041,.030,.092,.022f);FE(FT(0,-.074,.112),F,.053,.022,.044,.020f);
  FE(FT(.037,-.004,-.006),F,.013,.017,.017,.010f);FE(FT(-.037,.002,-.002),F,.013,.017,.017,.010f);
  {static const float tl[5]={.060f,.056f,.050f,.043f,.034f},tr_[5]={.0165f,.0120f,.0112f,.0106f,.0104f};
  for(int k=0;k<5;k++){float x=s*(-.036f+.0212f*k-(k==0?.002f:0)),z=.140f-.0045f*k*k*.9f;V a0=FT(x*.90f,-.072,z-.012f),a1=FT(x*1.06f,-.064f,z+tl[k]*.45f),a2=FT(x*1.10f,-.080f,z+tl[k]);cone(FLESH,a0,a1,tr_[k]*1.05f,tr_[k],Y_)->g=.006f;cone(FLESH,a1,a2,tr_[k],tr_[k]*.92f,Y_)->g=.006f;cone(FLESH,FT(x*.35f,-.014,.030),FT(x*.88f,-.054,z-.014f),.0065,.0060,Y_)->g=.008f;}
  G=0;for(int k=0;k<5;k++){float x=s*(-.036f+.0212f*k-(k==0?.002f:0)),z=.140f-.0045f*k*k*.9f;V a2=FT(x*1.10f,-.074f,z+tl[k]);cone(HORN,a2,add(a2,tr(F,v(0,.003f,.014f))),tr_[k]*.80f,tr_[k]*.55f,Y_);cone(HORN,add(a2,tr(F,v(0,.003f,.014f))),add(a2,tr(F,v(0,-.014f,.034f))),tr_[k]*.55f,.0008f,Y_);}}}
 // the war skirt goes round the hips and opens over both thighs
 clo(0,CLOAK,15,11,.95,.320,.600,.33);for(int i=0;i<15;i++){float a=1.28f+i/14.f*(6.28318f-2.56f);cs[0].a[i]=PE(-sinf(a)*-.186f,.012,cosf(a)*.158f);}
 // head: no hair, no beard. The skull itself has grown a crown
 {float S=1.16f;V sk=HD(0,.006,.002);put(MASKP,GMSK,sk,Hm,S,0,0,0,0,0,.175);
  for(int s=-1;s<=1;s+=2){
   // teeth in order: small ones in front, one great pair above and one below
   {static const float Lu[5]={.0140f,.0165f,.0330f,.0170f,.0120f},Ru[5]={.0062f,.0064f,.0082f,.0062f,.0052f},Ll[5]={.0130f,.0255f,.0150f,.0130f,.0100f},Rl[5]={.0057f,.0070f,.0060f,.0055f,.0047f};
   for(int k=0;k<5;k++){float a=s*(.115f+.245f*k),x=sinf(a)*.0348f,z=.0420f+cosf(a)*.0430f-.0020f*k,my=-.0610f+8.0f*x*x;V a0=HD(x*1.16f,(my+.0150f)*1.16f+.006f,z*1.16f+.0010f);cone(GMSK,a0,add(a0,tr(Hm,v(-s*.0006f,-Lu[k],.0010f))),Ru[k],.0006f,X_);}
   for(int k=0;k<5;k++){float a=s*(.105f+.235f*k),x=sinf(a)*.0336f,z=.0405f+cosf(a)*.0425f-.0022f*k,my=-.0610f+8.0f*x*x;V a0=HD(x*1.16f,(my-.0152f)*1.16f+.006f,z*1.16f+.0002f);cone(GMSK,a0,add(a0,tr(Hm,v(s*.0004f,Ll[k],.0006f))),Rl[k],.0006f,X_)->g=5;}}
   }}
 // long black hair, combed back from a sharp hairline; the loose part is simulated
 #define HV(u) HD((u).x,(u).y,(u).z)
 G=HG;ell(BHAIR,HD(0,.046,-.024),Hm,.0835f,.0980f,.1020f,-9);
 for(int row=0;row<2;row++)for(int k=0;k<(row?15:29);k++){float a=row?(k-7)/7.f*1.75f:(k-14)/14.f*1.86f,aa=fabsf(a),el=row?.93f-.16f*aa*aa*.5f:aa<.80f?.560f+.200f*ss(.0f,.55f,aa):.765f-.72f*ss(.80f,1.75f,aa);float rz=sqrtf(cl(1-el*el,0,1));V d0=v(sinf(a)*rz,el,cosf(a)*rz);float b=(a<0?-1:1)*(3.14159f-(3.14159f-aa)*.50f*(row?.7f:.62f)*(1-.0f))+0;float eb=-.42f-.10f*h3(k,row,2);V d1=v(sinf(b)*.91f,eb,cosf(b)*.91f);if(aa<.01f)d1=v(0,eb,-.91f);
  V l=v(0,0,0);float r0=.0072f+.0022f*h3(k,row,4);int n=9;for(int i=0;i<=n;i++){float t=i/(float)n;V d=nrm(add(mix(d0,d1,t),v(0,(1.f-.45f*el)*sinf(t*3.14159f)*.75f,0)));float g=.994f+(.022f+.030f*h3(k,row,9))*ss(0,.35f,t);V o=v(d.x*.0812f*g,.0315f+d.y*.1070f*g,-.0120f+d.z*.1070f*g);if(i)cone(BHAIR,HV(l),HV(o),r0*(i==1?.45f:1.f),r0*(i==n?.15f:i==n-1?.7f:1.f),Z_);l=o;}}
 G=0;
 clo(2,BHAIR,13,10,.64,.150,.270,.62);for(int i=0;i<13;i++){float a=1.60f+i/12.f*(6.28318f-3.20f);cs[2].a[i]=HD(-sinf(a)*-.0930f,.062f-.030f*fabsf(cosf(a)),-.012f+cosf(a)*.1150f);}
 for(int s=-1;s<=1;s+=2){int c=s<0?3:4;clo(c,BHAIR,5,9,.52f,.036f,.055f,.62f);for(int i=0;i<5;i++){float a=1.30f+.13f*i;cs[c].a[i]=HD(s*sinf(a)*.0860f,.050f-.008f*i,-.012f+cosf(a)*.1000f+(i==0?.004f:0));}}
 capc(CH(0,.16,-.01),HD(0,.02,-.005),.085);capc(CH(-.10,.155,-.115),CH(.10,.155,-.115),.105);
 // weapon
 V y=nrm(p.bd);V hh=nrm(add(mul(Z_,ss(.35f,.8f,fabsf(y.y))),mul(Y_,1-ss(.35f,.8f,fabsf(y.y)))));M B=fr(y,hh);
 V rs=CH(.268,.115,0),ls=CH(-.268,.115,0),rh=p.gr;V re=ik(rs,&rh,.34,.33,tr(Cm,v(.75,-.7,-.55)));V g=rh;V lt=mix(p.lh,add(g,mul(B.y,-.18)),p.lw);V le=ik(ls,&lt,.34,.33,tr(Cm,v(-.75,-.7,-.45)));
 cone(BONE,add(g,mul(B.y,-.29)),add(g,mul(B.y,.13)),.0175,.020,B.z);for(int k=0;k<11;k++)ring(GRIP,add(g,mul(B.y,-.25f+.034f*k)),mm(B,eul(0,.22,.2)),.0205,.0205,.0070,0);put(SKULLP,SKULL,add(g,mul(B.y,-.330)),mm(B,eul(0,0,3.14159)),.52,0,0,0,0,0,.075);
 {V a=add(g,mul(B.y,.135));for(int s=-1;s<=1;s+=2){hornc(HORN,a,add(a,mul(B.x,s*.105f)),add(a,add(mul(B.x,s*.165f),mul(B.y,.02f))),add(a,add(mul(B.x,s*.160f),mul(B.y,.135f))),.025f,8);ell(BPL,add(a,mul(B.x,s*.034f)),B,.032,.036,.030,-9);}ell(BPL,a,B,.040,.050,.038,-9);put(SKULLP,SKULL,add(a,add(mul(B.z,.030),mul(B.y,.012))),B,.44,0,0,0,0,0,.065);P*q=put(CLEAV,CLEB,add(g,mul(B.y,.150)),B,.125,.030,1.24,0,0,0,0);q->bc=add(q->c,mul(B.y,.62));q->br=.68;for(int k=0;k<4;k++){V b=add(a,add(mul(B.y,.18f+.24f*k),mul(B.x,-.066f)));cone(BPL,b,add(b,add(mul(B.x,-.080f),mul(B.y,.075f))),.021,.001,B.z);}for(int k=0;k<5;k++)ring(IRON,add(a,mul(B.y,.075f+.020f*k)),mm(B,eul(0,.12,.10f*(k&1?1:-1))),.074,.036,.0052,0);}
 for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lt:rh;V zf=tr(Cm,v(s*.3f,0,1));M Fm=fr(sub(E,W_),zf),U=fr(sub(S0,E),zf);rec(s<0?6:7,S0,U);rec(s<0?8:9,E,Fm);rec(s<0?10:11,W_,handf(W_,E,(s>0||p.lw>.5f)?B.y:p.bl));if(s>0)rec(18,g,B);
  #define UP(t,a_,b_) add(mix(S0,E,t),add(mul(U.x,s*(a_)),mul(U.z,b_)))
  #define FP(t,a_,b_) add(mix(E,W_,t),add(mul(Fm.x,s*(a_)),mul(Fm.z,b_)))
  G=SG;cone(FLESH,CH(s*.130f,.128,.004),add(S0,v(0,.010f,0)),.058,.050,zf)->g=.040f;cone(FLESH,CH(s*.150f,.085,.040),mix(S0,E,.22f),.036,.034,zf)->g=.034f;cone(FLESH,CH(s*.150f,.060,-.050),mix(S0,E,.24f),.040,.034,zf)->g=.034f;cone(FLESH,S0,E,.056,.043,zf)->g=.024f;FE(UP(.12f,.016,.002),U,.054,.100,.056,.026f);FE(UP(.14f,.006,.028),mm(U,eul(s*.5f,0,0)),.042,.086,.038,.018f);FE(UP(.14f,.008,-.028),mm(U,eul(-s*.5f,0,0)),.042,.084,.038,.018f);FE(UP(.54f,-.004,.028),U,.040,.090,.038,.011f);FE(UP(.46f,.020,-.026),U,.036,.104,.040,.011f);FE(UP(.48f,-.022,-.022),U,.034,.108,.040,.011f);FE(UP(.70f,.026,.006),U,.026,.066,.034,.012f);
  cone(FLESH,E,W_,.042,.028,zf)->g=.022f;FE(FP(.20f,.022,.016),Fm,.034,.098,.034,.012f);FE(FP(.26f,-.018,.006),Fm,.034,.104,.036,.012f);FE(FP(.30f,.010,-.024),Fm,.030,.110,.026,.012f);FE(E,Fm,.040,.034,.042,.014f);G=0;
  V eb=nrm(sub(mul(E,2),add(S0,W_)));
  if(s>0){for(int k=0;k<2;k++)cyl(BPL,mix(S0,E,.60f+.12f*k),mm(U,eul(0,.1f*(k?1:-1),0)),.066,.068,.011,1);for(int k=0;k<4;k++)ell(BPL,mix(E,W_,.22f+.18f*k),Fm,.063f-.0050f*k,.056,.063f-.0050f*k,-.018);cone(BPL,mix(E,W_,.20),mix(E,W_,.93),.051,.040,zf);for(int k=0;k<3;k++){V a=FP(.30f+.18f*k,.050,0);cone(BPL,a,add(a,add(mul(Fm.x,.034f),mul(Fm.y,.030f))),.012,.001,zf);}}
  else{for(int k=0;k<4;k++)ring(IRON,mix(E,W_,.34f+.13f*k),mm(fr(sub(E,W_),zf),eul(0,.10f*(k&1?1:-1),.14f*(k&1?-1:1))),.054f-.005f*k,.054f-.005f*k,.0066,.002);for(int k=0;k<2;k++)cyl(BPL,mix(S0,E,.56f+.14f*k),mm(U,eul(0,.1f*(k?1:-1),0)),.066,.068,.012,1);cone(HORN,add(E,mul(eb,.030)),add(E,mul(eb,.105)),.019,.001,zf);}
  if(s<0)HS_=np;int hm=FLESH;if(s>0||p.lw>.5f)fist(hm,W_,E,B,1.12);else{openh(hm,W_,E,zf,s,1.12);V dn=nrm(sub(W_,E));M h=fr(mul(dn,-1),zf);for(int k=0;k<4;k++){float l=k==3?.78f:k==0?.88f:1.f;V a2=add(W_,add(mul(dn,(.052f+.060f*l)*1.12f),add(mul(h.z,(1.5f-k)*.0225f*1.2f*1.12f),mul(h.x,-s*.050f*1.12f))));cone(HORN,a2,add(a2,add(mul(dn,.030f),mul(h.x,-s*.064f))),.0108,.0006,zf);}}
  if(s<0)HE_=np;if(0){V bk=nrm(sub(sub(W_,E),mul(B.y,dot(sub(W_,E),B.y))));for(int k=0;k<4;k++)ell(BPL,add(add(W_,mul(bk,.030)),mul(B.y,(k-1.5f)*.0265f)),fr(B.y,bk),.024,.0135,.019,-9);}
  float dn=cl((E.y-S0.y+.25f)*-1.2f,-.6f,.2f);M Q=mm(Cm,eul(0,0,s*(.34f+.22f*dn)));rec(s<0?4:5,S0,Q);V pc=add(S0,tr(Q,v(s*.010f,.018,-.004)));
  if(s>0){for(int k=2;k>=0;k--)ell(BPL,add(pc,tr(Q,v(s*(.004f+.014f*k),-.002f-.028f*k,0))),mm(Q,eul(0,0,s*-.07f*k)),.094f-.003f*k,.082f-.003f*k,.102f-.004f*k,.004f+.003f*k);
   for(int k=0;k<3;k++){float z=(k-1.f)*.056f-.010f,L=k==1?.40f:.27f;V a=add(pc,tr(Q,v(s*(.034f+.012f*(k&1)),.066,z)));hornc(HORN,a,add(a,tr(Q,v(s*.085f*L,.040f*L,z*.3f))),add(a,tr(Q,v(s*.140f*L,.130f*L,z*.5f-.02f))),add(a,tr(Q,v(s*.120f*L,.290f*L,z*.6f-.05f))),.0165f*(.7f+.6f*L),12);}
   }
  }
}
static void leafp(int mat,V c,M m,float x,float y,float z,float g){P*q=ell(mat,c,m,x,y,z,-9);q->g=g;}
static M hintM(V d){V y=nrm(d);return fr(y,nrm(add(mul(Z_,ss(.35f,.8f,fabsf(y.y))),mul(Y_,1-ss(.35f,.8f,fabsf(y.y))))));}
static void sabre(V W_,M B,float sg){cone(GLOVE,add(W_,mul(B.y,-.09)),add(W_,mul(B.y,.07)),.0145,.0135,B.z);cone(ELG,add(W_,mul(B.y,-.09)),add(W_,add(mul(B.y,-.125),mul(B.x,-.02*sg))),.017,.008,B.z);cone(ELG,add(W_,add(mul(B.y,.075),mul(B.x,-.045))),add(W_,add(mul(B.y,.085),mul(B.x,.045))),.011,.009,B.z);P*q=blade(SABRE,add(W_,mul(B.y,.08)),B,.026,.011,.80,.26);q->f=-.16f*sg;q->br+=.10f;}
static void strand(V a,V b,V c,V d,float r0,float r1,int n);
static void elf(Pose p,int kd){int ar=kd==1||kd==3||kd==5||kd==7,GD=kd==2||kd==6||kd==8,MG=kd==3||kd==7;KD=kd;np=0;G=0;GN=20;ncp=0;ncs=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);V ch=add(p.pel,add(tr(Pm,v(0,.09,0)),tr(Cm,v(0,.26,.0))));rec(0,p.pel,Pm);rec(2,ch,Cm);rec(1,mix(p.pel,ch,.5),eul((p.py+p.cy)*.5f,(p.pp+p.cp)*.5f,(p.pr+p.cr)*.5f));
 PT=32;
 capc(PE(-.03,0,0),PE(.03,0,0),.135);capc(CH(-.08,.06,-.005),CH(.08,.06,-.005),.100);
 int CL_=ar?LEAG:ELS;G=5;ell(LEAG,mix(PE(0,.05,0),CH(0,-.09,.0),.5f),Cm,.112,.150,.086,-9);G=0;PT=64;G=6;ell(LEAG,PE(0,-.01,0),Pm,.138,.098,.104,-9);for(int s=-1;s<=1;s+=2)ell(LEAG,PE(s*.066f,-.060,-.050),Pm,.074,.082,.072,-9);G=0;
 PT=32;G=5;ell(CL_,CH(0,.035,.002),Cm,.146,.158,.104,-9);ell(CL_,CH(0,-.085,.004),Cm,.114,.120,.088,-9);for(int s=-1;s<=1;s+=2){ell(CL_,CH(s*.066f,.076,.062),mm(Cm,eul(s*.40f,-.08,s*.15f)),.074,.058,.040,-9);ell(CL_,CH(s*.112f,.01,-.030),mm(Cm,eul(0,0,s*-.12f)),.044,.140,.062,-9);cone(CL_,CH(s*.125f,.150,-.018),CH(s*.030f,.205,-.012),.034,.032,Z_);}G=0;
 PT=64;cyl(ELG,PE(0,.070,0),Pm,.128,.126,.012,1.18);leafp(ELG,PE(0,.066,.115),Pm,.024,.034,.012,0);
 PT=32;if(ar){leafp(ELS,CH(0,.115,.108),mm(Cm,eul(0,-.15,0)),.050,.075,.012,2);M sm=mm(Cm,eul(0,.10f,.72f));ring(GLOVE,CH(0,.03,0),sm,.170,.128,.0065,.015);}else for(int s=-1;s<=1;s+=2)leafp(ELS,CH(s*.055f,.095,.098),mm(Cm,eul(s*.45f,-.15,s*-.35f)),.050,.085,.013,2);
 PT=64;for(int s=-1;s<=1;s+=2)for(int k=0;k<4;k++){float a=s*(.62f+.46f*k),L=.088f-.004f*abs(k-1);M m=mm(Pm,mm(eul(a,0,0),eul(0,-.20f,0)));V c=PE(sinf(a)*.142f,-.030f,cosf(a)*.120f);c=add(c,tr(m,v(0,-L*.55f,0)));box(GLOVE,c,m,.030,L,.0065,.005);leafp(ELS,add(c,tr(m,v(0,-L*.62f,.008))),m,.024,.034,.008,2);cyl(ELG,add(c,tr(m,v(0,-L*.05f,.009))),mm(m,eul(0,1.57,0)),.0075,.006,.004,1);}
 PT=PCS?1:33;cone(SKIN,CH(0,PCS?.225:.17,-.005),CH(0,.27,.012),.043,.038,Z_);PT=32;ring(ELG,CH(0,.195,-.002),mm(Cm,eul(0,-.1,0)),.062,.056,.013,.010);
 PT=64;if(kd==7){clo(0,ELFC,9,9,.90f,.200f,.34f,.30f);for(int i=0;i<9;i++){float a=(i-4)/4.f*1.42f;cs[0].a[i]=PE(sinf(a)*.150f,.045,cosf(a)*.130f);}}else{clo(0,ELFC,4,9,MG?1.0f:.70f,MG?.105f:.070f,MG?.22f:.115f,.05);for(int i=0;i<4;i++)cs[0].a[i]=PE((i-1.5f)*.047f,.045,.132f-.012f*fabsf(i-1.5f));}
 PT=(ar||GD)?32:64;if(ar){clo(1,ELFK,6,10,1.18,.150,.32,kd==7?.36f:.06f);for(int i=0;i<6;i++){float x=(i-2.5f)/2.5f;cs[1].a[i]=CH(x*.150f,.175f-.02f*x*x,-.105f+.055f*x*x);}for(int s=-1;s<=1;s+=2)cone(ELFK==0?0:LEAG,CH(s*.045f,.205,.050),CH(s*.155f,.165,-.055),.028,.026,Y_);
   if(kd==1){V a=CH(.105,.28,-.165),b=CH(-.045,-.16,-.185);cone(GLOVE,b,a,.036,.044,Z_);cyl(ELG,mix(b,a,.93),fr(sub(a,b),Z_),.050,.050,.012,1);for(int k=0;k<5;k++){V o=tr(Cm,v((k-2)*.013f,(k&1)*.02f,(k&1)*.018f));V d=nrm(sub(a,b));V t=add(add(a,o),mul(d,.10));cone(BOWM,add(a,o),t,.0045,.0045,Z_);leafp(ELFC==0?0:HAIR,t,fr(d,Z_),.010,.030,.010,0);}}}
 else if(GD){clo(1,ELFK,6,10,1.12,.165,.29,.05);for(int i=0;i<6;i++){float x=(i-2.5f)/2.5f;cs[1].a[i]=CH(x*.165f,.17f-.02f*x*x,-.125f+.055f*x*x);}}
 else{clo(1,ELFC,4,9,.80,.085,.150,.05);for(int i=0;i<4;i++)cs[1].a[i]=PE((i-1.5f)*.057f,.045,-.132f+.012f*fabsf(i-1.5f));}
 for(int s=-1;s<=1;s+=2){PT=s<0?16:8;V h=PE(s*.082f,-.03,0);V an=s<0?p.fl:p.fr;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0),Ff=eul(yw,0,0);V kn=ik(h,&an,.45,.45,tr(Ff,v(s*.08f,0,1)));capc(h,kn,.080);capc(kn,an,.065);M S=fr(sub(kn,an),Ff.z),T=fr(sub(h,kn),Ff.z);rec(s<0?12:13,h,T);rec(s<0?14:15,kn,S);rec(s<0?16:17,an,F);
  G=++GN;cone(LEAG,h,kn,.070,.046,Ff.z);
  #define ET(t,a_,b_) add(mix(h,kn,t),add(mul(T.x,s*(a_)),mul(T.z,b_)))
  #define ES(t,a_,b_) add(mix(kn,an,t),add(mul(S.x,s*(a_)),mul(S.z,b_)))
  ell(LEAG,ET(.40f,.004,.032),T,.044,.165,.042,-9);ell(LEAG,ET(.45f,.040,.010),T,.036,.155,.048,-9);ell(LEAG,ET(.76f,-.028,.024),T,.028,.060,.032,-9);ell(LEAG,ET(.24f,-.040,.0),T,.044,.110,.054,-9);ell(LEAG,ET(.46f,.0,-.040),T,.050,.155,.040,-9);
  G=++GN;cone(GLOVE,kn,an,.046,.030,Ff.z);ell(GLOVE,ES(.28f,.014,-.028),S,.034,.098,.038,-9);ell(GLOVE,ES(.29f,-.016,-.026),S,.032,.100,.036,-9);G=0;
  leafp(ELS,add(mix(h,kn,.62),mul(T.z,.034)),T,.050,.125,.036,2);leafp(ELS,add(mix(kn,an,.36),mul(S.z,.024)),S,.040,.180,.034,2);leafp(ELS,add(kn,mul(S.z,.036)),S,.034,.046,.026,2);cyl(ELG,mix(kn,an,.09),S,.057,.058,.008,1);cyl(ELG,mix(kn,an,.90),S,.041,.040,.007,1);
  G=++GN;cone(GLOVE,an,add(an,tr(F,v(0,-.046,-.024))),.034,.036,Y_);cone(GLOVE,add(an,tr(F,v(0,-.028,.010))),add(an,tr(F,v(0,-.054,.090))),.034,.031,Y_);cone(GLOVE,add(an,tr(F,v(0,-.056,.090))),add(an,tr(F,v(0,-.069,.158))),.031,.015,Y_);ell(GLOVE,add(an,tr(F,v(0,-.056,-.036))),F,.032,.030,.034,-9);G=0;box(GLOVE,add(an,tr(F,v(0,-.080,.040))),F,.032,.007,.092,.006);leafp(ELS,add(an,tr(F,v(0,-.026,.070))),mm(F,eul(0,-1.25f,0)),.030,.062,.014,2);
  if(KIND_WILD){/* roots have climbed from the earth */for(int k=0;k<3;k++){float a=k*2.1f+(s>0)*1.f;
    #define RL(b_,q_) add(mul(S.x,cosf(b_)*(q_)),mul(S.z,sinf(b_)*(q_)))
    V l=add(an,RL(a,.050f));for(int i=1;i<=6;i++){float t=i/6.f;V q=add(mix(an,kn,t*(.70f+.14f*k)),RL(a+t*2.6f,.052f+.014f*t));cone(ROOTM,l,q,.0150f-.0016f*i,.0134f-.0016f*i,Z_);l=q;}hornc(ROOTM,add(an,RL(a,.045f)),add(an,add(RL(a,.085f),v(0,-.02f,0))),add(an,add(RL(a,.12f),v(0,-.05f,0))),add(an,add(RL(a,.15f),v(0,-.072f,0))),.014f,4);}}}
 PT=1;V hd=add(CH(0,.268,.012),tr(Hm,v(0,.100,.012)));rec(3,hd,Hm);put(FACEP,FACE,hd,Hm,.895,0,0,0,0,0,.115);cone(SKIN,CH(0,.250,.0),HD(0,-.030,-.018),.040,.044,Z_);
 for(int s=-1;s<=1;s+=2)cone(SKIN,HD(s*.060f,-.008,.0),HD(s*.118f,.052,-.052),.0165,.002,tr(Hm,Z_));
 if(kd!=7){G=++GN;ell(HAIR,HD(0,.030,-.026),Hm,.070,.084,.076,-9);}for(int k=0;k<(kd==7?0:17);k++){float a=(k-8)*.265f,sa=sinf(a),ca=cosf(a),j=h3(k,3,KD+2);V A=HD(sa*.018f,.106f+.005f*j,.012f-ca*.010f),B_=HD(sa*(.074f+.008f*j),.080,-.010f-ca*.060f),C_=HD(sa*(.085f+.005f*j),-.010,-.018f-ca*.074f),D_=HD(sa*(.080f+.014f*j),-.120f-.05f*j,-.008f-ca*(.080f+.015f*j)),l=A;for(int i=1;i<=5;i++){float t=i/5.f,u=1-t;V q=add(add(mul(A,u*u*u),mul(B_,3*u*u*t)),add(mul(C_,3*u*t*t),mul(D_,t*t*t)));cone(HAIR,l,q,.0165f-.0020f*i+.002f,.0165f-.0020f*i,Z_);l=q;}}G=0;for(int s=-1;s<=(kd==7?-3:1);s+=2)cone(HAIR,HD(s*.066f,.045,.030),HD(s*.074f,-.125,.022),.0175,.009,Z_);
 if(kd==7){PT=64;cone(ELFK,PE(0,.06,.0),PE(0,-.20,.0),.135,.165,Z_);ring(GLOVE,PE(0,.055,0),Pm,.145,.125,.012,.012);PT=1;}
 if(kd==5){for(int k=0;k<3;k++)ell(ELFK==0?0:LEAG,HD(0,.030-.045f*k,-.030-.012f*k),mm(Hm,eul(0,-.12f*k,0)),.100+.012f*k,.112,.104+.010f*k,k?-9:-9);cone(LEAG,HD(0,.12,-.05),HD(0,.10,-.19),.050,.010,X_);box(LEAG,HD(0,-.040,.066),Hm,.052,.036,.028,.020);}
 if(kd==0||kd==4||GD){P*q=ell(ELS,HD(0,.020,-.006),mm(Hm,eul(0,-.22,0)),.088,.112,.100,.018);q->g=2;leafp(ELG,HD(0,.120,-.045),mm(Hm,eul(0,-.55,0)),.008,.115,.060,0);leafp(ELS,HD(0,.055,.094),mm(Hm,eul(0,-.25,0)),.018,.055,.010,2);for(int s=-1;s<=1;s+=2)leafp(ELS,HD(s*.092f,.075,-.045),mm(Hm,eul(0,-.75,-s*.18f)),.009,.105,.030,2);}
 else if(kd==7){G=++GN;ell(ELFK,HD(0,.034,-.030),mm(Hm,eul(0,-.16,0)),.112,.140,.118,-9)->g=.02f;ell(ELFK,HD(0,-.075,-.050),mm(Hm,eul(0,-.30,0)),.120,.090,.110,-9);cone(ELFK,HD(0,.130,-.040),HD(0,.215,-.150),.062,.012,X_);for(int s=-1;s<=1;s+=2){cone(ELFK,HD(0,.158,.055),HD(s*.088f,.070,.082),.022,.022,Z_);cone(ELFK,HD(s*.088f,.070,.082),HD(s*.084f,-.080,.066),.022,.020,Z_);cone(ELFK,HD(s*.084f,-.080,.066),CH(s*.060f,.150,.110),.020,.030,Z_);}G=0;
  P*q=ell(EBONE,HD(0,.012,.074),mm(Hm,eul(0,-.06,0)),.064,.094,.030,-9);q->g=7;cone(EBONE,HD(0,.030,.098),HD(0,-.030,.112),.008,.010,X_);leafp(EBONE,HD(0,-.068,.082),Hm,.026,.034,.020,0);
  for(int s=-1;s<=1;s+=2){hornc(HORN,HD(s*.046f,.088,.070),HD(s*.090f,.135,.070),HD(s*.135f,.190,.040),HD(s*.105f,.265,.000),.0135f,9);cone(ELFK,CH(s*.02f,.19,-.02),CH(s*.185f,.120,-.01),.075,.060,Z_);}ell(ELFK,CH(0,.13,.03),Cm,.150,.075,.105,-9);}
 else if(kd!=5){ring(ELG,HD(0,.042,-.004),mm(Hm,eul(0,-.10,0)),.079,.086,.0055,.004);leafp(ELG,HD(0,.056,.084),Hm,.010,.022,.006,0);}
 capc(CH(0,.16,-.005),HD(0,.02,-.005),.074);
 clo(2,HAIR,4,8,ar?.46:.40,.058,.078,.10);for(int i=0;i<4;i++){float x=(i-1.5f)/1.5f;cs[2].a[i]=HD(x*.055f,-.010,-.112f+.020f*x*x);}
 V rs=CH(.172,.135,0),ls=CH(-.172,.135,0),rh=p.gr,lh=p.lh;V re=ik(rs,&rh,.31,.30,tr(Cm,v(.8,-.6,-.6))),le=ik(ls,&lh,.31,.30,tr(Cm,v(-.8,-.6,-.4)));M B=hintM(p.bd),B2=hintM(p.bl);V up=nrm(p.bl);
 V fwd=nrm(sub(sub(lh,mix(lh,rh,p.dr)),v(0,0,-.05)));fwd=nrm(sub(fwd,mul(up,dot(fwd,up))));M Bw=fr(up,fwd);
 for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lh:rh;V zf=tr(Cm,Z_);M Fm=fr(sub(E,W_),zf);PT=s<0?4:2;{V zz=tr(Cm,v(s*.3f,0,1));rec(s<0?6:7,S0,fr(sub(S0,E),zz));rec(s<0?8:9,E,fr(sub(E,W_),zz));rec(s<0?10:11,W_,handf(W_,E,s<0?p.bl:p.bd));if(s>0)rec(18,W_,B);else rec(19,W_,kd==1?Bw:B2);rec(s<0?4:5,S0,mm(Cm,eul(0,0,s*.55f)));}
  G=++GN;{M U=fr(sub(S0,E),zf);cone(LEAG,S0,E,.044,.034,zf);ell(LEAG,add(mix(S0,E,.52),mul(U.z,.020)),U,.032,.078,.030,-9);ell(LEAG,add(mix(S0,E,.46),mul(U.z,-.020)),U,.034,.090,.030,-9);ell(LEAG,add(mix(S0,E,.14),mul(U.x,s*.014f)),U,.048,.074,.052,-9);cone(LEAG,E,W_,.034,.025,zf);ell(LEAG,add(mix(E,W_,.26),mul(Fm.x,s*.010f)),Fm,.032,.082,.036,-9);}G=0;cone(ELS,mix(E,W_,.22),mix(E,W_,.86),.043,.034,zf)->g=2;cyl(ELG,mix(E,W_,.20),Fm,.046,.047,.006,1);cyl(ELG,mix(E,W_,.88),Fm,.036,.037,.006,1);leafp(ELS,add(E,mul(nrm(sub(mul(E,2),add(S0,W_))),.012)),Fm,.040,.058,.040,2);
  if(kd==7){cone(ELFK,S0,mix(S0,E,.98),.054,.047,zf);cone(ELFK,E,mix(E,W_,.78),.046,.070,zf);}M Q=mm(Cm,eul(0,0,s*.55f));for(int k=2;k>=(kd==7?3:0);k--){P*q=ell(ELS,add(S0,tr(Q,v(s*(.010f+.012f*k),.004f-.032f*k,0))),Q,.086f-.006f*k,.078f-.004f*k,.090f-.006f*k,-.018);q->g=2;}leafp(ELG,add(S0,tr(Q,v(s*.012f,.078,0))),mm(Q,eul(0,0,s*.35f)),.030,.050,.050,0);
  fist(GLOVE,W_,E,s<0?B2:B,.80);if(kd==0)sabre(W_,s<0?B2:B,s<0?-1:1);}
 PT=2;
 if(GD){for(int s=-1;s<=1;s+=2){PT=s<0?4:2;V S0=s<0?ls:rs;M Q=mm(Cm,eul(0,0,s*.45f));for(int k=2;k>=0;k--){P*q=ell(ELS,add(S0,tr(Q,v(s*(.014f+.012f*k),.010f-.036f*k,0))),Q,.112f-.006f*k,.098f-.004f*k,.118f-.006f*k,-.020);q->g=2;}cone(ELG,add(S0,tr(Q,v(s*.03f,.10,0))),add(S0,tr(Q,v(s*.10f,.20,-.02))),.016,.002,Z_);}
  PT=1;P*q=ell(ELS,HD(0,-.004,.004),Hm,.084,.106,.098,-9);q->g=2;leafp(ELG,HD(0,-.02,.094),mm(Hm,eul(0,.05,0)),.009,.085,.016,0);for(int s=-1;s<=1;s+=2)box(BPL,HD(s*.030f,.010,.090),mm(Hm,eul(s*.35f,0,s*.25f)),.018,.0045,.010,.002);leafp(ELFK==0?0:HAIR,HD(0,.150,-.05),mm(Hm,eul(0,-.55,0)),.016,.150,.070,0);
  PT=2;if(kd==2){V tp=add(rh,mul(B.y,1.16f));cone(BOWM,add(rh,mul(B.y,-.74)),tp,.0155,.0135,B.z);cone(ELG,add(tp,mul(B.y,-.05)),add(tp,mul(B.y,.04)),.021,.016,B.z);P*w=blade(SABRE,tp,B,.044,.014,.34,.20);w->f=0;cone(ELG,add(rh,mul(B.y,-.74)),add(rh,mul(B.y,-.84)),.018,.002,B.z);
  PT=4;V n=nrm(p.bl),y=nrm(sub(Y_,mul(n,n.y)));M Sm=fr(y,n);V c=add(lh,add(mul(n,.055),mul(y,-.10)));P*sh=ell(KIND_WILD?BARK:SHLD,c,Sm,.285,KIND_WILD?.56f:.600f,.052,-9);(void)sh;if(KIND_WILD)for(int k=0;k<11;k++){float a_=k*.571f;V o=add(mul(Sm.x,sinf(a_)*.255f),mul(Sm.y,cosf(a_)*.50f));V a0=add(c,o),d_=add(mul(o,.24f+.12f*(k%3)),mul(n,.05f));thorn(BARK,a0,add(a0,mul(d_,.35f)),add(a0,mul(d_,.7f)),add(a0,d_),.026f,3);if(k%2)strand(add(c,add(mul(o,.94f),mul(n,.030f))),add(c,add(mul(o,.6f),mul(n,.062f))),add(c,add(mul(o,.3f),mul(n,.066f))),add(c,mul(n,.066f)),.012f,.017f,4);}ell(ELG,add(c,mul(n,.045)),Sm,.060,.085,.030,-9);rec(19,lh,Sm);}}
 if(kd==6||kd==8){PT=2;float L=kd==8?1.42f:1.22f;cone(GLOVE,add(rh,mul(B.y,-.30)),add(rh,mul(B.y,.10)),.017,.018,B.z);ell(ELG,add(rh,mul(B.y,-.32)),B,.032,.034,.022,-9);for(int s=-1;s<=1;s+=2)hornc(ELG,add(rh,mul(B.y,.11)),add(rh,add(mul(B.x,s*.10f),mul(B.y,.09))),add(rh,add(mul(B.x,s*.19f),mul(B.y,.13))),add(rh,add(mul(B.x,s*.15f),mul(B.y,.24))),.021f,5);P*w=blade(SABRE,add(rh,mul(B.y,.12)),B,kd==8?.070f:.056f,.018,L,.30);w->f=0;if(kd==8)for(int k=0;k<4;k++)ell(CRYS,add(rh,mul(B.y,.26f+.22f*k)),B,.010,.045,.026,-9);
  for(int s=-1;s<=1;s+=2){PT=s<0?4:2;V S0=s<0?ls:rs;M Q=mm(Cm,eul(0,0,s*.55f));P*q=ell(ELS,add(S0,tr(Q,v(s*.03f,.040,0))),Q,.140,.118,.145,-.015);q->g=2;for(int k=0;k<3;k++)leafp(ELG,add(S0,tr(Q,v(s*(.06f+.02f*k),.12f+.015f*k,(k-1)*.07f))),mm(Q,eul(0,(k-1)*.35f,s*.45f)),.010,.105,.030,0);}
  PT=32;P*q=ell(ELS,CH(0,.045,.012),Cm,.176,.170,.134,-9);(void)q;leafp(ELG,CH(0,.05,.140),mm(Cm,eul(0,-.1,0)),.030,.095,.014,0);for(int s=-1;s<=1;s+=2)leafp(ELG,CH(s*.070f,.09,.128),mm(Cm,eul(s*.4f,-.1,s*-.7f)),.020,.080,.012,0);
  if(kd==8){PT=1;for(int s=-1;s<=1;s+=2){V A=HD(s*.05f,.10,.02);hornc(ELG,A,HD(s*.14f,.19,-.02),HD(s*.20f,.30,.0),HD(s*.15f,.44,.05),.018f,7);hornc(ELG,HD(s*.11f,.19,-.01),HD(s*.18f,.22,.03),HD(s*.24f,.27,.05),HD(s*.27f,.34,.04),.012f,5);hornc(ELG,HD(s*.165f,.30,.01),HD(s*.21f,.34,-.02),HD(s*.26f,.40,-.04),HD(s*.27f,.47,-.03),.011f,5);}ell(CRYS,HD(0,.135,.075),Hm,.014,.028,.012,-9);}}
 if(kd==4){PT=2;cone(BOWM,add(rh,mul(B.y,-.72)),add(rh,mul(B.y,.62)),.0165,.0165,B.z);for(int e=-1;e<=1;e+=2){V a=add(rh,mul(B.y,e>0?.60f:-.70f));M Be=fr(mul(B.y,e),mul(B.z,1));cone(ELG,sub(a,mul(Be.y,.06)),add(a,mul(Be.y,.03)),.022,.019,B.z);P*w=blade(SABRE,a,Be,.040,.013,.62,.26);w->f=-.24f;w->br+=.12f;leafp(ELG,add(a,mul(Be.x,-.03)),Be,.030,.050,.010,0);}for(int s=-1;s<=1;s+=2)leafp(ELFC==0?0:HAIR,HD(s*.10f,.02,-.10),mm(Hm,eul(0,.9,s*.4f)),.014,.12,.010,0);}
 if(kd==5){for(int s=-1;s<=1;s+=2){PT=s<0?4:2;V W_=s<0?lh:rh;M b=s<0?B2:B;cone(GLOVE,add(W_,mul(b.y,-.07)),add(W_,mul(b.y,.06)),.014,.0135,b.z);cone(ELG,add(W_,add(mul(b.y,.065),mul(b.x,-.05))),add(W_,add(mul(b.y,.065),mul(b.x,.05))),.010,.010,b.z);P*w=blade(SABRE,add(W_,mul(b.y,.07)),b,.027,.011,.44,.20);w->f=.35f*(s<0?1:-1);w->br+=.06f;}PT=32;for(int k=0;k<5;k++)cone(SABRE,CH(-.12f+.05f*k,.10-.045f*k,.118),CH(-.10f+.05f*k,-.01-.045f*k,.126),.010,.004,X_);}
 if(kd==7){PT=2;cone(GLOVE,add(rh,mul(B.y,-.07)),add(rh,mul(B.y,.06)),.014,.0135,B.z);cone(ELG,add(rh,add(mul(B.y,.065),mul(B.x,-.04))),add(rh,add(mul(B.y,.065),mul(B.x,.04))),.009,.009,B.z);P*w=blade(SABRE,add(rh,mul(B.y,.07)),B,.026,.010,.36,.22);w->f=-.30f;w->br+=.06f;}
 else if(MG){PT=2;V tp=add(rh,mul(B.y,.70));cone(BOWM,add(rh,mul(B.y,-.95)),tp,.013,.017,B.z);G=0;for(int k=0;k<3;k++){float a_=k*2.094f;V o=add(mul(B.x,cosf(a_)),mul(B.z,sinf(a_)));hornc(ELG,tp,add(tp,add(mul(o,.09),mul(B.y,.03))),add(tp,add(mul(o,.10),mul(B.y,.14))),add(tp,add(mul(o,.02),mul(B.y,.24))),.013f,5);}ell(CRYS,add(tp,mul(B.y,.115)),B,.032,.060,.032,-9);if(kd==7){for(int s=-1;s<=1;s+=2){ring(ELG,add(tp,mul(B.y,.12)),mm(B,eul(0,1.5708f,s*.5f)),.155,.155,.010,.0);}cone(ELG,add(tp,mul(B.y,.26)),add(tp,mul(B.y,.40)),.014,.002,B.z);}
  PT=1;for(int k=-2;k<=2;k++)cone(ELG,HD(k*.034f,.075-.008f*abs(k),.070-.018f*abs(k)),HD(k*.060f,.205-.030f*abs(k),.045-.02f*abs(k)),.0085,.0015,X_);ell(CRYS,HD(0,.066,.090),Hm,.009,.016,.007,-9);PT=4;}
 PT=4;if(kd==1){V mid=lh;V tp[2];G=++GN;for(int s=-1;s<=1;s+=2){V l=add(mid,mul(up,s*.04f));cone(BOWM,mid,l,.017,.016,Bw.z);for(int k=1;k<=6;k++){float t=k/6.f;float bx=.055f*sinf(t*2.6f)-(.11f+.13f*p.dr)*t*t;if(k==6)bx+=.035f;V c=add(mid,add(mul(up,s*(.04f+.58f*t*(1-.07f*p.dr))),mul(Bw.z,bx)));cone(BOWM,l,c,.016f-.0085f*(k-1)/6,.016f-.0085f*t,Bw.x);l=c;}tp[(s+1)/2]=l;}G=0;V rest=mul(add(tp[0],tp[1]),.5);V nk=mix(rest,rh,ss(0,.12f,p.dr));for(int s=0;s<2;s++);(void)nk;
  }
 if(KIND_WILD){static const float AH[9]={.62f,1.05f,.42f,0,.90f,.34f,1.35f,0,0};float ah=AH[kd];PT=1;
  /* branches have grown through the skull */
  for(int s=-1;s<=1;s+=2){float h=ah*(s<0&&kd==4?.35f:s<0&&kd==0?.70f:1),y0=GD?.085f:.070f;V A=HD(s*.050f,y0,.0),D=HD(s*(.125f+.05f*h),y0+.30f*h,.045f*h);hornc(BARK,A,HD(s*.095f,y0+.055f,-.035f),HD(s*(.165f+.03f*h),y0+.13f*h,-.02f),D,.0195f,7);
   for(int k=0;k<(h>.8f?3:2);k++){float t=.36f+.25f*k;V b=mix(A,D,t);b=add(b,tr(Hm,v(s*.030f,0,-.010f)));hornc(BARK,b,add(b,tr(Hm,v(s*.035f*h,.02f,(k&1?-.03f:.03f)))),add(b,tr(Hm,v(s*.070f*h,.06f*h,(k&1?-.04f:.05f)))),add(b,tr(Hm,v(s*(.075f+.015f*k)*h,.125f*h,(k&1?-.035f:.07f)))),.0125f-.0015f*k,4);}
   ell(GLOWG,HD(s*.0300f,.0085f,GD?.0965f:kd==5?.0830f:.0805f),Hm,.0100,.0062,.0070,-9);}
  strand(HD(-.075f,-.06f,.045f),HD(-.085f,.02f,.075f),HD(-.050f,.070f,.092f),HD(-.030f,.125f,.040f),.0105f,.0070f,6);strand(HD(-.060f,-.085f,.050f),HD(-.030f,-.030f,.105f),HD(-.075f,.040f,.085f),HD(-.085f,.080f,.010f),.0075f,.0055f,6);
  /* the breast is open and something shines there */
  PT=32;V hc=CH(-.055f,.050f,GD||kd==6?.150f:.112f);ell(BLK,hc,mm(Cm,eul(-.3f,0,.4f)),.044,.062,.022,-9);ell(GLOWG,add(hc,tr(Cm,v(0,0,.010f))),mm(Cm,eul(-.3f,0,.4f)),.017,.034,.016,-9);
  for(int k=0;k<7;k++){float a=k*.898f;V o=tr(Cm,v(cosf(a)*.040f,sinf(a)*.058f,0));thorn(BARK,add(hc,o),add(hc,add(mul(o,1.15f),tr(Cm,v(0,0,.030f)))),add(hc,add(mul(o,.95f),tr(Cm,v(0,0,.050f)))),add(hc,add(mul(o,.45f),tr(Cm,v(0,0,.062f)))),.0145f,3);}
  strand(CH(-.08f,-.14f,.105f),CH(-.17f,-.02f,.11f),CH(-.15f,.10f,.10f),CH(-.10f,.20f,.02f),.020f,.015f,7);strand(CH(.11f,-.13f,.09f),CH(.02f,-.04f,.135f),CH(.14f,.06f,.125f),CH(.13f,.19f,.0f),.015f,.011f,7);strand(CH(.08f,-.15f,-.10f),CH(-.08f,-.02f,-.15f),CH(.08f,.10f,-.15f),CH(-.10f,.20f,-.05f),.019f,.014f,7);
  for(int k=0;k<3;k++)ell(FUNG,CH(.115f+.030f*k,.175f-.050f*k,-.075f+.020f*k),mm(Cm,eul(.6f,0,-.25f)),.062f-.010f*k,.018f,.052f-.008f*k,-9);
  if(kd==6||kd==1)for(int k=0;k<4;k++){V a=CH((k-1.5f)*.075f,.13f,-.115f);hornc(BARK,a,add(a,tr(Cm,v((k-1.5f)*.05f,.08f,-.07f))),add(a,tr(Cm,v((k-1.5f)*.11f,.20f,-.10f))),add(a,tr(Cm,v((k-1.5f)*.13f,.34f+.07f*(k&1),-.06f))),.022f,5);}
  PT=64;for(int k=0;k<8;k++){float a=k*.785f+.2f;V a0=PE(sinf(a)*.135f,.045f,cosf(a)*.112f);hornc(ROOTM,a0,add(a0,tr(Pm,v(sinf(a)*.03f,-.07f,cosf(a)*.03f))),add(a0,tr(Pm,v(sinf(a)*.05f,-.17f,cosf(a)*.05f))),add(a0,tr(Pm,v(sinf(a)*.035f,-.27f-.06f*(k%3),cosf(a)*.035f))),.0150f,5);}
  /* one arm is more root than flesh */
  PT=4;{V d0=nrm(sub(le,ls)),x0=nrm(crs(d0,Z_)),z0=crs(x0,d0),d1=nrm(sub(lh,le)),x1=nrm(crs(d1,Z_)),z1=crs(x1,d1);for(int k=0;k<3;k++){float a=k*2.1f;V l=add(ls,add(mul(x0,cosf(a)*.050f),mul(z0,sinf(a)*.050f)));for(int i=1;i<=10;i++){float t=i/10.f,b=a+t*4.2f;V q=t<.5f?add(mix(ls,le,t*2),add(mul(x0,cosf(b)*.047f),mul(z0,sinf(b)*.047f))):add(mix(le,lh,t*2-1),add(mul(x1,cosf(b)*.046f),mul(z1,sinf(b)*.046f)));cone(ROOTM,l,q,.0150f-.0005f*i,.0145f-.0005f*i,Z_);l=q;}}
   for(int k=0;k<3;k++){V a0=mix(le,lh,.05f+.28f*k),o=nrm(add(mul(x1,-1),mul(z1,k-1.f)));thorn(BARK,add(a0,mul(o,.035f)),add(a0,add(mul(o,.07f),mul(d1,-.02f))),add(a0,add(mul(o,.11f),mul(d1,-.05f))),add(a0,add(mul(o,.13f),mul(d1,-.10f))),.0170f,4);}}
 }
 nw=0;CAPID=-1;if(PCS){V nk=CH(0,.215,-.002);
  #define ST(P_,c,d,R_) {CAPID++;PT=P_;G=0;if(nw<16)WD[nw++]=c;ell(GORE,c,fr(d,X_),R_,.030,R_,-9);cone(BONE,sub(c,mul(d,.02)),add(c,mul(d,.050)),.014,.017,Z_);for(int k=0;k<4;k++){float a_=k*1.6f;V o=add(mul(fr(d,X_).x,cosf(a_)*R_*.7f),mul(fr(d,X_).z,sinf(a_)*R_*.7f));cone(GORE,add(c,o),add(add(c,mul(o,1.25f)),mul(d,.035f+.03f*(k&1))),.010,.004,Z_);}}
  V up=tr(Cm,Y_);ST(32,nk,up,.046f) ST(1,add(nk,mul(up,.02)),mul(up,-1),.040f)
  V wc=mix(PE(0,.06,0),CH(0,-.12,0),.4f);V wu=nrm(sub(ch,p.pel));ST(64,wc,wu,.108f) ST(32,wc,mul(wu,-1),.104f)
  PT=32;for(int k=0;k<4;k++){V a=add(wc,v((k-1.5f)*.045f,0,.03f*(k&1)));V m=add(a,v(.03f*(k-1.5f),-.10f-.03f*(k&1),.03));V z=add(m,v(-.03f*(k-1),-.09,-.02));cone(GORE,a,m,.019,.017,Z_);cone(GORE,m,z,.017,.011,Z_);}
  for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re;V d=nrm(sub(E,S0));ST(32,add(S0,mul(d,.010)),d,.050f) ST(s<0?4:2,add(S0,mul(d,-.075)),mul(d,-1),.052f) V h=PE(s*.082f,-.05,0);ST(64,h,v(0,-1,0),.070f) ST(s<0?16:8,add(h,v(0,.055f,0)),Y_,.070f)}}
 PT=127;CAPID=-1;}
static void beast(Pose p){np=0;G=0;GN=20;ncp=0;ncs=0;KD=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);V ch=add(p.pel,add(tr(Pm,v(0,.10,0)),tr(Cm,v(0,.27,.0))));rec(0,p.pel,Pm);rec(2,ch,Cm);rec(1,mix(p.pel,ch,.5),eul((p.py+p.cy)*.5f,(p.pp+p.cp)*.5f,(p.pr+p.cr)*.5f));
 capc(PE(-.06,0,0),PE(.06,0,0),.20);PT=32;G=5;ell(FURR,CH(0,.04,.01),Cm,.285,.250,.215,-9);ell(FURR,CH(0,.20,-.10),Cm,.230,.170,.180,-9);ell(FURR,mix(PE(0,.05,0),CH(0,-.10,.02),.5f),Pm,.205,.200,.180,-9);for(int s=-1;s<=1;s+=2)ell(FURR,CH(s*.13f,.06,.12),Cm,.135,.120,.110,-9);G=0;
 for(int s=-1;s<=1;s+=2)for(int k=0;k<3;k++)ell(BARK,CH(s*(.10f+.075f*k),.22f-.05f*k,-.21f+.03f*k),mm(Cm,eul(s*.3f*k,-.35,s*.2f)),.075,.130,.040,-9);
 ring(ELG,CH(0,.10,.0),mm(Cm,eul(0,-.18,0)),.300,.232,.014,.020);ell(SHLD,CH(0,.03,.235),mm(Cm,eul(0,-.12,0)),.095,.120,.022,-9);for(int k=0;k<5;k++){V a=CH((k-2)*.075f,.30f-.02f*abs(k-2),-.17f);hornc(BARK,a,add(a,v(0,.07,-.03)),add(a,v((k-2)*.03f,.13,-.08)),add(a,v((k-2)*.05f,.17f+.05f*(k&1),-.12)),.022f,4);}
 PT=64;ell(FURR,PE(0,-.03,0),Pm,.205,.150,.175,-9);cyl(GLOVE,PE(0,.055,0),Pm,.205,.200,.028,1.12);ell(ELG,PE(0,.050,.180),Pm,.050,.055,.018,-9);clo(0,ELFC,4,8,.52,.105,.125,.16);for(int i=0;i<4;i++)cs[0].a[i]=PE((i-1.5f)*.07f,.02,.205f-.02f*fabsf(i-1.5f));clo(1,ELFC,4,8,.54,.115,.14,.18);for(int i=0;i<4;i++)cs[1].a[i]=PE((i-1.5f)*.075f,.02,-.205f+.02f*fabsf(i-1.5f));
 for(int s=-1;s<=1;s+=2){PT=s<0?16:8;V h=PE(s*.130f,-.03,0);V an=s<0?p.fl:p.fr;an.x+=s*.05f;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0),Ff=eul(yw,0,0);V kn=ik(h,&an,.44,.44,tr(Ff,v(s*.2f,0,1)));capc(h,kn,.14);M T=fr(sub(h,kn),Ff.z),S=fr(sub(kn,an),Ff.z);rec(s<0?12:13,h,T);rec(s<0?14:15,kn,S);rec(s<0?16:17,an,F);
  G=++GN;ell(FURR,add(mix(h,kn,.40),mul(T.z,.015)),T,.125,.230,.135,-9);cone(FURR,h,kn,.120,.075,Ff.z);G=0;ell(BARK,add(kn,mul(S.z,.03)),S,.072,.085,.065,-9);G=++GN;cone(FURR,kn,an,.075,.048,Ff.z);ell(FURR,add(mix(kn,an,.30),mul(S.z,-.02)),S,.080,.140,.085,-9);G=0;cyl(ELG,mix(kn,an,.66),S,.066,.062,.022,1);ell(FURR,add(an,tr(F,v(0,.02,0))),F,.078,.060,.080,-9);
  for(int k=-1;k<=1;k+=2)cone(HORN,add(an,tr(F,v(k*.034f,-.025,.03))),add(an,tr(F,v(k*.040f,-.070,.125))),.046,.026,Y_);}
 PT=1;V hd=add(CH(0,.245,.110),tr(Hm,v(0,.075,.090)));rec(3,hd,Hm);G=++GN;cone(FURR,CH(0,.20,.02),HD(0,.0,-.04),.150,.100,Z_);ell(FURR,HD(0,-.12,-.06),Hm,.120,.150,.100,-9);G=++GN;{P*q=cone(EBONE,HD(0,-.165,.215),HD(0,.035,.0),.040,.088,tr(Hm,Z_));q->g=7;}ell(EBONE,HD(0,.045,-.025),Hm,.092,.085,.095,-9);cone(EBONE,HD(-.040,.035,.075),HD(.040,.035,.075),.022,.022,Y_);G=0;cone(EBONE,HD(0,-.085,-.010),HD(0,-.215,.170),.045,.024,Z_);for(int k=0;k<4;k++)for(int s=-1;s<=1;s+=2)cone(EBONE,HD(s*.026f,-.150f-.012f*k,.200f-.030f*k),HD(s*.028f,-.190f-.012f*k,.200f-.030f*k),.0085,.002,Z_);
 for(int s=-1;s<=1;s+=2){V A=HD(s*.065f,.105,-.02),T1=HD(s*.30f,.20,-.10),T2=HD(s*.46f,.42,-.02),T3=HD(s*.36f,.66,.10);hornc(EBONE,A,T1,T2,T3,.034f,10);for(int k=0;k<4;k++){float t=.28f+.19f*k,u=1-t;V q=add(add(mul(A,u*u*u),mul(T1,3*u*u*t)),add(mul(T2,3*u*t*t),mul(T3,t*t*t)));V d=v(s*(.02f+.05f*(k&1)),.10f+.03f*k,.12f-.05f*k);if(k&1)d=v(s*.13f,.06f,-.04f);hornc(EBONE,q,add(q,mul(d,.5)),add(q,add(mul(d,.9),v(0,.02,0))),add(q,add(mul(d,1.35f),v(0,.05,0))),.018f,5);}cone(FURR==0?0:HAIR,HD(s*.10f,.045,-.05),HD(s*.21f,.010,-.08),.034,.006,Z_);}
 M B=bladeM(&p,Cm);V rs=CH(.310,.130,0),ls=CH(-.310,.130,0),rh=p.gr;V re=ik(rs,&rh,.37,.36,tr(Cm,v(.8,-.6,-.5)));V g=rh;V lt=mix(p.lh,add(g,mul(B.y,-.24)),p.lw);V le=ik(ls,&lt,.37,.36,tr(Cm,v(-.8,-.6,-.4)));
 PT=2;cone(BARK,add(g,mul(B.y,-.42)),add(g,mul(B.y,.30)),.030,.040,B.z);cone(BARK,add(g,mul(B.y,.28)),add(g,mul(B.y,1.05)),.045,.115,B.z);ell(BARK,add(g,mul(B.y,1.08)),B,.125,.110,.125,-9);for(int k=0;k<3;k++)cyl(ELG,add(g,mul(B.y,.42f+.24f*k)),B,.072f+.020f*k,.076f+.020f*k,.018,1);for(int k=0;k<9;k++){float a_=k*2.4f;V o=add(mul(B.x,cosf(a_)),mul(B.z,sinf(a_)));V c=add(g,add(mul(B.y,.66f+.055f*k),mul(o,.075f+.005f*k)));cone(HORN,c,add(c,add(mul(o,.10),mul(B.y,.03))),.022,.002,B.y);}
 for(int s=-1;s<=1;s+=2){PT=s<0?4:2;V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lt:rh;V zf=tr(Cm,v(s*.3f,0,1));M Fm=fr(sub(E,W_),zf),U=fr(sub(S0,E),zf);rec(s<0?6:7,S0,U);rec(s<0?8:9,E,Fm);rec(s<0?10:11,W_,handf(W_,E,(s>0||p.lw>.5f)?B.y:p.bl));if(s>0)rec(18,g,B);rec(s<0?4:5,S0,mm(Cm,eul(0,0,s*.5f)));G=++GN;ell(FURR,S0,U,.135,.145,.140,-9);cone(FURR,S0,E,.105,.080,zf);ell(FURR,add(mix(S0,E,.45),mul(U.z,.02)),U,.095,.150,.095,-9);G=++GN;cone(FURR,E,W_,.080,.062,zf);ell(FURR,mix(E,W_,.35),Fm,.092,.160,.092,-9);G=0;
  for(int k=0;k<3;k++)ell(BARK,add(S0,tr(mm(Cm,eul(0,0,s*(.5f+.25f*k))),v(s*.03f,.105f-.035f*k,0))),mm(Cm,eul(0,0,s*(.5f+.25f*k))),.125,.045,.140,-9);ell(BARK,add(mix(E,W_,.45),mul(Fm.x,s*.055f)),Fm,.045,.150,.080,-9);cyl(ELG,mix(E,W_,.80),Fm,.074,.072,.024,1);
  if(s<0)HS_=np;if(s>0||p.lw>.5f)fist(BPL,W_,E,B,1.5);else{openh(BPL,W_,E,zf,s,1.5);V dn=nrm(sub(W_,E));M h=fr(mul(dn,-1),zf);for(int k=0;k<4;k++){V a2=add(W_,add(mul(dn,.105f),add(mul(h.z,(k-1.5f)*.035f),mul(h.x,-s*.062f))));cone(HORN,a2,add(a2,add(mul(dn,.050f),mul(h.x,-s*.035f))),.014,.002,zf);}}if(s<0)HE_=np;}
 nw=0;CAPID=-1;if(PCS){V nk=CH(0,.24,.05);V up=nrm(sub(hd,CH(0,.1,0)));ST(32,nk,up,.105f) ST(1,add(nk,mul(up,.05)),mul(up,-1),.090f) V wc=mix(PE(0,.06,0),CH(0,-.12,0),.4f);V wu=nrm(sub(ch,p.pel));ST(64,wc,wu,.175f) ST(32,wc,mul(wu,-1),.170f) for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re;V d=nrm(sub(E,S0));ST(32,S0,d,.105f) ST(s<0?4:2,add(S0,mul(d,-.10)),mul(d,-1),.095f) V h=PE(s*.130f,-.06,0);ST(64,h,v(0,-1,0),.105f) ST(s<0?16:8,add(h,v(0,.09,0)),Y_,.108f)}}
 PT=127;CAPID=-1;}
/* ---------- the beast folk ----------
   t: 0 the bull with a great axe, 1 the goat-legged with a cleaver, 2 the shaman under a skull */
static void strand(V a,V b,V c,V d,float r0,float r1,int n){V l=a;for(int i=1;i<=n;i++){float t=i/(float)n,u=1-t,s=(i-1)/(float)n;V q=add(add(mul(a,u*u*u),mul(b,3*u*u*t)),add(mul(c,3*u*t*t),mul(d,t*t*t)));cone(ROOTM,l,q,r0+(r1-r0)*s,r0+(r1-r0)*t,Z_);l=q;}}
static void axe(V g,M B,float at,float sd,float hx,float hy){/* a broad iron leaf with a worn edge */V c=add(g,add(mul(B.y,at),mul(B.x,sd*hx*.80f)));ell(SABRE,c,B,hx,hy,.030f,-9);ell(SABRE,add(c,mul(B.x,sd*hx*.50f)),B,hx*.60f,hy*1.12f,.019f,-9);cone(SABRE,add(c,mul(B.y,hy*.80f)),add(c,add(mul(B.y,hy*1.42f),mul(B.x,sd*hx*.55f))),.018f,.003f,B.x);cone(SABRE,add(c,mul(B.y,-hy*.80f)),add(c,add(mul(B.y,-hy*1.42f),mul(B.x,sd*hx*.70f))),.018f,.003f,B.x);}
static void kin(Pose p,int t){np=0;G=0;GN=20;ncp=0;ncs=0;KD=0;const float w=t==0?1.f:t==1?.70f:.62f,lw=t==0?1.f:t==1?.70f:.60f,a_=t==0?1.f:t==1?.68f:.56f;const float sw=t==0?.310f:t==1?.200f:.175f,sy=.135f,u1=t==0?.37f:.33f,u2=t==0?.37f:.32f;
 M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);V ch=add(p.pel,add(tr(Pm,v(0,.10,0)),tr(Cm,v(0,.27,.0))));rec(0,p.pel,Pm);rec(2,ch,Cm);rec(1,mix(p.pel,ch,.5),eul((p.py+p.cy)*.5f,(p.pp+p.cp)*.5f,(p.pr+p.cr)*.5f));
 capc(PE(-.05*w,0,0),PE(.05*w,0,0),.19*w);PT=32;
 G=5;ell(FLESH,CH(0,.045,.0),Cm,.265*w,.215,.180*w,-9);for(int s=-1;s<=1;s+=2){ell(FLESH,CH(s*.110f*w,.085,.105*w),mm(Cm,eul(s*.25f,0,s*.12f)),.120*w,.088,.085*w,-9);ell(FLESH,CH(s*.170f*w,-.020,-.040*w),mm(Cm,eul(0,0,s*-.15f)),.080*w,.170,.105*w,-9);ell(FLESH,CH(s*.120f*w,.180,-.030*w),Cm,.130*w,.075,.095*w,-9);}ell(FLESH,mix(PE(0,.05,0),CH(0,-.10,.01),.5f),Pm,.175*w,.185,.145*w,-9);for(int s=-1;s<=1;s+=2)for(int k=0;k<3;k++)ell(FLESH,CH(s*.040f*w,-.075f-.062f*k,(.132f-.006f*k)*w),Cm,.040*w,.031,.030*w,-9);G=0;
 /* the mane goes down the back and the breast */
 G=++GN;ell(FURR,CH(0,.180,-.115*w),Cm,.205*w,.150,.120*w,-9);ell(FURR,CH(0,.020,-.150*w),Cm,.125*w,.190,.070*w,-9);G=0;for(int k=0;k<9;k++){float x=(k-4)*.048f*w;hornc(FURR,CH(x,.235f-.012f*abs(k-4),-.10*w),CH(x*1.15f,.245f,-.20*w),CH(x*1.25f,.150f,-.245*w),CH(x*1.35f,.040f-.03f*(k%3),-.215*w),.036f*w,5);}
 for(int k=0;k<7;k++){float x=(k-3)*.040f*w;hornc(FURR,CH(x,.200f-.010f*abs(k-3),.070*w),CH(x*1.1f,.150f,.170*w),CH(x*1.05f,.060f,.190*w),CH(x*.8f,-.030f-.025f*(k%2),.165*w),.026f*w,5);}
 /* a strap of hide, and what he took from the elves */
 ring(GLOVE,CH(0,.02,0),mm(Cm,eul(0,.05f,.70f)),.262*w,.188*w,.012,.022);for(int k=0;k<(t==0?3:2);k++){V c=CH((-.125f+.115f*k)*w,.125f-.105f*k,(.180f-.010f*abs(k-1))*w);ell(BONE,c,mm(Cm,eul(-.2f,.1f,.3f*k)),.040,.046,.034,-9);for(int q=-1;q<=1;q+=2)ell(BLK,add(c,tr(Cm,v(q*.014f,.004,.028))),Cm,.0095,.0105,.010,-9);cone(BONE,add(c,tr(Cm,v(0,-.024,.012))),add(c,tr(Cm,v(0,-.048,.014))),.022,.015,X_);}
 if(t<2){/* one shoulder in iron */M Q=mm(Cm,eul(0,0,-.5f));for(int k=0;k<3;k++)ell(RUSTB,add(CH(-sw,sy,0),tr(Q,v(-(.020f+.022f*k)*a_,(.050f-.048f*k)*a_,0))),Q,(.150f-.010f*k)*a_,(.078f)*a_,(.158f-.010f*k)*a_,-.012f*a_);for(int k=0;k<3;k++)hornc(HORN,add(CH(-sw,sy,0),tr(Q,v(-.03f*a_,.110f*a_,(k-1)*.075f*a_))),add(CH(-sw,sy,0),tr(Q,v(-.05f*a_,.18f*a_,(k-1)*.09f*a_))),add(CH(-sw,sy,0),tr(Q,v(-.10f*a_,.23f*a_,(k-1)*.10f*a_))),add(CH(-sw,sy,0),tr(Q,v(-.16f*a_,.25f*a_,(k-1)*.10f*a_))),.026f*a_,4);}
 if(t==2){for(int k=0;k<9;k++){float a=(k-4)*.30f;V c=CH(sinf(a)*.135f,.155f-.075f*cosf(a),.045f+.085f*cosf(a));cone(BONE,c,add(c,tr(Cm,v(0,-.055f-.02f*(k%2),.012f))),.0085f,.003f,X_);}for(int s=-1;s<=1;s+=2)ell(FURR,CH(s*.150f,.175,-.010),mm(Cm,eul(0,0,s*-.35f)),.095,.052,.095,-9);}
 /* loins */
 PT=64;ell(FURR,PE(0,-.03,0),Pm,.200*w,.145,.170*w,-9);cyl(GLOVE,PE(0,.055,0),Pm,.192*w,.190*w,.026,1.08);ell(BONE,PE(0,.050,.185*w),Pm,.040,.048,.030,-9);for(int q=-1;q<=1;q+=2)ell(BLK,PE(q*.014f,.055,.185f*w+.026f),Pm,.010,.011,.010,-9);
 for(int k=0;k<10;k++){float a=k*.628f+.3f;V a0=PE(sinf(a)*.170f*w,.0f,cosf(a)*.145f*w);hornc(FURR,a0,add(a0,tr(Pm,v(sinf(a)*.05f,-.08,cosf(a)*.05f))),add(a0,tr(Pm,v(sinf(a)*.05f,-.17,cosf(a)*.05f))),add(a0,tr(Pm,v(sinf(a)*.03f,-.24f-.05f*(k%3),cosf(a)*.03f))),.036f*w,4);}
 {float cw=t==0?.105f:.070f,L=t==0?.52f:t==1?.42f:.62f;clo(0,ELFC,4,8,L,cw,cw*1.2f,.20);for(int i=0;i<4;i++)cs[0].a[i]=PE((i-1.5f)*(cw*.66f),.02,(.200f-.02f*fabsf(i-1.5f))*w);clo(1,ELFC,4,8,L,cw*1.1f,cw*1.3f,.22);for(int i=0;i<4;i++)cs[1].a[i]=PE((i-1.5f)*(cw*.7f),.02,(-.200f+.02f*fabsf(i-1.5f))*w);if(t==2){clo(2,ELFC,5,9,.80,.115,.21,.35);for(int i=0;i<5;i++)cs[2].a[i]=CH((i-2)*.070f,.19f-.01f*abs(i-2),-.150f+.020f*abs(i-2));}}
 for(int s=-1;s<=1;s+=2){PT=s<0?16:8;V h=PE(s*.130f*(t?.68f:1),-.03,0);V an=s<0?p.fl:p.fr;an.x+=s*(t?-.01f:.05f);float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0),Ff=eul(yw,0,0);V kn=ik(h,&an,.44,.44,tr(Ff,v(s*.2f,0,1)));capc(h,kn,.13*lw);M T=fr(sub(h,kn),Ff.z),S=fr(sub(kn,an),Ff.z);rec(s<0?12:13,h,T);rec(s<0?14:15,kn,S);rec(s<0?16:17,an,F);
  G=++GN;ell(FURR,add(mix(h,kn,.38),mul(T.z,.018)),T,.122*lw,.225,.135*lw,-9);cone(FURR,h,kn,.115*lw,.070*lw,Ff.z);G=0;ell(FURR,add(kn,mul(S.z,.02)),S,.070*lw,.080,.068*lw,-9);
  /* the shin of an animal: it goes back and down to the hoof */
  {V hk=add(mix(kn,an,.50),mul(S.z,-.085f*lw));G=++GN;cone(FURR,kn,hk,.072*lw,.050*lw,Ff.z);cone(FURR,hk,add(an,tr(F,v(0,.0,-.005))),.050*lw,.040*lw,Ff.z);ell(FURR,hk,S,.050*lw,.062,.056*lw,-9);G=0;hornc(FURR,hk,add(hk,mul(S.z,-.05*lw)),add(hk,add(mul(S.z,-.075*lw),v(0,-.04,0))),add(hk,add(mul(S.z,-.070*lw),v(0,-.095,0))),.034f*lw,4);}
  for(int k=0;k<6;k++){float a=k*1.047f;V o=tr(F,v(sinf(a)*.040f*lw,0,cosf(a)*.040f*lw));hornc(FURR,add(an,add(o,v(0,.035,0))),add(an,add(mul(o,1.7f),v(0,.010,0))),add(an,add(mul(o,2.0f),v(0,-.020,0))),add(an,add(mul(o,2.0f),v(0,-.050,0))),.026f*lw,4);}
  for(int k=-1;k<=1;k+=2)cone(HORN,add(an,tr(F,v(k*.024f*lw,-.020,.005))),add(an,tr(F,v(k*.030f*lw,-.064,.070*lw+.02f))),.042*lw+.004f,.028*lw+.003f,Y_);if(t<2&&s>0)cyl(RUSTB,add(kn,mul(S.z,.012)),S,.082*lw,.078*lw,.050,1);}
 /* the head */
 PT=1;V hd=add(CH(0,t==0?.235f:t==1?.215f:.250f,t==0?.105f:t==1?.100f:.020f),tr(Hm,v(0,t==0?.060f:t==1?.045f:.080f,t==0?.060f:t==1?.060f:.012f)));rec(3,hd,Hm);G=++GN;cone(FURR,CH(0,.165,.005),HD(0,-.02,-.035),t==0?.150f:.080f,t==0?.115f:.064f,Z_);G=0;
 if(t==0){G=++GN;ell(FURR,HD(0,.020,-.020),Hm,.112,.108,.122,-9);cone(FURR,HD(0,-.010,.040),HD(0,-.085,.165),.092,.066,tr(Hm,Y_));ell(FLESH,HD(0,-.098,.185),mm(Hm,eul(0,.35f,0)),.074,.056,.052,-9);G=0;cone(FURR,HD(0,-.080,-.010),HD(0,-.155,.150),.060,.040,Z_);ell(BLK,HD(0,-.128,.175),mm(Hm,eul(0,.35f,0)),.046,.012,.050,-9);
  for(int s=-1;s<=1;s+=2){ell(BLK,HD(s*.036f,-.092,.226),Hm,.0135,.0105,.014,-9);ell(BLK,HD(s*.080f,.020,.075),mm(Hm,eul(s*.75f,0,s*.3f)),.024,.017,.016,-9);ell(EMB,HD(s*.084f,.019,.083),Hm,.0105,.0080,.009,-9);hornc(FURR,HD(s*.030f,.055,.105),HD(s*.070f,.062,.110),HD(s*.105f,.048,.070),HD(s*.125f,.030,.030),.026f,4);
   hornc(HORN,HD(s*.080f,.080,-.010),HD(s*.270f,.110,-.040),HD(s*.400f,.150,.050),HD(s*.375f,.330,.170),.055f,12);cone(FURR,HD(s*.105f,.035,-.045),HD(s*.235f,-.010,-.075),.036,.008,Y_);for(int k=0;k<3;k++)cone(BONE,HD(s*(.018f+.018f*k),-.118,.212f-.020f*k),HD(s*(.018f+.018f*k),-.138,.210f-.020f*k),.0075,.0045,Z_);}
  ring(ELG,HD(0,-.138,.232),mm(Hm,eul(0,1.35f,0)),.030,.030,.0065,.0);for(int k=0;k<7;k++){float x=(k-3)*.026f;hornc(FURR,HD(x,.100,.020),HD(x*1.2f,.130,.070),HD(x*1.2f,.090,.115),HD(x*1.1f,.040f-.012f*(k%2),.112),.026f,4);}for(int k=0;k<5;k++){float x=(k-2)*.022f;hornc(FURR,HD(x,-.150,.110),HD(x,-.200,.120),HD(x*1.1f,-.240,.105),HD(x*1.2f,-.285f-.02f*(k%2),.085),.020f,4);}}
 if(t==1){G=++GN;ell(FURR,HD(0,.018,-.018),Hm,.066,.070,.082,-9);cone(FURR,HD(0,.000,.030),HD(0,-.062,.128),.054,.032,tr(Hm,Y_));ell(FLESH,HD(0,-.070,.140),mm(Hm,eul(0,.4f,0)),.033,.026,.026,-9);G=0;cone(FURR,HD(0,-.050,.000),HD(0,-.098,.108),.034,.021,Z_);ell(BLK,HD(0,-.085,.122),mm(Hm,eul(0,.4f,0)),.021,.007,.034,-9);
  for(int s=-1;s<=1;s+=2){ell(BLK,HD(s*.017f,-.064,.162),Hm,.0065,.0055,.008,-9);ell(BLK,HD(s*.050f,.018,.048),mm(Hm,eul(s*.8f,0,s*.25f)),.0165,.0115,.011,-9);ell(EMB,HD(s*.0535f,.018,.054),Hm,.0078,.0050,.0060,-9);hornc(HORN,HD(s*.034f,.070,-.005),HD(s*.075f,.250,-.030),HD(s*.170f,.260,-.210),HD(s*.235f,.060,-.215),.034f,11);cone(FURR,HD(s*.060f,.022,-.030),HD(s*.165f,-.012,-.045),.024,.005,Y_);cone(BONE,HD(s*.013f,-.078,.142),HD(s*.013f,-.093,.142),.0055,.0035,Z_);}
  for(int k=0;k<5;k++){float x=(k-2)*.011f;hornc(HAIR,HD(x,-.095,.085),HD(x*1.2f,-.150,.095),HD(x*1.3f,-.200,.080),HD(x*1.5f,-.255f+.02f*abs(k-2),.055),.0145f,5);}for(int k=0;k<5;k++){float x=(k-2)*.020f;hornc(FURR,HD(x,.075,.000),HD(x*1.1f,.095,.035),HD(x*1.1f,.070,.066),HD(x,.035,.072),.017f,4);}}
 if(t==2){/* he wears the skull of a great goat; only the coals of his eyes are seen */G=++GN;ell(FURR,HD(0,.010,-.035),Hm,.082,.110,.092,-9);cone(FURR,HD(0,-.05,-.03),CH(0,.17,-.01),.082,.105,Z_);G=0;{P*q=cone(EBONE,HD(0,-.120,.135),HD(0,.055,.020),.026,.064,tr(Hm,Z_));q->g=7;}ell(EBONE,HD(0,.070,-.005),Hm,.066,.058,.070,-9);cone(EBONE,HD(-.032,.052,.066),HD(.032,.052,.066),.015,.015,Y_);
  for(int s=-1;s<=1;s+=2){ell(BLK,HD(s*.040f,.018,.066),mm(Hm,eul(s*.5f,0,s*.3f)),.0185,.0165,.016,-9);ell(EMB,HD(s*.041f,.017,.074),Hm,.0075,.0065,.0070,-9);ell(BLK,HD(s*.011f,-.098,.158),Hm,.0065,.0125,.008,-9);hornc(HORN,HD(s*.038f,.105,-.010),HD(s*.110f,.270,-.080),HD(s*.260f,.330,-.020),HD(s*.210f,.560,.050),.031f,12);for(int k=0;k<2;k++){V c=HD(s*(.185f+.035f*k),.300f+.030f*k,-.045f+.030f*k);cone(GLOVE,c,add(c,v(0,-.10f-.05f*k,0)),.0030,.0030,X_);ell(BONE,add(c,v(0,-.115f-.05f*k,0)),(M){X_,Y_,Z_},.0125,.020,.0125,-9);}for(int k=0;k<3;k++)cone(EBONE,HD(s*(.010f+.008f*k),-.118f+.010f*k,.142f-.020f*k),HD(s*(.010f+.008f*k),-.137f+.010f*k,.142f-.020f*k),.0052,.0030,Z_);}
  for(int k=0;k<5;k++){float x=(k-2)*.016f;hornc(HAIR,HD(x,-.080,.055),HD(x*1.3f,-.150,.085),HD(x*1.5f,-.220,.080),HD(x*1.7f,-.310f+.025f*abs(k-2),.060),.0155f,5);}}
 M B=bladeM(&p,Cm),B2=hintM(p.bl);V rs=CH(sw,sy,0),ls=CH(-sw,sy,0),rh=p.gr;V re=ik(rs,&rh,u1,u2,tr(Cm,v(.8,-.6,-.5)));V g=rh;V lt=mix(p.lh,add(g,mul(B.y,-.24)),p.lw);V le=ik(ls,&lt,u1,u2,tr(Cm,v(-.8,-.6,-.4)));
 PT=2;if(t==0){cone(BARK,add(g,mul(B.y,-.46)),add(g,mul(B.y,1.02)),.024,.027,B.z);for(int k=0;k<3;k++)cyl(RUSTB,add(g,mul(B.y,.55f+.20f*k)),B,.034,.034,.020,1);axe(g,B,.84f,1,.190f,.200f);axe(g,B,.84f,-1,.150f,.155f);cone(SABRE,add(g,mul(B.y,1.00)),add(g,mul(B.y,1.24)),.026,.002,B.z);}
 if(t==1){cone(BARK,add(g,mul(B.y,-.14)),add(g,mul(B.y,.50)),.017,.019,B.z);axe(g,B,.40f,1,.125f,.150f);cone(RUSTB,add(g,mul(B.y,.40)),add(g,add(mul(B.y,.43),mul(B.x,-.115))),.022,.002,B.y);ell(BONE,add(g,mul(B.y,-.155)),B,.024,.026,.024,-9);}
 if(t==2){cone(BARK,add(g,mul(B.y,-.85)),add(g,mul(B.y,.70)),.0155,.0175,B.z);V k_=add(g,mul(B.y,.79));ell(BONE,k_,B,.062,.076,.070,-9);for(int q=-1;q<=1;q+=2){ell(BLK,add(k_,add(mul(B.z,.056),mul(B.x,q*.024f))),B,.0165,.017,.018,-9);ell(EMB,add(k_,add(mul(B.z,.060),mul(B.x,q*.024f))),B,.0075,.0075,.010,-9);hornc(HORN,add(k_,mul(B.x,q*.045f)),add(k_,add(mul(B.x,q*.17f),mul(B.y,.02))),add(k_,add(mul(B.x,q*.20f),mul(B.y,.14))),add(k_,add(mul(B.x,q*.11f),mul(B.y,.24))),.022f,7);cone(GLOVE,add(g,add(mul(B.y,.66),mul(B.x,q*.02f))),add(g,add(mul(B.y,.42),mul(B.x,q*.075f))),.0050,.0035,X_);ell(BONE,add(g,add(mul(B.y,.40),mul(B.x,q*.078f))),B,.018,.024,.018,-9);}cone(BONE,add(k_,add(mul(B.z,.030),mul(B.y,-.050))),add(k_,add(mul(B.z,.040),mul(B.y,-.100))),.036,.024,B.z);}
 for(int s=-1;s<=1;s+=2){PT=s<0?4:2;V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lt:rh;V zf=tr(Cm,v(s*.3f,0,1));M Fm=fr(sub(E,W_),zf),U=fr(sub(S0,E),zf);rec(s<0?6:7,S0,U);rec(s<0?8:9,E,Fm);rec(s<0?10:11,W_,handf(W_,E,(s>0||p.lw>.5f)?B.y:p.bl));if(s>0)rec(18,g,B);rec(s<0?4:5,S0,mm(Cm,eul(0,0,s*.5f)));
  G=++GN;ell(FLESH,S0,U,.122*a_,.130*a_,.128*a_,-9);cone(FLESH,S0,E,.088*a_,.068*a_,zf);ell(FLESH,add(mix(S0,E,.50),mul(U.z,.024*a_)),U,.074*a_,.120,.070*a_,-9);G=++GN;cone(FLESH,E,W_,.074*a_,.050*a_,zf);ell(FURR,mix(E,W_,.42),Fm,.080*a_,.125,.080*a_,-9);G=0;for(int k=0;k<5;k++){float a=k*1.257f;V o=add(mul(Fm.x,cosf(a)*.055f*a_),mul(Fm.z,sinf(a)*.055f*a_)),d=nrm(sub(W_,E));V a0=add(mix(E,W_,.40),o);hornc(FURR,a0,add(a0,add(mul(o,.5f),mul(d,.05))),add(a0,add(mul(o,.65f),mul(d,.10))),add(a0,add(mul(o,.5f),mul(d,.150f))),.030f*a_,4);}
  cyl(t==2?GLOVE:RUSTB,mix(E,W_,.84),Fm,.062*a_,.060*a_,.024,1);if(t<2)for(int k=0;k<4;k++){float a=k*1.571f;V o=add(mul(Fm.x,cosf(a)),mul(Fm.z,sinf(a)));cone(HORN,add(mix(E,W_,.84),mul(o,.055f*a_)),add(mix(E,W_,.84),mul(o,.115f*a_)),.013*a_,.002,Y_);}
  if(s>0||p.lw>.5f)fist(FLESH,W_,E,B,t==0?1.45f:.95f);else fist(FLESH,W_,E,B2,t==0?1.45f:.95f);}
 nw=0;CAPID=-1;if(PCS){float c=t==0?1:.66f;V nk=CH(0,.20,.03);V up=nrm(sub(hd,CH(0,.1,0)));ST(32,nk,up,.100f*c) ST(1,add(nk,mul(up,.05)),mul(up,-1),.088f*c) V wc=mix(PE(0,.06,0),CH(0,-.12,0),.4f);V wu=nrm(sub(ch,p.pel));ST(64,wc,wu,.165f*c) ST(32,wc,mul(wu,-1),.160f*c) for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re;V d=nrm(sub(E,S0));ST(32,S0,d,.098f*c) ST(s<0?4:2,add(S0,mul(d,-.10*c)),mul(d,-1),.090f*c) V h=PE(s*.130f*(t?.68f:1),-.06,0);ST(64,h,v(0,-1,0),.100f*c) ST(s<0?16:8,add(h,v(0,.09*c,0)),Y_,.102f*c)}}
 PT=127;CAPID=-1;}
static void filt(int mask){int m=0;for(int i=0;i<np;i++)if(pr[i].part&mask)pr[m++]=pr[i];np=m;}
static void root(Pose p){M r=eul(0,p.rp,0);
 #define RT(q) q=add(tr(r,q),v(0,p.ry,0))
 for(int i=0;i<np;i++){RT(pr[i].c);RT(pr[i].bc);if(pr[i].t!=CLOTH)pr[i].m=mm(r,pr[i].m);}for(int i=0;i<ncp;i++){RT(caps[i].a);RT(caps[i].b);}for(int i=0;i<nw;i++)RT(WD[i]);for(int k=0;k<ncs;k++)for(int i=0;i<cs[k].nc;i++)RT(cs[k].a[i]);}
/* ---------- export: each bone becomes its own small mesh ----------
   A part is rigid with exactly one joint, so the joint is found by posing the body
   several ways and picking the frame in which the part moves the least. */
static int KIND;
static void body(Pose p){memset(BF,0,sizeof BF);KIND_GOD=0;KIND_WOOD=KIND>10;KIND_CULT=KIND==7;if(KIND==9)god(p);else if(KIND==10)beast(p);else if(KIND>10)kin(p,KIND-11);else elf(p,KIND);}
static Pose rest(void){return (Pose){.pel={0,.905,0},.fl={-.17,.095,.02},.fr={.17,.095,-.02},.yl=-.15,.yr=.15,.gr={.52,.98,.10},.bd={.30,.92,.25},.lh={-.52,.98,.10},.bl={-.30,.92,.25}};}
static float rn(void){return rand()/(float)RAND_MAX*2-1;}
static Pose rndp(void){Pose p=rest();p.pel=add(p.pel,v(.05f*rn(),-.06f+.05f*rn(),.06f*rn()));p.py=.5f*rn();p.pp=.3f*rn();p.pr=.2f*rn();p.cy=.7f*rn();p.cp=.5f*rn();p.cr=.3f*rn();p.hy=.7f*rn();p.hp=.5f*rn();p.fl=v(-.16f+.08f*rn(),.16f+.07f*rn(),.3f*rn());p.fr=v(.16f+.08f*rn(),.16f+.07f*rn(),.3f*rn());p.tl=.5f*rn();p.tR=.5f*rn();p.yl=.4f*rn();p.yr=.4f*rn();p.gr=v(.38f+.12f*rn(),1.15f+.25f*rn(),.22f+.2f*rn());p.lh=v(-.38f+.12f*rn(),1.15f+.25f*rn(),.22f+.2f*rn());p.bd=nrm(v(rn(),rn(),rn()));p.bl=nrm(v(rn(),rn(),rn()));return p;}
#define NP_ 9
static BFR FS[NP_][40];static V Q1[NP_][NPR],Q2[NP_][NPR],Q3[NP_][NPR];static int bone[NPR];
static V loc(BFR*b,V p){return itr(b->m,sub(p,b->o));}
static float vary(V (*q)[NPR],int i,int b){V m=v(0,0,0),a[NP_];for(int k=0;k<NP_;k++){a[k]=loc(&FS[k][b],q[k][i]);m=add(m,a[k]);}m=mul(m,1.f/NP_);float e=0;for(int k=0;k<NP_;k++)e+=len(sub(a[k],m));return e/NP_;}
static void bindall(Pose(*f)(void),int lw,int*n){for(int k=0;k<NP_;k++){Pose p=f();p.lw=lw;body(p);*n=np;memcpy(FS[k],BF,sizeof BF);for(int i=0;i<np;i++){Q1[k][i]=pr[i].bc;Q2[k][i]=add(pr[i].c,mul(pr[i].m.y,pr[i].t==CLEAV||pr[i].t==CONE||pr[i].t==BLADE?fmaxf(pr[i].br,.05f):.06f));Q3[k][i]=pr[i].t==CONE||pr[i].t==RING||(pr[i].t==ELL&&fabsf(pr[i].a-pr[i].d)<.004f&&pr[i].mat!=PAUL)||pr[i].t==CYL?Q2[k][i]:add(pr[i].c,mul(pr[i].m.x,.06f));}}
 for(int i=0;i<*n;i++){if(pr[i].t==CLOTH){bone[i]=-1;continue;}float be=9;for(int b=0;b<20;b++)if(BF[b].ok){float e=vary(Q1,i,b)+vary(Q2,i,b)+vary(Q3,i,b);if(b==1)e+=.004f;if((b==10||b==11)&&pr[i].t!=RING)e+=.0006f;if((b==18||b==19)&&pr[i].t==RING&&pr[i].b<.05f)e+=.002f;if(e<be-1e-5f){be=e;bone[i]=b;}}if(KIND_GOD&&pr[i].mat==GMSK&&pr[i].t==CONE&&pr[i].g==5)bone[i]=19;}}
static float *GR;static int gx,gy,gz;static V g0;static float gh;
#define AT(x,y,z) GR[((z)*gy+(y))*gx+(x)]
static int *VI;static FILE*FO;
typedef struct{float p[3];signed char n[3];unsigned char c[3],m,b,b2,w,z[2];}VX;static int SKIN_=0,OWN=0;static BFR RS;static int HARD(int m){return !(m==FLESH||m==LEAG||m==SKIN||m==FURR||m==GLOVE);}static VX*VB;static int nv;static int*IB;static int ni;
static int allp[NPR],nall;
static void shade(V p,VX*o){REL=0;/* own bone list is in cur */
 float e=.0035f;V k1=v(1,-1,-1),k2=v(-1,-1,1),k3=v(-1,1,-1),k4=v(1,1,1);V n0=nrm(add(add(mul(k1,map(add(p,mul(k1,e)),0)),mul(k2,map(add(p,mul(k2,e)),0))),add(mul(k3,map(add(p,mul(k3,e)),0)),mul(k4,map(add(p,mul(k4,e)),0)))));
 for(int i=0;i<3;i++)p=sub(p,mul(n0,map(p,0)*.8f));REL=1;V n=nrm(add(add(mul(k1,map(add(p,mul(k1,e)),0)),mul(k2,map(add(p,mul(k2,e)),0))),add(mul(k3,map(add(p,mul(k3,e)),0)),mul(k4,map(add(p,mul(k4,e)),0)))));REL=0;if(!(len(n)>.5f))n=n0;
 int id=-1;map(p,&id);float ed;{float q=.012f;V u=nrm(crs(n0,fabsf(n0.y)<.9f?Y_:X_)),w=crs(n0,u);V b=sub(p,mul(n0,.001f));ed=(map(add(b,mul(u,q)),0)+map(sub(b,mul(u,q)),0)+map(add(b,mul(w,q)),0)+map(sub(b,mul(w,q)),0))/(4*q);ed=cl((ed-.20f)*2.0f,0,1);}
 int sv=nc,kc[NPR];memcpy(kc,cur,sizeof kc);nc=nall;memcpy(cur,allp,sizeof allp);float ao=0,sc=1,ws=0;static const float hs[5]={.012f,.028f,.052f,.085f,.13f};for(int k=0;k<5;k++){float h=hs[k];ao+=cl((h-map(add(p,mul(n0,h)),0))/h,0,1)*sc;ws+=sc;sc*=.86f;}ao=cl(1-ao/ws*1.25f,.10f,1);nc=sv;memcpy(cur,kc,sizeof kc);
 V C=v(0,0,0);int fc[11]={0};float wt=0;V u=nrm(crs(n0,fabsf(n0.y)<.9f?Y_:X_)),w=crs(n0,u);for(int k=0;k<5;k++){V q=k==0?p:add(p,add(mul(u,(k&1?.0035f:-.0035f)),mul(w,(k&2?.0035f:-.0035f))));int i2=id;if(k)map(q,&i2);if(i2<0)i2=id;paint(&pr[i2],q,ed,ao);fc[flag]++;float W=flag==3?2.f:1.f;float sh=flag==3?1:(.13f+.87f*ao);C=add(C,mul(col,sh*W));wt+=W;}
 C=mul(C,1/wt);int F=1;for(int k=2;k<10;k++)if(fc[k]>fc[F])F=k;if(fc[3]>=2)F=3;o->m=F;float cc[3]={C.x,C.y,C.z};for(int k=0;k<3;k++)o->c[k]=cl(powf(cl(cc[k],0,1),.80f)*255,0,255);
 {float bw[20]={0};o->b=OWN;o->b2=OWN;o->w=0;if(SKIN_){for(int k=0;k<nc;k++){P*q=&pr[cur[k]];int b=bone[cur[k]];if(b<0||b>17)continue;float d=sd(q,p);bw[b]+=expf(-fmaxf(d,0)/.017f);}int a=0,c=-1;for(int k=0;k<18;k++)if(bw[k]>bw[a])a=k;for(int k=0;k<18;k++)if(k!=a&&bw[k]>0&&(c<0||bw[k]>bw[c]))c=k;o->b=a;if(c>=0){o->b2=c;o->w=cl(bw[c]/(bw[a]+bw[c])*255,0,127);}}
  else if(id>=0&&!HARD(pr[id].mat)&&OWN<18){static const int J[12][2]={{3,2},{6,2},{7,2},{8,6},{9,7},{12,0},{13,0},{14,12},{15,13},{16,14},{17,15},{2,0}};float best=0;for(int k=0;k<12;k++){int c=J[k][0],q=J[k][1];if(OWN!=c&&OWN!=q)continue;V O=c==2?BF[1].o:BF[c].o,e=sub(p,O);float Rj=c==2?.10f:c==3?.05f:c<8?.10f:c<10?.065f:c<14?.11f:.085f,d=(c==6||c==7||c==12||c==13)?len(e):fabsf(dot(e,BF[c].m.y)),w=.5f*(1-ss(0,1,d/Rj));if(w>best){best=w;o->b2=OWN==c?q:c;o->w=w*255;}}}}
 V l=p,ln=n;if(RS.ok){V q=loc(&BF[39],p);l=add(RS.o,tr(RS.m,q));ln=tr(RS.m,itr(BF[39].m,n));}o->p[0]=l.x;o->p[1]=l.y;o->p[2]=l.z;o->n[0]=ln.x*127;o->n[1]=ln.y*127;o->n[2]=ln.z*127;}
static void mesh(int b,float h){V lo=v(9,9,9),hi=v(-9,-9,-9);for(int k=0;k<nc;k++){P*q=&pr[cur[k]];lo=v(fminf(lo.x,q->bc.x-q->br),fminf(lo.y,q->bc.y-q->br),fminf(lo.z,q->bc.z-q->br));hi=v(fmaxf(hi.x,q->bc.x+q->br),fmaxf(hi.y,q->bc.y+q->br),fmaxf(hi.z,q->bc.z+q->br));}
 gh=h;g0=sub(lo,v(h*2,h*2,h*2));gx=(hi.x-lo.x)/h+5;gy=(hi.y-lo.y)/h+5;gz=(hi.z-lo.z)/h+5;long N=(long)gx*gy*gz;GR=malloc(N*4);VI=malloc(N*4);
 int full[NPR],nf=nc;memcpy(full,cur,sizeof full);
 for(int z=0;z<gz;z++)for(int y=0;y<gy;y++){nc=0;V a=add(g0,v(0,y*h,z*h));for(int k=0;k<nf;k++){P*q=&pr[full[k]];float dy=q->bc.y-a.y,dz=q->bc.z-a.z,R_=q->br+h*2.5f;if(dy*dy+dz*dz<R_*R_)cur[nc++]=full[k];}for(int x=0;x<gx;x++)AT(x,y,z)=nc?map(add(a,v(x*h,0,0)),0):1;}
 nc=nf;memcpy(cur,full,sizeof full);int v0=nv;
 for(int z=0;z<gz-1;z++)for(int y=0;y<gy-1;y++)for(int x=0;x<gx-1;x++){float d[8];int m=0;for(int k=0;k<8;k++){d[k]=AT(x+(k&1),y+(k>>1&1),z+(k>>2));if(d[k]<0)m|=1<<k;}VI[(z*gy+y)*gx+x]=-1;if(m==0||m==255)continue;V s_=v(0,0,0);int c=0;static const int ed[12][2]={{0,1},{2,3},{4,5},{6,7},{0,2},{1,3},{4,6},{5,7},{0,4},{1,5},{2,6},{3,7}};
   for(int k=0;k<12;k++){int A=ed[k][0],B_=ed[k][1];if((m>>A&1)==(m>>B_&1))continue;float t=d[A]/(d[A]-d[B_]);V pa=v(A&1,A>>1&1,A>>2),pb=v(B_&1,B_>>1&1,B_>>2);s_=add(s_,mix(pa,pb,t));c++;}V p=add(g0,mul(add(v(x,y,z),mul(s_,1.f/c)),h));shade(p,&VB[nv]);VI[(z*gy+y)*gx+x]=nv++;}
 #define VV(x,y,z) VI[((z)*gy+(y))*gx+(x)]
 for(int z=1;z<gz-1;z++)for(int y=1;y<gy-1;y++)for(int x=1;x<gx-1;x++){float a=AT(x,y,z);for(int k=0;k<3;k++){float b_=k==0?AT(x+1,y,z):k==1?AT(x,y+1,z):AT(x,y,z+1);if((a<0)==(b_<0))continue;int q[4];if(k==0){q[0]=VV(x,y-1,z-1);q[1]=VV(x,y,z-1);q[2]=VV(x,y,z);q[3]=VV(x,y-1,z);}else if(k==1){q[0]=VV(x-1,y,z-1);q[1]=VV(x-1,y,z);q[2]=VV(x,y,z);q[3]=VV(x,y,z-1);}else{q[0]=VV(x-1,y-1,z);q[1]=VV(x,y-1,z);q[2]=VV(x,y,z);q[3]=VV(x-1,y,z);}if(q[0]<0||q[1]<0||q[2]<0||q[3]<0)continue;int f=a<0;int o[6]={0,1,2,0,2,3},g[6]={0,2,1,0,3,2};for(int j=0;j<6;j++)IB[ni++]=q[f?o[j]:g[j]];}}
 (void)v0;(void)b;free(GR);free(VI);}
static void pv(const char*n,V a){fprintf(FO,"\"%s\":[%.4f,%.4f,%.4f],",n,a.x,a.y,a.z);}
int main(int ac,char**av){ char ch=av[1][0];if(ch>='A'&&ch<='Z'){KIND_WILD=1;ch+=32;}const char*L_="bagmfskpw";KIND=ch=='h'?9:ch=='r'?10:ch=='t'?11:ch=='n'?12:ch=='y'?13:(int)(strchr(L_,ch)-L_);float h=ac>3?atof(av[3]):.012f;
 VB=malloc(sizeof(VX)*900000);IB=malloc(4*5400000);int n;char fn[256];
 srand(5);bindall(rndp,0,&n);int nb=n;static int b0[NPR];memcpy(b0,bone,sizeof bone);snprintf(fn,256,"%s.json",av[2]);FO=fopen(fn,"w");fprintf(FO,"{\"bones\":{");
 int hasfist=KIND==9||KIND==10;static int b1[NPR];int hs=0,he=0;if(hasfist){Pose z=rest();body(z);for(int i=HS_;i<HE_;i++)b0[i]=10;srand(5);bindall(rndp,1,&n);memcpy(b1,bone,sizeof bone);hs=HS_;he=HE_;}
 Pose r=rest();body(r);if(np!=nb)fprintf(stderr,"count %d %d\n",np,nb);nall=0;for(int i=0;i<np;i++)if(pr[i].t!=CLOTH)allp[nall++]=i;BFR keep[40];memcpy(keep,BF,sizeof BF);if(hasfist)keep[10].m=BF[8].m;/* the open hand rides on the forearm */
 int first=1;memcpy(bone,b0,sizeof b0);for(int b=0;b<20;b++){nc=0;for(int i=0;i<nb;i++){int sk=KIND==9&&pr[i].mat==FLESH&&b0[i]!=10&&b0[i]!=11&&!((b0[i]==16||b0[i]==17)&&pr[i].grp!=5);if(b==1?(sk||b0[i]==1):b0[i]==b&&!sk)cur[nc++]=i;}if(!nc)continue;BF[39]=keep[b];int i0=ni;float q=h;if(b==18||b==19)q=h*(KIND==9&&b==19?.35f:.80f);if(b==3)q=h*(KIND==9?.35f:KIND>=10?.78f:.56f);if(b==10||b==11)q=h*.8f;if(KIND==9&&(b==16||b==17))q=h*.42f;if(KIND==9&&(b==14||b==15))q=h*.80f;OWN=b;
  if(KIND==9&&b==1){int t[NPR],n0=0,m0=nc;memcpy(t,cur,sizeof t);nc=0;for(int i=0;i<m0;i++)if(pr[t[i]].mat==FLESH)cur[nc++]=t[i];SKIN_=1;mesh(b,h*.9f);SKIN_=0;nc=0;for(int i=0;i<m0;i++)if(pr[t[i]].mat!=FLESH)cur[nc++]=t[i];(void)n0;if(!nc){fprintf(FO,"%s\"%d\":[%d,%d]",first?"":",",b,i0,ni-i0);first=0;continue;}}mesh(b,q);fprintf(FO,"%s\"%d\":[%d,%d]",first?"":",",b,i0,ni-i0);first=0;fprintf(stderr,"%d:%d ",b,nc);}
 /* cloth anchors and measures before the body is rebuilt */
 fprintf(FO,"},\"cloth\":[");{static V an[NP_][5][NC];for(int k=0;k<NP_;k++){Pose p=rndp();body(p);memcpy(FS[k],BF,sizeof BF);for(int c=0;c<ncs;c++)for(int i=0;i<cs[c].nc;i++)an[k][c][i]=cs[c].a[i];}body(r);memcpy(FS[0],BF,sizeof BF);
  for(int c=0;c<ncs;c++){CL*q=&cs[c];fprintf(FO,"%s{\"mat\":%d,\"nc\":%d,\"nr\":%d,\"L\":%.3f,\"w0\":%.3f,\"w1\":%.3f,\"rag\":%.3f,",c?",":"",q->mat,q->nc,q->nr,q->L,q->w0,q->w1,q->rg);int bb=0;float be=9;for(int b=0;b<4;b++){V a=loc(&FS[1][b],an[1][c][0]),d=loc(&FS[2][b],an[2][c][0]),g=loc(&FS[3][b],an[3][c][0]);float e=len(sub(a,d))+len(sub(a,g));if(e<be){be=e;bb=b;}}fprintf(FO,"\"bone\":%d,\"a\":[",bb);for(int i=0;i<q->nc;i++){V a=loc(&BF[bb],q->a[i]);fprintf(FO,"%s[%.4f,%.4f,%.4f]",i?",":"",a.x,a.y,a.z);}fprintf(FO,"]}");}}
 fprintf(FO,"],");V hipR=loc(&BF[0],BF[13].o),shR=loc(&BF[2],BF[7].o),nk=v(0,0,0);pv("hip",hipR);pv("sh",shR);{V hd=loc(&BF[2],BF[3].o);pv("head",hd);}pv("chest",sub(BF[2].o,BF[0].o));(void)nk;
 {float u=len(sub(BF[7].o,BF[9].o)),f=0,t=len(sub(BF[13].o,BF[15].o)),sh=0;for(int k=0;k<NP_;k++){f=fmaxf(f,len(sub(FS[0][9].o,FS[0][11].o)));sh=len(sub(FS[0][15].o,FS[0][17].o));}fprintf(FO,"\"len\":[%.4f,%.4f,%.4f,%.4f],",u,f,t,sh);}
 fprintf(FO,"\"cap\":[");{int c=0;for(int i=0;i<ncp;i++){V m=mix(caps[i].a,caps[i].b,.5f);(void)m;fprintf(FO,"%s%.3f",c++?",":"",caps[i].r);}}fprintf(FO,"],");
 if(hasfist){Pose p=r;p.gr=v(.12,1.05,.42);p.bd=v(.1,.5,.86);p.lw=1;body(p);nall=0;for(int i=0;i<np;i++)if(pr[i].t!=CLOTH)allp[nall++]=i;nc=0;for(int i=hs;i<he;i++)cur[nc++]=i;BF[39]=BF[18];RS=keep[18];RS.ok=1;OWN=20;int i0=ni;mesh(20,h*.8f);RS.ok=0;fprintf(FO,"\"fist\":[%d,%d],",i0,ni-i0);(void)b1;}
 if(KIND!=9){PCS=1;body(r);nall=0;for(int i=0;i<np;i++)if(pr[i].cap>=0)allp[nall++]=i;static const int on[12]={2,3,0,1,2,6,0,12,2,7,0,13};fprintf(FO,"\"caps\":[");for(int c=0;c<12;c++){nc=0;for(int i=0;i<np;i++)if(pr[i].cap==c)cur[nc++]=i;BF[39]=BF[on[c]];OWN=21+c;int i0=ni;mesh(21+c,h*1.15f);fprintf(FO,"%s[%d,%d,%d]",c?",":"",on[c],i0,ni-i0);}fprintf(FO,"],");}
 fprintf(FO,"\"bind\":[");for(int b=0;b<20;b++){BFR*k=&keep[b];if(!k->ok)*k=(BFR){v(0,0,0),{X_,Y_,Z_},1};fprintf(FO,"%s[%.5f,%.5f,%.5f,%.5f,%.5f,%.5f,%.5f,%.5f,%.5f,%.5f,%.5f,%.5f]",b?",":"",k->m.x.x,k->m.x.y,k->m.x.z,k->m.y.x,k->m.y.y,k->m.y.z,k->m.z.x,k->m.z.y,k->m.z.z,k->o.x,k->o.y,k->o.z);}fprintf(FO,"],");fprintf(FO,"\"nv\":%d,\"ni\":%d}",nv,ni);fclose(FO);snprintf(fn,256,"%s.msh",av[2]);FO=fopen(fn,"wb");fwrite(VB,sizeof(VX),nv,FO);fwrite(IB,4,ni,FO);fclose(FO);fprintf(stderr,"\n%c verts %d tris %d\n",ch,nv,ni/3);}
