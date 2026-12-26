/* Cuts the skin of a light body into flat patches and lays them on one square sheet.
   usage: unwrap in.lod out size   (in.lod: what decimate writes)
   out.uv  : per triangle { int patch; float uv[6] }
   out.pts : the points of the sheet the sculpture must answer for (one per cell)
   out.sub : for every fine cell (2x2 in a cell): { float p[3], n[3]; int lab; int cell } */
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <queue>
#include <map>
#include <algorithm>
#include <string>
using namespace std;
#pragma pack(push,1)
struct V{float p[3];signed char n[3];unsigned char c[3],m,b,b2,w,_[2];};
#pragma pack(pop)
struct v3{float x,y,z;};static v3 S(v3 a,v3 b){return{a.x-b.x,a.y-b.y,a.z-b.z};}static v3 A(v3 a,v3 b){return{a.x+b.x,a.y+b.y,a.z+b.z};}static v3 M(v3 a,float k){return{a.x*k,a.y*k,a.z*k};}static float dt(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}static v3 X(v3 a,v3 b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}static float L(v3 a){return sqrtf(dt(a,a));}static v3 N(v3 a){float l=L(a);return l>1e-20f?M(a,1/l):v3{0,0,1};}
static vector<V>P;static vector<int>I,LB;static int nf;static vector<v3>FN;static vector<float>FA;static vector<vector<int>>AD;static vector<int>C;
struct Ch{vector<int>f;v3 ax;vector<float>u,v;float w,h,k,x,y;};static vector<Ch>H;
static v3 pos(int i){return{P[i].p[0],P[i].p[1],P[i].p[2]};}
static bool fits(const vector<int>&f,v3 ax,float c){for(int i:f)if(dt(FN[i],ax)<c)return false;return true;}
static v3 axis(const vector<int>&f){v3 s={0,0,0};for(int i:f)s=A(s,M(FN[i],FA[i]));s=N(s);for(int it=0;it<24;it++){/* lean toward the worst face */int w=-1;float m=2;for(int i:f){float d=dt(FN[i],s);if(d<m){m=d;w=i;}}s=N(A(s,M(FN[w],.06f)));}return s;}
static void basis(v3 n,v3&u,v3&w){u=N(X(fabsf(n.y)<.9f?v3{0,1,0}:v3{1,0,0},n));w=X(n,u);}
static void flat(Ch&c,float ang){v3 a,b;basis(c.ax,a,b);float cs=cosf(ang),sn=sinf(ang);v3 u=A(M(a,cs),M(b,sn)),w=A(M(a,-sn),M(b,cs));c.u.resize(c.f.size()*3);c.v.resize(c.f.size()*3);float x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(size_t i=0;i<c.f.size();i++)for(int k=0;k<3;k++){v3 p=pos(I[c.f[i]*3+k]);float x=dt(p,u),y=dt(p,w);c.u[i*3+k]=x;c.v[i*3+k]=y;x0=min(x0,x);y0=min(y0,y);x1=max(x1,x);y1=max(y1,y);}for(auto&x:c.u)x-=x0;for(auto&y:c.v)y-=y0;c.w=x1-x0;c.h=y1-y0;}
/* faces that hide one another in the flat picture are put aside */
static vector<int> hidden(Ch&c){float px=fmaxf(c.w,c.h)/220.f+1e-6f;px=fmaxf(px,.0006f);int W=c.w/px+3,Q=c.h/px+3;vector<int>g(W*Q,-1);vector<char>bad(c.f.size(),0);vector<int>o(c.f.size());for(size_t i=0;i<o.size();i++)o[i]=i;v3 ax=c.ax;
 for(int i:o){float*u=&c.u[i*3],*w=&c.v[i*3];float ar=(u[1]-u[0])*(w[2]-w[0])-(w[1]-w[0])*(u[2]-u[0]);if(fabsf(ar)<1e-14f)continue;float zi=0;for(int k=0;k<3;k++)zi+=dt(pos(I[c.f[i]*3+k]),ax)/3;int xa=min({u[0],u[1],u[2]})/px,xb=max({u[0],u[1],u[2]})/px+1,ya=min({w[0],w[1],w[2]})/px,yb=max({w[0],w[1],w[2]})/px+1;
  for(int y=ya;y<=yb&&y<Q;y++)for(int x=xa;x<=xb&&x<W;x++){float X_=(x+.5f)*px,Y_=(y+.5f)*px;float a=((u[1]-X_)*(w[2]-Y_)-(w[1]-Y_)*(u[2]-X_))/ar,b=((u[2]-X_)*(w[0]-Y_)-(w[2]-Y_)*(u[0]-X_))/ar;if(a<=.02f||b<=.02f||a+b>=.98f)continue;int&k=g[y*W+x];if(k<0)k=i;else{float zk=0;for(int q=0;q<3;q++)zk+=dt(pos(I[c.f[k]*3+q]),ax)/3;if(zi<zk)bad[i]=1;else{bad[k]=1;k=i;}}}}
 vector<int>r;for(size_t i=0;i<bad.size();i++)if(bad[i])r.push_back(c.f[i]);return r;}
static vector<vector<int>> islands(const vector<int>&f){map<int,int>in;for(int i:f)in[i]=0;vector<vector<int>>r;for(int i:f){if(in[i])continue;vector<int>q={i};in[i]=1;for(size_t k=0;k<q.size();k++)for(int j:AD[q[k]]){auto t=in.find(j);if(t!=in.end()&&!t->second){t->second=1;q.push_back(j);}}r.push_back(q);}return r;}
static float dens(const Ch&c){/* what is looked at most gets more of the sheet */const V&a=P[I[c.f[0]*3]];int l=LB[c.f[0]];float y=0;for(int i:c.f)y+=P[I[i*3]].p[1]/c.f.size();if(a.m==10)return .55f;if(l==18)return a.m==17?.62f:.85f;if(l==3)return 1.55f;if(l==10||l==11||l==20||l==23||l==24)return 1.15f;if(l==0)return .55f;if(l==16||l==17)return .75f;if(l>11&&l<16)return .70f;return 1.f;}
int main(int ac,char**av){FILE*f=fopen(av[1],"rb");int h[2];if(fread(h,4,2,f)!=2)return 1;P.resize(h[0]);I.resize(h[1]);nf=h[1]/3;LB.resize(nf);if(fread(P.data(),sizeof(V),h[0],f)!=(size_t)h[0]||fread(I.data(),4,h[1],f)!=(size_t)h[1]||fread(LB.data(),4,nf,f)!=(size_t)nf)return 1;fclose(f);int SZ=atoi(av[3]);
 FN.resize(nf);FA.resize(nf);AD.resize(nf);C.assign(nf,-1);map<pair<int,int>,int>E;for(int i=0;i<nf;i++){v3 n=X(S(pos(I[i*3+1]),pos(I[i*3])),S(pos(I[i*3+2]),pos(I[i*3])));FA[i]=L(n)/2;v3 g={0,0,0};for(int k=0;k<3;k++){auto&q=P[I[i*3+k]];g=A(g,{(float)q.n[0],(float)q.n[1],(float)q.n[2]});}FN[i]=FA[i]>1e-12f?N(n):N(g);for(int k=0;k<3;k++)E[{I[i*3+k],I[i*3+(k+1)%3]}]=i;}
 for(int i=0;i<nf;i++)for(int k=0;k<3;k++){auto t=E.find({I[i*3+(k+1)%3],I[i*3+k]});if(t!=E.end()&&LB[t->second]==LB[i])AD[i].push_back(t->second);}
 /* grow patches from the flattest places */
 vector<pair<float,int>>sd;for(int i=0;i<nf;i++){float k=0;for(int j:AD[i])k+=1-dt(FN[i],FN[j]);sd.push_back({k/(AD[i].size()+.01f)-FA[i]*50,i});}sort(sd.begin(),sd.end());const float CG=cosf(48*M_PI/180),CM=cosf(62*M_PI/180);vector<vector<int>>G;
 for(auto&s:sd){int i=s.second;if(C[i]>=0)continue;int id=G.size();v3 sum=M(FN[i],FA[i]+1e-9f);priority_queue<pair<float,int>>q;q.push({1,i});vector<int>g;while(!q.empty()){int k=q.top().second;q.pop();if(C[k]>=0)continue;v3 a=N(sum);if(dt(FN[k],a)<CG)continue;C[k]=id;g.push_back(k);sum=A(sum,M(FN[k],FA[k]));for(int j:AD[k])if(C[j]<0)q.push({dt(FN[j],a),j});}G.push_back(g);}
 /* small ones join a neighbour while the whole stays flat enough */
 for(int pass=0;pass<6;pass++){vector<int>o(G.size());for(size_t i=0;i<o.size();i++)o[i]=i;sort(o.begin(),o.end(),[&](int a,int b){return G[a].size()<G[b].size();});int mg=0;for(int i:o){if(G[i].empty())continue;map<int,float>nb;for(int k:G[i])for(int j:AD[k])if(C[j]!=i)nb[C[j]]+=sqrtf(FA[j]);vector<pair<float,int>>b;for(auto&x:nb)b.push_back({-x.second,x.first});sort(b.begin(),b.end());for(auto&x:b){vector<int>u=G[i];u.insert(u.end(),G[x.second].begin(),G[x.second].end());v3 a=axis(u);if(!fits(u,a,CM))continue;Ch c;c.f=u;c.ax=a;flat(c,0);if(!hidden(c).empty())continue;for(int k:G[i])C[k]=x.second;G[x.second]=u;G[i].clear();mg++;break;}}if(!mg)break;}
 /* nothing may hide behind anything */
 vector<vector<int>>st;for(auto&g:G)if(!g.empty())st.push_back(g);while(!st.empty()){auto g=st.back();st.pop_back();for(auto&q:islands(g)){Ch c;c.f=q;c.ax=axis(q);if(!fits(q,c.ax,.05f)){if(q.size()>1){size_t m=q.size()/2;st.push_back(vector<int>(q.begin(),q.begin()+m));st.push_back(vector<int>(q.begin()+m,q.end()));continue;}}flat(c,0);auto bad=hidden(c);if(!bad.empty()&&bad.size()<q.size()){map<int,int>b;for(int k:bad)b[k]=1;vector<int>r;for(int k:q)if(!b.count(k))r.push_back(k);st.push_back(r);st.push_back(bad);continue;}H.push_back(c);}}
 double area=0;for(auto&c:H){float bA=1e9,ba=0;for(int k=0;k<32;k++){float a=k*M_PI/32;flat(c,a);if(c.w*c.h<bA){bA=c.w*c.h;ba=a;}}flat(c,ba);if(c.h>c.w)flat(c,ba+M_PI/2);c.k=dens(c);area+=c.w*c.h*c.k*c.k;}
 for(size_t i=0;i<H.size();i++)for(int k:H[i].f)C[k]=i;
 /* laid by their true outlines, not by boxes: the sheet is a grid of 4x4 blocks */
 const int Q=4,GW=SZ/Q;typedef vector<vector<unsigned long long>>Mask;vector<int>o(H.size());for(size_t i=0;i<o.size();i++)o[i]=i;sort(o.begin(),o.end(),[&](int a,int b){return max(H[a].h,H[a].w)*H[a].k>max(H[b].h,H[b].w)*H[b].k;});
 auto mask=[&](Ch&c,float s,int&mw,int&mh){const float P_=2.2f;mw=(int)((c.w*c.k*s+2*P_)/Q)+1;mh=(int)((c.h*c.k*s+2*P_)/Q)+1;vector<vector<char>>m(mh,vector<char>(mw,0));for(size_t i=0;i<c.f.size();i++){float u[3],w[3];for(int k=0;k<3;k++){u[k]=c.u[i*3+k]*c.k*s+P_;w[k]=c.v[i*3+k]*c.k*s+P_;}int xa=(min({u[0],u[1],u[2]})-P_)/Q,xb=(max({u[0],u[1],u[2]})+P_)/Q,ya=(min({w[0],w[1],w[2]})-P_)/Q,yb=(max({w[0],w[1],w[2]})+P_)/Q;float ar=(u[1]-u[0])*(w[2]-w[0])-(w[1]-w[0])*(u[2]-u[0]);int sg=ar<0?-1:1;
   for(int y=max(0,ya);y<=min(yb,mh-1);y++)for(int x=max(0,xa);x<=min(xb,mw-1);x++){float cx=(x+.5f)*Q,cy=(y+.5f)*Q;bool in=true;for(int k=0;k<3&&in;k++){int j=(k+1)%3;float ex=u[j]-u[k],ey=w[j]-w[k],l=sqrtf(ex*ex+ey*ey)+1e-9f,d=sg*(ex*(cy-w[k])-ey*(cx-u[k]))/l;float re=(fabsf(ex)+fabsf(ey))/l*Q*.5f+P_;if(d<-re)in=false;}if(in)m[y][x]=1;}}return m;};
 auto pack=[&](float s){vector<vector<unsigned long long>>g(GW,vector<unsigned long long>(GW/64+2,0));for(int i:o){Ch&c=H[i];int mw,mh;auto m=mask(c,s,mw,mh);if(mw>GW||mh>GW)return false;bool ok=false;
   vector<vector<unsigned long long>>b(mh,vector<unsigned long long>(mw/64+1,0));for(int y=0;y<mh;y++)for(int x=0;x<mw;x++)if(m[y][x])b[y][x>>6]|=1ull<<(x&63);vector<int>od(mh);for(int y=0;y<mh;y++)od[y]=y;
   for(int y0=0;y0+mh<=GW&&!ok;y0++)for(int x0=0;x0+mw<=GW;x0++){int sh=x0&63,wd=x0>>6;bool hit=false;for(int y=0;y<mh&&!hit;y++){const auto&r=g[y0+y];for(size_t k=0;k<b[y].size();k++){unsigned long long v=b[y][k];if(!v)continue;if((r[wd+k]&(v<<sh))||(sh&&(r[wd+k+1]&(v>>(64-sh))))){hit=true;break;}}}if(hit)continue;for(int y=0;y<mh;y++)for(size_t k=0;k<b[y].size();k++){unsigned long long v=b[y][k];g[y0+y][wd+k]|=v<<sh;if(sh)g[y0+y][wd+k+1]|=v>>(64-sh);}c.x=x0*Q+2.2f;c.y=y0*Q+2.2f;ok=true;break;}if(!ok)return false;}return true;};
 float hi=SZ/sqrt(area)*1.9f,lo=hi*.45f;for(int k=0;k<8;k++){float m=(lo+hi)/2;if(pack(m))lo=m;else hi=m;}pack(lo);fprintf(stderr,"%zu patches, %.0f cells to a metre, boxes fill %.0f%%\n",H.size(),lo,area*lo*lo/SZ/SZ*100);
 vector<float>U(nf*6);for(auto&c:H)for(size_t i=0;i<c.f.size();i++)for(int k=0;k<3;k++){U[c.f[i]*6+k*2]=(c.x+c.u[i*3+k]*c.k*lo);U[c.f[i]*6+k*2+1]=(c.y+c.v[i*3+k]*c.k*lo);}
 string out=av[2];f=fopen((out+".uv").c_str(),"wb");for(int i=0;i<nf;i++){fwrite(&C[i],4,1,f);float u[6];for(int k=0;k<6;k++)u[k]=U[i*6+k]/SZ;fwrite(u,4,6,f);}fclose(f);
 /* the sheet, cell by cell */
 int R=SZ*2;struct Sub{float p[3],n[3];int lab,cell;};vector<int>own(R*(long)R,-1);long hit=0;
 for(int i=0;i<nf;i++){float u[3],w[3];for(int k=0;k<3;k++){u[k]=U[i*6+k*2]*2;w[k]=U[i*6+k*2+1]*2;}float ar=(u[1]-u[0])*(w[2]-w[0])-(w[1]-w[0])*(u[2]-u[0]);if(fabsf(ar)<1e-9f)continue;int xa=max(0.f,min({u[0],u[1],u[2]})-1),xb=min(R-1.f,max({u[0],u[1],u[2]})+1),ya=max(0.f,min({w[0],w[1],w[2]})-1),yb=min(R-1.f,max({w[0],w[1],w[2]})+1);for(int y=ya;y<=yb;y++)for(int x=xa;x<=xb;x++){float a=((u[1]-x-.5f)*(w[2]-y-.5f)-(w[1]-y-.5f)*(u[2]-x-.5f))/ar,b=((u[2]-x-.5f)*(w[0]-y-.5f)-(w[2]-y-.5f)*(u[0]-x-.5f))/ar;if(a<-1e-4f||b<-1e-4f||a+b>1.0001f)continue;own[y*(long)R+x]=i;hit++;}}
 vector<int>cell(SZ*(long)SZ,-1);vector<float>acc;FILE*fs=fopen((out+".sub").c_str(),"wb"),*fp=fopen((out+".pts").c_str(),"wb");int nc=0;
 auto at=[&](int i,float x,float y,float*p,float*n){float u[3],w[3];for(int k=0;k<3;k++){u[k]=U[i*6+k*2]*2;w[k]=U[i*6+k*2+1]*2;}float ar=(u[1]-u[0])*(w[2]-w[0])-(w[1]-w[0])*(u[2]-u[0]);float a=((u[1]-x)*(w[2]-y)-(w[1]-y)*(u[2]-x))/ar,b=((u[2]-x)*(w[0]-y)-(w[2]-y)*(u[0]-x))/ar,c=1-a-b;for(int k=0;k<3;k++){p[k]=P[I[i*3]].p[k]*a+P[I[i*3+1]].p[k]*b+P[I[i*3+2]].p[k]*c;n[k]=P[I[i*3]].n[k]*a+P[I[i*3+1]].n[k]*b+P[I[i*3+2]].n[k]*c;}v3 q=N({n[0],n[1],n[2]});n[0]=q.x;n[1]=q.y;n[2]=q.z;};
 for(int y=0;y<SZ;y++)for(int x=0;x<SZ;x++){float p[3]={0},n[3]={0};int k=0,lab=0;for(int j=0;j<4;j++){int X_=x*2+(j&1),Y_=y*2+(j>>1),i=own[Y_*(long)R+X_];if(i<0)continue;float a[3],b[3];at(i,X_+.5f,Y_+.5f,a,b);for(int q=0;q<3;q++){p[q]+=a[q];n[q]+=b[q];}k++;lab=LB[i];Sub s={{a[0],a[1],a[2]},{b[0],b[1],b[2]},lab,nc};int at_=Y_*R+X_;fwrite(&at_,4,1,fs);fwrite(&s,sizeof s,1,fs);}if(!k)continue;for(int q=0;q<3;q++)p[q]/=k;v3 m=N({n[0],n[1],n[2]});float r[6]={p[0],p[1],p[2],m.x,m.y,m.z};fwrite(r,4,6,fp);fwrite(&lab,4,1,fp);cell[y*(long)SZ+x]=nc++;}
 fclose(fs);fclose(fp);f=fopen((out+".cell").c_str(),"wb");fwrite(cell.data(),4,cell.size(),f);fclose(f);fprintf(stderr,"%d cells, sheet used %.0f%%\n",nc,100.*nc/SZ/SZ);}
