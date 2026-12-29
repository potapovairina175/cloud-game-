/* Thins a sculpted body: edges are folded away where the eye loses least.
   Every surviving point keeps its own colour, bone and material (nothing is blended).
   usage: decimate in.msh nv ni ranges.txt out triangles...
   ranges.txt: "bone start count" per line. Writes out.<i> (nv ni, points, indices, labels) for each target. */
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <vector>
#include <queue>
#include <algorithm>
#include <string>
using namespace std;
#pragma pack(push,1)
struct V{float p[3];signed char n[3];unsigned char c[3],m,b,b2,w,_[2];};
#pragma pack(pop)
struct Q{double a[10]={0};void plane(double x,double y,double z,double d,double k){double v[4]={x,y,z,d};int i=0;for(int r=0;r<4;r++)for(int c=r;c<4;c++)a[i++]+=v[r]*v[c]*k;}
 void add(const Q&o){for(int i=0;i<10;i++)a[i]+=o.a[i];}
 double at(const float*p)const{double x=p[0],y=p[1],z=p[2];return a[0]*x*x+2*a[1]*x*y+2*a[2]*x*z+2*a[3]*x+a[4]*y*y+2*a[5]*y*z+2*a[6]*y+a[7]*z*z+2*a[8]*z+a[9];}};
struct T{int v[3];int lab;bool dead;int ch;};struct E{double c;int u,v,su,sv;bool operator<(const E&o)const{return c>o.c;}};
static vector<V>P;static vector<T>F;static vector<vector<int>>A;static vector<Q>K;static vector<double>AR;static vector<int>S;static vector<char>D;
/* with a finished skin: an edge may be folded only where both ends lie on the same patches of the skin, and no patch may turn inside out */
#include <map>
#include <array>
static bool UV=false,NC=false,FR=false;/* FR: a shape seen only from afar */static vector<map<int,pair<float,float>>>W_;
static void crossn(const float*a,const float*b,const float*c,double*n){double x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];n[0]=y*w-z*v;n[1]=z*u-x*w;n[2]=x*v-y*u;}
static double cost(int u,int v){const V&a=P[u],&b=P[v];Q q=K[u];q.add(K[v]);double e=max(0.,q.at(b.p));double dc=0,dn=0;for(int i=0;i<3;i++){double x=(sqrt(a.c[i]/255.)-sqrt(b.c[i]/255.));dc+=x*x;double y=(a.n[i]-b.n[i])/127.;dn+=y*y;}
 double wa=a.w/255.,wb=b.w/255.;double ds=0;if(a.m!=b.m)ds+=1;if(a.b!=b.b){if(!FR)return 1e9;ds+=1.5;}if(a.b2!=b.b2&&max(wa,wb)>.02)ds+=max(wa,wb)*1.5;ds+=(wa-wb)*(wa-wb)*2;
 double l2=0;for(int i=0;i<3;i++){double x=a.p[i]-b.p[i];l2+=x*x;}
 const double fk=a.m>=13&&a.m<16?7:a.m==11&&(a.b==10||a.b==11||a.b==20||a.b>22)?3.5:NC&&a.b==3?(a.m==10?2.5:FR?4:6):1;/* the hands of the lord of horror */
 if(NC){dc*=.02;dn*=.12;}if(FR){/* from afar the bulk is all: folding an edge must not eat the flesh between the plates */double vo=0;for(int f:A[u]){const T&t=F[f];if(t.dead||t.v[0]==v||t.v[1]==v||t.v[2]==v)continue;double q[3][3];for(int i=0;i<3;i++)for(int m=0;m<3;m++)q[i][m]=P[t.v[i]].p[m]-b.p[m];vo+=q[0][0]*(q[1][1]*q[2][2]-q[1][2]*q[2][1])-q[0][1]*(q[1][0]*q[2][2]-q[1][2]*q[2][0])+q[0][2]*(q[1][0]*q[2][1]-q[1][1]*q[2][0]);}vo/=6;e+=260*vo*vo/(AR[u]+AR[v]+1e-9);}return (e+AR[u]*(dc*2.4e-4+dn*1.4e-5+ds*4e-5)+l2*AR[u]*2e-3)*fk;}
static priority_queue<E>H;
static void push(int u,int v){double a=cost(u,v),b=cost(v,u);if(a<=b)H.push({a,u,v,S[u],S[v]});else H.push({b,v,u,S[v],S[u]});}
static bool ok(int u,int v){vector<int>nu,nv;for(int f:A[u])if(!F[f].dead)for(int k:F[f].v)if(k!=u)nu.push_back(k);for(int f:A[v])if(!F[f].dead)for(int k:F[f].v)if(k!=v)nv.push_back(k);
 auto un=[](vector<int>&x){sort(x.begin(),x.end());x.erase(unique(x.begin(),x.end()),x.end());};un(nu);un(nv);vector<int>c;set_intersection(nu.begin(),nu.end(),nv.begin(),nv.end(),back_inserter(c));int sh=0;for(int f:A[u])if(!F[f].dead)for(int k:F[f].v)if(k==v)sh++;if((int)c.size()>sh)return false;
 for(int f:A[u]){T&t=F[f];if(t.dead)continue;if(t.v[0]==v||t.v[1]==v||t.v[2]==v)continue;const float*q[3],*r[3];for(int i=0;i<3;i++){q[i]=P[t.v[i]].p;r[i]=t.v[i]==u?P[v].p:q[i];}double a[3],b[3];crossn(q[0],q[1],q[2],a);crossn(r[0],r[1],r[2],b);double d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2],la=sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]),lb=sqrt(b[0]*b[0]+b[1]*b[1]+b[2]*b[2]);if(lb<1e-12||d<(FR?.35:.25)*la*lb)return false;
  if(UV){auto w=W_[v].find(t.ch);if(w==W_[v].end())return false;pair<float,float>c[3];for(int i=0;i<3;i++)c[i]=t.v[i]==u?w->second:W_[t.v[i]][t.ch];float ar=(c[1].first-c[0].first)*(c[2].second-c[0].second)-(c[1].second-c[0].second)*(c[2].first-c[0].first);if(ar<=1e-9f)return false;}}
 return true;}
static double KP=1;/* for those whose trunk is hung with things */
int main(int ac,char**av){if(getenv("KEEP"))KP=atof(getenv("KEEP"));NC=getenv("NOCOL")!=0;FR=getenv("AFAR")!=0;const char*uvf=getenv("CHARTS");int nv=atoi(av[2]),ni=atoi(av[3]);FILE*f=fopen(av[1],"rb");P.resize(nv);vector<int>I(ni);if(fread(P.data(),sizeof(V),nv,f)!=(size_t)nv||fread(I.data(),4,ni,f)!=(size_t)ni)return 1;fclose(f);
 F.resize(ni/3);for(int i=0;i<ni/3;i++){F[i]={{I[i*3],I[i*3+1],I[i*3+2]},-1,false};}f=fopen(av[4],"r");int b,s,n;while(fscanf(f,"%d %d %d",&b,&s,&n)==3)for(int i=s/3;i<(s+n)/3;i++)F[i].lab=b;fclose(f);
 // a point used by two parts is split, so parts never pull on each other
 if(!getenv("JOIN")){vector<int>own(nv,-2);vector<pair<long long,int>>sp;for(auto&t:F)for(int&k:t.v){if(own[k]==-2)own[k]=t.lab;else if(own[k]!=t.lab){long long key=(long long)k*64+t.lab+1;int id=-1;for(auto&x:sp)if(x.first==key){id=x.second;break;}if(id<0){id=P.size();P.push_back(P[k]);sp.push_back({key,id});}k=id;}}nv=P.size();}
 /* the facets of a blade are separate strips: welded, or each would shrink by itself and the sword would become a fork */
 if(FR){map<vector<float>,int>at;for(auto&t:F)for(int&k:t.v){vector<float>q={P[k].p[0],P[k].p[1],P[k].p[2],(float)t.lab};auto w=at.insert({q,k});k=w.first->second;}for(auto&t:F)if(t.v[0]==t.v[1]||t.v[1]==t.v[2]||t.v[0]==t.v[2])t.dead=true;}
 if(uvf){UV=true;W_.resize(nv);f=fopen(uvf,"rb");for(auto&t:F){struct{int c;float u[6];}r;if(fread(&r,28,1,f)!=1)return 2;t.ch=r.c;for(int k=0;k<3;k++)W_[t.v[k]][r.c]={r.u[k*2],r.u[k*2+1]};}fclose(f);}
 A.resize(nv);K.resize(nv);AR.assign(nv,0);S.assign(nv,0);D.assign(nv,0);for(size_t i=0;i<F.size();i++)if(!F[i].dead)for(int k:F[i].v)A[k].push_back(i);
 for(auto&t:F){if(t.dead)continue;double n_[3];crossn(P[t.v[0]].p,P[t.v[1]].p,P[t.v[2]].p,n_);double l=sqrt(n_[0]*n_[0]+n_[1]*n_[1]+n_[2]*n_[2]);if(l<1e-14)continue;for(double&x:n_)x/=l;const float*p=P[t.v[0]].p;double d=-(n_[0]*p[0]+n_[1]*p[1]+n_[2]*p[2]);for(int k:t.v){K[k].plane(n_[0],n_[1],n_[2],d,l*.5);AR[k]+=l/6;}
  for(int e=0;e<3;e++){int a=t.v[e],c=t.v[(e+1)%3],cnt=0;for(int g:A[a])for(int k:F[g].v)cnt+=k==c;if(cnt==1){double ex=P[c].p[0]-P[a].p[0],ey=P[c].p[1]-P[a].p[1],ez=P[c].p[2]-P[a].p[2];double x=ey*n_[2]-ez*n_[1],y=ez*n_[0]-ex*n_[2],z=ex*n_[1]-ey*n_[0],q=sqrt(x*x+y*y+z*z);if(q>0){x/=q;y/=q;z/=q;double dd=-(x*P[a].p[0]+y*P[a].p[1]+z*P[a].p[2]);K[a].plane(x,y,z,dd,q*q*3);K[c].plane(x,y,z,dd,q*q*3);}}}}
 for(auto&t:F)if(!t.dead)for(int e=0;e<3;e++){int a=t.v[e],c=t.v[(e+1)%3];if(a<c)push(a,c);else{int cnt=0;for(int g:A[a])for(int k:F[g].v)cnt+=k==c;if(cnt==1)push(a,c);}}
 /* no part may starve: each keeps its share of the triangles by the size of its skin, however rich its neighbour is in small things */
 /* from afar no crumb is seen: loose bits smaller than a thumb are thrown away before anything else */
 if(FR){vector<int>up(nv);for(int i=0;i<nv;i++)up[i]=i;auto fd=[&](int x){while(up[x]!=x)x=up[x]=up[up[x]];return x;};map<vector<float>,int>at;for(int i=0;i<nv;i++){vector<float>k={P[i].p[0],P[i].p[1],P[i].p[2]};auto w=at.find(k);if(w==at.end())at[k]=i;else up[fd(i)]=fd(w->second);}for(auto&t:F){up[fd(t.v[0])]=fd(t.v[1]);up[fd(t.v[1])]=fd(t.v[2]);}
  map<int,array<float,6>>B;for(auto&t:F)for(int k:t.v){int c=fd(k);auto w=B.find(c);if(w==B.end())w=B.insert({c,{9,9,9,-9,-9,-9}}).first;for(int i=0;i<3;i++){w->second[i]=min(w->second[i],P[k].p[i]);w->second[i+3]=max(w->second[i+3],P[k].p[i]);}}
  int n=0;for(auto&t:F){auto&b=B[fd(t.v[0])];float d=0;for(int i=0;i<3;i++)d+=(b[i+3]-b[i])*(b[i+3]-b[i]);if(d<.055f*.055f){t.dead=true;n++;}}fprintf(stderr,"%d bodies, %d crumbs\n",(int)B.size(),n);}
 /* what no eye can see from any side is not carried so far: the lining of a helm, the body under the plates */
 if(FR){const int R=360;vector<char>seen(F.size(),0);float c[3]={0},rad=0;for(auto&p:P)for(int i=0;i<3;i++)c[i]+=p.p[i]/P.size();for(auto&p:P){float d=0;for(int i=0;i<3;i++)d+=(p.p[i]-c[i])*(p.p[i]-c[i]);rad=max(rad,sqrtf(d));}rad=min(rad,1.35f);vector<float>Z(R*R);vector<int>I_(R*R);
  for(int k=0;k<60;k++){double y=1-2*(k+.5)/60,r=sqrt(1-y*y),a=k*2.399963;double w[3]={r*cos(a),y,r*sin(a)},u[3]={-sin(a),0,cos(a)},v[3]={w[1]*u[2]-w[2]*u[1],w[2]*u[0]-w[0]*u[2],w[0]*u[1]-w[1]*u[0]};fill(Z.begin(),Z.end(),-1e9f);fill(I_.begin(),I_.end(),-1);
   for(size_t f=0;f<F.size();f++){if(F[f].dead)continue;float q[3][3];for(int i=0;i<3;i++){const float*p=P[F[f].v[i]].p;double d[3]={p[0]-c[0],p[1]-c[1],p[2]-c[2]};q[i][0]=((d[0]*u[0]+d[1]*u[1]+d[2]*u[2])/rad*.5+.5)*R;q[i][1]=((d[0]*v[0]+d[1]*v[1]+d[2]*v[2])/rad*.5+.5)*R;q[i][2]=d[0]*w[0]+d[1]*w[1]+d[2]*w[2];}
    float A_=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);if(fabsf(A_)<1e-9f)continue;int x0=max(0.f,min({q[0][0],q[1][0],q[2][0]})),x1=min(R-1.f,max({q[0][0],q[1][0],q[2][0]})),y0=max(0.f,min({q[0][1],q[1][1],q[2][1]})),y1=min(R-1.f,max({q[0][1],q[1][1],q[2][1]}));
    for(int y_=y0;y_<=y1;y_++)for(int x=x0;x<=x1;x++){float px=x+.5f,py=y_+.5f,b1=((px-q[0][0])*(q[2][1]-q[0][1])-(py-q[0][1])*(q[2][0]-q[0][0]))/A_,b2=((q[1][0]-q[0][0])*(py-q[0][1])-(q[1][1]-q[0][1])*(px-q[0][0]))/A_;if(b1<-.02f||b2<-.02f||b1+b2>1.02f)continue;float z=q[0][2]+b1*(q[1][2]-q[0][2])+b2*(q[2][2]-q[0][2]);if(z>Z[y_*R+x]){Z[y_*R+x]=z;I_[y_*R+x]=f;}}}
   for(int i:I_)if(i>=0)seen[i]=1;}
  /* only whole shells nobody sees: a hole in a joint would open when the knee bends */vector<int>up(P.size());for(size_t i=0;i<P.size();i++)up[i]=i;auto fd=[&](int x){while(up[x]!=x)x=up[x]=up[up[x]];return x;};for(auto&t:F){up[fd(t.v[0])]=fd(t.v[1]);up[fd(t.v[1])]=fd(t.v[2]);}vector<int>vs(P.size(),0),al(P.size(),0);for(size_t f=0;f<F.size();f++){vs[fd(F[f].v[0])]+=seen[f];al[fd(F[f].v[0])]++;}int n=0;for(auto&t:F)if(!t.dead&&t.lab<=20&&vs[fd(t.v[0])]*50<al[fd(t.v[0])]){t.dead=true;n++;}fprintf(stderr,"%d unseen\n",n);}
 double LA[64]={0},TA=0;int LN[64]={0};for(auto&t:F){if(t.dead)continue;double n_[3];crossn(P[t.v[0]].p,P[t.v[1]].p,P[t.v[2]].p,n_);double a=sqrt(n_[0]*n_[0]+n_[1]*n_[1]+n_[2]*n_[2]);int l=t.lab+1&63;LA[l]+=a;TA+=a;LN[l]++;}
 int left=0;for(auto&t:F)left+=!t.dead;for(int q=6;q<ac;q++){int goal=atoi(av[q]);vector<E>kept;
  /* at the very end of the field a man is a man: flasks, buckles and thongs on his trunk are left out, or they would eat the trunk itself */
  if(FR&&goal<1100){vector<int>up(P.size());for(size_t i=0;i<P.size();i++)up[i]=i;auto fd=[&](int x){while(up[x]!=x)x=up[x]=up[up[x]];return x;};for(auto&t:F)if(!t.dead){up[fd(t.v[0])]=fd(t.v[1]);up[fd(t.v[1])]=fd(t.v[2]);}map<int,array<float,6>>B;for(auto&t:F)if(!t.dead)for(int k:t.v){auto&b=B.insert({fd(k),{9,9,9,-9,-9,-9}}).first->second;for(int i=0;i<3;i++){b[i]=min(b[i],P[k].p[i]);b[i+3]=max(b[i+3],P[k].p[i]);}}
   for(auto&t:F)if(!t.dead&&t.lab>=0&&t.lab<=2){auto&b=B[fd(t.v[0])];float d=0;for(int i=0;i<3;i++)d+=(b[i+3]-b[i])*(b[i+3]-b[i]);if(d<.20f*.20f){t.dead=true;left--;LN[t.lab+1&63]--;}}}while(left>goal&&!H.empty()){E e=H.top();H.pop();if(D[e.u]||D[e.v]||S[e.u]!=e.su||S[e.v]!=e.sv||e.c>1e8)continue;{int l=-1;for(int g:A[e.u])if(!F[g].dead){l=F[g].lab+1&63;break;}if(l>=0&&LN[l]<=max(goal<900?(l>21?4.:l==4?64.:l==19||l==20?30.:l==13||l==14?44.*KP:l==3?100.*KP:l==1?44.:14.):goal<2300?(l>21?10.:l==4?120.:l==19||l==20?44.:24.):40.,goal*(FR?.80:.62)*LA[l]/TA)){kept.push_back(e);continue;}}
   if(!ok(e.u,e.v)){if(!D[e.u]&&!D[e.v]&&ok(e.v,e.u)&&cost(e.v,e.u)<e.c*2+1e-12)swap(e.u,e.v);else continue;}
   int u=e.u,v=e.v;for(int g:A[u]){T&t=F[g];if(t.dead)continue;bool has=t.v[0]==v||t.v[1]==v||t.v[2]==v;if(has){t.dead=true;left--;LN[t.lab+1&63]--;}else{for(int&k:t.v)if(k==u)k=v;A[v].push_back(g);}}D[u]=1;A[u].clear();K[v].add(K[u]);AR[v]+=AR[u];S[v]++;auto&L=A[v];L.erase(remove_if(L.begin(),L.end(),[](int g){return F[g].dead;}),L.end());vector<int>nb;for(int g:L)for(int k:F[g].v)if(k!=v)nb.push_back(k);sort(nb.begin(),nb.end());nb.erase(unique(nb.begin(),nb.end()),nb.end());for(int k:nb)push(v,k);}
  for(auto&e:kept)H.push(e);
  vector<int>id(P.size(),-1);vector<V>OP;vector<int>OI,OL;for(auto&t:F)if(!t.dead){for(int k:t.v){if(id[k]<0){id[k]=OP.size();OP.push_back(P[k]);}OI.push_back(id[k]);}OL.push_back(t.lab);}
  f=fopen((string(av[5])+"."+to_string(q-6)).c_str(),"wb");int h[2]={(int)OP.size(),(int)OI.size()};fwrite(h,4,2,f);fwrite(OP.data(),sizeof(V),OP.size(),f);fwrite(OI.data(),4,OI.size(),f);fwrite(OL.data(),4,OL.size(),f);fclose(f);
  if(UV){f=fopen((string(av[5])+"."+to_string(q-6)+".uv").c_str(),"wb");for(auto&t:F)if(!t.dead)for(int k:t.v){auto w=W_[k][t.ch];fwrite(&w,8,1,f);fwrite(&t.ch,4,1,f);}fclose(f);}}
}
