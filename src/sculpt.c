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

enum{CONE,BOX,ELL,RING,BLADE,CLOTH,CYL,HELMP,SKULLP,JAWP,CLEAV};
enum{STEEL,MAIL,GOLD,CAPEM,LEATH,BONE,HORN,BLADEM,HELM,PAUL,CHEST,SKULL,RUSTB,WOOD,RUST,EMB,SHROUD,SINEW,FUR,GRIP,LEGP,FOOTP,TABM,CONC,GIRD,REBAR,RED,BLK,ELFC,ELFK,HAIR,ELS,ELG,SKIN,FACE,LEAG,SABRE,BOWM,GLOVE,CLEM,BPL,FLESH,GFACE,BHAIR,FURB,CLEB,GORE,CLOAK,SHLD,CRYS,FURR,BARK,EBONE};
typedef struct{int t,mat,grp;V c;M m;float a,b,d,e,f,g;V bc;float br;int part;}P;static int KD=0,ND=8,SK;static int PT=127,PCS=0,nw=0;static V WD[16];
static P pr[400];static int np,G,GN;
static P*put(int t,int mat,V c,M m,float a,float b,float d,float e,float f,float g,float br){P*p=&pr[np++];*p=(P){t,mat,G,c,m,a,b,d,e,f,g,c,br,PT};return p;}
static P*cone(int mat,V a,V b,float r1,float r2,V zh){float l=len(sub(b,a))+1e-5f;if(fabsf(r1-r2)>l*.95f)r2=r1-(r1>r2?1:-1)*l*.95f;P*p=put(CONE,mat,a,fr(sub(b,a),zh),l,r1,r2,0,0,0,0);p->bc=mix(a,b,.5);p->br=l/2+fmaxf(r1,r2);return p;}
static P*box(int mat,V c,M m,float x,float y,float z,float r){return put(BOX,mat,c,m,x,y,z,r,0,0,sqrtf(x*x+y*y+z*z));}
static P*ell(int mat,V c,M m,float x,float y,float z,float cut){return put(ELL,mat,c,m,x,y,z,cut,0,0,fmaxf(x,fmaxf(y,z)));}
static P*ring(int mat,V c,M m,float rx,float rz,float r,float hy){return put(RING,mat,c,m,rx,rz,r,hy,-9,0,fmaxf(rx,rz)+r+hy);}
static P*cyl(int mat,V c,M m,float r1,float r2,float h,float zs){return put(CYL,mat,c,m,r1,r2,h,zs,0,0,sqrtf(h*h+fmaxf(r1,r2)*fmaxf(r1,r2)));}
static P*blade(int mat,V c,M m,float w,float t,float l,float tip){P*p=put(BLADE,mat,c,m,w,t,l,tip,0,0,0);p->bc=add(c,mul(m.y,l/2));p->br=l/2+w;return p;}
// simulated cloth
#define NC 7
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
 case BONE:case SKULL:return .0016f*ns(q,90)-.0030f*ss(.66f,.75f,ns(q,38));
 case SINEW:return .003f*sinf(atan2f(q.x,q.z)*4+q.y*30);
 case HORN:return .0028f*sinf(q.y*260)+.002f*n;
 case RUST:case RUSTB:return .0030f*ns(q,65)+.0020f*ns(q,24);
 case WOOD:{float s=q.x*17;s-=floorf(s);return -.004f*(s<.10f)+.0018f*ns(v(q.x*24,q.y*5,1),3);}
 case BLADEM:return -.004f*(fabsf(q.x)<p->a*.24f&&q.y<p->d*.72f);
 case CAPEM:case SHROUD:case TABM:return .0016f*ns(q,85)+.004f*ns(q,16);
 case STEEL:return .0011f*n;
 case CONC:{float u,t;fuv(p,q,&u,&t);float b=t/.105f;b-=floorf(b);float a=-.0024f*(b<.09f)+.0006f*ns(v(u*5,floorf(t/.105f)*3.1f,1),7)+.0007f*ns(q,60);a-=.007f*(tie(u,t)<.0125f)*(p->a>.07f||p->b>.07f);return a-.002f*ss(.76f,.84f,ns(q,34));}
 case SHLD:return .0010f*n-.004f*(fabsf(fabsf(q.x)-.012f)<.003f&&fabsf(q.y)<p->b*.8f);case BARK:return .010f*ns(v(atan2f(q.x,q.z)*5,q.y*7,1),1)+.004f*ns(q,40);case EBONE:return .0022f*ns(q,60)-.004f*ss(.66f,.75f,ns(q,26));case CLEB:return .0030f*ns(q,30)+.0014f*n-.005f*(fabsf(q.x-.02f-.018f*sinf(q.y*11))<.008f);case BPL:return .0010f*n+.0035f*ss(.40f,.75f,ns(v(q.x*2.2f,q.y*.55f,q.z*2.2f),16));case FLESH:case GFACE:{float vn=fabsf(ns(q,15)-.5f);return .0016f*sinf(atan2f(q.x,q.z)*16+ns(q,8)*5)*(p->mat==FLESH)+.0042f*ss(.045f,.0f,vn)*(p->mat==FLESH)+.0005f*n;}case GORE:return .006f*ns(q,45);case CLOAK:return .0015f*ns(q,85)+.004f*ns(q,16);case BHAIR:{float a=atan2f(q.x,q.z);return .0045f*ns(v(a*9+q.x*90,q.y*5,1),1.0f);}
 case CLEM:return q.x>p->a-.085f?.0010f*n:.003f*ns(q,45)-.004f*(fabsf(fabsf(q.x+.035f)-.05f)<.004f);
 case GIRD:return .0016f*n+.0014f*ns(q,24);case REBAR:return .0035f*(sinf(q.y*420+atan2f(q.x,q.z))>.2f);
 case BLK:case ELFK:case ELFC:return .0015f*ns(q,85)+.004f*ns(q,16);case HAIR:{float a=atan2f(q.x,q.z);return .0045f*ns(v(a*9+q.x*90,q.y*5,1),1.0f)*1.0f;}
 case ELS:{float k,h=scale(q,&k);return p->g==2?.0005f*n:.0040f*ss(-.4f,.9f,h);}case LEAG:return .0022f*n;
 }return 0;}
static const float K=.020f;static int cur[400],nc;static int REL=0;
static float map(V p,int*id){float d=9;int b=-1;for(int i=0;i<nc;i++){const P*q=&pr[cur[i]];V e=sub(p,q->bc);float bd=dot(e,e),lim=q->br+.05f+fmaxf(d,0);if(bd>lim*lim&&d<8)continue;
  float s=sd(q,p);if(REL&&s<.012f)s-=relief(q,p);if(b>=0&&q->grp>0&&pr[b].grp==q->grp){float h=fmaxf(K-fabsf(s-d),0)/K;float m=fminf(s,d)-h*h*K*.25f;if(s<d)b=cur[i];d=m;}else if(s<d){d=s;b=cur[i];}}
 if(id)*id=b;return d;}
static V col;static int flag; // 1 matte 2 metal 3 emissive 4 satin
static void paint(const P*p,V w,float edge,float ao){V q=itr(p->m,sub(w,p->c));float n=ns(add(q,v(3,7,p->mat)),30),n2=ns(q,80),big=ns(add(q,v(9,1,4)),10),st=ns(v(q.x*3,q.y*.5f,q.z*3),40);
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
 case SKULL:{flag=4;V k=mul(q,1/p->a);float ax=fabsf(k.x);C(.72,.645,.49);SC(.78f+.32f*n);if(big>.5f)MX(.36,.26,.155,.55f*ss(.5f,.72f,big));MX(.15,.090,.055,grime*.92f);
   V m=sub(v(ax,k.y,k.z),v(.0315,-.013,.082));float so=len(v(m.x/.0215f,m.y/.0185f,m.z/.034f));if(p->t==SKULLP&&so<1.10f&&k.z<.071f){float r=sqrtf(m.x*m.x+m.y*m.y);if(r<.0085f){C(.45,1.0,.82);flag=3;return;}C(.055,.075,.062);flag=1;return;}
   float ty=p->t==SKULLP?k.y+.090f:k.y+.112f;if(fabsf(ty)<.0125f&&k.z>.034f){float a=atan2f(k.x,k.z-.028f)*7.5f;a-=floorf(a);C(.74,.66,.47);if(a<.24f)C(.10,.07,.05);SC(.8f+.3f*n);}
   float cr=fabsf(k.x-.022f-.02f*ns(k,60)+(k.y-.06f)*.4f);if(p->t==SKULLP&&cr<.0035f&&k.y>.02f)C(.12,.08,.05);if(edge>0)MX(.93,.88,.74,cl(edge,0,.5));return;}
 case SINEW:flag=4;C(.24,.090,.065);SC(.7f+.6f*n);return;
 case HORN:{flag=4;float t=cl((q.y/p->a)*p->g+p->f,0,1);C(.155,.120,.098);SC(.65f+.6f*n);float s=sinf(q.y*260);if(s<-.3f)SC(.62f);MX(.70,.62,.48,t*t*t);if(edge>0)MX(.6,.52,.42,edge*.4f);return;}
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
 case SHLD:{flag=2;C(.50,.51,.50);SC(.85f+.22f*n);float ex=q.x/p->a,ey=q.y/p->b,e=sqrtf(ex*ex+ey*ey);if(e>.90f){C(.70,.51,.21);}else if(q.z>0){float ax=fabsf(q.x);if(ax<.008f)C(.72,.53,.22);else{float yy=(q.y+.6f)*9;int rw=(int)floorf(yy);float ly=(yy-rw-.5f)/9,lx=ax-.075f-fabsf(ly)*.2f;float u=lx*.8f+(ly-ax*.35f)*.6f,w_=(ly-ax*.35f)*.8f-lx*.6f;if(fabsf(q.y)<p->b*.70f&&u*u/(.050f*.050f)+w_*w_/(.017f*.017f)<1)C(.09,.17,.33);}}if(n>.72f&&big>.5f)SC(.6f);if(edge>0)MX(.95,.95,.96,edge*.6f);MX(.10,.09,.08,grime*.8f);return;}
 case CRYS:C(.45,.75,1.);if(n>.5f)C(.80,.95,1.);flag=3;return;
 case FURR:flag=1;C(.245,.180,.125);SC(.50f+1.0f*ns(v(q.x*42,q.y*19,q.z*42),1));MX(.44,.37,.28,.55f*ss(.55f,.85f,n));MX(.10,.075,.055,.5f*ss(.45f,.7f,big));MX(.05,.035,.03,grime*.7f);return;
 case BARK:{flag=1;C(.185,.140,.100);float b=ns(v(atan2f(q.x,q.z)*5,q.y*7,1),1);SC(.55f+.9f*b);if(big>.52f)MX(.13,.21,.085,.75f*ss(.52f,.66f,big));if(edge>0)MX(.40,.33,.25,edge*.5f);MX(.045,.035,.03,grime*.8f);return;}
 case EBONE:{flag=4;C(.70,.635,.50);SC(.78f+.35f*n);if(big>.5f)MX(.30,.22,.14,.55f*ss(.5f,.72f,big));MX(.13,.085,.055,grime*.92f);if(p->g==7&&q.y>0){float d1=len(v((fabsf(q.x)-.058f)/.026f,(q.y-p->a*.12f)/.034f,0));if(d1<.42f){C(.80,1.,.35);flag=3;return;}if(d1<1.25f){C(.05,.04,.03);return;}}if(edge>0)MX(.92,.87,.74,edge*.5f);return;}
 case BPL:{C(.060,.058,.066);SC(.80f+.35f*n);float rg=ns(v(q.x*2.2f,q.y*.55f,q.z*2.2f),16);if(rg>.62f)MX(.12,.11,.12,.5f);if(big>.66f)MX(.13,.030,.026,.55f);if(p->t==ELL&&p->e>-5&&q.y-p->e<.010f)C(.20,.17,.15);if(edge>0)MX(.60,.57,.58,cl(edge,0,.55));MX(.018,.014,.016,grime*.85f);return;}
 case FLESH:{flag=4;C(.50,.475,.455);SC(.88f+.20f*n);MX(.36,.27,.27,.55f*ss(.45f,.75f,big));float vn=fabsf(ns(q,15)-.5f);if(vn<.030f)MX(.115,.080,.100,.80f*ss(.030f,.012f,vn));MX(.24,.095,.085,grime*.80f);if(ns(q,24)>.74f)MX(.30,.07,.06,.6f);if(edge>0)MX(.72,.69,.66,edge*.35f);return;}
 case GFACE:{flag=4;C(.585,.555,.535);SC(.94f+.10f*n);MX(.24,.12,.12,grime*.75f);if(q.z>.02f){float ax=fabsf(q.x),y=q.y;float ex=(ax-.031f)/.0165f,ey=(y-.006f-.30f*(ax-.031f))/.0100f,e=ex*ex+ey*ey;if(e<.42f){C(1.,.36,.10);if(e<.14f)C(1.,.80,.38);flag=3;return;}if(e<3.4f)MX(.075,.045,.055,ss(3.4f,1.2f,e)*.95f);if(ax<.022f&&fabsf(y+.054f)<.0042f)C(.15,.07,.08);if(ax>.030f&&fabsf(ax-.046f+.18f*(y+.02f))<.0032f&&y<-.012f&&y>-.075f)C(.15,.09,.11);if(fabsf(ax-.012f-.25f*(y-.03f))<.0026f&&y>.026f)C(.17,.10,.12);}return;}
 case BHAIR:{flag=4;C(.050,.045,.052);SC(.6f+.9f*ns(v(atan2f(q.x,q.z)*9+q.x*90,q.y*5,1),1));if(p->t==CLOTH){sd(p,w);SC(.6f+.8f*ns(v(cfu*30,cfs*3,2),1));}if(edge>0)MX(.16,.15,.17,edge*.6f);return;}
 case FURB:flag=1;C(.075,.066,.070);SC(.45f+1.1f*ns(v(q.x*60,q.y*34,q.z*60),1));MX(.19,.175,.18,.45f*ss(.55f,.85f,n));return;
 case CLOAK:{flag=1;sd(p,w);float t=cfs,u=cfu;C(.062,.052,.060);MX(.115,.030,.036,big*.75f);SC(.78f+.45f*n2);float e=fminf(u,1-u);if(e<.03f)C(.12,.10,.095);MX(.17,.135,.12,.55f*ss(.6f,1.05f,t+.35f*(big-.5f)));return;}
 case CLEB:{C(.085,.080,.090);SC(.75f+.5f*n);if(big>.58f)MX(.16,.045,.035,.6f);if(q.x>p->a-.080f){C(.30,.29,.31);SC(.7f+.5f*ns(v(q.x*3,q.y*46,q.z),2));if(q.x>p->a-.052f)C(.70,.69,.72);if(n>.60f)MX(.33,.025,.022,.85f);return;}float vv=fabsf(q.x-.02f-.018f*sinf(q.y*11));if(vv<.0065f&&q.y>.04f&&q.y<p->d*.84f){C(1.,.13,.04);if(vv<.0025f)C(1.,.45,.16);flag=3;return;}if(vv<.016f)MX(.26,.035,.03,.8f);if(edge>0)MX(.55,.53,.55,cl(edge,0,.5));return;}
 case GORE:{flag=4;C(.46,.030,.032);SC(.62f+.75f*n);if(ns(q,60)>.62f)C(.70,.20,.17);if(ns(q,22)>.68f)C(.16,.010,.014);return;}
 case RED:C(1.,.15,.045);if(n>.45f)C(1.,.42,.16);flag=3;return;
 case CLEM:{if(q.x>p->a-.085f){C(.46,.47,.49);SC(.72f+.5f*ns(v(q.x*3,q.y*46,q.z),2));if(q.x>p->a-.022f)C(.90,.91,.93);if(n>.72f&&big>.5f)MX(.24,.07,.04,.7f);return;}flag=1;C(.44,.435,.42);SC(.84f+.2f*n);if(q.x<p->a-.080f&&q.x>p->a-.100f){flag=2;C(.16,.15,.15);}if(tie(q.x+.03f,q.y)<.014f)SC(.25f);
   if(fabsf(q.x-.040f)<.0055f&&q.y>.05f&&q.y<p->d*.86f&&sinf(q.y*26)>-.55f){C(1.,.17,.05);flag=3;return;}if(ns(v(q.x*40,q.y*4,1),1)>.7f)MX(.24,.11,.05,.7f);if(edge>0)MX(.66,.64,.6,cl(edge,0,.55));MX(.07,.06,.055,grime*.85f);return;}
 case BLK:case ELFK:case ELFC:{flag=1;CL*c=&cs[(int)p->a];sd(p,w);float t=cfs,u=cfu,e=fminf(u,1-u)*(c->w0+(c->w1-c->w0)*t)*2;if(p->mat==BLK){C(.088,.080,.082);MX(.15,.125,.115,big*.7f);SC(.75f+.5f*n2);float dirt=ss(.45f,1,t+.3f*(big-.5f));MX(.23,.20,.18,dirt*.6f);if(fabsf(sinf(t*c->L*5.2f))<.05f)SC(.6f);return;}
   if(p->mat==ELFK){C(.085,.165,.105);MX(.045,.10,.085,big);if(KD==2){C(.060,.115,.27);MX(.040,.060,.16,big);}if(KD==3){C(.155,.085,.27);MX(.080,.045,.17,big);}SC(.8f+.35f*n2);if(e<.016f)C(.62,.47,.20);}
   else{C(.72,.72,.67);SC(.84f+.22f*n2);if(e<.014f)C(.70,.52,.22);else{float x=(u-.5f)*2*(c->w0+(c->w1-c->w0)*t),y=t*c->L;float st=fabsf(x);float yy=y*15;int row=(int)floorf(yy);float ly=(yy-row-.5f)/15;float lx=st-.030f-fabsf(ly)*.4f;if(t>.12f&&(st<.0045f||(lx*lx/(.020f*.020f)+(ly+st*.35f)*(ly+st*.35f)/(.011f*.011f)<1))){C(.12,.34,.21);if(KD==2)C(.10,.18,.42);if(KD==3)C(.34,.16,.52);}}MX(.36,.31,.25,.55f*ss(.75f,1.05f,t+.2f*big));}return;}
 case HAIR:{flag=4;C(.74,.62,.40);if(KD==3)C(.72,.74,.80);if(KD==2)C(.42,.27,.15);SC(.62f+.75f*ns(v(atan2f(q.x,q.z)*9+q.x*90,q.y*5,1),1));if(p->t==CLOTH){sd(p,w);SC(.7f+.55f*ns(v(cfu*26,cfs*3,2),1));}MX(.16,.10,.06,grime*.6f);return;}
 case ELS:{if(p->g==2){C(.40,.43,.47);if(p->t==ELL&&fabsf(q.x)<.0045f&&p->e<-5)C(.70,.50,.20);float y=q.y-p->e;if(p->t==ELL&&p->e>-5&&y<.012f)C(.70,.50,.20);if(p->t==CYL&&fabsf(q.y)>p->d-.009f)C(.70,.50,.20);}else{float k,h=scale(q,&k);C(.42,.45,.49);SC(.82f+.30f*k);if(h<.0f)SC(.42f);if(k>.86f)C(.68,.50,.22);if(p->t==ELL&&q.z>0&&fabsf(q.x)<.008f)C(.74,.55,.24);}SC(.9f+.2f*n);if(edge>0)MX(.95,.97,1,cl(edge,0,.6));MX(.10,.12,.13,grime*.8f);return;}
 case ELG:C(.70,.51,.21);SC(.85f+.3f*n);if(edge>0)MX(1,.86,.52,cl(edge,0,.7));MX(.10,.06,.03,grime*.8f);return;
 case LEAG:flag=4;C(.105,.150,.100);if(KD==2)C(.075,.095,.150);if(KD==3)C(.120,.085,.175);SC(.75f+.5f*n);if(edge>0)MX(.30,.36,.24,edge*.6f);MX(.03,.04,.03,grime*.7f);return;
 case GLOVE:flag=4;C(.20,.125,.075);SC(.75f+.5f*n);return;
 case SKIN:case FACE:{flag=4;C(.78,.585,.465);SC(.93f+.12f*n);MX(.52,.25,.18,grime*.55f);if(p->mat==FACE&&q.z>.03f){float ax=fabsf(q.x),y=q.y;float ey=y-.004f-.25f*(ax-.028f);if(fabsf(ax-.029f)<.0135f&&fabsf(ey)<.0062f){C(.90,.90,.86);if(fabsf(ax-.029f)<.0055f)C(.08,.22,.20);return;}if(fabsf(ax-.030f)<.018f&&fabsf(ey-.017f)<.0042f)C(.40,.28,.15);if(ax<.017f&&fabsf(y+.054f)<.0042f)C(.50,.19,.17);if(ax>.036f&&fabsf(y+.020f-(ax-.045f)*.6f)<.004f&&ax<.062f)C(.10,.33,.25);}return;}
 case SABRE:{C(.70,.74,.80);SC(.86f+.2f*st);float x=q.x-p->f*q.y*q.y;if(fabsf(x)<.0055f&&q.y<p->d*.7f)C(.74,.55,.24);if(x>p->a*.45f)C(.95,.97,1);return;}
 case BOWM:flag=4;C(.46,.31,.165);SC(.7f+.5f*n);if(fabsf(q.y-p->a*.5f)<.012f){flag=2;C(.72,.53,.22);}return;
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
static void knight(Pose p){np=0;G=0;GN=20;ncp=0;ncs=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);
 V ch=add(p.pel,add(tr(Pm,v(0,.10,0)),tr(Cm,v(0,.25,.0))));
 #define CH(a,b,c) add(ch,tr(Cm,v(a,b,c)))
 #define PE(a,b,c) add(p.pel,tr(Pm,v(a,b,c)))
 capc(PE(0,0,-.01),CH(0,.05,-.02),.205);capc(CH(-.16,.10,-.02),CH(.16,.10,-.02),.175);
 ell(MAIL,PE(0,.0,0),Pm,.178,.15,.145,-9);cyl(MAIL,PE(0,-.075,0),Pm,.205,.185,.085,1.18);
 // torso: plackart + breastplate fused, faulds
 G=5;cyl(STEEL,CH(0,-.135,.004),Cm,.158,.196,.075,1.14);ell(CHEST,CH(0,.028,.010),Cm,.232,.205,.178,-9);G=0;
 for(int i=0;i<4;i++){float t=i/3.f;M m=i<1?Cm:Pm;P*q=cyl(STEEL,mix(CH(0,-.205,.0),PE(0,-.045,0),t),m,.182+.013f*i,.166+.012f*i,.032,1.15);q->g=(i==3);}
 cyl(LEATH,PE(0,.075,0),Pm,.186,.186,.019,1.13);box(GOLD,PE(0,.075,.166),Pm,.038,.030,.013,.008);box(LEATH,PE(-.165,.02,.075),mm(Pm,eul(-1.0,0,0)),.042,.05,.026,.014);box(LEATH,PE(-.165,.035,.077),mm(Pm,eul(-1.0,0,0)),.046,.026,.030,.012);
 {V a=PE(.18,.06,-.07),b=PE(.24,-.26,-.15);cone(LEATH,a,b,.026,.014,Z_);cone(GOLD,a,add(a,mul(sub(a,b),.12)),.030,.028,Z_);cone(GRIP,add(a,mul(sub(a,b),.14)),add(a,mul(sub(a,b),.42)),.014,.014,Z_);ell(GOLD,add(a,mul(sub(a,b),.46)),Pm,.022,.022,.022,-9);}
 cyl(STEEL,CH(0,.215,.004),Cm,.140,.108,.040,1)->g=1;cyl(STEEL,CH(0,.250,.004),Cm,.108,.098,.036,1);
 {M fm=mm(Cm,eul(0,-.10,0));ring(FUR,CH(0,.200,-.030),fm,.185,.128,.046,.004);ring(FUR,CH(0,.175,-.055),fm,.200,.125,.042,.004);}
 clo(1,TABM,4,8,.60,.082,.094,.10);for(int i=0;i<4;i++)cs[1].a[i]=PE((i-1.5f)*.055f,.055,.178f-.02f*fabsf(i-1.5f));
 for(int s=-1;s<=1;s+=2){V h=PE(s*.105f,-.03,0);V an=s<0?p.fl:p.fr;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0);V kn=ik(h,&an,.45,.45,tr(eul(yw,0,0),v(s*.10f,.0,1)));V f=F.z;M Ff=eul(yw,0,0);
  capc(h,kn,.118);capc(kn,an,.10);
  cone(MAIL,h,kn,.112,.080,Ff.z);M T=fr(sub(h,kn),Ff.z);
  ell(LEGP,add(mix(h,kn,.55),mul(T.z,.014)),T,.103,.215,.104,-.175);P*q=ell(STEEL,add(mix(h,kn,.10),add(mul(T.z,.020),mul(T.x,s*.012f))),T,.124,.17,.128,-.115);q->g=1;q=ell(STEEL,add(mix(h,kn,.02),add(mul(T.z,.022),mul(T.x,s*.014f))),T,.132,.165,.138,-.085);q->g=1;
  M S=fr(sub(kn,an),Ff.z);cyl(STEEL,mix(kn,h,.14),T,.096,.092,.020,1);cyl(STEEL,mix(kn,an,.13),S,.088,.092,.020,1);
  G=++GN;ell(LEGP,add(kn,mul(S.z,.030)),S,.079,.078,.074,-9);cone(LEGP,add(kn,mul(S.z,.05)),add(kn,mul(S.z,.118)),.040,.010,S.y);G=0;ell(GOLD,add(kn,add(mul(S.x,s*.082f),mul(S.z,-.012))),S,.013,.060,.062,-9);ell(STEEL,add(kn,add(mul(S.x,s*.092f),mul(S.z,-.012))),S,.014,.046,.048,-9);
  G=++GN;cone(LEGP,mix(kn,an,.18),mix(kn,an,.93),.082,.056,Ff.z);ell(LEGP,add(mix(kn,an,.38),mul(S.z,-.018)),S,.076,.155,.080,-9);G=0;cyl(GOLD,mix(kn,an,.185),S,.092,.095,.009,1);cyl(GOLD,mix(kn,an,.90),S,.069,.063,.008,1);cyl(LEATH,mix(kn,an,.62),S,.082,.084,.010,1);
  G=++GN;cone(FOOTP,add(an,tr(F,v(0,-.030,-.048))),add(an,tr(F,v(0,-.040,.09))),.060,.052,Y_);cone(FOOTP,add(an,tr(F,v(0,-.042,.08))),add(an,tr(F,v(s*.008f,-.066,.200))),.050,.022,Y_);G=0;box(LEATH,add(an,tr(F,v(0,-.086,.055))),F,.047,.010,.135,.008);}
 clo(0,CAPEM,NC,NR,1.16,.23,.40,.20);for(int i=0;i<NC;i++){float x=(i-(NC-1)/2.f)/((NC-1)/2.f);cs[0].a[i]=CH(x*.225f,.185f-.02f*x*x,-.205f+.075f*x*x);}
 // helm
 V hd=add(CH(0,.262,.012),tr(Hm,v(0,.130,.012)));
 #define HD(a,b,c) add(hd,tr(Hm,v(a,b,c)))
 cone(MAIL,HD(0,-.06,-.012),CH(0,.215,-.005),.092,.115,tr(Hm,Z_));put(HELMP,HELM,hd,Hm,0,0,0,0,0,0,.20);
 for(int s=-1;s<=1;s+=2){V b[4]={HD(s*.088f,.066,-.010),HD(s*.225f,.050,-.075),HD(s*.285f,.190,-.040),HD(s*.200f,.330,.070)};V l=b[0];G=++GN;for(int i=1;i<=8;i++){float t=i/8.f,u=1-t;V q=add(add(mul(b[0],u*u*u),mul(b[1],3*u*u*t)),add(mul(b[2],3*u*t*t),mul(b[3],t*t*t)));float r0=.035f*powf(1-(i-1)/8.f,.75f)+.002f,r1=.035f*powf(u,.75f)+.002f;P*h=cone(HORN,l,q,r0,r1,Z_);h->f=(i-1)/8.f;h->g=1/8.f;l=q;}G=0;ring(GOLD,HD(s*.098f,.065,-.014),fr(tr(Hm,v(s,.0,-.35)),Z_),.034,.034,.008,.007);}
 M B=bladeM(&p,Cm);V rs=CH(.262,.115,0),ls=CH(-.262,.115,0),rh=p.gr;V re=ik(rs,&rh,.33,.32,tr(Cm,v(.75,-.7,-.55)));V g=rh;V lt=mix(p.lh,add(g,mul(B.y,-.165)),p.lw);V le=ik(ls,&lt,.33,.32,tr(Cm,v(-.75,-.7,-.45)));
 cone(GRIP,add(g,mul(B.y,-.27)),add(g,mul(B.y,.10)),.0175,.0185,B.z);G=++GN;ell(GOLD,add(g,mul(B.y,-.295)),B,.036,.032,.024,-9);cone(GOLD,add(g,mul(B.y,-.31)),add(g,mul(B.y,-.345)),.014,.006,B.z);G=0;ell(EMB,add(g,mul(B.y,-.295)),B,.014,.014,.028,-9);
 V gd=add(g,mul(B.y,.115));G=++GN;for(int s=-1;s<=1;s+=2){V a=add(gd,add(mul(B.x,s*.10f),mul(B.y,.004))),b=add(gd,add(mul(B.x,s*.185f),mul(B.y,.045))),c=add(gd,add(mul(B.x,s*.200f),mul(B.y,.105)));cone(GOLD,gd,a,.022,.015,B.z);cone(GOLD,a,b,.015,.013,B.z);cone(GOLD,b,c,.013,.003,B.z);}ell(GOLD,gd,B,.036,.036,.028,-9);G=0;ell(EMB,add(gd,mul(B.y,.002)),B,.016,.016,.033,-9);
 blade(BLADEM,add(g,mul(B.y,.13)),B,.062,.022,1.24,.24);
 for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lt:rh;V zf=tr(Cm,v(s*.3f,0,1));M Fm=fr(sub(E,W_),zf),U=fr(sub(S0,E),zf);V out=nrm(sub(mul(add(sub(E,S0),sub(E,W_)),1),v(0,0,0)));
  cone(MAIL,S0,E,.078,.060,zf);G=++GN;cone(LEGP,mix(S0,E,.42),mix(S0,E,.84),.074,.062,zf);G=0;cyl(STEEL,mix(S0,E,.86),U,.069,.067,.014,1);
  G=++GN;ell(STEEL,E,Fm,.066,.064,.066,-9);cone(STEEL,E,add(E,mul(out,.085)),.045,.012,zf);G=0;ell(GOLD,add(E,mul(Fm.x,s*.062f)),Fm,.012,.052,.054,-9);ell(STEEL,add(E,mul(Fm.x,s*.070f)),Fm,.013,.040,.042,-9);
  G=++GN;cone(LEGP,mix(E,W_,.17),mix(E,W_,.74),.071,.050,zf);G=0;cyl(STEEL,mix(E,W_,.80),Fm,.056,.078,.034,1);cyl(GOLD,mix(E,W_,.70),Fm,.079,.081,.006,1);cyl(LEATH,mix(E,W_,.45),Fm,.068,.070,.009,1);
  if(s>0||p.lw>.5f){G=0;V o=mul(B.z,s*.030f);(void)o;V bk=nrm(sub(sub(W_,E),mul(B.y,dot(sub(W_,E),B.y))));box(STEEL,sub(W_,mul(bk,.030)),fr(B.y,bk),.040,.050,.018,.012);for(int k=0;k<4;k++){V c=add(W_,mul(B.y,(k-1.5f)*.0245f));ring(STEEL,c,B,.030,.030,.0135,.0);}}
  else{V dn=nrm(sub(W_,E));M h=fr(mul(dn,-1),zf);G=++GN;box(STEEL,add(W_,mul(dn,.012)),h,.022,.046,.044,.014);G=0;for(int k=0;k<4;k++){V a=add(W_,add(mul(dn,.050),mul(h.z,(k-1.5f)*.0235f)));V b=add(a,add(mul(dn,.026),mul(h.x,-s*.020f)));V c=add(a,add(mul(dn,.006),mul(h.x,-s*.044f)));cone(STEEL,a,b,.0135,.0125,zf);cone(STEEL,b,c,.0125,.011,zf);}cone(STEEL,add(W_,mul(h.z,.045)),add(W_,add(mul(h.z,.052),mul(dn,.050))),.0145,.012,zf);}
  // layered pauldron, follows the upper arm a little
  M Q=mm(Cm,eul(0,0,s*(.40f+.25f*cl((E.y-S0.y+.25f)*-1.2f,-.6f,.2f))));float z=s<0?1.07f:1;V pc=add(S0,tr(Q,v(s*.006f,.012,-.004)));
  for(int k=3;k>=1;k--){ell(PAUL,add(pc,tr(Q,v(s*.013f*k,-.036f*k,0))),Q,(.160f-.010f*k)*z,(.152f-.008f*k)*z,(.170f-.010f*k)*z,-.030f);}
  ell(PAUL,pc,Q,.166*z,.158*z,.176*z,-.022);
  {V n0=nrm(tr(Q,v(s*.10f,.8,.0)));(void)n0;V c=add(pc,tr(Q,v(-s*.105f,.085,.0)));ell(STEEL,c,mm(Q,eul(0,0,-s*.25f)),.016,.080,.115,-9)->g=0;}
  for(int k=0;k<3;k++){V n=nrm(tr(Q,v(s*(.35f+.35f*(k==1)),1,(k-1)*.72f)));V b=add(pc,v(n.x*.146f*z,n.y*.145f*z,n.z*.158f*z));P*h=cone(HORN,b,add(b,mul(n,(k==1?.125f:.088f)*z)),.022,.002,X_);h->g=1;h->f=.15;cyl(GOLD,add(b,mul(n,.006)),fr(n,X_),.028,.025,.006,1);}
 }}
static float H1(int i,int j){return h3(i*7+1,j*13+5,i+j*3);}
static void lbone(V a,V b,float r,float ka,float kb,V zf){G=++GN;V d=nrm(sub(b,a));M m=fr(d,zf);cone(BONE,a,mix(a,b,.5),r*1.15f,r*.82f,zf);cone(BONE,mix(a,b,.5),b,r*.82f,r*1.1f,zf);ell(BONE,add(a,mul(m.x,ka*.45f)),m,ka*.72f,ka*.8f,ka*.85f,-9);ell(BONE,add(a,mul(m.x,-ka*.45f)),m,ka*.72f,ka*.8f,ka*.85f,-9);ell(BONE,add(b,mul(m.x,kb*.45f)),m,kb*.72f,kb*.75f,kb*.9f,-9);ell(BONE,add(b,mul(m.x,-kb*.45f)),m,kb*.72f,kb*.75f,kb*.9f,-9);G=0;}
static void skel(Pose p){np=0;G=0;GN=20;ncp=0;ncs=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,p.jaw*.2f);
 V ch=add(p.pel,add(tr(Pm,v(0,.08,-.02)),tr(Cm,v(0,.27,0))));int gs[40],ng=0;
 #define MK gs[ng++]=np
 capc(PE(-.05,0,0),PE(.05,0,0),.105);
 clo(0,SHROUD,4,8,.52,.10,.11,.34);clo(1,SHROUD,4,8,.58,.11,.12,.36);for(int i=0;i<4;i++){cs[0].a[i]=PE((i-1.5f)*.062f,.035,.108f-.03f*fabsf(i-1.5f));cs[1].a[i]=PE((i-1.5f)*.066f,.035,-.112f+.03f*fabsf(i-1.5f));}
 MK;G=2;for(int s=-1;s<=1;s+=2){M w=mm(Pm,eul(s*.75f,.15,s*.42f));ell(BONE,PE(s*.078f,.030,-.020),w,.072,.082,.018,-9);ell(BONE,PE(s*.092f,-.040,.012),Pm,.034,.036,.036,-9);cone(BONE,PE(s*.088f,-.045,.025),PE(s*.016f,-.062,.058),.019,.015,Z_);cone(BONE,PE(s*.07f,-.055,-.005),PE(s*.05f,-.105,.0),.018,.016,Z_);}ell(BONE,PE(0,.015,-.062),Pm,.042,.062,.024,-9);G=0;
 cyl(LEATH,PE(0,.048,0),Pm,.122,.118,.016,1.14);box(RUST,PE(0,.048,.106),Pm,.024,.022,.008,.005);cone(LEATH,PE(.10,.04,.05),PE(.12,-.10,.07),.012,.010,Z_);
 MK;for(int i=0;i<8;i++){float t=i/7.f;V c=mix(PE(0,.045,-.050),CH(0,.215,-.078),t);c=add(c,tr(Cm,v(0,0,.030f*sinf(t*3.1f)*(t<.5f?1:-.6f))));G=++GN;ell(BONE,c,Cm,.026,.0185,.024,-9);cone(BONE,c,add(c,tr(Cm,v(0,-.012,-.040))),.010,.006,X_);if(i<3||i==7){cone(BONE,add(c,tr(Cm,v(-.042,0,-.008))),add(c,tr(Cm,v(.042,0,-.008))),.0075,.0075,Y_);}G=0;}
 {float w[8]={.078,.108,.128,.140,.146,.146,.138,.122};for(int i=0;i<8;i++){float y=.196f-i*.040f;P*q=ring(BONE,CH(0,y-.012f,.012f-.004f*i),mm(Cm,eul(0,.34f,0)),w[i],w[i]*.80f+.012f,.0098,.0035);q->f=i<5?.0f:.030f+.024f*(i-5);if(i==3)q->f=-9;}}
 G=++GN;box(BONE,CH(0,.135,.108),mm(Cm,eul(0,-.22,0)),.021,.030,.008,.006);cone(BONE,CH(0,.12,.116),CH(0,.015,.142),.0145,.011,X_);G=0;
 for(int s=-1;s<=1;s+=2){G=++GN;cone(BONE,CH(s*.020f,.178,.092),CH(s*.095f,.200,.060),.0115,.010,Y_);cone(BONE,CH(s*.095f,.200,.060),CH(s*.180f,.208,-.012),.010,.013,Y_);G=++GN;M sm=mm(Cm,eul(s*.42f,.10,s*.16f));ell(BONE,CH(s*.105f,.105,-.112),sm,.052,.080,.011,-9);cone(BONE,CH(s*.055f,.140,-.122),CH(s*.175f,.190,-.045),.010,.012,Y_);G=0;}
 // straps, sinew, rotten spaulder
 {M sm=mm(Cm,eul(0,.12f,-.78f));P*q=ring(LEATH,CH(0,.045,.004),sm,.196,.140,.0075,.017);q->f=-9;}
 cone(SINEW,CH(.05,.17,.09),CH(.10,-.02,.10),.008,.005,Z_);cone(SINEW,CH(-.09,.17,.05),CH(-.11,.00,.075),.007,.004,Z_);cone(SINEW,CH(.03,.0,-.06),PE(.05,.06,-.03),.010,.007,Z_);cone(SINEW,CH(-.02,-.03,-.045),PE(-.05,.05,-.02),.008,.006,Z_);
 {M q=mm(Cm,eul(0,0,.45));ell(RUST,CH(.212,.165,-.004),q,.092,.082,.094,-.030);ell(RUST,CH(.200,.190,-.004),q,.100,.086,.102,-.020);cone(RUST,CH(.225,.262,0),CH(.262,.335,0),.014,.002,Z_);cone(LEATH,CH(.15,.215,.055),CH(.06,.10,.118),.009,.009,Z_);}
 G=++GN;cone(BONE,CH(0,.215,-.070),CH(0,.262,-.040),.022,.020,Z_);cone(BONE,CH(0,.262,-.040),CH(0,.315,-.008),.020,.019,Z_);G=0;
 MK;V hd=add(CH(0,.300,.012),tr(Hm,v(0,.108,.022)));float S=1.13f;put(SKULLP,SKULL,hd,Hm,S,0,0,0,0,0,.155);M Jm=mm(Hm,eul(0,p.jaw,0));V hj=HD(0,-.045*S,-.004);put(JAWP,SKULL,add(hj,tr(Jm,v(0,.045f*S,.004))),Jm,S,0,0,0,0,0,.19);
 {M hm=mm(Hm,eul(0,-.13,0));P*q=cyl(RUST,HD(0,.062,-.012),hm,.112,.106,.014,.83);(void)q;ell(RUST,HD(0,.050,-.016),hm,.103,.108,.124,.012);cone(RUST,HD(0,.075,.108),HD(0,-.022,.124),.011,.008,X_);cone(RUST,HD(0,.150,-.02),HD(0,.062,-.140),.007,.006,X_);cone(RUST,HD(0,.150,-.02),HD(0,.076,.108),.007,.007,X_);cone(RUST,HD(0,.148,-.02),HD(0,.215,-.026),.014,.002,X_);for(int s=-1;s<=1;s+=2)cone(MAIL,HD(s*.088f,.03,-.045),HD(s*.080f,-.09,-.055),.022,.016,Z_);}
 for(int s=-1;s<=1;s+=2){MK;V h=PE(s*.100f,-.045,.008);V an=s<0?p.fl:p.fr;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0),Ff=eul(yw,0,0);V kn=ik(h,&an,.43,.43,tr(Ff,v(s*.18f,0,1)));capc(h,kn,.055);capc(kn,an,.045);V kz=add(h,v(s*.028f,-.03,0));
  lbone(kz,kn,.0205,.024,.036,Ff.z);ell(BONE,h,Pm,.027,.027,.027,-9);ell(BONE,add(kn,mul(Ff.z,.036)),fr(sub(h,an),Ff.z),.021,.024,.013,-9);cone(SINEW,add(kn,mul(Ff.x,.026)),add(mix(kn,h,.3),mul(Ff.x,.018)),.007,.004,Z_);
  MK;lbone(add(kn,v(0,-.022,0)),an,.0165,.033,.020,Ff.z);cone(BONE,add(kn,tr(Ff,v(s*.034f,-.05,-.014))),add(an,tr(Ff,v(s*.027f,.0,-.012))),.0085,.0095,Z_);
  if(s>0){M S2=fr(sub(kn,an),Ff.z);ell(RUST,add(mix(kn,an,.40),mul(S2.z,.006)),S2,.056,.150,.056,-9);cyl(LEATH,mix(kn,an,.28),S2,.052,.052,.008,1);cyl(LEATH,mix(kn,an,.58),S2,.048,.046,.008,1);}else{cyl(SHROUD==0?0:LEATH,mix(kn,an,.62),fr(sub(kn,an),Ff.z),.030,.028,.045,1);}
  G=++GN;ell(BONE,add(an,tr(F,v(0,-.030,-.036))),F,.024,.034,.038,-9);ell(BONE,add(an,tr(F,v(0,-.030,.020))),F,.028,.022,.036,-9);for(int k=0;k<5;k++){float x=(k-2)*.0145f;V a=add(an,tr(F,v(x*.8f,-.036,.040))),b=add(an,tr(F,v(x*1.35f,-.070,.108f-.004f*abs(k-1)))),c=add(an,tr(F,v(x*1.5f,-.083,.155f-.008f*abs(k-1))));cone(BONE,a,b,.0095,.0075,Y_);cone(BONE,b,c,.0085,.0055,Y_);}G=0;}
 M B=bladeM(&p,Cm);V rs=CH(.188,.172,0),ls=CH(-.188,.172,0),rh=p.gr,lh=p.lh;V re=ik(rs,&rh,.31,.31,tr(Cm,v(.8,-.6,-.6))),le=ik(ls,&lh,.31,.31,tr(Cm,v(-.8,-.6,-.4)));
 for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lh:rh;V zf=tr(Cm,Z_);MK;ell(BONE,S0,Cm,.029,.029,.029,-9);lbone(S0,E,.0175,.024,.027,zf);if(s<0)cone(SINEW,add(S0,v(0,.01,.02)),mix(S0,E,.5),.012,.006,Z_);
  MK;V o=mul(nrm(crs(sub(W_,E),Y_)),.0165);G=++GN;cone(BONE,add(E,o),add(W_,mul(o,.9)),.0135,.0125,Z_);ell(BONE,E,Cm,.022,.024,.024,-9);G=++GN;cone(BONE,sub(E,o),sub(W_,mul(o,.9)),.0115,.0135,Z_);G=0;
  if(s>0){V bk=nrm(sub(sub(W_,E),mul(B.y,dot(sub(W_,E),B.y))));box(BONE,sub(W_,mul(bk,.024)),fr(B.y,bk),.026,.036,.012,.009);for(int k=0;k<4;k++){V c=add(W_,mul(B.y,(k-1.5f)*.0205f));ring(BONE,c,B,.0235,.0235,.0082,0);}cyl(LEATH,mix(E,W_,.72),fr(sub(E,W_),zf),.034,.038,.036,1);}
  else{box(BONE,W_,Cm,.026,.034,.03,.014);}
  if(s<0){MK;M Sm=mm(Cm,eul(-.55f+p.lw,-.10,0));V c=add(mix(E,W_,.75),tr(Sm,v(0,0,.062)));P*q=ell(WOOD,c,Sm,.240,.240,.040,-9);q->br=.25;ring(RUST,c,mm(Sm,eul(0,1.5708,0)),.232,.232,.011,.002);G=++GN;ell(RUST,add(c,tr(Sm,v(0,0,.028))),Sm,.066,.066,.044,-9);cone(RUST,add(c,tr(Sm,v(0,0,.065))),add(c,tr(Sm,v(0,0,.105))),.016,.004,Y_);G=0;}
  else{MK;V g=W_;cone(GRIP,add(g,mul(B.y,-.085)),add(g,mul(B.y,.07)),.0145,.0145,B.z);G=++GN;ell(RUST,add(g,mul(B.y,-.105)),B,.028,.022,.020,-9);G=++GN;cone(RUST,add(g,mul(B.y,.080)),add(g,add(mul(B.y,.092),mul(B.x,-.095))),.015,.011,B.z);cone(RUST,add(g,mul(B.y,.080)),add(g,add(mul(B.y,.092),mul(B.x,.095))),.015,.011,B.z);G=0;blade(RUSTB,add(g,mul(B.y,.09)),B,.041,.016,.76,.14);}}
 for(int i=0;i<2;i++)cs[i].free=p.ex>0;
 if(p.ex>0){gs[ng]=np;float t=p.ex;for(int g=0;g<ng;g++){V c=v(0,0,0);int m=0;for(int i=gs[g];i<gs[g+1];i++)if(pr[i].t!=CLOTH){c=add(c,pr[i].bc);m++;}c=mul(c,1.f/m);float ext=0;for(int i=gs[g];i<gs[g+1];i++)if(pr[i].br<.12f)ext=fmaxf(ext,pr[i].br);
   V ve=v((H1(g,1)-.5f)*1.7f,H1(g,2)*1.1f+.1f,-.5f+(H1(g,3)-.6f)*1.3f);float fl=.055f+.35f*ext;float tt=(ve.y+sqrtf(ve.y*ve.y+4*4.9f*fmaxf(c.y-fl,0)))/9.8f;V nc=c;float land=fminf(t,tt);nc.y=c.y+ve.y*land-4.9f*land*land;
   if(t>tt){float u=t-tt,vy=9.8f*tt-ve.y;vy*=.26f;float y=vy*u-4.9f*u*u;nc.y=fl+fmaxf(y,0);land+=(1-expf(-u*6))*.10f;}
   nc.x=c.x+ve.x*land;nc.z=c.z+ve.z*land;float k=land/fmaxf(tt,.05f);k=fminf(k,1.25f);
   M Rr=eul((H1(g,4)-.5f)*4*k,(H1(g,5)-.5f)*3.4f*k,(H1(g,6)-.5f)*3.4f*k);
   for(int i=gs[g];i<gs[g+1];i++){if(pr[i].t==CLOTH)continue;pr[i].c=add(nc,tr(Rr,sub(pr[i].c,c)));pr[i].bc=add(nc,tr(Rr,sub(pr[i].bc,c)));pr[i].m=mm(Rr,pr[i].m);}}}
}

static void lbox(int mat,V a,V b,float t0,float t1,float hx,float hz,V zf,V off){M m=fr(sub(a,b),zf);V c=mix(a,b,(t0+t1)*.5f);box(mat,add(c,tr(m,off)),m,hx,len(sub(b,a))*(t1-t0)*.5f,hz,.007f);}
static void fist(int mat,V W_,V E,M B,float k_){V bk=nrm(sub(sub(W_,E),mul(B.y,dot(sub(W_,E),B.y))));box(mat,sub(W_,mul(bk,.030f*k_)),fr(B.y,bk),.040f*k_,.050f*k_,.018f*k_,.009f);for(int k=0;k<4;k++){V c=add(W_,mul(B.y,(k-1.5f)*.0245f*k_));ring(mat,c,B,.030f*k_,.030f*k_,.0135f*k_,.0);}}
static void openh(int mat,V W_,V E,V zf,float s,float k_){V dn=nrm(sub(W_,E));M h=fr(mul(dn,-1),zf);box(mat,add(W_,mul(dn,.012f*k_)),h,.022f*k_,.046f*k_,.044f*k_,.010);for(int k=0;k<4;k++){V a=add(W_,add(mul(dn,.050f*k_),mul(h.z,(k-1.5f)*.0235f*k_)));V b=add(a,add(mul(dn,.030f*k_),mul(h.x,-s*.018f*k_)));V c=add(b,add(mul(dn,-.004f*k_),mul(h.x,-s*.028f*k_)));cone(mat,a,b,.0135f*k_,.0125f*k_,zf);cone(mat,b,c,.0125f*k_,.0105f*k_,zf);}cone(mat,add(W_,mul(h.z,.045f*k_)),add(W_,add(mul(h.z,.052f*k_),mul(dn,.050f*k_))),.0145f*k_,.012f*k_,zf);}
static void rebar(V a,V d,V bend,float l){V b=add(a,mul(d,l*.6f)),c=add(b,add(mul(d,l*.4f),mul(bend,l*.35f)));cone(REBAR,a,b,.0085,.0085,X_);cone(REBAR,b,c,.0085,.0080,X_);}
static void tyrant(Pose p){np=0;G=0;GN=20;ncp=0;ncs=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);V ch=add(p.pel,add(tr(Pm,v(0,.10,0)),tr(Cm,v(0,.27,.0))));V O=v(0,0,0);
 capc(PE(0,0,-.01),CH(0,.0,-.04),.23);capc(CH(-.18,.05,-.05),CH(.18,.05,-.05),.20);
 ell(MAIL,PE(0,.0,0),Pm,.175,.14,.14,-9);cone(GIRD,PE(0,.03,0),CH(0,.02,0),.145,.17,Z_);
 for(int i=0;i<3;i++){float t=i/2.f;box(CONC,mix(PE(0,.115,.008),CH(0,-.145,.012),t),mm(mix(Y_,Y_,0).y>0?Cm:Pm,eul(0,.04f*(i-1),0)),.158f+.024f*i,.040,.128f+.013f*i,.006);}
 for(int s=-1;s<=1;s+=2)box(CONC,CH(s*.142f,.030,.030),mm(Cm,eul(s*.13f,-.07,0)),.124,.150,.158,.007);
 box(GIRD,CH(0,.02,.10),Cm,.050,.140,.045,.006);box(RED,CH(0,.015,.139),Cm,.0105,.118,.012,.003);
 box(CONC,CH(0,.182,.022),mm(Cm,eul(0,.05,0)),.262,.036,.178,.007);box(CONC,CH(0,.02,-.135),Cm,.235,.165,.050,.007);
 {float x[5]={-.230,-.120,-.006,.112,.226},t[5]={.36,.66,.47,.84,.44},w[5]={.046,.056,.044,.058,.040};for(int i=0;i<5;i++){float lo=.02f;box(CONC,CH(x[i],(lo+t[i])*.5f,-.205f-.012f*(i&1)),mm(Cm,eul(0,-.05,0)),w[i],(t[i]-lo)*.5f,.036f+.010f*(i&1),.006);}
  rebar(CH(.095,.84,-.215),tr(Cm,Y_),tr(Cm,v(.8,0,0)),.10);rebar(CH(.135,.84,-.205),tr(Cm,v(.1,1,0)),tr(Cm,v(.3,0,-.9)),.075);rebar(CH(-.23,.36,-.205),tr(Cm,v(-.2,1,0)),tr(Cm,v(-.9,0,0)),.09);box(RED,CH(-.120,.47,-.262),mm(Cm,eul(0,-.05,0)),.007,.09,.006,.002);box(RED,CH(.112,.60,-.262),mm(Cm,eul(0,-.05,0)),.007,.13,.006,.002);}
 box(CONC,PE(0,.030,0),Pm,.188,.050,.146,.006);box(GIRD,PE(0,.030,0),Pm,.196,.015,.154,.004);box(GIRD,PE(0,.030,.150),Pm,.046,.038,.014,.004);box(RED,PE(0,.030,.163),Pm,.026,.005,.004,.001);
 clo(1,BLK,4,8,.62,.075,.090,.22);for(int i=0;i<4;i++)cs[1].a[i]=PE((i-1.5f)*.05f,-.01,.162);
 for(int s=-1;s<=1;s+=2){V h=PE(s*.112f,-.03,0);V an=s<0?p.fl:p.fr;an.x+=s*.03f;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0);V kn=ik(h,&an,.45,.45,tr(eul(yw,0,0),v(s*.12f,.0,1)));M Ff=eul(yw,0,0);capc(h,kn,.14);capc(kn,an,.125);
  cone(GIRD,h,kn,.085,.070,Ff.z);cone(GIRD,kn,an,.070,.060,Ff.z);lbox(CONC,h,kn,.30,.86,.092,.100,Ff.z,v(s*.004f,0,.008));
  lbox(CONC,h,kn,.0,.50,.088,.020,Ff.z,v(s*.006f,0,.128));lbox(CONC,h,kn,-.04,.56,.020,.105,Ff.z,v(s*.128f,0,0));
  M S=fr(sub(kn,an),Ff.z);cyl(GIRD,kn,fr(S.x,S.z),.062,.062,.090,1);box(CONC,add(kn,mul(S.z,.062)),mm(S,eul(0,.10,0)),.076,.072,.036,.006);
  lbox(CONC,kn,an,.16,.52,.102,.112,Ff.z,v(0,0,.006));lbox(CONC,kn,an,.56,.90,.090,.100,Ff.z,v(0,0,.002));lbox(GIRD,kn,an,.51,.57,.094,.104,Ff.z,v(0,0,.004));
  box(CONC,add(an,tr(F,v(0,-.046,.045))),F,.088,.047,.150,.006);box(CONC,add(an,tr(F,v(0,-.070,.215))),F,.080,.024,.045,.005);box(GIRD,add(an,tr(F,v(0,-.02,-.02))),F,.075,.045,.08,.01);}
 clo(0,BLK,NC,NR,1.10,.22,.36,.30);for(int i=0;i<NC;i++){float x=(i-(NC-1)/2.f)/((NC-1)/2.f);cs[0].a[i]=CH(x*.215f,.045f,-.268f+.05f*x*x);}
 // head: a leaning block under a cantilevered brow
 V hd=add(CH(0,.250,.050),tr(Hm,v(0,.120,.020)));cone(GIRD,CH(0,.18,.02),HD(0,-.04,-.02),.075,.065,Z_);
 box(CONC,HD(0,.055,-.012),Hm,.080,.092,.092,.006);box(CONC,HD(0,-.082,.010),mm(Hm,eul(0,.06,0)),.074,.050,.098,.006);box(GIRD,HD(0,-.012,.0),Hm,.068,.034,.086,.004);box(CONC,HD(0,.036,.022),mm(Hm,eul(0,.10,0)),.094,.0165,.108,.005);
 box(RED,HD(0,-.004,.084),Hm,.052,.0058,.008,.002);box(RED,HD(0,-.028,.086),Hm,.0050,.020,.006,.001);box(CONC,HD(-.020,.165,-.022),Hm,.050,.034,.064,.005);for(int s=-1;s<=1;s+=2)box(CONC,HD(s*.080f,-.055,.010),mm(Hm,eul(s*.10f,0,0)),.014,.070,.078,.004);
 V y=nrm(p.bd);V hh=nrm(add(mul(Z_,ss(.35f,.8f,fabsf(y.y))),mul(Y_,1-ss(.35f,.8f,fabsf(y.y)))));if(BHK>0)hh=nrm(mix(hh,tr(Cm,v(-1,0,0)),ss(.1f,.9f,p.lw)));M B=fr(y,hh);
 V rs=CH(.300,.110,0),ls=CH(-.300,.110,0),rh=p.gr;V re=ik(rs,&rh,.34,.33,tr(Cm,v(.75,-.7,-.55)));V g=rh;V lt=mix(p.lh,add(g,mul(B.y,-.20)),p.lw);V le=ik(ls,&lt,.34,.33,tr(Cm,v(-.75,-.7,-.45)));
 cone(GIRD,add(g,mul(B.y,-.33)),add(g,mul(B.y,.14)),.021,.021,B.z);for(int k=0;k<6;k++)cyl(GRIP,add(g,mul(B.y,-.26f+.055f*k)),B,.025,.025,.020,1);box(CONC,add(g,mul(B.y,-.355)),B,.036,.040,.036,.005);box(GIRD,add(g,mul(B.y,.135)),B,.080,.030,.042,.005);
 {P*q=put(CLEAV,CLEM,add(g,mul(B.y,.155)),B,.135,.036,1.16,0,0,0,0);q->bc=add(q->c,mul(B.y,.58));q->br=.64;V e=add(g,add(mul(B.y,1.27),mul(B.x,-.075)));rebar(e,B.y,B.x,.11);rebar(add(e,mul(B.x,.045)),B.y,mul(B.x,-1),.13);}
 for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lt:rh;V zf=tr(Cm,v(s*.3f,0,1));cone(GIRD,S0,E,.072,.058,zf);cone(GIRD,E,W_,.058,.046,zf);
  lbox(CONC,S0,E,.40,.88,.072,.078,zf,O);cyl(GIRD,E,fr(tr(Cm,Z_),Y_),.050,.050,.078,1);lbox(CONC,E,W_,.14,.80,.086,.092,zf,O);lbox(CONC,E,W_,-.10,.72,.018,.066,zf,v(s*.102f,0,0));lbox(GIRD,E,W_,.80,.87,.074,.080,zf,O);{M m=fr(sub(E,W_),zf);box(RED,add(mix(E,W_,.42),tr(m,v(s*.122f,0,0))),m,.003,.075,.005,.001);}
  if(s>0||p.lw>.5f)fist(GIRD,W_,E,B,1.22);else openh(GIRD,W_,E,zf,s,1.22);
  float dn=cl((E.y-S0.y+.25f)*-1.2f,-.6f,.2f);M Q=mm(Cm,eul(0,0,s*(.10f+.14f*dn)));float k=s>0?1.f:.86f;
  box(CONC,add(S0,tr(Q,v(s*.080f,-.062,0))),Q,.105*k,.034,.135*k,.006);box(CONC,add(S0,tr(Q,v(s*.050f,.028,0))),Q,.165*k,.050,.178*k,.006);box(CONC,add(S0,tr(Q,v(s*.098f*k,.120,-.004))),Q,.190*k,.036,.150*k,.006);if(s>0)box(CONC,add(S0,tr(Q,v(s*.066f,.194,-.010))),Q,.120,.034,.112,.006);else box(CONC,add(S0,tr(Q,v(s*.030f,.180,.02))),mm(Q,eul(.3,.1,0)),.070,.026,.070,.006);
  for(int j=0;j<(s>0?3:5);j++){V a=add(S0,tr(Q,v(s*(.098f+.180f)*k,.120f+.012f*((j&1)*2-1),(j-(s>0?1:2))*.055f)));rebar(a,tr(Q,v(s,.12f*(j%3),.0)),tr(Q,v(0,j&1?-.9f:.8f,.3f*(j-2))),(s>0?.075f:.10f)+.05f*h1(j+s*9));}}
}

static void hornc(int mat,V a,V b,V c,V d,float r0,int n){V l=a;G=++GN;for(int i=1;i<=n;i++){float t=i/(float)n,u=1-t;V q=add(add(mul(a,u*u*u),mul(b,3*u*u*t)),add(mul(c,3*u*t*t),mul(d,t*t*t)));P*h=cone(mat,l,q,r0*powf(1-(i-1)/(float)n,.8f)+.0018f,r0*powf(u,.8f)+.0018f,Z_);h->f=(i-1)/(float)n;h->g=1.f/n;l=q;}G=0;}
static void shard(int mat,V c,M m,float x,float y,float z){ell(mat,c,m,x,y,z,-9);}
static void god(Pose p){np=0;G=0;GN=20;ncp=0;ncs=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);V ch=add(p.pel,add(tr(Pm,v(0,.10,0)),tr(Cm,v(0,.27,.0))));
 capc(PE(0,0,-.01),CH(0,.0,-.03),.19);capc(CH(-.17,.08,-.03),CH(.17,.08,-.03),.175);
 // living torso
 G=5;ell(FLESH,CH(0,.045,.0),Cm,.205,.185,.140,-9);cone(FLESH,PE(0,.03,0),CH(0,-.05,.0),.132,.150,Z_);for(int s=-1;s<=1;s+=2){ell(FLESH,CH(s*.088f,.085,.092),mm(Cm,eul(s*.35f,0,s*.15f)),.092,.068,.052,-9);ell(FLESH,CH(s*.135f,.02,-.055),Cm,.085,.150,.075,-9);ell(FLESH,mix(PE(s*.105f,.09,.02),CH(s*.13f,-.12,.02),.5f),Cm,.050,.115,.080,-9);}
 G=6;for(int k=0;k<3;k++)for(int s=-1;s<=1;s+=2)ell(FLESH,mix(PE(s*.042f,.115,.128),CH(s*.044f,-.075,.132),k/2.f),Cm,.041,.036,.026,-9);G=0;
 // black cage grown around a burning heart
 ell(RED,CH(-.012f,.055,.122),Cm,.034,.046,.040,-9);
 for(int i=0;i<4;i++){float y=.150f-i*.062f;P*q=ring(BPL,CH(0,y,.002f),mm(Cm,eul(0,.26f,0)),.214f-.010f*i,.172f-.004f*i,.0125,.010);q->f=.030f+.012f*i;for(int s=-1;s<=1;s+=2){V a=CH(s*(.034f+.012f*i),y-.045f,.164f-.004f*i);cone(BPL,a,add(a,tr(Cm,v(-s*.018f,-.026f,.024f))),.0145,.003,X_);}}
 for(int s=-1;s<=1;s+=2){ell(BPL,CH(s*.128f,.105,.070),mm(Cm,eul(s*.55f,-.25,s*.25f)),.104,.100,.092,-.045);shard(BPL,CH(s*.150f,-.02,.030),mm(Cm,eul(s*.95f,0,s*.16f)),.075,.165,.045);shard(BPL,CH(s*.095f,.06,-.120),mm(Cm,eul(s*.25f,0,-s*.12f)),.092,.170,.040);}
 for(int i=0;i<7;i++){float t=i/6.f;V c=mix(PE(0,.05,-.125),CH(0,.215,-.130),t);c=add(c,tr(Cm,v(0,0,-.03f*sinf(t*3.1f))));ell(BPL,c,Cm,.028,.026,.030,-9);cone(BPL,c,add(c,tr(Cm,v(0,.030f,-.062f-.03f*t))),.017,.002,X_);}
 // hips
 ell(BPL,PE(0,.0,0),Pm,.182,.115,.148,-9);cyl(BPL,PE(0,.070,0),Pm,.176,.168,.022,1.18);ell(BONE,PE(0,.060,.156),Pm,.036,.044,.024,-9);for(int s=-1;s<=1;s+=2)hornc(HORN,PE(s*.028f,.075,.160),PE(s*.075f,.08,.175),PE(s*.090f,.115,.170),PE(s*.075f,.150,.170),.012f,4);
 clo(1,CLOAK,4,9,.72,.075,.100,.34);for(int i=0;i<4;i++)cs[1].a[i]=PE((i-1.5f)*.05f,.02,.172f-.015f*fabsf(i-1.5f));
 for(int s=-1;s<=1;s+=2)for(int k=0;k<3;k++){float a=s*(.62f+.72f*k);M m=mm(Pm,mm(eul(a,0,0),eul(0,-.20f,0)));shard(BPL,PE(sinf(a)*.185f,-.085f-.012f*k,cosf(a)*.158f),m,.066,.155f+.012f*k,.017);}
 for(int s=-1;s<=1;s+=2){V h=PE(s*.105f,-.03,0);V an=s<0?p.fl:p.fr;an.x+=s*.012f;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0),Ff=eul(yw,0,0);V kn=ik(h,&an,.45,.45,tr(Ff,v(s*.12f,0,1)));capc(h,kn,.118);capc(kn,an,.10);M T=fr(sub(h,kn),Ff.z),S=fr(sub(kn,an),Ff.z);
  G=++GN;cone(FLESH,h,kn,.108,.066,Ff.z);ell(FLESH,add(mix(h,kn,.42),add(mul(T.z,.030),mul(T.x,s*.016f))),T,.078,.180,.082,-9);G=0;
  for(int k=0;k<3;k++)ell(BPL,add(mix(h,kn,.26f+.20f*k),add(mul(T.z,.020),mul(T.x,s*.014f))),T,.112f-.010f*k,.120,.112f-.010f*k,-.055);
  G=++GN;ell(BPL,add(kn,mul(S.z,.028)),S,.072,.074,.070,-9);cone(BPL,add(kn,mul(S.z,.06)),add(kn,add(mul(S.z,.135),mul(S.y,.075))),.040,.003,S.x);G=0;
  G=++GN;cone(BPL,mix(kn,an,.10),mix(kn,an,.93),.074,.050,Ff.z);ell(BPL,add(mix(kn,an,.36),mul(S.z,-.020)),S,.070,.150,.074,-9);G=0;shard(BPL,add(mix(kn,an,.42),mul(S.z,.046)),S,.034,.205,.036);
  for(int k=0;k<3;k++){V a=add(mix(kn,an,.22f+.20f*k),mul(S.z,-.070));cone(BPL,a,add(a,add(mul(S.z,-.050),mul(S.y,.040))),.015,.002,S.x);}
  G=++GN;cone(BPL,add(an,tr(F,v(0,-.030,-.045))),add(an,tr(F,v(0,-.040,.09))),.056,.050,Y_);G=0;for(int k=-1;k<=1;k++){V a=add(an,tr(F,v(k*.030f,-.046,.085))),b=add(an,tr(F,v(k*.044f,-.052,.165f-.015f*abs(k)))),c=add(an,tr(F,v(k*.050f,-.088,.232f-.022f*abs(k))));cone(BPL,a,b,.027,.021,Y_);cone(HORN,b,c,.018,.003,Y_);}}
 // cloak and a mantle of black feathers
 clo(0,CLOAK,NC,NR,1.22,.235,.42,.36);for(int i=0;i<NC;i++){float x=(i-(NC-1)/2.f)/((NC-1)/2.f);cs[0].a[i]=CH(x*.225f,.125f-.03f*x*x,-.215f+.075f*x*x);}
 {M fm=mm(Cm,eul(0,-.12,0));ring(FURB,CH(0,.195,-.040),fm,.195,.132,.048,.004);ring(FURB,CH(0,.150,-.075),fm,.215,.130,.046,.006);}
 // head: ashen face, long hair, horns grown from the skull
 V hd=add(CH(0,.270,.030),tr(Hm,v(0,.112,.014)));G=++GN;cone(FLESH,CH(0,.16,-.005),HD(0,-.045,-.012),.068,.052,Z_);G=++GN;ell(GFACE,hd,Hm,.072,.106,.088,-9);cone(GFACE,HD(0,-.052,.030),HD(0,-.094,.050),.046,.022,X_);cone(GFACE,HD(0,.010,.080),HD(0,-.024,.099),.0070,.0105,X_);cone(GFACE,HD(-.034,.025,.073),HD(.034,.025,.073),.012,.012,Y_);for(int s=-1;s<=1;s+=2)cone(GFACE,HD(s*.044f,-.024,.062),HD(s*.062f,-.012,.020),.013,.010,Y_);G=0;
 for(int s=-1;s<=1;s+=2){shard(BPL,HD(s*.068f,-.045,.030),mm(Hm,eul(s*1.15f,.0,s*.12f)),.040,.070,.012);cone(BPL,HD(s*.060f,-.095,.045),HD(s*.050f,-.135,.080),.012,.002,X_);}
 ell(BHAIR,HD(0,.026,-.022),Hm,.084,.106,.090,-9);for(int s=-1;s<=1;s+=2){cone(BHAIR,HD(s*.070f,.050,.030),HD(s*.088f,-.15,.022),.018,.012,Z_);cone(BHAIR,HD(s*.088f,-.15,.022),HD(s*.098f,-.29,.035),.012,.003,Z_);
  hornc(HORN,HD(s*.060f,.070,.030),HD(s*.130f,.150,.020),HD(s*.150f,.190,-.130),HD(s*.085f,.290,-.215),.0265f,9);hornc(HORN,HD(s*.074f,.030,-.010),HD(s*.150f,.050,-.02),HD(s*.165f,.045,-.110),HD(s*.140f,.120,-.165),.0180f,7);}
 capc(CH(0,.16,-.01),HD(0,.02,-.005),.085);capc(CH(-.10,.155,-.115),CH(.10,.155,-.115),.105);clo(2,BHAIR,5,9,.60,.070,.115,.26);for(int i=0;i<5;i++){float x=(i-2)/2.f;cs[2].a[i]=HD(x*.066f,-.005,-.135f+.024f*x*x);}
 // weapon
 V y=nrm(p.bd);V hh=nrm(add(mul(Z_,ss(.35f,.8f,fabsf(y.y))),mul(Y_,1-ss(.35f,.8f,fabsf(y.y)))));if(BHK==2)hh=nrm(mix(hh,v(0,-1,.12f),ss(.1f,.9f,p.lw)));else if(BHK>0)hh=nrm(mix(hh,tr(Cm,v(-1,0,0)),ss(.1f,.9f,p.lw)));M B=fr(y,hh);
 V rs=CH(.268,.115,0),ls=CH(-.268,.115,0),rh=p.gr;V re=ik(rs,&rh,.34,.33,tr(Cm,v(.75,-.7,-.55)));V g=rh;V lt=mix(p.lh,add(g,mul(B.y,-.18)),p.lw);V le=ik(ls,&lt,.34,.33,tr(Cm,v(-.75,-.7,-.45)));
 cone(BONE,add(g,mul(B.y,-.29)),add(g,mul(B.y,.13)),.018,.021,B.z);for(int k=0;k<5;k++)cyl(GRIP,add(g,mul(B.y,-.22f+.07f*k)),B,.0235,.0235,.022,1);G=++GN;ell(BONE,add(g,mul(B.y,-.31)),B,.034,.038,.034,-9);G=0;cone(BPL,add(g,mul(B.y,-.33)),add(g,mul(B.y,-.40)),.018,.002,B.z);
 {V a=add(g,mul(B.y,.135));for(int s=-1;s<=1;s+=2)hornc(HORN,a,add(a,mul(B.x,s*.10f)),add(a,add(mul(B.x,s*.15f),mul(B.y,.02f))),add(a,add(mul(B.x,s*.15f),mul(B.y,.115f))),.022f,5);ell(BPL,a,B,.050,.040,.036,-9);P*q=put(CLEAV,CLEB,add(g,mul(B.y,.150)),B,.125,.030,1.24,0,0,0,0);q->bc=add(q->c,mul(B.y,.62));q->br=.68;for(int k=0;k<3;k++){V b=add(a,add(mul(B.y,.22f+.30f*k),mul(B.x,-.060f)));cone(BPL,b,add(b,add(mul(B.x,-.075f),mul(B.y,.06f))),.020,.002,B.z);}}
 for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lt:rh;V zf=tr(Cm,v(s*.3f,0,1));M Fm=fr(sub(E,W_),zf),U=fr(sub(S0,E),zf);
  G=++GN;cone(FLESH,S0,E,.076,.056,zf);ell(FLESH,add(mix(S0,E,.48),mul(U.z,.028)),U,.052,.105,.050,-9);ell(FLESH,add(mix(S0,E,.42),mul(U.z,-.026)),U,.050,.115,.050,-9);ell(FLESH,S0,U,.088,.092,.092,-9);G=++GN;cone(FLESH,E,W_,.056,.038,zf);ell(FLESH,add(mix(E,W_,.30),mul(Fm.x,s*.012f)),Fm,.064,.115,.060,-9);G=0;
  if(s>0){for(int k=0;k<2;k++)ell(BPL,mix(S0,E,.42f+.26f*k),U,.086f-.006f*k,.090,.088f-.006f*k,-.040);G=++GN;ell(BPL,E,Fm,.066,.064,.066,-9);cone(BPL,E,add(E,mul(nrm(sub(mul(E,2),add(S0,W_))),.14)),.042,.003,zf);G=++GN;cone(BPL,mix(E,W_,.14),mix(E,W_,.86),.074,.056,zf);G=0;for(int k=0;k<3;k++){V a=add(mix(E,W_,.25f+.20f*k),mul(Fm.x,.060f));cone(BPL,a,add(a,add(mul(Fm.x,.055f),mul(Fm.y,.045f))),.016,.002,zf);}}
  else{for(int k=0;k<3;k++)cyl(BPL,mix(E,W_,.30f+.22f*k),fr(nrm(add(sub(E,W_),v(.03f*k,.02,0))),zf),.066f-.007f*k,.068f-.007f*k,.012,1);cyl(BPL,mix(S0,E,.62),U,.076,.078,.014,1);V a=add(E,mul(nrm(sub(mul(E,2),add(S0,W_))),.03));cone(HORN,a,add(a,mul(nrm(sub(mul(E,2),add(S0,W_))),.09)),.022,.002,zf);}
  int hm=s>0?BPL:FLESH;if(s>0||p.lw>.5f)fist(hm,W_,E,B,1.12);else{openh(hm,W_,E,zf,s,1.12);V dn=nrm(sub(W_,E));M h=fr(mul(dn,-1),zf);for(int k=0;k<4;k++){V a2=add(W_,add(mul(dn,.080f),add(mul(h.z,(k-1.5f)*.026f),mul(h.x,-s*.046f))));cone(HORN,a2,add(a2,add(mul(dn,.030f),mul(h.x,-s*.026f))),.0095,.0015,zf);}}
  float dn=cl((E.y-S0.y+.25f)*-1.2f,-.6f,.2f);M Q=mm(Cm,eul(0,0,s*(.34f+.22f*dn)));V pc=add(S0,tr(Q,v(s*.010f,.018,-.004)));
  for(int k=3;k>=0;k--)ell(BPL,add(pc,tr(Q,v(s*(.012f+.016f*k),-.040f*k,0))),Q,.158f-.008f*k,.138f-.006f*k,.172f-.010f*k,-.026);
  shard(BPL,add(pc,tr(Q,v(-s*.060f,.115,-.01))),mm(Q,eul(0,-.10,-s*.42f)),.026,.125,.105);
  for(int k=0;k<4;k++){float z=(k-1.4f)*.088f;V a=add(pc,tr(Q,v(s*(.075f+.02f*(k&1)),.112,z)));float L=k==1?1.f:k==2?.85f:.6f;hornc(BPL,a,add(a,tr(Q,v(s*.09f*L,.07f*L,z*.4f))),add(a,tr(Q,v(s*.16f*L,.17f*L,z*.6f-.02f))),add(a,tr(Q,v(s*.125f*L,.30f*L,z*.6f-.07f))),.027f*(.7f+.3f*L),6);}}
}
static void leafp(int mat,V c,M m,float x,float y,float z,float g){P*q=ell(mat,c,m,x,y,z,-9);q->g=g;}
static M hintM(V d){V y=nrm(d);return fr(y,nrm(add(mul(Z_,ss(.35f,.8f,fabsf(y.y))),mul(Y_,1-ss(.35f,.8f,fabsf(y.y))))));}
static void sabre(V W_,M B,float sg){cone(GLOVE,add(W_,mul(B.y,-.09)),add(W_,mul(B.y,.07)),.0145,.0135,B.z);cone(ELG,add(W_,mul(B.y,-.09)),add(W_,add(mul(B.y,-.125),mul(B.x,-.02*sg))),.017,.008,B.z);cone(ELG,add(W_,add(mul(B.y,.075),mul(B.x,-.045))),add(W_,add(mul(B.y,.085),mul(B.x,.045))),.011,.009,B.z);P*q=blade(SABRE,add(W_,mul(B.y,.08)),B,.026,.011,.80,.26);q->f=-.16f*sg;q->br+=.10f;}
static void elf(Pose p,int kd){int ar=kd==1||kd==3,GD=kd==2,MG=kd==3;KD=kd;np=0;G=0;GN=20;ncp=0;ncs=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);V ch=add(p.pel,add(tr(Pm,v(0,.09,0)),tr(Cm,v(0,.26,.0))));
 PT=32;
 capc(PE(-.03,0,0),PE(.03,0,0),.135);capc(CH(-.08,.06,-.005),CH(.08,.06,-.005),.100);
 int CL_=ar?LEAG:ELS;cone(LEAG,PE(0,.0,0),CH(0,.05,0),.105,.115,Z_);PT=64;ell(LEAG,PE(0,-.01,0),Pm,.142,.105,.112,-9);
 PT=32;G=5;ell(CL_,CH(0,.030,.006),Cm,.150,.165,.112,-9);cyl(CL_,CH(0,-.115,.004),Cm,.108,.136,.070,1.2);G=0;
 PT=64;cyl(ELG,PE(0,.070,0),Pm,.128,.126,.012,1.18);leafp(ELG,PE(0,.066,.115),Pm,.024,.034,.012,0);
 PT=32;if(ar){leafp(ELS,CH(0,.115,.108),mm(Cm,eul(0,-.15,0)),.050,.075,.012,2);M sm=mm(Cm,eul(0,.10f,.72f));ring(GLOVE,CH(0,.03,0),sm,.170,.128,.0065,.015);}else for(int s=-1;s<=1;s+=2)leafp(ELS,CH(s*.055f,.095,.098),mm(Cm,eul(s*.45f,-.15,s*-.35f)),.050,.085,.013,2);
 PT=64;for(int s=-1;s<=1;s+=2)for(int k=0;k<2;k++){M m=mm(Pm,mm(eul(s*(1.0f+.75f*k),0,0),eul(0,-.16,0)));leafp(ELS,add(PE(sinf(s*(1.0f+.75f*k))*.150f,-.055,cosf(s*(1.0f+.75f*k))*.125f),v(0,0,0)),m,.055,.115,.011,2);}
 PT=PCS?1:33;cone(SKIN,CH(0,PCS?.225:.17,-.005),CH(0,.27,.012),.043,.038,Z_);PT=32;ring(ELG,CH(0,.195,-.002),mm(Cm,eul(0,-.1,0)),.062,.056,.013,.010);
 PT=64;clo(0,ELFC,4,9,MG?1.0f:.70f,MG?.105f:.070f,MG?.22f:.115f,.05);for(int i=0;i<4;i++)cs[0].a[i]=PE((i-1.5f)*.047f,.045,.132f-.012f*fabsf(i-1.5f));
 PT=(ar||GD)?32:64;if(ar){clo(1,ELFK,6,10,1.14,.150,.30,.06);for(int i=0;i<6;i++){float x=(i-2.5f)/2.5f;cs[1].a[i]=CH(x*.150f,.175f-.02f*x*x,-.105f+.055f*x*x);}for(int s=-1;s<=1;s+=2)cone(ELFK==0?0:LEAG,CH(s*.045f,.205,.050),CH(s*.155f,.165,-.055),.028,.026,Y_);
   if(kd==1){V a=CH(.105,.28,-.165),b=CH(-.045,-.16,-.185);cone(GLOVE,b,a,.036,.044,Z_);cyl(ELG,mix(b,a,.93),fr(sub(a,b),Z_),.050,.050,.012,1);for(int k=0;k<5;k++){V o=tr(Cm,v((k-2)*.013f,(k&1)*.02f,(k&1)*.018f));V d=nrm(sub(a,b));V t=add(add(a,o),mul(d,.10));cone(BOWM,add(a,o),t,.0045,.0045,Z_);leafp(ELFC==0?0:HAIR,t,fr(d,Z_),.010,.030,.010,0);}}}
 else if(GD){clo(1,ELFK,6,10,1.12,.165,.29,.05);for(int i=0;i<6;i++){float x=(i-2.5f)/2.5f;cs[1].a[i]=CH(x*.165f,.17f-.02f*x*x,-.125f+.055f*x*x);}}
 else{clo(1,ELFC,4,9,.80,.085,.150,.05);for(int i=0;i<4;i++)cs[1].a[i]=PE((i-1.5f)*.057f,.045,-.132f+.012f*fabsf(i-1.5f));}
 for(int s=-1;s<=1;s+=2){PT=s<0?16:8;V h=PE(s*.082f,-.03,0);V an=s<0?p.fl:p.fr;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0),Ff=eul(yw,0,0);V kn=ik(h,&an,.45,.45,tr(Ff,v(s*.08f,0,1)));capc(h,kn,.080);capc(kn,an,.065);M S=fr(sub(kn,an),Ff.z),T=fr(sub(h,kn),Ff.z);
  G=++GN;cone(LEAG,h,kn,.078,.052,Ff.z);G=++GN;cone(GLOVE,kn,an,.051,.036,Ff.z);ell(GLOVE,add(mix(kn,an,.34),mul(S.z,-.014)),S,.050,.125,.054,-9);G=0;
  leafp(ELS,add(mix(h,kn,.62),mul(T.z,.034)),T,.050,.125,.036,2);leafp(ELS,add(mix(kn,an,.36),mul(S.z,.024)),S,.040,.180,.034,2);leafp(ELS,add(kn,mul(S.z,.036)),S,.034,.046,.026,2);cyl(ELG,mix(kn,an,.09),S,.057,.058,.008,1);cyl(ELG,mix(kn,an,.90),S,.041,.040,.007,1);
  G=++GN;cone(GLOVE,add(an,tr(F,v(0,-.040,-.040))),add(an,tr(F,v(0,-.048,.075))),.038,.034,Y_);cone(GLOVE,add(an,tr(F,v(0,-.048,.075))),add(an,tr(F,v(0,-.068,.165))),.033,.012,Y_);G=0;}
 PT=1;V hd=add(CH(0,.268,.012),tr(Hm,v(0,.100,.012)));G=++GN;ell(FACE,hd,Hm,.0665,.094,.080,-9);cone(FACE,HD(0,-.050,.020),HD(0,-.080,.044),.040,.020,X_);cone(FACE,HD(0,.004,.074),HD(0,-.022,.090),.0065,.0095,X_);G=0;
 for(int s=-1;s<=1;s+=2)cone(SKIN,HD(s*.060f,-.008,.0),HD(s*.118f,.052,-.052),.0165,.002,tr(Hm,Z_));
 ell(HAIR,HD(0,.022,-.020),Hm,.080,.098,.084,-9);for(int s=-1;s<=1;s+=2)cone(HAIR,HD(s*.066f,.045,.030),HD(s*.074f,-.125,.022),.0175,.009,Z_);
 if(!ar){P*q=ell(ELS,HD(0,.020,-.006),mm(Hm,eul(0,-.22,0)),.088,.112,.100,.018);q->g=2;leafp(ELG,HD(0,.120,-.045),mm(Hm,eul(0,-.55,0)),.008,.115,.060,0);leafp(ELS,HD(0,.055,.094),mm(Hm,eul(0,-.25,0)),.018,.055,.010,2);for(int s=-1;s<=1;s+=2)leafp(ELS,HD(s*.092f,.075,-.045),mm(Hm,eul(0,-.75,-s*.18f)),.009,.105,.030,2);}
 else{ring(ELG,HD(0,.042,-.004),mm(Hm,eul(0,-.10,0)),.079,.086,.0055,.004);leafp(ELG,HD(0,.056,.084),Hm,.010,.022,.006,0);}
 capc(CH(0,.16,-.005),HD(0,.02,-.005),.074);
 clo(2,HAIR,4,8,ar?.46:.40,.058,.078,.10);for(int i=0;i<4;i++){float x=(i-1.5f)/1.5f;cs[2].a[i]=HD(x*.055f,-.010,-.112f+.020f*x*x);}
 V rs=CH(.172,.135,0),ls=CH(-.172,.135,0),rh=p.gr,lh=p.lh;V re=ik(rs,&rh,.31,.30,tr(Cm,v(.8,-.6,-.6))),le=ik(ls,&lh,.31,.30,tr(Cm,v(-.8,-.6,-.4)));M B=hintM(p.bd),B2=hintM(p.bl);V up=nrm(p.bl);
 V fwd=nrm(sub(sub(lh,mix(lh,rh,p.dr)),v(0,0,-.05)));fwd=nrm(sub(fwd,mul(up,dot(fwd,up))));M Bw=fr(up,fwd);
 for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lh:rh;V zf=tr(Cm,Z_);M Fm=fr(sub(E,W_),zf);PT=s<0?4:2;
  G=++GN;cone(LEAG,S0,E,.050,.038,zf);cone(LEAG,E,W_,.038,.030,zf);G=0;cone(ELS,mix(E,W_,.22),mix(E,W_,.86),.043,.034,zf)->g=2;cyl(ELG,mix(E,W_,.20),Fm,.046,.047,.006,1);cyl(ELG,mix(E,W_,.88),Fm,.036,.037,.006,1);leafp(ELS,add(E,mul(nrm(sub(mul(E,2),add(S0,W_))),.012)),Fm,.040,.058,.040,2);
  M Q=mm(Cm,eul(0,0,s*.55f));for(int k=2;k>=0;k--){P*q=ell(ELS,add(S0,tr(Q,v(s*(.010f+.012f*k),.004f-.032f*k,0))),Q,.086f-.006f*k,.078f-.004f*k,.090f-.006f*k,-.018);q->g=2;}leafp(ELG,add(S0,tr(Q,v(s*.012f,.078,0))),mm(Q,eul(0,0,s*.35f)),.030,.050,.050,0);
  fist(GLOVE,W_,E,kd==1?(s<0?Bw:fr(tr(Cm,Y_),Z_)):(s<0?B2:B),.80);if(kd==0)sabre(W_,s<0?B2:B,s<0?-1:1);}
 PT=2;
 if(GD){for(int s=-1;s<=1;s+=2){PT=s<0?4:2;V S0=s<0?ls:rs;M Q=mm(Cm,eul(0,0,s*.45f));for(int k=2;k>=0;k--){P*q=ell(ELS,add(S0,tr(Q,v(s*(.014f+.012f*k),.010f-.036f*k,0))),Q,.112f-.006f*k,.098f-.004f*k,.118f-.006f*k,-.020);q->g=2;}cone(ELG,add(S0,tr(Q,v(s*.03f,.10,0))),add(S0,tr(Q,v(s*.10f,.20,-.02))),.016,.002,Z_);}
  PT=1;P*q=ell(ELS,HD(0,-.004,.004),Hm,.084,.106,.098,-9);q->g=2;leafp(ELG,HD(0,-.02,.094),mm(Hm,eul(0,.05,0)),.009,.085,.016,0);for(int s=-1;s<=1;s+=2)box(BPL,HD(s*.030f,.010,.090),mm(Hm,eul(s*.35f,0,s*.25f)),.018,.0045,.010,.002);leafp(ELFK==0?0:HAIR,HD(0,.150,-.05),mm(Hm,eul(0,-.55,0)),.016,.150,.070,0);
  PT=2;V tp=add(rh,mul(B.y,1.16f));cone(BOWM,add(rh,mul(B.y,-.74)),tp,.0155,.0135,B.z);cone(ELG,add(tp,mul(B.y,-.05)),add(tp,mul(B.y,.04)),.021,.016,B.z);P*w=blade(SABRE,tp,B,.044,.014,.34,.20);w->f=0;cone(ELG,add(rh,mul(B.y,-.74)),add(rh,mul(B.y,-.84)),.018,.002,B.z);
  PT=4;V n=nrm(p.bl),y=nrm(sub(Y_,mul(n,n.y)));M Sm=fr(y,n);V c=add(lh,add(mul(n,.055),mul(y,-.10)));P*sh=ell(SHLD,c,Sm,.285,.600,.052,-9);(void)sh;ell(ELG,add(c,mul(n,.045)),Sm,.060,.085,.030,-9);}
 if(MG){PT=2;V tp=add(rh,mul(B.y,.70));cone(BOWM,add(rh,mul(B.y,-.95)),tp,.013,.017,B.z);G=0;for(int k=0;k<3;k++){float a_=k*2.094f;V o=add(mul(B.x,cosf(a_)),mul(B.z,sinf(a_)));hornc(ELG,tp,add(tp,add(mul(o,.09),mul(B.y,.03))),add(tp,add(mul(o,.10),mul(B.y,.14))),add(tp,add(mul(o,.02),mul(B.y,.24))),.013f,5);}ell(CRYS,add(tp,mul(B.y,.115)),B,.032,.060,.032,-9);
  PT=1;for(int k=-2;k<=2;k++)cone(ELG,HD(k*.034f,.075-.008f*abs(k),.070-.018f*abs(k)),HD(k*.060f,.205-.030f*abs(k),.045-.02f*abs(k)),.0085,.0015,X_);ell(CRYS,HD(0,.066,.090),Hm,.009,.016,.007,-9);PT=4;ell(CRYS,add(lh,v(0,.01,.045)),Cm,.020f+.030f*p.dr,.020f+.030f*p.dr,.020f+.030f*p.dr,-9);}
 PT=4;if(kd==1){V mid=lh;V tp[2];G=++GN;for(int s=-1;s<=1;s+=2){V l=add(mid,mul(up,s*.04f));cone(BOWM,mid,l,.017,.016,Bw.z);for(int k=1;k<=6;k++){float t=k/6.f;float bx=.055f*sinf(t*2.6f)-(.11f+.13f*p.dr)*t*t;if(k==6)bx+=.035f;V c=add(mid,add(mul(up,s*(.04f+.58f*t*(1-.07f*p.dr))),mul(Bw.z,bx)));cone(BOWM,l,c,.016f-.0085f*(k-1)/6,.016f-.0085f*t,Bw.x);l=c;}tp[(s+1)/2]=l;}G=0;V rest=mul(add(tp[0],tp[1]),.5);V nk=mix(rest,rh,ss(0,.12f,p.dr));for(int s=0;s<2;s++)cone(ELFC==0?0:SABRE,tp[s],nk,.0032,.0032,Z_);
  if(p.dr>.03f){V d=nrm(sub(add(mid,mul(Bw.x,.018)),nk));V t=add(nk,mul(d,.80));cone(BOWM,nk,t,.0055,.0055,Y_);cone(ELS,t,add(t,mul(d,.055)),.014,.002,Y_);leafp(HAIR,add(nk,mul(d,.05)),fr(d,Y_),.004,.045,.017,0);}}
 nw=0;if(PCS){V nk=CH(0,.215,-.002);
  #define ST(P_,c,d,R_) {PT=P_;G=0;if(nw<16)WD[nw++]=c;ell(GORE,c,fr(d,X_),R_,.030,R_,-9);cone(BONE,sub(c,mul(d,.02)),add(c,mul(d,.050)),.014,.017,Z_);for(int k=0;k<4;k++){float a_=k*1.6f;V o=add(mul(fr(d,X_).x,cosf(a_)*R_*.7f),mul(fr(d,X_).z,sinf(a_)*R_*.7f));cone(GORE,add(c,o),add(add(c,mul(o,1.25f)),mul(d,.035f+.03f*(k&1))),.010,.004,Z_);}}
  V up=tr(Cm,Y_);ST(32,nk,up,.046f) ST(1,add(nk,mul(up,.02)),mul(up,-1),.040f)
  V wc=mix(PE(0,.06,0),CH(0,-.12,0),.4f);V wu=nrm(sub(ch,p.pel));ST(64,wc,wu,.108f) ST(32,wc,mul(wu,-1),.104f)
  PT=32;for(int k=0;k<4;k++){V a=add(wc,v((k-1.5f)*.045f,0,.03f*(k&1)));V m=add(a,v(.03f*(k-1.5f),-.10f-.03f*(k&1),.03));V z=add(m,v(-.03f*(k-1),-.09,-.02));cone(GORE,a,m,.019,.017,Z_);cone(GORE,m,z,.017,.011,Z_);}
  for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re;V d=nrm(sub(E,S0));ST(32,add(S0,mul(d,.010)),d,.050f) ST(s<0?4:2,add(S0,mul(d,-.075)),mul(d,-1),.052f) V h=PE(s*.082f,-.05,0);ST(64,h,v(0,-1,0),.070f) ST(s<0?16:8,add(h,v(0,.055f,0)),Y_,.070f)}}
 PT=127;}
static void beast(Pose p){np=0;G=0;GN=20;ncp=0;ncs=0;KD=0;M Pm=eul(p.py,p.pp,p.pr),Cm=eul(p.cy,p.cp,p.cr),Hm=eul(p.hy,p.hp,0);V ch=add(p.pel,add(tr(Pm,v(0,.10,0)),tr(Cm,v(0,.27,.0))));
 capc(PE(-.06,0,0),PE(.06,0,0),.20);PT=32;G=5;ell(FURR,CH(0,.04,.01),Cm,.285,.250,.215,-9);ell(FURR,CH(0,.20,-.10),Cm,.230,.170,.180,-9);ell(FURR,mix(PE(0,.05,0),CH(0,-.10,.02),.5f),Pm,.205,.200,.180,-9);for(int s=-1;s<=1;s+=2)ell(FURR,CH(s*.13f,.06,.12),Cm,.135,.120,.110,-9);G=0;
 for(int s=-1;s<=1;s+=2)for(int k=0;k<3;k++)ell(BARK,CH(s*(.10f+.075f*k),.22f-.05f*k,-.21f+.03f*k),mm(Cm,eul(s*.3f*k,-.35,s*.2f)),.075,.130,.040,-9);
 ring(ELG,CH(0,.10,.0),mm(Cm,eul(0,-.18,0)),.300,.232,.014,.020);ell(SHLD,CH(0,.03,.235),mm(Cm,eul(0,-.12,0)),.095,.120,.022,-9);for(int k=0;k<5;k++){V a=CH((k-2)*.075f,.30f-.02f*abs(k-2),-.17f);hornc(BARK,a,add(a,v(0,.07,-.03)),add(a,v((k-2)*.03f,.13,-.08)),add(a,v((k-2)*.05f,.17f+.05f*(k&1),-.12)),.022f,4);}
 PT=64;ell(FURR,PE(0,-.03,0),Pm,.205,.150,.175,-9);cyl(GLOVE,PE(0,.055,0),Pm,.205,.200,.028,1.12);ell(ELG,PE(0,.050,.180),Pm,.050,.055,.018,-9);clo(0,ELFC,4,8,.52,.105,.125,.16);for(int i=0;i<4;i++)cs[0].a[i]=PE((i-1.5f)*.07f,.02,.205f-.02f*fabsf(i-1.5f));clo(1,ELFC,4,8,.54,.115,.14,.18);for(int i=0;i<4;i++)cs[1].a[i]=PE((i-1.5f)*.075f,.02,-.205f+.02f*fabsf(i-1.5f));
 for(int s=-1;s<=1;s+=2){PT=s<0?16:8;V h=PE(s*.130f,-.03,0);V an=s<0?p.fl:p.fr;an.x+=s*.05f;float to=s<0?p.tl:p.tR,yw=s<0?p.yl:p.yr;M F=eul(yw,to,0),Ff=eul(yw,0,0);V kn=ik(h,&an,.44,.44,tr(Ff,v(s*.2f,0,1)));capc(h,kn,.14);M T=fr(sub(h,kn),Ff.z),S=fr(sub(kn,an),Ff.z);
  G=++GN;ell(FURR,add(mix(h,kn,.40),mul(T.z,.015)),T,.125,.230,.135,-9);cone(FURR,h,kn,.120,.075,Ff.z);G=0;ell(BARK,add(kn,mul(S.z,.03)),S,.072,.085,.065,-9);G=++GN;cone(FURR,kn,an,.075,.048,Ff.z);ell(FURR,add(mix(kn,an,.30),mul(S.z,-.02)),S,.080,.140,.085,-9);G=0;cyl(ELG,mix(kn,an,.66),S,.066,.062,.022,1);ell(FURR,add(an,tr(F,v(0,.02,0))),F,.078,.060,.080,-9);
  for(int k=-1;k<=1;k+=2)cone(HORN,add(an,tr(F,v(k*.034f,-.025,.03))),add(an,tr(F,v(k*.040f,-.070,.125))),.046,.026,Y_);}
 PT=1;V hd=add(CH(0,.245,.110),tr(Hm,v(0,.075,.090)));G=++GN;cone(FURR,CH(0,.20,.02),HD(0,.0,-.04),.150,.100,Z_);ell(FURR,HD(0,-.12,-.06),Hm,.120,.150,.100,-9);G=++GN;{P*q=cone(EBONE,HD(0,-.165,.215),HD(0,.035,.0),.040,.088,tr(Hm,Z_));q->g=7;}ell(EBONE,HD(0,.045,-.025),Hm,.092,.085,.095,-9);cone(EBONE,HD(-.040,.035,.075),HD(.040,.035,.075),.022,.022,Y_);G=0;cone(EBONE,HD(0,-.085,-.010),HD(0,-.215,.170),.045,.024,Z_);for(int k=0;k<4;k++)for(int s=-1;s<=1;s+=2)cone(EBONE,HD(s*.026f,-.150f-.012f*k,.200f-.030f*k),HD(s*.028f,-.190f-.012f*k,.200f-.030f*k),.0085,.002,Z_);
 for(int s=-1;s<=1;s+=2){V A=HD(s*.065f,.105,-.02),T1=HD(s*.30f,.20,-.10),T2=HD(s*.46f,.42,-.02),T3=HD(s*.36f,.66,.10);hornc(EBONE,A,T1,T2,T3,.034f,10);for(int k=0;k<4;k++){float t=.28f+.19f*k,u=1-t;V q=add(add(mul(A,u*u*u),mul(T1,3*u*u*t)),add(mul(T2,3*u*t*t),mul(T3,t*t*t)));V d=v(s*(.02f+.05f*(k&1)),.10f+.03f*k,.12f-.05f*k);if(k&1)d=v(s*.13f,.06f,-.04f);hornc(EBONE,q,add(q,mul(d,.5)),add(q,add(mul(d,.9),v(0,.02,0))),add(q,add(mul(d,1.35f),v(0,.05,0))),.018f,5);}cone(FURR==0?0:HAIR,HD(s*.10f,.045,-.05),HD(s*.21f,.010,-.08),.034,.006,Z_);}
 M B=bladeM(&p,Cm);V rs=CH(.310,.130,0),ls=CH(-.310,.130,0),rh=p.gr;V re=ik(rs,&rh,.37,.36,tr(Cm,v(.8,-.6,-.5)));V g=rh;V lt=mix(p.lh,add(g,mul(B.y,-.24)),p.lw);V le=ik(ls,&lt,.37,.36,tr(Cm,v(-.8,-.6,-.4)));
 PT=2;cone(BARK,add(g,mul(B.y,-.42)),add(g,mul(B.y,.30)),.030,.040,B.z);cone(BARK,add(g,mul(B.y,.28)),add(g,mul(B.y,1.05)),.045,.115,B.z);ell(BARK,add(g,mul(B.y,1.08)),B,.125,.110,.125,-9);for(int k=0;k<3;k++)cyl(ELG,add(g,mul(B.y,.42f+.24f*k)),B,.072f+.020f*k,.076f+.020f*k,.018,1);for(int k=0;k<9;k++){float a_=k*2.4f;V o=add(mul(B.x,cosf(a_)),mul(B.z,sinf(a_)));V c=add(g,add(mul(B.y,.66f+.055f*k),mul(o,.075f+.005f*k)));cone(HORN,c,add(c,add(mul(o,.10),mul(B.y,.03))),.022,.002,B.y);}
 for(int s=-1;s<=1;s+=2){PT=s<0?4:2;V S0=s<0?ls:rs,E=s<0?le:re,W_=s<0?lt:rh;V zf=tr(Cm,v(s*.3f,0,1));M Fm=fr(sub(E,W_),zf),U=fr(sub(S0,E),zf);G=++GN;ell(FURR,S0,U,.135,.145,.140,-9);cone(FURR,S0,E,.105,.080,zf);ell(FURR,add(mix(S0,E,.45),mul(U.z,.02)),U,.095,.150,.095,-9);G=++GN;cone(FURR,E,W_,.080,.062,zf);ell(FURR,mix(E,W_,.35),Fm,.092,.160,.092,-9);G=0;
  for(int k=0;k<3;k++)ell(BARK,add(S0,tr(mm(Cm,eul(0,0,s*(.5f+.25f*k))),v(s*.03f,.105f-.035f*k,0))),mm(Cm,eul(0,0,s*(.5f+.25f*k))),.125,.045,.140,-9);ell(BARK,add(mix(E,W_,.45),mul(Fm.x,s*.055f)),Fm,.045,.150,.080,-9);cyl(ELG,mix(E,W_,.80),Fm,.074,.072,.024,1);
  if(s>0||p.lw>.5f)fist(BPL,W_,E,B,1.5);else{openh(BPL,W_,E,zf,s,1.5);V dn=nrm(sub(W_,E));M h=fr(mul(dn,-1),zf);for(int k=0;k<4;k++){V a2=add(W_,add(mul(dn,.105f),add(mul(h.z,(k-1.5f)*.035f),mul(h.x,-s*.062f))));cone(HORN,a2,add(a2,add(mul(dn,.050f),mul(h.x,-s*.035f))),.014,.002,zf);}}}
 nw=0;if(PCS){V nk=CH(0,.24,.05);V up=nrm(sub(hd,CH(0,.1,0)));ST(32,nk,up,.105f) ST(1,add(nk,mul(up,.05)),mul(up,-1),.090f) V wc=mix(PE(0,.06,0),CH(0,-.12,0),.4f);V wu=nrm(sub(ch,p.pel));ST(64,wc,wu,.175f) ST(32,wc,mul(wu,-1),.170f) for(int s=-1;s<=1;s+=2){V S0=s<0?ls:rs,E=s<0?le:re;V d=nrm(sub(E,S0));ST(32,S0,d,.105f) ST(s<0?4:2,add(S0,mul(d,-.10)),mul(d,-1),.095f) V h=PE(s*.130f,-.06,0);ST(64,h,v(0,-1,0),.105f) ST(s<0?16:8,add(h,v(0,.09,0)),Y_,.108f)}}
 PT=127;}
static void filt(int mask){int m=0;for(int i=0;i<np;i++)if(pr[i].part&mask)pr[m++]=pr[i];np=m;}
static void root(Pose p){M r=eul(0,p.rp,0);
 #define RT(q) q=add(tr(r,q),v(0,p.ry,0))
 for(int i=0;i<np;i++){RT(pr[i].c);RT(pr[i].bc);if(pr[i].t!=CLOTH)pr[i].m=mm(r,pr[i].m);}for(int i=0;i<ncp;i++){RT(caps[i].a);RT(caps[i].b);}for(int i=0;i<nw;i++)RT(WD[i]);for(int k=0;k<ncs;k++)for(int i=0;i<cs[k].nc;i++)RT(cs[k].a[i]);}
static float cw(CL*c,int j){return (c->w0+(c->w1-c->w0)*j/(c->nr-1.f))*2/(c->nc-1);}
static void clinit(void){for(int k=0;k<ncs;k++){CL*c=&cs[k];for(int i=0;i<c->nc;i++)for(int j=0;j<c->nr;j++){c->p[i][j]=add(c->a[i],v((i-(c->nc-1)*.5f)*(cw(c,j)-cw(c,0)),-c->L*j/(c->nr-1.f),(c->a[i].z>0?.16f:-.16f)*fminf(1,j/3.f)));c->q[i][j]=c->p[i][j];}}}
static float WT=0;
static void sim(float dt,V wind){WT+=dt;for(int k=0;k<ncs;k++){CL*c=&cs[k];float rl=c->L/(c->nr-1);for(int i=0;i<c->nc;i++)for(int j=0;j<c->nr;j++){if(j==0&&!c->free){c->p[i][0]=c->q[i][0]=c->a[i];continue;}V x=c->p[i][j],vel=mul(sub(x,c->q[i][j]),1/dt);V wd=add(wind,v(.25f*sinf(WT*2.1f+i),0,.3f*sinf(WT*3.1f+j*.5f)));V a=add(v(0,-9.8,0),mul(sub(wd,vel),1.9f));c->q[i][j]=x;c->p[i][j]=add(x,add(mul(vel,dt),mul(a,dt*dt)));}
  for(int it=0;it<14;it++){for(int i=0;i<c->nc;i++)for(int j=0;j<c->nr;j++){
    #define CON(I,J,RL,ST,MINONLY) {V d=sub(c->p[I][J],c->p[i][j]);float l=len(d)+1e-6f;if(!(MINONLY)||l<(RL)){float wa=(j==0&&!c->free)?0:1,wb=((J)==0&&!c->free)?0:1;if(wa+wb>0){V e=mul(d,(l-(RL))/l*(ST)/(wa+wb));c->p[i][j]=add(c->p[i][j],mul(e,wa));c->p[I][J]=sub(c->p[I][J],mul(e,wb));}}}
    if(j+1<c->nr)CON(i,j+1,rl,1.f,0)if(i+1<c->nc)CON(i+1,j,cw(c,j)*.94f,.8f,0)if(j+2<c->nr)CON(i,j+2,rl*1.75f,.3f,1)}
   for(int i=0;i<c->nc;i++)for(int j=c->free?0:1;j<c->nr;j++){V*x=&c->p[i][j];for(int m=0;m<ncp;m++){V pa=sub(*x,caps[m].a),ba=sub(caps[m].b,caps[m].a);float h=cl(dot(pa,ba)/(dot(ba,ba)+1e-6f),0,1);V d=sub(pa,mul(ba,h));float l=len(d),r=caps[m].r+.022f;if(l<r)*x=add(*x,mul(d,(r-l)/(l+1e-6f)*.7f));}if(k==2&&!c->free){V rt=nrm(sub(c->a[c->nc-1],c->a[0])),fd=nrm(crs(rt,Y_)),m0=c->a[c->nc/2];V dd=sub(*x,m0);float f0=dot(dd,fd)+.012f*j;if(f0>0)*x=sub(*x,mul(fd,f0));float la=dot(dd,rt)-(i-(c->nc-1)*.5f)*cw(c,j),lm=.035f+.010f*j;if(la>lm)*x=sub(*x,mul(rt,la-lm));if(la<-lm)*x=sub(*x,mul(rt,la+lm));}if(x->y<.022f){x->y=.022f;c->q[i][j]=mix(c->q[i][j],*x,.3f);}}}}}
static void clfin(void){for(int k=0;k<ncs;k++){CL*c=&cs[k];V x=sub(c->p[c->nc-1][0],c->p[0][0]);x.y=0;c->f.x=nrm(x);c->f.y=Y_;c->f.z=crs(c->f.x,Y_);c->c=c->p[c->nc/2][0];V b=v(0,0,0);for(int i=0;i<c->nc;i++)for(int j=0;j<c->nr;j++){c->l[i][j]=itr(c->f,sub(c->p[i][j],c->c));b=add(b,c->p[i][j]);}b=mul(b,1.f/(c->nc*c->nr));float r=0;for(int i=0;i<c->nc;i++)for(int j=0;j<c->nr;j++)r=fmaxf(r,len(sub(c->p[i][j],b)));for(int i=0;i<np;i++)if(pr[i].t==CLOTH&&(int)pr[i].a==k){pr[i].c=c->c;pr[i].m=c->f;pr[i].bc=b;pr[i].br=r+.03f;}}}
static float PPM=92.f;
#define W 552
#define H 456
#define OX 276
#define OY 344
#define SS 3
static unsigned char oc[H][W][4],on[H][W][3];static float dp[H][W];
static void render(float a,FILE*f){float pi=.24f;V fo=v(sinf(a),0,cosf(a)),r=v(cosf(a),0,-sinf(a)),up=add(mul(Y_,cosf(pi)),mul(fo,sinf(pi)));V fw=sub(mul(fo,cosf(pi)),mul(Y_,sinf(pi)));
 float px[400],py[400];for(int i=0;i<np;i++){px[i]=dot(pr[i].bc,r);py[i]=dot(pr[i].bc,up);}memset(oc,0,sizeof oc);memset(on,0,sizeof on);
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){float C[3]={0},N[3]={0},D=0;int hit=0,fc[5]={0};dp[y][x]=99;float cx=(x+.5f-OX)/PPM,cy=(OY-y-.5f)/PPM;nc=0;int core=0;for(int i=0;i<np;i++){float dx=px[i]-cx,dy=py[i]-cy,q=pr[i].br;float dd=dx*dx+dy*dy;if(dd<(q+.10f)*(q+.10f))cur[nc++]=i;if(dd<(q+.015f)*(q+.015f))core=1;}if(!core)continue;float emi[3]={0};
  for(int s=0;s<SS*SS;s++){if(s==4&&hit==0)break;int s2=(s*5)%9;float sx=(x+(s2%SS+.5f)/SS-OX)/PPM,sy=(OY-y-(s2/SS+.5f)/SS)/PPM;V o=add(add(mul(r,sx),mul(up,sy)),mul(fw,-3));float t=.8f;int id=-1,ok=0;REL=0;
   for(int k=0;k<140;k++){float d=map(add(o,mul(fw,t)),&id);if(d<.0008f){ok=1;break;}t+=d*.88f;if(t>5.4f)break;}if(!ok||id<0)continue;V p=add(o,mul(fw,t));float e=.0035f;REL=1;
   V k1=v(1,-1,-1),k2=v(-1,-1,1),k3=v(-1,1,-1),k4=v(1,1,1);V n=nrm(add(add(mul(k1,map(add(p,mul(k1,e)),0)),mul(k2,map(add(p,mul(k2,e)),0))),add(mul(k3,map(add(p,mul(k3,e)),0)),mul(k4,map(add(p,mul(k4,e)),0)))));REL=0;if(dot(n,fw)>.15f)n=nrm(sub(n,mul(fw,dot(n,fw)+.05f)));
   float ed=0;{float q=.012f;V u=nrm(crs(n,fabsf(n.y)<.9f?Y_:X_)),w=crs(n,u);V b=sub(p,mul(n,.001f));ed=(map(add(b,mul(u,q)),0)+map(sub(b,mul(u,q)),0)+map(add(b,mul(w,q)),0)+map(sub(b,mul(w,q)),0))/(4*q);ed=cl((ed-.20f)*2.0f,0,1);}
   float ao=0,sc=1,ws=0;static const float hs[5]={.012f,.028f,.052f,.085f,.13f};for(int k=0;k<5;k++){float h=hs[k];ao+=cl((h-map(add(p,mul(n,h)),0))/h,0,1)*sc;ws+=sc;sc*=.86f;}ao=cl(1-ao/ws*1.35f,.06f,1);
   paint(&pr[id],p,ed,ao);if(PCS&&flag!=3)for(int j=0;j<nw;j++){float t=ss(.20f,.07f,len(sub(p,WD[j]))+.09f*(ns(p,17)-.5f));if(t>.02f){col=mix(col,v(.30f,.014f,.018f),t*.92f);if(t>.5f)flag=4;}}float sh=flag==3?1:(.16f+.84f*ao)*(.90f+.10f*n.y);C[0]+=col.x*sh;C[1]+=col.y*sh;C[2]+=col.z*sh;if(flag==3){emi[0]+=col.x;emi[1]+=col.y;emi[2]+=col.z;}fc[flag]++;N[0]+=dot(n,r);N[1]+=dot(n,up);N[2]-=dot(n,fw);D+=t;hit++;}
  if(hit*2>=SS*SS){float k=1.f/hit;int F=1;for(int j=2;j<5;j++)if(fc[j]>fc[F])F=j;if(fc[3]*5>=hit*2)F=3;if(F==3){C[0]=emi[0]*hit/fc[3];C[1]=emi[1]*hit/fc[3];C[2]=emi[2]*hit/fc[3];}
   for(int c=0;c<3;c++)oc[y][x][c]=cl(powf(cl(C[c]*k,0,1),.80f)*255,0,255);oc[y][x][3]=255;V n=nrm(v(N[0],N[1],N[2]));on[y][x][0]=cl(n.x*127+128,0,255);on[y][x][1]=cl(n.y*127+128,0,255);on[y][x][2]=F*50;dp[y][x]=D*k;}}
 static unsigned char o2[H][W][4];memcpy(o2,oc,sizeof oc);
 for(int y=1;y<H-1;y++)for(int x=1;x<W-1;x++)if(oc[y][x][3]&&on[y][x][2]!=150){static const int d4[4][2]={{1,0},{-1,0},{0,1},{0,-1}};float m=0;for(int k=0;k<4;k++){float e=dp[y][x]-dp[y+d4[k][0]][x+d4[k][1]];if(e>m&&e<5)m=e;}if(m>.05f)for(int c=0;c<3;c++)o2[y][x][c]*=.62f;}
 fwrite(o2,1,sizeof o2,f);fwrite(on,1,sizeof on,f);}
// ---- motion
static Pose kidle(void){return (Pose){.pel={.01,.905,-.01},.py=.24,.pr=-.02,.cy=.14,.cp=.07,.hp=.02,.fl={-.18,.095,.15},.fr={.20,.095,-.15},.yl=-.15,.yr=.50,.gr={.43,.94,.20},.bd={.30,.90,.22},.lh={-.43,.87,.10}};}
static Pose eidle(void){return (Pose){.pel={.0,.880,0},.pp=.05,.py=.35,.cy=.30,.cp=.10,.hy=.0,.fl={-.12,.085,.20},.fr={.15,.085,-.16},.yl=.0,.yr=.75,.gr={.33,1.02,.28},.bd={.10,.40,.90},.lh={-.30,1.18,.26},.bl={-.25,.90,.35}};}
static Pose aidle(void){return (Pose){.pel={.0,.892,0},.pp=.03,.py=.30,.cy=.25,.cp=.05,.fl={-.12,.085,.15},.fr={.14,.085,-.12},.yl=.0,.yr=.7,.gr={.26,.98,.22},.bd={0,1,0},.lh={-.34,1.02,.26},.bl={.16,.97,.10}};}
static Pose sidle(void){return (Pose){.pel={0,.835,0},.pp=.08,.py=.15,.cy=.05,.cp=.25,.hp=-.04,.fl={-.15,.085,.13},.fr={.16,.085,-.13},.yl=-.1,.yr=.4,.gr={.36,.90,.26},.bd={.12,.80,.45},.lh={-.27,1.02,.30},.jaw=.06};}
static float FST=.60f;static void foot(float ph,float amp,float base,float ank,V dir,V*f,float*to,int str,float lift){ph-=floorf(ph);const float ST=FST;float s,t=0,h=0;if(ph<ST){float k=ph/ST;s=1-2*k;if(!str)t=k<.14f?-.34f*(1-ss(0,.14f,k)):.72f*ss(.62f,1.0f,k)*ss(.62f,1.0f,k);else t=.25f*ss(.80f,1,k);}
 else{float k=(ph-ST)/(1-ST);s=-1+2*(k*k*(3-2*k)*.8f+k*.2f);h=lift*powf(sinf(3.1416f*powf(k,.75f)),1.2f);t=str?.25f*(1-k)*(1-k):.72f*(1-ss(0,.5f,k))-.34f*ss(.45f,1,k);}
 // roll about the ball or the heel so the sole never slips
 V piv=t>0?v(0,-ank,.13f):v(0,-ank,-.055f);M r=eul(0,t,0);V a=sub(piv,tr(r,piv));*f=add(add(v(base,ank+h,0),mul(dir,s*amp)),a);*to=t;}
static Pose kwalk(float t,int st){Pose p=kidle();float w=6.2832f;if(!st){foot(t,.40,-.115,.095,Z_,&p.fl,&p.tl,0,.085);foot(t+.5f,.40,.115,.095,Z_,&p.fr,&p.tR,0,.085);p.yl=-.10;p.yr=.12;float c=cosf(w*t),s=sinf(w*t),c2=cosf(2*w*(t-.045f)),s2=sinf(2*w*t);
  p.py=.17f*c;p.pel=v(-.034f*sinf(w*(t-.02f)),.888f-.026f*c2,.02f+.012f*s2);p.pr=.055f*sinf(w*(t-.04f));p.pp=.05;p.cy=-.17f*cosf(w*(t-.03f));p.cr=-.045f*sinf(w*(t-.05f));p.cp=.13f+.022f*cosf(2*w*(t-.10f));p.hy=-.02f*c;p.hp=.04f-.015f*c2;
  float b=.012f*cosf(2*w*(t-.11f));p.lh=v(-.405,.865f+.05f*c*c-b,.05f-.25f*cosf(w*(t-.03f)));p.gr=v(.425,.925f-b*1.4f,.17f+.095f*cosf(w*(t-.03f)));p.bd=v(.34f+.03f*s,.88,.10f+.12f*cosf(w*(t-.09f)));}
 else{foot(t,.21,-.19,.095,X_,&p.fl,&p.tl,1,.075);foot(t+.5f,.21,.19,.095,X_,&p.fr,&p.tR,1,.075);p.yl=-.2;p.yr=.35;p.fl.z+=.10;p.fr.z+=-.10;float c=cosf(w*t),s=sinf(w*t);p.pel=v(-.024f*s,.872f-.020f*cosf(2*w*(t-.04f)),0);p.pr=.05f*s;p.pp=.05;p.cr=-.035f*sinf(w*(t-.05f));p.cp=.12;p.cy=.12f+.05f*c;p.gr=v(.42f,.965f-.014f*cosf(2*w*(t-.1f)),.25);p.lh=v(-.41,.945f-.016f*cosf(2*w*(t-.1f)),.21);p.bd=v(.30f+.04f*s,.88,.20);}
 return p;}
static Pose swalk(float t){Pose p=sidle();float w=6.2832f;foot(t,.30,-.095,.085,Z_,&p.fl,&p.tl,0,.07);foot(t+.5f,.30,.095,.085,Z_,&p.fr,&p.tR,0,.045);float c=cosf(w*t);p.py=.18f*c;p.pel=v(-.036f*sinf(w*(t-.02f)),.815f-.024f*cosf(2*w*(t-.04f))-.014f*sinf(w*t),0);p.pr=.09f*sinf(w*(t-.03f));p.cy=-.17f*cosf(w*(t-.05f));p.cr=-.10f*sinf(w*(t-.07f));p.cp=.29f+.04f*cosf(2*w*(t-.12f));p.hy=.07f*sinf(w*(t-.1f));p.hp=-.02f+.05f*cosf(2*w*(t-.16f));p.gr=v(.36,.83f-.014f*cosf(2*w*(t-.1f)),.16f+.12f*cosf(w*(t-.04f)));p.bd=v(.15,.70f+.07f*cosf(2*w*(t-.17f)),.55);p.lh.y-=.018f*cosf(2*w*(t-.1f));p.jaw=.09f+.06f*cosf(2*w*(t-.18f));return p;}
static Pose ewalk(float t,int ar){Pose p=ar?aidle():eidle();float w=6.2832f,c=cosf(w*t);foot(t,.42,-.070,.085,Z_,&p.fl,&p.tl,0,.115);foot(t+.5f,.42,.070,.085,Z_,&p.fr,&p.tR,0,.115);p.yl=-.05;p.yr=.05;p.pel=v(-.018f*sinf(w*(t-.02f)),.868f-.030f*cosf(2*w*(t-.05f)),.02f);p.py=.20f*c;p.pp=.09;p.pr=.045f*sinf(w*t);p.cy=(ar?.05f:.10f)-.20f*cosf(w*(t-.03f));p.cp=.21f+.02f*cosf(2*w*(t-.1f));p.hp=.02;p.hy=.0;float b=.014f*cosf(2*w*(t-.1f));
 if(ar){p.gr=v(.27,.97f-b,.12f+.20f*c);p.lh=v(-.30,1.00f-b,.18f-.12f*c);p.bl=v(.12,.95,.30f-.08f*c);}else{p.gr=v(.34,1.0f-b,.20f+.15f*c);p.bd=v(.25,.25f+.1f*c,.90);p.lh=v(-.34,1.05f-b,.16f-.15f*c);p.bl=v(-.40,.60f-.1f*c,-.55);}return p;}
static Pose gidle(void){return (Pose){.pel={.0,.865,-.02},.pp=.06,.py=.30,.cy=.28,.cp=.10,.hy=.0,.hp=.02,.fl={-.13,.085,.22},.fr={.16,.085,-.18},.yl=.0,.yr=.8,.gr={.38,1.06,.02},.bd={.0,.42,.90},.lh={-.12,1.14,.44},.bl={-.10,.05,1.0}};}
static Pose midle(void){return (Pose){.pel={.0,1.05,0},.pp=.05,.cp=.02,.py=.1,.cy=.10,.hp=.05,.fl={-.07,.30,-.16},.fr={.08,.24,-.06},.tl=1.0,.tR=.9,.gr={.34,1.24,.24},.bd={.10,.98,.10},.lh={-.34,1.22,.30},.bl={0,1,0},.dr=.15};}
static Pose bidle(void){return (Pose){.pel={0,.80,0},.pp=.10,.py=.15,.cy=.10,.cp=.42,.hp=.05,.fl={-.18,.095,.14},.fr={.20,.095,-.14},.yl=-.25,.yr=.5,.gr={.48,.86,.20},.bd={.35,.75,.45},.lh={-.50,.72,.26}};}
static Pose eid(void){return SK==2?aidle():SK==3?gidle():SK==4?midle():SK==5?bidle():eidle();}
static float LD;
static Pose prun(float T){float t=T/LD;Pose p=kidle();float w=6.2832f,c=cosf(w*t),s=sinf(w*t);FST=.40f;foot(t,.50,-.085,.095,Z_,&p.fl,&p.tl,0,.27);foot(t+.5f,.50,.085,.095,Z_,&p.fr,&p.tR,0,.27);FST=.60f;p.yl=-.05;p.yr=.05;float c2=cosf(2*w*(t-.20f));p.pel=v(-.02f*s,.845f-.040f*c2,.06);p.py=.26f*c;p.pp=.20;p.pr=.05f*s;p.cy=.06f-.30f*cosf(w*(t-.02f));p.cr=-.05f*s;p.cp=.44f+.03f*c2;p.hp=.05;p.hy=0;float b=.02f*cosf(2*w*(t-.27f));p.lh=v(-.36,1.02f+.10f*c-b,.10f-.34f*cosf(w*(t-.02f)));p.gr=v(.46,.96f-b,-.14f+.10f*cosf(w*(t-.02f)));p.bd=v(.36f+.04f*s,-.02f+.07f*cosf(w*(t-.08f)),-.93);return p;}
static Pose pgw(float T){float t=T/LD;Pose q=ewalk(t,0),p=gidle();p.fl=q.fl;p.fr=q.fr;p.tl=q.tl;p.tR=q.tR;p.yl=q.yl;p.yr=q.yr;float c=cosf(6.2832f*t),b=.012f*cosf(12.566f*(t-.1f));p.fl.z*=.72f;p.fr.z*=.72f;p.pel=v(q.pel.x,.862f+.8f*(q.pel.y-.868f),.02);p.py=.14f*c;p.pr=q.pr;p.cy=.12f-.08f*c;p.cp=.16;p.gr.y-=b;p.gr.z+=.05f*c;p.lh.y-=b;return p;}
static Pose pmw(float T){float t=T/LD;Pose p=midle();float s=sinf(6.2832f*t),c=cosf(6.2832f*t);p.pp=.22;p.cp=.26;p.hp=-.02;p.pel.y+=.025f*s;p.fl.z=-.36f+.03f*c;p.fr.z=-.28f-.03f*c;p.fl.y=.36;p.fr.y=.30;p.gr=v(.36,1.18f+.02f*s,.10);p.bd=v(.15,.85,.50);p.lh=v(-.40,1.10f+.02f*c,.06);return p;}
static Pose pbw(float T){float t=T/LD;Pose p=bidle();float w=6.2832f,c=cosf(w*t),s=sinf(w*t);foot(t,.36,-.15,.095,Z_,&p.fl,&p.tl,0,.11);foot(t+.5f,.36,.15,.095,Z_,&p.fr,&p.tR,0,.11);p.yl=-.12;p.yr=.12;p.pel=v(-.055f*s,.790f-.034f*cosf(2*w*(t-.05f)),0);p.py=.20f*c;p.pr=.10f*sinf(w*(t-.03f));p.cy=-.22f*cosf(w*(t-.04f));p.cr=-.10f*sinf(w*(t-.06f));p.cp=.46f+.03f*cosf(2*w*(t-.12f));p.hy=.10f*cosf(w*(t-.05f));p.hp=.08f+.05f*cosf(2*w*(t-.16f));p.gr=v(.50,.86f-.02f*cosf(2*w*(t-.1f)),.14f+.16f*c);p.bd=v(.35,.62f+.05f*s,.62);p.lh=v(-.50,.70f-.02f*cosf(2*w*(t-.1f)),.16f-.22f*c);return p;}
static Pose KY[16];static float KTm[16];static int NK;
static float lagf(int i){return i<3?.022f:i<6?.030f:i<9?.014f:i<11?.030f:(i>=22&&i<25)?-.010f:0;}
static Pose track(float t){Pose r;float*O=(float*)&r;for(int f=0;f<NF;f++){float u=cl(t+lagf(f),0,KTm[NK-1]-.0001f);int i=0;while(i<NK-2&&KTm[i+1]<=u)i++;float y0=((float*)&KY[i])[f],y1=((float*)&KY[i+1])[f],dt=KTm[i+1]-KTm[i],k=(u-KTm[i])/dt;float d=(y1-y0)/dt,dl=i>0?(y0-((float*)&KY[i-1])[f])/(KTm[i]-KTm[i-1]):0,dr=i<NK-2?(((float*)&KY[i+2])[f]-y1)/(KTm[i+2]-KTm[i+1]):0;float m0=dl*d>0?2*dl*d/(dl+d):0,m1=dr*d>0?2*dr*d/(dr+d):0;float k2=k*k,k3=k2*k;O[f]=y0*(2*k3-3*k2+1)+m0*dt*(k3-2*k2+k)+y1*(3*k2-2*k3)+m1*dt*(k3-k2);}return r;}
static FILE*F;static int cnt,only=-1;static Pose(*PF)(float);
static void build(float t){Pose p=PF(t);if(SK==5)beast(p);else if(SK==4)elf(p,3);else if(SK==3)elf(p,2);else if(SK==2)elf(p,1);else if(SK==1)elf(p,0);else god(p);root(p);}
static float WZ=0,WX=0;static int MASK=0;
static void run(float*T,int n,float dur,int loop){build(loop?0:T[0]);clinit();float dt=1/240.f;int w=loop?(int)(ceilf(2.2f/dur)*dur/dt):520;for(int i=0;i<w;i++){float t=loop?fmodf(i*dt,dur):0;if(loop&&i==w-1)t=0;build(t);sim(dt,v(WX,0,WZ));}
 float t=0;for(int i=0;i<n;i++){float tg=T[i];while(t+dt<tg){t+=dt;build(t);sim(dt,v(WX,0,WZ));}build(tg);if(MASK)filt(MASK);clfin();for(int d=0;d<ND;d++){if(only>=0&&d!=only&&d!=(only+3)%8&&d!=(only+5)%8)continue;render(d*.785398f,F);cnt++;}}}
static float LD;static Pose pew(float t){return ewalk(t/LD,SK==2);}static Pose eid(void);static Pose pei(float t){Pose p=eid();float s=sinf(t*6.2832f/LD),q=cosf(t*6.2832f/LD);p.pel.y-=.008f*s;p.pel.x+=.010f*q;p.cp+=.022f*s;p.hy=.05f*q;p.gr.y+=.014f*s;p.lh.y+=.012f*s;p.bd.y+=.04f*q;p.bl.x+=.03f*q;return p;}static Pose pwalk(float t){return kwalk(t/LD,0);}static Pose pside(float t){return kwalk(t/LD,1);}static Pose psw(float t){return swalk(t/LD);}
static Pose pki(float t){Pose p=kidle();float s=sinf(t*6.2832f/LD),q=cosf(t*6.2832f/LD),s1=sinf(t*6.2832f/LD-.6f);p.pel.y-=.006f*s;p.pel.x+=.006f*q;p.cp+=.022f*s;p.gr.y+=.014f*s1;p.lh.y+=.014f*s1;p.bd.x+=.025f*q;p.hy=.03f*q;return p;}
static Pose psi(float t){Pose p=sidle();float s=sinf(t*6.2832f/LD),q=cosf(t*6.2832f/LD);p.pel.y-=.012f*s;p.pel.x+=.012f*q;p.cp+=.035f*s;p.cr=.03f*q;p.hy=.10f*q;p.gr.y+=.02f*s;p.lh.y+=.015f*s;p.jaw=.08f+.05f*s;return p;}
static float KT[18]={0,.05,.10,.16,.22,.27,.305,.33,.35,.37,.39,.41,.44,.47,.52,.58,.66,.74};
static float ST[15]={0,.10,.20,.30,.42,.54,.59,.625,.66,.69,.73,.78,.88,.98,1.10};
int main(int c,char**a){SK=a[1][0]=='b'?1:a[1][0]=='a'?2:a[1][0]=='g'?3:a[1][0]=='m'?4:a[1][0]=='r'?5:0;PPM=SK==5?96.f:SK>2?78.f:SK?82.f:92.f;ND=SK>2?5:8;F=fopen(a[2],"wb");int part=atoi(a[3]);if(c>4)only=atoi(a[4]);int step=c>5?atoi(a[5]):1;float T[32];
 #define LOOP(n,d,fn) {LD=d;PF=fn;int m=0;for(int i=0;i<n;i+=step)T[m++]=i*(float)(d)/(n);run(T,m,d,1);}
 #define ONE(A,n) {PF=track;int m=0;for(int i=0;i<n;i+=step)T[m++]=A[i];run(T,m,1,0);}
 #define KK(t,P_) KTm[NK]=t;KY[NK++]=P_;
 #define S(i,...) {Pose q=A[i];__VA_ARGS__;A[i]=q;}
 if(!SK){Pose I=kidle(),A[8];for(int i=0;i<8;i++){A[i]=I;A[i].lw=1;}
  if(part==0)LOOP(6,2.4,pki)
  if(part==1){WZ=-2.3;LOOP(20,.54,pwalk)}
  if(part==2){WX=-1.3;LOOP(16,.42,pside)}
  if(part==3){S(0,q.lw=.9;q.cy=.50;q.py=.36;q.gr=v(.36,1.18,.12);q.bd=v(.60,.72,-.22);q.pel=v(.03,.885,-.04))
  S(1,q.cy=.92;q.py=.55;q.cp=-.03;q.cr=.06;q.hy=.12;q.gr=v(.34,1.40,.02);q.bd=v(.62,.40,-.72);q.pel=v(.05,.865,-.09))
  S(2,q.cy=.35;q.py=.05;q.cp=.14;q.hy=.02;q.gr=v(.32,1.27,.38);q.bd=v(.97,.12,.18);q.pel=v(0,.855,.06);q.fl=v(-.17,.11,.32))
  S(3,q.cy=-.25;q.py=-.12;q.cp=.22;q.gr=v(.07,1.16,.55);q.bd=v(.25,-.05,.96);q.pel=v(-.02,.835,.13);q.fl=v(-.16,.095,.40);q.tR=.35;q.fr=v(.20,.125,-.13))
  S(4,q.cy=-.72;q.py=-.32;q.cp=.24;q.cr=-.05;q.hy=-.12;q.gr=v(-.22,1.08,.44);q.bd=v(-.90,-.12,.40);q.pel=v(-.04,.83,.14);q.fl=v(-.16,.095,.40);q.tR=.50;q.fr=v(.20,.14,-.11))
  S(5,q.cy=-1.02;q.py=-.44;q.cp=.22;q.cr=-.07;q.hy=-.12;q.gr=v(-.36,1.09,.18);q.bd=v(-.76,-.02,-.62);q.pel=v(-.045,.84,.135);q.fl=v(-.16,.095,.40);q.tR=.45;q.fr=v(.20,.135,-.12))
  S(6,q.lw=.5;q.cy=-.30;q.py=-.05;q.gr=v(.06,1.05,.42);q.bd=v(-.25,.80,.42);q.pel=v(0,.88,.05);q.fl=v(-.175,.095,.24))
  KK(0,I)KK(.10,A[0])KK(.23,A[1])KK(.275,A[1])KK(.335,A[2])KK(.37,A[3])KK(.41,A[4])KK(.47,A[5])KK(.56,A[5])KK(.69,A[6])KK(.82,I)ONE(KT,18)}
  if(part==4){BHK=1;S(0,q.lw=.9;q.cy=.15;q.gr=v(.14,1.42,.30);q.bd=v(.15,.95,-.1);q.pel=v(0,.89,-.02))
  S(1,q.cy=.14;q.cp=-.20;q.hp=-.06;q.gr=v(.05,1.84,.08);q.bd=v(.10,.36,-.92);q.pel=v(0,.915,-.07);q.fl=v(-.16,.15,.20);q.tl=-.2)
  S(2,q.cy=.0;q.cp=.05;q.gr=v(.03,1.74,.40);q.bd=v(.03,.92,.38);q.pel=v(0,.885,.07);q.fl=v(-.16,.12,.36))
  S(3,q.cy=-.05;q.cp=.36;q.hp=.12;q.gr=v(0,1.24,.62);q.bd=v(0,.0,1);q.pel=v(0,.80,.13);q.fl=v(-.17,.095,.44);q.fr=v(.19,.13,-.18);q.tR=.45)
  S(4,q.cy=-.08;q.cp=.56;q.hp=.10;q.gr=v(0,.86,.60);q.bd=v(0,-.43,.90);q.pel=v(0,.745,.11);q.fl=v(-.17,.095,.44);q.fr=v(.19,.14,-.20);q.tR=.55)
  S(5,q.cy=-.05;q.cp=.52;q.hp=.08;q.gr=v(0,.885,.59);q.bd=v(0,-.40,.90);q.pel=v(0,.76,.11);q.fl=v(-.17,.095,.44);q.fr=v(.19,.13,-.20);q.tR=.5)
  S(6,q.lw=.6;q.cy=.05;q.cp=.2;q.gr=v(.2,.98,.42);q.bd=v(.15,.55,.75);q.pel=v(0,.88,.05);q.fl=v(-.17,.095,.25))
  KK(0,I)KK(.10,A[0])KK(.23,A[1])KK(.285,A[1])KK(.34,A[2])KK(.385,A[3])KK(.42,A[4])KK(.56,A[5])KK(.70,A[6])KK(.83,I)ONE(KT,18)}
  if(part==7){WZ=-5.0;LOOP(16,.50,prun)}
  if(part==8){BHK=2;S(0,q.lw=1;q.cy=-.70;q.py=-.30;q.gr=v(-.20,1.16,.36);q.bd=v(-.72,.45,.10);q.pel=v(-.03,.875,.02))
  S(1,q.cy=-1.05;q.py=-.55;q.cp=.04;q.hy=-.12;q.gr=v(-.34,1.22,.12);q.bd=v(-.66,.22,-.72);q.pel=v(-.05,.855,-.03);q.fr=v(.17,.095,.10);q.fl=v(-.18,.095,-.16);q.yl=-.5;q.yr=.1)
  S(2,q.cy=-.30;q.py=-.05;q.cp=.18;q.gr=v(-.14,1.20,.50);q.bd=v(-.80,.04,.60);q.pel=v(0,.845,.08);q.fr=v(.16,.12,.30);q.fl=v(-.18,.12,-.18);q.tl=.3)
  S(3,q.cy=.20;q.py=.15;q.cp=.22;q.gr=v(.12,1.20,.56);q.bd=v(.10,.02,1.0);q.pel=v(.02,.83,.14);q.fr=v(.16,.095,.40);q.fl=v(-.19,.14,-.16);q.tl=.5)
  S(4,q.cy=.75;q.py=.35;q.cp=.20;q.cr=.05;q.hy=.10;q.gr=v(.38,1.24,.34);q.bd=v(.95,.14,.25);q.pel=v(.04,.83,.15);q.fr=v(.16,.095,.40);q.fl=v(-.19,.14,-.16);q.tl=.5)
  S(5,q.cy=1.08;q.py=.50;q.cp=.12;q.cr=.07;q.hy=.12;q.gr=v(.43,1.34,.06);q.bd=v(.62,.42,-.72);q.pel=v(.05,.845,.13);q.fr=v(.16,.095,.40);q.fl=v(-.19,.13,-.17);q.tl=.45)
  S(6,q.lw=.6;q.cy=.45;q.gr=v(.38,1.10,.24);q.bd=v(.42,.85,.05);q.pel=v(.01,.89,.05);q.fr=v(.19,.095,.14);q.fl=v(-.18,.095,-.05))
  KK(0,A[0])KK(.10,A[1])KK(.15,A[1])KK(.215,A[2])KK(.25,A[3])KK(.285,A[4])KK(.35,A[5])KK(.46,A[5])KK(.60,A[6])KK(.74,I)float BT[14]={.03,.09,.145,.185,.21,.235,.255,.28,.31,.35,.42,.50,.58,.67};ONE(BT,14)}
  if(part==9){S(0,q.lw=1;q.cy=.10;q.py=.10;q.cp=.02;q.hp=.06;q.gr=v(.24,1.26,.46);q.bd=v(-.82,.55,.10);q.pel=v(0,.82,-.06);q.fl=v(-.20,.095,.24);q.fr=v(.23,.095,-.24))
  S(1,q.lw=1;q.cy=.18;q.py=.14;q.cp=-.10;q.hp=.12;q.gr=v(.20,1.34,.30);q.bd=v(-.80,.58,-.05);q.pel=v(0,.80,-.14);q.fl=v(-.20,.095,.22);q.fr=v(.24,.095,-.30))
  S(2,q.lw=1;q.cy=-.05;q.cp=.16;q.gr=v(.24,1.24,.56);q.bd=v(-.78,.60,.18);q.pel=v(0,.83,.02);q.fl=v(-.20,.095,.26);q.fr=v(.23,.095,-.24))
  KK(0,I)KK(.06,A[0])KK(.16,A[0])KK(.20,A[1])KK(.27,A[2])KK(.36,A[2])KK(.50,I)float BT[7]={.03,.08,.15,.20,.25,.33,.43};ONE(BT,7)}
  if(part==10){BHK=1;S(0,q.lw=.8;q.cy=.1;q.cp=.45;q.pel=v(0,.62,-.04);q.gr=v(.22,.90,.28);q.bd=v(.25,.60,-.75);q.fl=v(-.19,.095,.16);q.fr=v(.20,.095,-.16))
  S(1,q.lw=1;q.cy=.1;q.cp=-.10;q.hp=-.05;q.pel=v(0,1.03,.02);q.gr=v(.10,1.86,.18);q.bd=v(.10,.72,-.65);q.fl=v(-.15,.24,.02);q.tl=.8;q.fr=v(.17,.20,-.16);q.tR=.9)
  S(2,q.lw=1;q.cy=.1;q.cp=-.26;q.hp=.15;q.pel=v(0,1.02,.02);q.gr=v(.05,1.90,.0);q.bd=v(.08,.25,-.97);q.fl=v(-.17,.46,.26);q.tl=.4;q.fr=v(.19,.40,-.20);q.tR=1.0)
  S(3,q.lw=1;q.cp=.30;q.pel=v(0,.92,.08);q.gr=v(.02,1.55,.55);q.bd=v(0,.62,.78);q.fl=v(-.19,.28,.34);q.fr=v(.21,.26,-.14);q.tR=.7)
  S(4,q.lw=1;q.cp=.78;q.hp=.0;q.pel=v(0,.56,.06);q.gr=v(0,.62,.62);q.bd=v(0,-.36,.93);q.fl=v(-.22,.095,.36);q.fr=v(.23,.15,-.34);q.tR=.8;q.yl=-.3;q.yr=.5)
  S(5,q.lw=1;q.cp=.70;q.hp=-.15;q.pel=v(0,.60,.05);q.gr=v(0,.66,.60);q.bd=v(0,-.33,.94);q.fl=v(-.22,.095,.36);q.fr=v(.23,.14,-.34);q.tR=.75;q.yl=-.3;q.yr=.5)
  KK(0,I)KK(.10,A[0])KK(.16,A[0])KK(.24,A[1])KK(.42,A[2])KK(.52,A[2])KK(.60,A[3])KK(.66,A[4])KK(.95,A[5])KK(1.25,I)WZ=-1.5;float BT[16]={.04,.10,.17,.22,.30,.40,.50,.56,.61,.65,.70,.80,.92,1.02,1.10,1.18};ONE(BT,16)}
  if(part==11){S(0,q.cy=-.35;q.py=-.2;q.cp=.12;q.lh=v(-.10,1.42,.58);q.gr=v(.46,1.12,.0);q.bd=v(.45,.60,-.60);q.pel=v(0,.88,.06);q.fl=v(-.16,.095,.30))
  S(1,q.cy=-.10;q.cp=.02;q.lh=v(-.08,1.52,.52);q.gr=v(.46,1.52,-.08);q.bd=v(.42,.62,-.66);q.pel=v(0,.90,.03);q.fl=v(-.16,.095,.30))
  S(2,q.cy=.50;q.py=.25;q.cp=-.10;q.lh=v(-.14,1.44,.50);q.gr=v(.36,1.80,-.10);q.bd=v(.30,.50,-.80);q.pel=v(.02,.91,-.02);q.fl=v(-.16,.095,.30))
  S(3,q.cy=-.35;q.py=-.10;q.cp=.32;q.lh=v(-.34,1.20,.20);q.gr=v(.16,1.42,.58);q.bd=v(.05,.30,.95);q.pel=v(0,.84,.13);q.fl=v(-.17,.095,.40);q.tR=.4;q.fr=v(.20,.13,-.14))
  S(4,q.cy=-.95;q.py=-.35;q.cp=.62;q.hp=.05;q.lh=v(-.50,1.02,-.05);q.gr=v(-.22,.80,.50);q.bd=v(-.62,-.50,.55);q.pel=v(-.02,.77,.13);q.fl=v(-.17,.095,.42);q.tR=.6;q.fr=v(.20,.15,-.16))
  KK(0,I)KK(.12,A[0])KK(.30,A[1])KK(.44,A[2])KK(.50,A[2])KK(.57,A[3])KK(.63,A[4])KK(.86,A[4])KK(1.10,I)float BT[13]={.05,.13,.22,.31,.40,.48,.53,.57,.60,.64,.75,.88,1.0};ONE(BT,13)}
  if(part==6){Pose d=I;d.pel=v(0,.74,.16);d.cp=.62;d.cy=.42;d.py=.25;d.hp=.12;d.hy=.05;d.fl=v(-.15,.12,.50);d.tl=-.15;d.fr=v(.17,.20,-.42);d.tR=.85;d.gr=v(.46,1.02,-.10);d.bd=v(.42,.20,-.88);d.lh=v(-.36,1.05,.52);Pose e=d;e.pel=v(0,.71,.20);e.cp=.68;Pose f=I;f.pel=v(0,.82,.08);f.cp=.30;f.fl=v(-.17,.095,.34);f.gr=v(.44,.95,.05);f.bd=v(.40,.75,-.35);
   KK(0,I)KK(.06,d)KK(.22,e)KK(.30,f)KK(.40,I)WZ=-7.5;float DT[5]={.03,.08,.15,.22,.31};ONE(DT,5)}
  if(part==5){Pose q=I;q.cp=-.24;q.cy=-.40;q.cr=-.08;q.hp=-.12;q.hy=-.34;q.pel=v(-.02,.87,-.09);q.gr=v(.48,1.05,.10);q.bd=v(.6,.7,-.1);q.lh=v(-.48,1.12,.18);q.fr=v(.2,.095,-.26);
   Pose d[6];for(int i=0;i<6;i++)d[i]=q;d[1].pel=v(0,.62,-.05);d[1].cp=.25;d[1].cr=0;d[1].hp=.35;d[1].fl=v(-.17,.095,.22);d[1].fr=v(.17,.16,-.35);d[1].tR=.9;d[1].gr=v(.42,.72,.3);d[1].bd=v(.3,-.5,.8);d[1].lh=v(-.3,.7,.3);
   d[2]=d[1];d[2].pel=v(0,.50,-.02);d[2].fl=v(-.16,.18,-.36);d[2].tl=1.1;d[2].fr=v(.16,.18,-.38);d[2].tR=1.1;d[2].cp=.45;d[2].hp=.6;d[2].gr=v(.4,.5,.36);d[2].bd=v(.55,-.25,.8);d[2].lh=v(-.35,.45,.25);d[2].hy=0;d[2].cy=0;
   d[3]=d[2];d[3].rp=.55;d[3].ry=-.03;d[3].cp=.5;d[3].bd=v(.7,.0,.7);d[3].gr=v(.45,.62,.35);d[4]=d[3];d[4].rp=.80;d[4].ry=-.15;d[4].pel=v(0,.52,0);d[4].cp=.62;d[4].hp=.7;d[4].gr=v(.5,.75,.25);d[4].bd=v(.55,.35,.55);d[4].lh=v(-.5,.8,.2);
   KK(0,I)KK(.09,q)KK(.15,q)KK(.45,d[1])KK(.75,d[2])KK(1.02,d[2])KK(1.25,d[3])KK(1.42,d[4])KK(1.9,d[4])float DT[12]={.04,.09,.15,.27,.38,.50,.65,.90,1.12,1.25,1.36,1.62};ONE(DT,12)}
 }else if(SK>=3&&part!=6){Pose I=eid(),A[8];for(int i=0;i<8;i++)A[i]=I;
  if(part==0)LOOP(4,1.8,pei)
  if(part==1){WZ=SK==5?-1.2:-2.2;LD=1;if(SK==3)LOOP(10,.60,pgw)if(SK==4)LOOP(4,.9,pmw)if(SK==5)LOOP(12,.95,pbw)}
  if(part==2&&SK==3){S(0,q.cy=.75;q.py=.5;q.cp=.02;q.gr=v(.42,1.24,-.28);q.bd=v(-.10,.12,.98);q.lh=v(-.10,1.18,.40);q.pel=v(.0,.84,-.10))
   S(1,q.cy=.95;q.py=.6;q.cp=-.02;q.gr=v(.42,1.28,-.36);q.bd=v(-.12,.06,.99);q.lh=v(-.08,1.20,.40);q.pel=v(.0,.83,-.13))
   S(2,q.cy=-.35;q.py=-.1;q.cp=.26;q.gr=v(.14,1.24,.58);q.bd=v(-.06,-.02,1.0);q.lh=v(-.36,1.12,.22);q.bl=v(-.6,.05,.8);q.pel=v(0,.80,.18);q.fl=v(-.12,.085,.50);q.tR=.6;q.fr=v(.15,.14,-.24))
   S(3,q.cy=-.40;q.py=-.1;q.cp=.28;q.gr=v(.12,1.22,.60);q.bd=v(-.06,-.05,1.0);q.lh=v(-.38,1.10,.20);q.bl=v(-.6,.05,.8);q.pel=v(0,.80,.18);q.fl=v(-.12,.085,.50);q.tR=.6;q.fr=v(.15,.14,-.24))
   KK(0,I)KK(.20,A[0])KK(.46,A[1])KK(.54,A[2])KK(.72,A[3])KK(1.0,I)float BT[11]={.07,.15,.25,.37,.46,.495,.525,.56,.70,.80,.90};ONE(BT,11)}
  if(part==3&&SK==3){S(0,q.cp=-.06;q.lh=v(-.10,1.18,.32);q.bl=v(-.05,.12,1);q.pel=v(0,.83,-.12);q.fr=v(.17,.085,-.28))
   S(1,q.cp=-.34;q.cy=.7;q.hp=-.3;q.hy=.3;q.lh=v(-.52,1.32,.06);q.bl=v(-.85,.35,.35);q.gr=v(.50,1.12,-.10);q.bd=v(.55,.80,-.1);q.pel=v(0,.82,-.12);q.fr=v(.20,.085,-.32))
   KK(0,I)KK(.05,A[0])KK(.12,A[0])KK(.30,I)KK(.40,I)KK(.50,A[1])KK(.70,A[1])float BT[4]={.05,.16,.47,.62};ONE(BT,4)}
  if(part==2&&SK==4){S(0,q.cp=-.12;q.gr=v(.30,1.62,.16);q.bd=v(.05,.97,-.18);q.lh=v(-.30,1.50,.30);q.dr=.6;q.pel=v(0,1.12,0))
   S(1,q.cp=-.20;q.hp=-.1;q.gr=v(.28,1.72,.12);q.bd=v(.03,.94,-.30);q.lh=v(-.26,1.62,.28);q.dr=1.3;q.pel=v(0,1.16,-.02))
   S(2,q.cp=.26;q.cy=.25;q.gr=v(.24,1.42,.55);q.bd=v(.0,.55,.83);q.lh=v(-.18,1.36,.62);q.dr=0;q.pel=v(0,1.06,.06))
   KK(0,I)KK(.25,A[0])KK(.62,A[1])KK(.72,A[2])KK(.92,A[2])KK(1.2,I)float BT[9]={.10,.22,.36,.52,.63,.69,.76,.92,1.06};ONE(BT,9)}
  if(part==3&&SK>=4){Pose q=I;q.cp-=.38;q.cy=.5;q.hp=-.3;q.hy=.35;q.pel.z-=.12f;q.pel.y-=.03f;q.gr=v(.52,1.10,-.05);q.bd=v(.6,.7,-.2);q.lh=v(-.52,1.18,.05);if(SK==5)q.fr.z-=.14f;KK(0,I)KK(.08,q)KK(.2,q)KK(.5,I)float DT[2]={.05,.14};ONE(DT,2)}
  if(part==2&&SK==5){BHK=1;S(0,q.lw=1;q.cy=.2;q.cp=.05;q.gr=v(.22,1.50,.24);q.bd=v(.25,.92,-.2);q.pel=v(0,.82,-.05))
   S(1,q.lw=1;q.cy=.15;q.cp=-.26;q.hp=-.1;q.gr=v(.10,1.90,.04);q.bd=v(.14,.38,-.90);q.pel=v(0,.86,-.10);q.fl=v(-.18,.17,.22))
   S(2,q.lw=1;q.cp=.50;q.gr=v(.02,1.30,.66);q.bd=v(0,.15,1);q.pel=v(0,.76,.12);q.fl=v(-.19,.095,.44))
   S(3,q.lw=1;q.cp=.92;q.hp=-.25;q.gr=v(0,.74,.66);q.bd=v(0,-.42,.90);q.pel=v(0,.66,.12);q.fl=v(-.20,.095,.46);q.fr=v(.22,.13,-.24);q.tR=.5)
   KK(0,I)KK(.25,A[0])KK(.60,A[1])KK(.78,A[1])KK(.86,A[2])KK(.92,A[3])KK(1.25,A[3])KK(1.65,I)float BT[13]={.08,.18,.30,.45,.62,.78,.83,.87,.91,1.0,1.2,1.38,1.52};ONE(BT,13)}
  if(part==5&&SK==5){S(0,q.lw=1;q.cy=.95;q.py=.5;q.cp=.25;q.gr=v(.44,1.16,-.06);q.bd=v(.60,.30,-.72);q.pel=v(.05,.78,-.06))
   S(1,q.lw=1;q.cy=.1;q.cp=.45;q.gr=v(.26,1.04,.52);q.bd=v(.72,-.08,.68);q.pel=v(0,.75,.08);q.fl=v(-.19,.095,.36))
   S(2,q.lw=1;q.cy=-.75;q.py=-.3;q.cp=.45;q.gr=v(-.24,1.0,.44);q.bd=v(-.92,-.08,.35);q.pel=v(-.04,.75,.10);q.fl=v(-.19,.095,.36))
   S(3,q.lw=1;q.cy=-1.0;q.py=-.4;q.cp=.40;q.gr=v(-.38,1.02,.20);q.bd=v(-.78,.02,-.60);q.pel=v(-.05,.76,.10);q.fl=v(-.19,.095,.36))
   KK(0,I)KK(.35,A[0])KK(.52,A[0])KK(.61,A[1])KK(.68,A[2])KK(.76,A[3])KK(.95,A[3])KK(1.3,I)float BT[11]={.10,.22,.36,.52,.57,.61,.65,.69,.76,.95,1.12};ONE(BT,11)}
  if(part==4&&SK!=4){PCS=1;MASK=126;Pose q=I;q.cp=-.20;q.cy=.4;q.pel.z-=.08f;q.gr=v(.50,1.05,.02);q.bd=v(.6,.5,.2);q.lh=v(-.52,1.05,.05);Pose d=q;d.pel=v(0,.56,-.04);d.fl=v(-.16,.095,.26);d.fr=v(.18,.17,-.34);d.tR=.95;d.cp=.20;d.gr=v(.48,.66,.25);d.lh=v(-.46,.66,.25);d.bd=v(.6,-.1,.7);
   Pose e=d;e.pel=v(0,.48,-.02);e.fl=v(-.16,.18,-.36);e.tl=1.1;e.fr=v(.17,.18,-.38);e.tR=1.1;e.cp=.42;e.gr=v(.46,.46,.36);e.lh=v(-.42,.44,.30);Pose f=e;f.rp=.82;f.ry=-.14;f.pel=v(0,.52,0);f.cp=.60;f.gr=v(.55,.76,.22);f.bd=v(.55,.35,.55);f.lh=v(-.55,.80,.16);if(SK==3){d.bl=e.bl=v(-.8,.4,.4);f.bl=v(-.3,.5,-.8);}
   KK(0,I)KK(.10,q)KK(.28,q)KK(.62,d)KK(.90,e)KK(1.10,e)KK(1.40,f)KK(2,f)float DT[8]={.08,.25,.45,.65,.95,1.18,1.32,1.7};ONE(DT,8)}
 }else{int ar=SK==2;Pose I=eid(),A[8];for(int i=0;i<8;i++)A[i]=I;
  if(part==0)LOOP(6,1.9,pei)
  if(part==1){WZ=ar?-2.0:-2.4;LOOP(16,.52,pew)}
  if(part==2&&!ar){
   S(0,q.cy=.55;q.gr=v(.38,1.25,.10);q.bd=v(.45,.75,-.10);q.lh=v(-.20,1.20,.36))
   S(1,q.cy=.95;q.py=.6;q.cp=.0;q.gr=v(.36,1.45,-.06);q.bd=v(.55,.45,-.72);q.lh=v(-.08,1.24,.38);q.bl=v(.55,.72,.30);q.pel=v(.02,.85,-.08))
   S(2,q.cy=-.05;q.py=0;q.cp=.22;q.gr=v(.12,1.18,.56);q.bd=v(.35,.0,.95);q.lh=v(-.40,1.12,.08);q.bl=v(-.45,.75,-.30);q.pel=v(0,.83,.13);q.fl=v(-.11,.085,.42);q.tR=.5;q.fr=v(.13,.125,-.18))
   S(3,q.cy=-.75;q.py=-.35;q.cp=.24;q.gr=v(-.22,1.02,.42);q.bd=v(-.92,-.15,.25);q.lh=v(-.44,1.30,-.10);q.bl=v(-.62,.45,-.66);q.pel=v(-.02,.83,.14);q.fl=v(-.11,.085,.42);q.tR=.5;q.fr=v(.13,.125,-.18))
   S(4,q.cy=.0;q.py=.1;q.cp=.26;q.lh=v(-.10,1.20,.56);q.bl=v(-.35,.0,.95);q.gr=v(.32,1.02,.22);q.bd=v(.65,-.1,.5);q.pel=v(0,.81,.17);q.fl=v(-.11,.085,.44);q.tR=.6;q.fr=v(.13,.14,-.14))
   S(5,q.cy=.70;q.py=.4;q.cp=.22;q.lh=v(.20,1.02,.42);q.bl=v(.92,-.15,.25);q.gr=v(.45,1.12,-.06);q.bd=v(.70,.25,-.60);q.pel=v(.01,.82,.16);q.fl=v(-.11,.085,.44);q.tR=.6;q.fr=v(.13,.14,-.14))
   KK(0,I)KK(.14,A[0])KK(.30,A[1])KK(.385,A[1])KK(.47,A[2])KK(.53,A[3])KK(.62,A[3])KK(.71,A[4])KK(.77,A[5])KK(.90,A[5])KK(1.06,I)float BT[16]={0,.08,.16,.25,.34,.42,.455,.49,.53,.60,.67,.71,.75,.80,.90,.99};ONE(BT,16)}
  if(part==2&&ar){
   S(0,q.cy=.75;q.py=.6;q.cp=.02;q.lh=v(-.12,1.22,.52);q.bl=v(.10,.99,.05);q.gr=v(.02,1.20,.42);q.dr=.05;q.fl=v(-.10,.085,.24);q.fr=v(.10,.085,-.22);q.yr=1.1)
   S(1,q.cy=1.0;q.py=.75;q.cp=-.02;q.lh=v(-.10,1.41,.58);q.bl=v(.10,.99,.03);q.gr=v(.03,1.41,.34);q.dr=.35;q.fl=v(-.10,.085,.24);q.fr=v(.10,.085,-.22);q.yr=1.1)
   S(2,q.cy=1.12;q.py=.8;q.cp=-.04;q.lh=v(-.10,1.42,.60);q.bl=v(.12,.99,.02);q.gr=v(.105,1.42,.02);q.dr=1;q.fl=v(-.10,.085,.24);q.fr=v(.10,.085,-.22);q.yr=1.1;q.pel=v(0,.88,-.02))
   S(3,q.cy=1.18;q.py=.8;q.cp=-.05;q.lh=v(-.12,1.40,.60);q.bl=v(.05,.96,.28);q.gr=v(.24,1.40,-.14);q.dr=0;q.fl=v(-.10,.085,.24);q.fr=v(.10,.085,-.22);q.yr=1.1;q.pel=v(0,.885,.01))
   KK(0,I)KK(.20,A[0])KK(.38,A[1])KK(.72,A[2])KK(1.02,A[2])KK(1.045,A[3])KK(1.25,A[3])KK(1.55,I)float AT[14]={0,.10,.20,.30,.40,.50,.60,.72,.95,1.05,1.12,1.22,1.35,1.46};ONE(AT,14)}
  if(part==3){Pose q=I;q.cp=-.26;q.cy=.65;q.cr=.10;q.hp=-.30;q.hy=.45;q.pel=v(0,.86,-.10);q.gr=v(.44,1.18,.02);q.bd=v(.5,.7,-.2);q.lh=v(-.42,1.22,.10);if(!ar)q.bl=v(-.5,.7,-.2);q.fr=v(.17,.085,-.28);KK(0,I)KK(.07,q)KK(.14,q)KK(.36,I)float DT[3]={.04,.11,.23};ONE(DT,3)}
  if(part==4){PCS=1;MASK=126;Pose q=I;q.cp=-.30;q.cy=.5;q.hp=-.40;q.hy=.3;q.pel=v(0,.85,-.08);q.gr=v(.46,1.12,.02);q.bd=v(.6,.5,.2);q.lh=v(-.46,1.16,.05);if(!ar)q.bl=v(-.6,.5,.2);
   Pose d=q;d.pel=v(0,.60,-.06);d.fl=v(-.14,.085,.26);d.fr=v(.16,.16,-.30);d.tR=.9;d.cp=-.05;d.hp=.1;d.gr=v(.42,.75,.2);d.lh=v(-.42,.8,.15);
   Pose e=d;e.rp=-.95;e.ry=.02;e.pel=v(0,.62,.02);e.cp=-.12;e.hp=-.30;e.fl=v(-.15,.30,.30);e.tl=-.3;e.fr=v(.16,.20,.20);e.tR=0;e.cy=.2;e.py=.1;e.gr=v(.50,.95,.10);e.lh=v(-.50,1.05,.05);e.bd=v(.8,.5,-.2);
   Pose f=e;f.rp=-1.48;f.ry=.12;f.pel=v(0,.70,.0);f.cp=-.04;f.hp=-.10;f.hy=.7;f.fl=v(-.14,-.10,.10);f.fr=v(.17,.02,.20);f.tl=.4;f.tR=.3;f.gr=v(.62,1.10,-.02);f.lh=v(-.55,1.30,-.02);f.bd=v(.9,.4,0);if(!ar)f.bl=v(-.8,.6,0);
   KK(0,I)KK(.08,q)KK(.20,q)KK(.46,d)KK(.62,d)KK(.86,e)KK(1.02,f)KK(1.6,f)float DT[10]={.05,.12,.22,.33,.45,.62,.76,.88,1.0,1.40};ONE(DT,10)}
  if(part==6){static const int PM[9]={1,2,4,8,16,32,64,1|2|4|32,8|16|64};PCS=1;LD=1;PF=pei;float dt=1/240.f;build(0);clinit();for(int i=0;i<500;i++){build(0);sim(dt,v(0,0,0));}
   for(int g=0;g<9;g++)for(int k=0;k<10+ND;k++){build(0);filt(PM[g]);clfin();V lo=v(9,9,9),hi=v(-9,-9,-9);for(int i=0;i<np;i++){V b=pr[i].bc;float q=pr[i].br*.6f;if(pr[i].t==CLOTH)q=0;lo=v(fminf(lo.x,b.x-q),fminf(lo.y,b.y-q),fminf(lo.z,b.z-q));hi=v(fmaxf(hi.x,b.x+q),fmaxf(hi.y,b.y+q),fmaxf(hi.z,b.z+q));}V c=mix(lo,hi,.5);
    M R_=k<10?eul(.7f,k*.62832f,.2f):eul(0,g==0?.9f:(g&1?1.50f:-1.50f),g==0?1.2f:.15f);for(int i=0;i<np;i++){pr[i].c=tr(R_,sub(pr[i].c,c));pr[i].bc=tr(R_,sub(pr[i].bc,c));pr[i].m=mm(R_,pr[i].m);}for(int i=0;i<nw;i++)WD[i]=tr(R_,sub(WD[i],c));render(k<10?0:(k-10)*.785398f,F);cnt++;}}
  if(part==5){Pose q=I;q.pel=v(0,.72,.04);q.cp=.35;Pose u=I;u.pel=v(0,1.02,-.05);u.cp=.02;u.pp=-.12;u.fl=v(-.12,.34,.26);u.fr=v(.13,.30,.05);u.tl=.5;u.tR=.7;u.gr=v(.44,1.25,.10);u.lh=v(-.44,1.32,.10);u.bl=v(-.6,.6,.3);u.bd=v(.6,.4,.5);Pose l=q;l.pel=v(0,.70,-.03);KK(0,I)KK(.07,q)KK(.20,u)KK(.28,u)KK(.38,l)KK(.55,I)WZ=2.5;float DT[5]={.06,.15,.24,.36,.46};ONE(DT,5)}
 }
 fclose(F);printf("%s%d:%d ",a[1],part,cnt);}
