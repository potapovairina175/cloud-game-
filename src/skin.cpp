/* The fine work on the finished sheet: what the chisel of sculpt.c is too coarse for. Fibres, sinews, veins that stand up, dry cracks, pores; hammer marks and the grind of the axe.
   usage: skin out(prefix) size answers... ; reads out.sub, bones from out.bones; writes out.rgb out.nrm (float, size*size*3) out.gls */
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;
struct v3{float x,y,z;};static inline v3 operator+(v3 a,v3 b){return{a.x+b.x,a.y+b.y,a.z+b.z};}static inline v3 operator-(v3 a,v3 b){return{a.x-b.x,a.y-b.y,a.z-b.z};}static inline v3 operator*(v3 a,float k){return{a.x*k,a.y*k,a.z*k};}static inline v3 operator*(v3 a,v3 b){return{a.x*b.x,a.y*b.y,a.z*b.z};}static inline float dt(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline float ln(v3 a){return sqrtf(dt(a,a));}static inline v3 nz(v3 a){float l=ln(a);return l>1e-12f?a*(1/l):v3{0,1,0};}static inline v3 mx(v3 a,v3 b,float t){return a+(b-a)*t;}
static inline float cl(float x,float a=0,float b=1){return x<a?a:x>b?b:x;}static inline float ss(float a,float b,float x){float t=cl((x-a)/(b-a));return t*t*(3-2*t);}static inline float fr(float x){return x-floorf(x);}
static float h2(float x,float y){float a=fr(x*123.34f),b=fr(y*456.21f),d=a*(a+45.32f)+b*(b+45.32f);a+=d;b+=d;return fr(a*b);}
static float vn(float x,float y){float i=floorf(x),j=floorf(y),f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);float a=h2(i,j),b=h2(i+1,j),c=h2(i,j+1),d=h2(i+1,j+1);return(a+(b-a)*f)*(1-g)+(c+(d-c)*f)*g;}
static inline float h3(int x,int y,int z){unsigned n=(unsigned)x*73856093u^(unsigned)y*19349663u^(unsigned)z*83492791u;n=(n^(n>>13))*1274126177u;n^=n>>16;return(n&0xffffff)/16777216.f;}
static float n3(v3 p){int i=floorf(p.x),j=floorf(p.y),k=floorf(p.z);float a=p.x-i,b=p.y-j,c=p.z-k;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);float r=0;for(int q=0;q<8;q++)r+=h3(i+(q&1),j+(q>>1&1),k+(q>>2))*((q&1)?a:1-a)*((q>>1&1)?b:1-b)*((q>>2)?c:1-c);return r;}
/* distance to the border between two scales */static float crk(v3 p){int i=floorf(p.x),j=floorf(p.y),k=floorf(p.z);float a=9,b=9;for(int z=-1;z<2;z++)for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){v3 c={i+x+h3(i+x,j+y,k+z),j+y+h3(i+x+57,j+y,k+z),k+z+h3(i+x,j+y+91,k+z)};float d=ln(c-p);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
struct Seg{v3 o,x,y,z;float L,r;};static vector<Seg>SG;static float BD[25][12];static v3 bo(int b){return{BD[b][9],BD[b][10],BD[b][11]};}
struct Out{v3 c;float h,g;};
/* the hide of the lord of horror; dk: how black it is here; k: 0 only the relief is asked for */
static Out hide(v3 p,v3 c,float dk,int lab,bool full){Out o{c,0,.42f};float h=0,m=1;v3 tint={1,1,1};
 /* old black veins: on the breast from the shoulders, on the belly from the hips; the same as they were */
 float v1=0,v2=0;if(lab<=3){float ax=fabsf(p.x);if(p.y>1.05f&&p.y<1.60f&&p.z>-.2f){float ds=min(ln({ax-.205f,p.y-1.385f,p.z+.010f}),ln({ax-.120f,p.y-1.370f,p.z+.090f}));if(ds<.38f){float cx=ax-.205f,cy=p.y-1.385f,an=atan2f(cy,cx),rr=sqrtf(cx*cx+cy*cy),wb=1.5f*(vn(rr*13,3+(p.x>=0?5:0))-.5f)+.9f*(vn(p.x*21+4,p.y*21+4)-.5f),g1=fabsf(fr(an*1.75f+wb)-.5f)/1.75f*rr,g2=fabsf(fr(an*4.6f+wb*2.1f+vn(rr*31,9))-.5f)/4.6f*rr,k=cl(1-rr/.36f);
   v1=ss(.0014f+.0066f*k,.0004f+.0020f*k,g1)*ss(.37f,.26f,rr);v2=ss(.0012f+.0030f*k,.0003f,g2)*ss(.21f,.10f,rr);}}
  if(p.y>.88f&&p.y<1.27f&&ax<.22f){float cx=ax-.075f,cy=p.y-.880f,an=atan2f(cx,cy),rr=sqrtf(cx*cx+cy*cy),sd=(p.x>=0?5:0)+(p.z>=0?9:0),wb=1.6f*(vn(rr*14,3+sd)-.5f)+.8f*(vn((p.x+p.z)*23+4,p.y*23+4)-.5f),k=cl(1-rr/.37f),g1=fabsf(fr(an*2.1f+wb)-.5f)/2.1f*rr,g2=fabsf(fr(an*5.2f+wb*2.1f+vn(rr*31,9+sd))-.5f)/5.2f*rr;
   v1=max(v1,ss(.0016f+.0074f*k,.0004f+.0024f*k,g1)*ss(.36f,.24f,rr));v2=max(v2,ss(.0013f+.0034f*k,.0003f,g2)*ss(.24f,.12f,rr));}}
 float vk=max(v1*.93f,v2*.76f);h+=.0011f*max(v1,.6f*v2)*(1-.6f*dk);
 /* along every limb runs its own grain */float W=.02f,f1=.01f,f2=.01f,rv=0,cr=0;for(auto&s:SG){v3 q=p-s.o;float t=dt(q,s.y),a=cl(t,0,s.L);float d=ln(q-s.y*a);float w=expf(-d/.028f);if(w<.02f)continue;v3 l={dt(q,s.x),t,dt(q,s.z)};v3 wv={n3(l*26.f)*.030f,0,n3((l+v3{3,5,1})*26.f)*.030f};l=l+wv;
   f1+=w*n3({l.x*250,l.y*17,l.z*250});f2+=w*n3({l.x*82,l.y*6.5f,l.z*82});float e=fabsf(n3({l.x*27+3,l.y*6.2f,l.z*27})-.5f),e2=fabsf(n3({l.x*58+9,l.y*15.f,l.z*58})-.5f);rv+=w*max(ss(.046f,.004f,e)*ss(.40f,.60f,n3({l.x*13+7,l.y*4.f,l.z*13})),.34f*ss(.040f,.008f,e2)*ss(.45f,.65f,n3(l*17.f)));cr+=w*ss(.16f,.02f,crk({l.x*105,l.y*46,l.z*105}));W+=w;}
 f1/=W;f2/=W;rv/=W;cr/=W;float lb=cl(W*3);if(lab==1||lab==16||lab==17){}else lb=1;
 float po=n3(p*620.f),mo=n3(p*31.f),mo2=n3((p+v3{4,1,7})*88.f),pt=ss(.44f,.66f,n3((p+v3{9,2,3})*13.f));
 float D=dk*(1-vk),hand=lab>=10&&lab!=16&&lab!=17;
 /* black: dry, drawn over the sinews, split where it is old */
 h+=D*(.00034f*(f1-.5f)*2+.0015f*(f2-.5f)+.00150f*rv-.00030f*cr*(.15f+.85f*pt)*(hand?.6f:1));
 h+=(lab==3?.00007f:.00014f)*(po-.5f)*2;h+=(1-dk)*(.00030f*(f1-.5f)*lb+(lab==3?.00004f:.00020f)*(mo2-.5f)*2);
 if(hand){float kn=ss(.40f,.62f,n3(p*46.f));h+=.00030f*(n3(p*210.f)-.5f)*2*(.4f+kn);}
 o.h=h;if(!full)return o;
 m*=1-.16f*D+D*((f1-.5f)*.50f+(f2-.5f)*.60f+(mo-.5f)*.50f+(po-.5f)*.30f-cr*.26f*(.15f+.85f*pt))+(1-dk)*((mo-.5f)*.16f+(mo2-.5f)*.16f+(po-.5f)*.12f+(f1-.5f)*.12f*lb);m=max(m,.18f);c=c*m;
 /* a cold gleam on what stands up, a trace of old blood in what lies deep */c=mx(c,v3{.092f,.094f,.122f}*(.7f+.6f*mo),D*rv*.24f);c=mx(c,c*v3{.86f,.92f,1.08f},D);c=mx(c,v3{.040f,.016f,.020f},D*pt*(1-f2)*.10f);
 /* under the white skin blue threads can be seen */{v3 q=p+v3{n3(p*19.f),n3((p+v3{5,0,2})*19.f),n3((p+v3{1,8,3})*19.f)}*.045f;float e=fabsf(n3({q.x*30,q.y*17,q.z*30})-.5f),e2=fabsf(n3({q.x*66+4,q.y*39,q.z*66})-.5f),t=max(.62f*ss(.040f,.004f,e),.40f*ss(.036f,.004f,e2))*ss(.35f,.6f,n3((p+v3{2,2,8})*9.f));c=mx(c,v3{.165f,.160f,.235f},t*(1-dk)*(lab==3?.25f:.60f));c=mx(c,c*v3{1.02f,.84f,.88f},(1-dk)*ss(.5f,.8f,mo2*.5f+mo*.5f)*.8f);}
 c=mx(c,{.026f,.022f,.040f},vk);
 o.c=c;o.g=cl(.42f+D*(.06f+.30f*rv+.34f*(f2-.5f)-.30f*cr)+vk*.34f+(1-dk)*(.05f+.20f*(mo2-.5f))-.25f*(po-.5f),0,.88f);return o;}
static const v3 AX={-0.88406f,0.36694f,-0.28947f},AY={0.30017f,0.92051f,0.25014f},AZ={0.35824f,0.13425f,-0.92393f};
static Out axe(v3 p,v3 b,int mt,bool full){v3 d=p-v3{.52f,.98f,.10f},u={dt(d,AX),dt(d,AY),dt(d,AZ)};float A=cl(b.x*2),kd=b.y/max(b.x,.001f),eg=b.z/max(b.x,.001f),big=vn(u.x*8+u.z*5,u.y*8+u.z*5);Out o{{0,0,0},0,.2f};
 if(mt==16){u.y-=.98f;float x=fabsf(u.x),y=u.y,ex=x+.05f,ey=y+.03f,an=atan2f(ey,ex)+(u.x>=0?3:0),e=.490f-sqrtf(ex*ex+ey*ey),q=max(x-.05f,0.f),t=y>0?(.056f+.30f*powf(q/.225f,2.1f)-y)/sqrtf(1+7.84f*powf(q/.225f,2.2f)):(.062f+.36f*powf(q/.205f,1.9f)+y)/sqrtf(1+11.13f*powf(q/.205f,1.8f));
  float bl=ss(.45f,.75f,kd)*ss(.055f,.075f,x),bv=bl*ss(.0635f,.0615f,e);float ax=.8f*u.x-.6f*u.y,ay=.6f*u.x+.8f*u.y,bx=.38f*u.x-.92f*u.y,by=.92f*u.x+.38f*u.y;float hm=vn(ax*31,ay*31)*.6f+vn(bx*57,by*57)*.4f,pit=ss(.66f,.84f,n3(p*150.f))*ss(.42f,.62f,n3(p*21.f)),fn=n3(p*430.f);
  float o_=min(t-.019f,e-.0755f),lne=bl*(min(t,e-.05f)>0?1:0)*(ss(.0042f,.0014f,fabsf(o_))+.7f*ss(.0032f,.0010f,fabsf(o_-.0085f)));float st=vn(an*190,e*16),s2=vn(an*60,e*9+4),nk=ss(.70f,.80f,vn(an*46,2.f))*ss(.020f,.004f,e);
  /* long scars of other blades */float s0=u.x*.83f+u.y*.55f,s1=u.x*.55f-u.y*.83f,sc=0;for(int k=0;k<3;k++){float a=k*1.1f+.3f,c_=cosf(a),n_=sinf(a),r=s0*c_+s1*n_,w=-s0*n_+s1*c_,i=floorf(r*17);sc=max(sc,ss(.0016f,.0002f,fabsf((fr(r*17)-.2f-.6f*h2(i,k+3.f))/17+.004f*w))*ss(.66f,.76f,vn(w*7+i*3.7f,i+k*9.f)));}
  o.h=(1-bv)*(.0030f*(hm-.5f)-.0011f*pit+.00025f*(fn-.5f))-.0013f*lne+bv*(.00030f*(st-.5f)-.0016f*nk)-.0011f*sc;if(!full)return o;
  v3 c=v3{.062f,.065f,.076f}*(.58f+.75f*big);c=c*(1+(hm-.5f)*.80f+(fn-.5f)*.35f-pit*.45f);c=mx(c,{.006f,.006f,.008f},cl(lne)*.85f);c=c+v3{.10f,.10f,.115f}*(bl*ss(.0024f,0,fabsf(o_+.0052f)));c=mx(c,{.050f,.022f,.013f},.60f*ss(.56f,.74f,vn(u.x*13+3,u.y*13+3)*.7f+big*.3f));c=mx(c,{.066f,.027f,.014f},pit*.5f);
  v3 g=v3{.185f,.190f,.206f}*(.50f+.62f*st+.35f*s2);g=mx(g,{.055f,.034f,.026f},.55f*ss(.60f,.78f,vn(an*22,e*30)));g=mx(g,{.44f,.45f,.48f},ss(.0115f,.0035f,e));g=g*(1-.55f*ss(.0045f,0,fabsf(e-.0600f)));g=g*(1-.6f*nk);c=mx(c,g,bv);c=c+v3{.17f,.17f,.185f}*(min(eg,1.f)*(1-bv)*.55f);c=c+v3{.13f,.13f,.145f}*sc*.8f;o.c=c*(A*A);o.g=bv>.5f?.90f:.14f;return o;}
 float a=atan2f(u.x,u.z);if(kd>.5f){float t=fr(u.y/.052f+a/6.28318f),g=vn(a*9,u.y*150),g2=vn(a*21+u.y*60,u.y*330),f=n3(p*360.f),ct=ss(.10f,.0f,crk({u.x*150,u.y*62,u.z*150}));o.h=.00060f*(g2-.5f)+.00045f*(f-.5f)-.0016f*ss(.915f,.945f,t)*ss(1.f,.965f,t)+.0010f*ss(.60f,.90f,t)-.0004f*ct;if(!full)return o;v3 c=v3{.050f,.027f,.018f}*(.50f+.55f*g+.45f*g2+.35f*big);c=mx(c,{.135f,.085f,.055f},.55f*ss(.70f,.86f,t)*ss(.93f,.88f,t)*(.5f+g));c=c*(1-.68f*ss(.915f,.945f,t)*ss(1.f,.965f,t));c=c*(1-.38f*ss(.45f,.7f,big))*(1-.45f*ct);o.c=c*A;o.g=.85f;return o;}
 if(eg>.5f){float t=fr(u.y*115);o.h=.0009f*sinf(t*3.14159f);if(!full)return o;o.c=v3{.075f,.058f,.042f}*(.45f+.95f*sinf(t*3.14159f))*A;return o;}
 float g=vn(a*3.5f,u.y*5),g2=vn(a*15+2*g,u.y*12),g3=vn(a*42,u.y*26);o.h=.0010f*(g2-.5f)+.0007f*(g3-.5f)-.0010f*ss(.62f,.80f,g2);if(!full)return o;v3 c=mx({.036f,.021f,.013f},{.115f,.074f,.046f},g*.45f+g2*.40f+g3*.25f);o.c=c*(1-.6f*ss(.62f,.80f,g2))*(A*1.05f);return o;}
static Out horn(v3 p,v3 c,bool full){float a=n3({p.x*300,p.y*300,p.z*300}),b=n3(p*70.f);Out o{c,.00035f*(a-.5f)+.0005f*(b-.5f),.78f};if(full){o.c=c*(.55f+.9f*b)+v3{.02f,.02f,.026f}*ss(.55f,.8f,a);o.g=cl(.62f+.5f*(b-.5f)+.3f);}return o;}
static Out cloth(v3 p,v3 c,bool full){float a=n3({p.x*420,p.y*70,p.z*420}),b=n3({p.x*60,p.y*200,p.z*60}),f=n3(p*28.f);Out o{c,.0010f*(a-.5f)+.0012f*(b-.5f)+.0030f*(f-.5f),.15f};if(full)o.c=c*(.45f+.65f*a+.45f*b);return o;}
struct Ans{float c[3],n[3],ao,ed,d;int m;};struct Sub{int at;float p[3],n[3];int lab,cell;};
int main(int ac,char**av){string P=av[1];int SZ=atoi(av[2]);FILE*f=fopen((P+".bones").c_str(),"r");for(int b=0;b<25;b++)for(int k=0;k<12;k++)if(fscanf(f,"%f",&BD[b][k])!=1)return 1;fclose(f);vector<Ans>A;for(int i=3;i<ac;i++){f=fopen(av[i],"rb");fseek(f,0,2);long n=ftell(f)/sizeof(Ans);fseek(f,0,0);size_t o=A.size();A.resize(o+n);if(fread(&A[o],sizeof(Ans),n,f)!=(size_t)n)return 1;fclose(f);}
 static const int S[10][2]={{6,8},{8,10},{7,9},{9,11},{21,23},{23,-1},{22,24},{24,-1},{12,14},{13,15}};auto seg=[&](v3 a,v3 b){Seg s;s.o=a;s.L=ln(b-a);s.y=nz(b-a);s.x=nz(v3{s.y.y*.31f-s.y.z*.2f,s.y.z*.9f-s.y.x*.31f,s.y.x*.2f-s.y.y*.9f});s.z={s.y.y*s.x.z-s.y.z*s.x.y,s.y.z*s.x.x-s.y.x*s.x.z,s.y.x*s.x.y-s.y.y*s.x.x};SG.push_back(s);};
 for(auto&s:S){v3 a=bo(s[0]);seg(a,s[1]<0?a-v3{BD[s[0]][3],BD[s[0]][4],BD[s[0]][5]}*.60f:bo(s[1]));}seg(bo(14),bo(16));seg(bo(15),bo(17));seg(bo(0),bo(2)+v3{0,.12f,0});
 f=fopen((P+".sub").c_str(),"rb");fseek(f,0,2);long n=ftell(f)/sizeof(Sub);fseek(f,0,0);vector<Sub>U(n);if(fread(U.data(),sizeof(Sub),n,f)!=(size_t)n)return 1;fclose(f);long T=SZ*(long)SZ;vector<float>C(T*3,0),N(T*3,0),G(T,0),K(T,0);
 /* the four fine cells of one cell stand together, so threads never meet */vector<long>st;for(long i=0;i<n;i++)if(!i||U[i].cell!=U[i-1].cell)st.push_back(i);st.push_back(n);const long QN=st.size()-1;
#pragma omp parallel for schedule(dynamic,2000)
 for(long q=0;q<QN;q++)for(long i=st[q];i<st[q+1];i++){const Sub&u=U[i];const Ans&a=A[u.cell];v3 p={u.p[0],u.p[1],u.p[2]},c={a.c[0],a.c[1],a.c[2]},nn=nz({a.n[0],a.n[1],a.n[2]});int m=a.m;float l=(c.x+c.y+c.z)/3/(.5f+.5f*a.ao),dk=ss(.215f,.055f,l);
  auto E=[&](v3 r,bool full){return m==16||m==17?axe(r,c,m,full):m==11?hide(r,c,dk,u.lab,full):m==4||m==5?horn(r,c,full):m==1?cloth(r,c,full):Out{c,0,1.f};};
  Out o=E(p,true);const float e=.0006f;v3 g={E(p+v3{e,0,0},false).h-o.h,E(p+v3{0,e,0},false).h-o.h,E(p+v3{0,0,e},false).h-o.h};g=g*(1/e);g=g-nn*dt(g,nn);float gl=ln(g);if(gl>1.1f)g=g*(1.1f/gl);nn=nz(nn-g);
  long t=(u.at/(2*SZ)/2)*(long)SZ+(u.at%(2*SZ))/2;C[t*3]+=o.c.x;C[t*3+1]+=o.c.y;C[t*3+2]+=o.c.z;N[t*3]+=nn.x;N[t*3+1]+=nn.y;N[t*3+2]+=nn.z;G[t]+=o.g;K[t]+=1;}
 for(long t=0;t<T;t++)if(K[t]>0){float k=1/K[t];for(int j=0;j<3;j++)C[t*3+j]*=k;G[t]*=k;v3 m=nz({N[t*3],N[t*3+1],N[t*3+2]});N[t*3]=m.x;N[t*3+1]=m.y;N[t*3+2]=m.z;}
 auto W=[&](const char*x,vector<float>&v){FILE*f=fopen((P+x).c_str(),"wb");fwrite(v.data(),4,v.size(),f);fclose(f);};W(".rgb",C);W(".nrm",N);W(".gls",G);}
