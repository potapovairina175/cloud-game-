/* ---------- the field of the siege ----------
   A night of rain before a burning city. South-west, behind the field, the city: its light comes low over the mud, so whoever stands between it and the god is a black shape.
   North-east the camp of those who came to take it. One tower fell in the middle of the way and lies there: the giant breaks himself on it. Two banks of earth and an engine split the crowd; the heart is empty */
const CITY_=3.77,SG_=[.40,1.42,2.46,3.44,4.30,5.40],SIEGEG=[[0,0,CR_],...SG_.map(a=>[Math.sin(a)*23,Math.cos(a)*23,2.5,Math.sin(a)*32.5,Math.cos(a)*32.5])];
const siegeLeap=el=>el?rnd(4.9,2.9):rnd(1.9,-.9);
const BOLT={t:9,a:0,n:12,k:1,th:0};
/* how bright the sky is now: two soft beats, never a hard flash */
function boltL(){const t=BOLT.t;return t>1.1?0:BOLT.k*(.75*Math.exp(-t*11)*Math.min(1,t*26)+(t>.17?Math.exp(-(t-.17)*4.6)*Math.min(1,(t-.17)*18):0))}
function stormTick(dt){BOLT.t+=dt;if((BOLT.n-=dt)<=0){BOLT.n=rnd(25,14);BOLT.t=0;BOLT.k=rnd(1,.65);BOLT.a=rnd(TAU);BOLT.th=rnd(2.4,.9)}if(BOLT.th>0&&(BOLT.th-=dt)<=0)thunder_()}
let thuB=null;function thunder_(){if(!ac||ac.state!=='running'||!mst||!(OPT.snd>0))return;if(!thuB){const R=12000,L=R*5,o=new Float32Array(L);let a=0,b=0,g=0;for(let i=0;i<L;i++){const t=i/R;if(Math.random()<.0009*Math.exp(-t*.5))g=1;g*=.9994;a+=((Math.random()*2-1)-a)*.035;b+=(a-b)*.05;o[i]=(b*3.4+a*.5*Math.exp(-t*2.4))*Math.min(1,t*9)*Math.exp(-t*.85)*(.35+.9*g)*Math.min(1,(5-t)*2)}thuB=ac.createBuffer(1,L,R);thuB.copyToChannel(o,0)}
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=thuB;s.playbackRate.value=rnd(1.15,.8);g.gain.value=.8*BOLT.k;s.connect(g).connect(mst);s.start()}
/* the ground: flat where one fights, a thrown-up bank round it with gaps, then the torn field */
function mud_(a,r){const x=Math.sin(a)*r,z=Math.cos(a)*r;let o=99;for(const g of SG_)o=Math.min(o,ang_(a,g)*r);const c=ss(2.4,4.6,o),n=nz2(x*.33+4,z*.33+9),d=r-28.3;
 return c*1.9*Math.exp(-d*d*.20)*(.55+.9*n)*ss(25,26.6,r)+ss(29,36,r)*((nz2(x*.12+31,z*.12)-.45)*2.2+(nz2(x*.5,z*.5)-.5)*.5)-ss(33,64,r)*1.2}
function*siege_(T){const{ob,holes_,fires_,lamps,gates_,flush,cr,at,solid,heap,jag,tower,flame,husk,house,kit}=T,{hull,spot,T_,ob_,wheel,hedge,bag,barrel,shafts,pole}=kit;holes_.length=0;
 {const R=[0,9,18,23.5,25,26,26.9,27.7,28.5,29.4,30.4,32,34,37,41,47,55,66],N=156,P_=[];for(const r of R)for(let i=0;i<N;i++){const a=i/N*TAU;P_.push([Math.sin(a)*r,r<24?0:mud_(a,r),Math.cos(a)*r])}skinned(P_,N,R.length,1,(i,j,q)=>[q[0]*.33,q[2]*.33],19,.12)}flush();yield;
 /* a mound of clay with what was driven into it */
 const mound=(x,z,yw,L,w,h,col=1)=>{const nu=26,nv=9,P_=[],o=cr(0,99),c=Math.cos(yw),s=Math.sin(yw);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=i/nu*TAU,v=1-j/(nv-1),k=v*(.86+.32*nz2(Math.sin(a)*1.8+o,Math.cos(a)*1.8)),X=Math.sin(a)*k*L,Z=Math.cos(a)*k*w,y=h*Math.pow(1-v*v,.80)*(.62+.75*nz2(X*.62+o,Z*.62))+(nz2(X*2.6+o,Z*2.6)-.5)*.14*(1-v);P_.push([x+X*c+Z*s,y-.06,z-X*s+Z*c])}skinned(P_,nu,nv,1,(i,j,q)=>[q[0]*.33,q[2]*.33],19,.12,-1);
  if(col){const e=Math.max(.1,L-w*.75);hull(x-c*e,z+s*e,x+c*e,z-s*e,w*.80)}},
 /* an engine of planks as high as a wall. Q puts it upright or on its side; k how whole it is */
 siegeT=(Q,H,k)=>{const W=v=>2.15-.55*v/H;for(const u of[-1,1])for(const d of[-1,1])ob_(Q,[u*W(0),0,d*W(0)],[u*W(H),H-(sr()>k?cr(1,3.5):0),d*W(H)],[1,0,0],.32,.32,23);
  const n=Math.round(H/2.6);for(let l=0;l<=n;l++){const y=.5+l*(H-1)/n,w=W(y);if(l&&sr()>k+.25)continue;for(const e of[-1,1]){ob_(Q,[-w-.18,y,e*w],[w+.18,y+cr(-.12,.12),e*w],[0,1,0],.30,.15,23);ob_(Q,[e*w,y,-w-.18],[e*w,y+cr(-.12,.12),w+.18],[0,1,0],.30,.15,23)}if(l<n)for(const[p,q]of[[0,1],[1,0]])if(sr()<k)ob_(Q,[-w,y+.2,(p?1:-1)*w],[w,y+(H-1)/n-.2,(p?1:-1)*w],[0,1,0],.18,.10,23)}
  /* boards and wet hides nailed over the frame, many torn away */for(let f=0;f<4;f++)for(let l=0;l<n;l++)for(let i=0;i<7;i++){if(sr()>k*(f===1?.92:.78))continue;const y0=.5+l*(H-1)/n,y1=y0+(H-1)/n-cr(0,.5),w=W((y0+y1)/2)+.10,u=(-1+(i+.5)*2/7)*w,p=y=>f===0?[u,y,w]:f===1?[w,y,u]:f===2?[u,y,-w]:[-w,y,u];ob_(Q,p(y0),p(y1),f&1?[0,0,1]:[1,0,0],w*2/7*.93,.07,(l*7+i*3+f)%11===4?30:23)}};
 /* what lies on the field. The fallen tower: head to the heart of the arena's edge, half sunk */
 {const x0=-13.6,z0=4.2,yw=.16,H=11.5,F=at(x0,z0,yw),Q=(u,y,d)=>F(-d*.96+.2,u*.94+1.35-y*.035,y-H/2);siegeT(Q,H,.80);
  const p=F(0,0,-H/2+1.4),q=F(0,0,H/2-1.4);hull(p[0],p[2],q[0],q[2],2.05);for(let i=0;i<9;i++){const y=cr(-H/2,H/2),e=i%2?1:-1,a=F(e*cr(2.4,3.4),.05,y),b=F(e*cr(2.3,3.6),.08,y+cr(1,2.4));obox_(kit,a,b,.30,.07)}
  {const w=nrm(sub(F(0,0,1),F(0,0,0)));wheel(F(-1.9,1.9,-H/2-.3),w,.95);wheel(F(1.9,.55,-H/2-.25),w,.95);const v=F(3.6,.12,-H/2+1);wheel(v,nrm([.1,1,.14]),.92)}mound(...(q=>[q[0],q[2]])(F(2.1,0,1)),yw+Math.PI/2,4.6,.95,.55,0);mound(...(q=>[q[0],q[2]])(F(-2.2,0,-1)),yw+Math.PI/2,4.2,.9,.5,0)}flush();yield;
 /* the engine that threw stones, its arm broken */
 {const a=1.86,F=spot(a,18.6,.5);for(const e of[-1,1]){ob_(F,[e*1.15,.30,-2.6],[e*1.15,.34,2.6],[1,0,0],.34,.36,23);ob_(F,[e*1.15,.4,-1.5],[e*.95,3.5,.05],[1,0,0],.26,.26,23);ob_(F,[e*1.15,.4,1.6],[e*.95,e>0?3.5:2.3,.1],[1,0,0],.26,.26,23);wheel(F(e*1.55,.55,-1.7),nrm(sub(F(1,0,0),F(0,0,0))),.66);if(e<0)wheel(F(e*1.55,.55,1.7),nrm(sub(F(1,0,0),F(0,0,0))),.66)}for(const d of[-2.3,-.4,2.2])ob_(F,[-1.3,.46,d],[1.3,.46,d],[0,0,1],.26,.24,23);ob_(F,[-1.25,3.45,.05],[1.25,3.55,.05],[0,0,1],.24,.24,23);ob_(F,[.1,3.3,.2],[-.25,4.7,-1.5],[1,0,0],.26,.26,23);ob_(F,[-.3,.2,2.9],[.9,.16,6.0],[1,0,0],.26,.24,23);T_(F,[[-.3,4.6,-1.4],[-.5,3.2,-1.7],[-.35,1.9,-1.55]],[.03,.03,.02],4,30);
  for(const[u,d,r]of[[2.4,-1.4,.42],[2.9,-.7,.36],[2.5,-.2,.40],[2.7,-.9,.38]]){const p=F(u,d===-.9?.85:r*.7,d);blob(p[0],p[1],p[2],r,r*.92,r,28,8,6,.3)}const p=F(0,0,-1.6),q=F(0,0,1.6);hull(p[0],p[2],q[0],q[2],1.25)}
 /* two banks of earth with stakes in them */
 for(const[a,R,y]of[[2.95,14.6,.12],[.04,15.0,-.10]]){const x=Math.sin(a)*R,z=Math.cos(a)*R,yw=a+y;mound(x,z,yw,3.7,1.35,1.15);const F=at(x,z,yw);for(let i=0;i<9;i++){if(sr()<.14)continue;const u=(i-4)*.72,e=Math.cos(a)<0?1:-1;T_(F,[[u,.55,-.05],[u+cr(-.1,.1),1.35,.75*(i%2?1:-1)],[u+cr(-.12,.12),1.75,1.16*(i%2?1:-1)]],[.075,.065,.005],5,23)}for(let i=0;i<4;i++){const p=F(cr(-3,3),0,cr(1.3,1.7)*(i%2?1:-1));kit.bag(at(p[0],p[2],0),cr(0,3),0,.10,0)}}flush();yield;
 /* round the edge: stakes, wicker, carts, spears, colours heavy with water */
 for(const[a,y,L]of[[.06,.15,3.2],[.86,-.2,3.4],[1.98,.2,3.0],[2.86,-.15,3.2],[3.86,.1,3.4],[4.74,.2,3.0],[5.02,-.2,2.6],[5.92,.1,3.2]])hedge(a,25.4,y,L);
 {const F=spot(3.06,24.1,.6);for(let i=0;i<4;i++)ob_(F,[-1.7,.62+.05*i,-.6+i*.4],[1.8-cr(0,.4),.40+.05*i,-.6+i*.4],[0,.1,1],.38,.08,23);for(const e of[-1,1])ob_(F,[-1.7,.95,e*.84],[1.7-cr(0,.6),.72,e*.84],[0,1,0],.46,.07,23);const x_=nrm(sub(F(0,.05,1),F(0,0,0)));wheel(F(-.9,.55,1.05),x_,.72);wheel(F(1.1,.34,-1.05),x_,.72);const p=F(-1.3,0,.1),q=F(1.3,0,.1);hull(p[0],p[2],q[0],q[2],1.0)}
 for(const[a,R]of[[.95,24.6],[1.06,24.9],[4.86,24.7],[5.74,24.8],[5.82,24.5]]){const x=Math.sin(a)*R,z=Math.cos(a)*R;/* baskets of earth */prism(x,z,0,1.25,.52,.58,10,30,a);prism(x,z,1.25,1.42,.52,.30,10,13);solid(x,z,.6)}
 for(const[a,R,l,h]of[[.24,24.3,26,4.6],[.56,24.5,26,4.2],[1.28,24.3,26,4.7],[2.30,24.4,31,4.3],[3.30,24.2,31,4.7],[3.60,24.5,31,4.0],[4.46,24.4,31,4.5],[5.24,24.4,26,4.1]])pole(Math.sin(a)*R,Math.cos(a)*R,a+Math.PI+cr(-.3,.3),l,h);
 for(let i=0;i<13;i++){const a=.2+i*TAU/13+cr(-.1,.1),R=cr(22.4,24.6),x=Math.sin(a)*R,z=Math.cos(a)*R;if(SG_.some(g=>ang_(a,g)<.11)||T.cols_.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.6))continue;const t=cr(0,TAU),l=cr(.3,1.1);tube([[x,-.1,z],[x+Math.sin(t)*l,2.0,z+Math.cos(t)*l]],[.028,.024],5,23);prism(x+Math.sin(t)*l*1.07,z+Math.cos(t)*l*1.07,1.98,2.32,.045,.004,4,5);shafts(x+cr(-1.5,1.5),z+cr(-1.5,1.5),1.7,4)}
 for(const[x,z]of[[-9,9],[7,-13],[13,3],[-5,-17],[4,15]])shafts(x,z,1.9,5);flush();yield;
 /* beyond the bank: two towers still stand, one of them burns; tents of the camp; trees the engines were cut from */
 {const u=(a,R,y,H,k)=>{const F=spot(a,R,y);siegeT((p,q,d)=>F(p*1.15,q+mud_(a,R)-.3,d*1.15),H,k);return F};u(.02,36.5,.2,16,.86);const F=u(2.02,37.5,-.25,15,.62);for(const[p,y,d,s]of[[-.8,14.2,.3,2.6],[1,12.6,-.5,2.0],[.2,9.4,1.2,1.7]]){const q=F(p,y,d);fires_.push([q[0],q[1],q[2],s])}const m=F(0,4,6);lamps.push([m[0],m[1],m[2],3.4,1.3,.34,17])}flush();yield;
 for(const[a,R,s]of[[.78,34,1],[1.02,38,1.2],[1.32,36.5,.9],[.60,41,1.3],[5.66,37,1]]){const x=Math.sin(a)*R,z=Math.cos(a)*R,y=mud_(a,R)-.2,n=9;for(let i=0;i<n;i++){const t0=i/n*TAU,t1=(i+1)/n*TAU,g=(t,r,h)=>[x+Math.sin(t)*r*s,y+h*s,z+Math.cos(t)*r*s],N=[Math.sin((t0+t1)/2),.4,Math.cos((t0+t1)/2)];quad(g(t0,2.7,0),g(t1,2.7,0),g(t1,2.4,1.6),g(t0,2.4,1.6),N,[[i,0],[i+1,0],[i+1,1],[i,1]],30);quad(g(t0,2.55,1.6),g(t1,2.55,1.6),g(t1,.05,3.9),g(t0,.05,3.9),N,[[i,0],[i+1,0],[i+.6,1.6],[i+.4,1.6]],30)}tube([[x,y+3.5*s,z],[x,y+4.6*s,z]],[.06,.03],4,23)}
 const dead=(x,y,z,h)=>{const go=(p,d,r,l,k)=>{const q=[p[0]+d[0]*l,p[1]+d[1]*l,p[2]+d[2]*l],m=[(p[0]+q[0])/2+cr(-.12,.12)*l,(p[1]+q[1])/2,(p[2]+q[2])/2+cr(-.12,.12)*l];tube([p,m,q],[r,r*.8,r*.55],k>1?6:4,14);if(k)for(let i=0;i<(k>1?3:2);i++)go(i?m:q,nrm([d[0]+cr(-.9,.9),d[1]*.7+cr(-.1,.5),d[2]+cr(-.9,.9)]),r*.55,l*cr(.5,.75),k-1)};go([x,y,z],nrm([cr(-.12,.12),1,cr(-.12,.12)]),h*.045,h*.45,3)};
 for(const[a,R,h]of[[2.72,33.5,8],[4.92,34,9],[5.10,38,7],[1.62,34.5,7.5],[2.86,39,10],[4.62,37,7]])dead(Math.sin(a)*R,mud_(a,R)-.3,Math.cos(a)*R,h);flush();yield;
 SG_.forEach((a,i)=>{const el=a>2.4&&a<4.4;for(const o of[-.7,.7])gates_.push({a,x:Math.sin(a)*31+Math.cos(a)*o,z:Math.cos(a)*31-Math.sin(a)*o,...(el?{el:1}:{})})});
 /* far away: the field, the walls of the city and the fire behind them */
 const G0=G.splice(0);{const N=220,M=16,P_=[],hF=(a,r)=>{const x=Math.sin(a)*r,z=Math.cos(a)*r,w=Math.exp(-(angd(CITY_,a)**2)/.5);return -1.5+(nz2(x*.03+3,z*.03+1)-.35)*mix(9,2,w)*ss(45,80,r)+ss(70,146,r)*mix(20*ridge_(x*.012+3,z*.012,4),8,w)};
   for(let j=0;j<M;j++){const r=46*Math.pow(147/46,j/(M-1));for(let i=0;i<N;i++){const a=i/N*TAU;P_.push([Math.sin(a)*r,hF(a,r),Math.cos(a)*r])}}skinned(P_,N,M,1,(i,j,q)=>[q[0]*.15,q[2]*.15],13,.1);yield;
   const wallC=(a0,a1,R,y,h,n)=>{for(let i=0;i<n;i++){const a=mix(a0,a1,(i+.5)/n),x=Math.sin(a)*R,z=Math.cos(a)*R,w=(a1-a0)*R/n/2+.05,br=sr()<.10?cr(.35,.7):1;box(x,y+h*br/2-3,z,w,h*br/2+3,1.3,a,25);if(br===1&&i%2)box(x,y+h+.5,z,w*.9,.6,1.3,a,25)}};
   const C=CITY_;wallC(C-.74,C+.74,97,3,10,120);for(let i=0;i<13;i++){const a=C+(i-6)*.118,R=97,x=Math.sin(a)*R,z=Math.cos(a)*R,h=cr(15,20),br=sr()<.4;prism(x,z,-3,h*(br?.75:1),2.7,2.4,9,25,.3);if(br)jag(x,z,2.4,h*.75,4,9);else{prism(x,z,h,h+1,2.5,3.1,9,2,.3);if(sr()<.6)prism(x,z,h+1,h+9,2.9,.05,9,27,.3)}}yield;
   for(const[R,y,n]of[[106,5,24],[113,9,22],[121,14,20],[129,19,18]]){for(let i=0;i<n;i++){const a=C+((i+.5+cr(-.3,.3))/n-.5)*(1.42-(R-106)*.012),g0=G.length,x=Math.sin(a)*R,z=Math.cos(a)*R,w=cr(5,8);if(sr()<.55)husk(x,z,a+Math.PI,w,6,1+(sr()*2|0));else{fires_.length;const f0=fires_.length,l0=lamps.length;house(x,z,a+Math.PI,w,6,1+(sr()*2|0),0);fires_.length=f0;lamps.length=l0}for(let q=g0+1;q<G.length;q+=9)G[q]+=y}yield}
   /* the great church and the castle of the city over it */
   {const a=C+.16,R=126,F=at(Math.sin(a)*R,Math.cos(a)*R,a+Math.PI),b=(u,h0,h1,d,hx,hz)=>{const p=F(u,0,d);box(p[0],(h0+h1)/2,p[2],hx,(h1-h0)/2,hz,a+Math.PI,25)};for(let i=0;i<7;i++)b((i-3)*2.6,8,34-Math.abs(i-3)*3.2,0,1.32,5);for(const s of[-1,1]){const p=F(s*11,0,1),h=s<0?52:38;prism(p[0],p[2],8,h,2.9,2.4,8,25,.3);if(s<0)prism(p[0],p[2],h,h+15,2.7,.05,8,27,.3);else jag(p[0],p[2],2.5,h,6,8)}}
   {const a=C-.30;for(const[o,h,r]of[[0,46,4.2],[-.055,34,3],[.06,38,3.2],[.10,28,2.6]]){const R=132,x=Math.sin(a+o)*R,z=Math.cos(a+o)*R;prism(x,z,6,h,r*1.1,r,10,25,.3);prism(x,z,h,h+1.4,r,r*1.25,10,2,.3);if(o<=0)prism(x,z,h+1.4,h+1.4+r*3,r*1.1,.05,10,27,.3);else jag(x,z,r,h+1.4,4,9)}}yield;
   for(const[a,R,h]of[[.95,66,17],[5.75,72,18],[2.55,70,16]]){const F=at(Math.sin(a)*R,Math.cos(a)*R,a);siegeT((p,q,d)=>F(p*1.3,q+hF(a,R)-.5,d*1.3),h,.85)}
   for(let i=0;i<26;i++){const a=cr(4.7,8.9),R=cr(54,84);dead(Math.sin(a)*R,hF(a,R)-.4,Math.cos(a)*R,cr(7,12));if(i%6===5)yield}}
 const F=new Float32Array(G);for(let i=8;i<F.length;i+=9)F[i]=CMAP[F[i]];G.length=0;G.push(...G0);yield;return F}
const obox_=(kit,a,b,w,h)=>kit.obox(a,b,[1,0,.2],w,h,23);
/* ---------- the floor before the fight: r light and dark, g how wet, b straw and boards trodden in, a glow ---------- */
let pPaveM=null;const paverM=()=>pPaveM||(pPaveM=prog(`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,LIB+`in vec2 v;uniform vec3 uCo[60];uniform vec4 uLa[10];out vec4 o;
float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
void main(){vec2 q=(v-.5)*${FE}.;float n1=vn(q*.17+14.),n2=vn(q*.8+9.),n3=vn(q*3.7),r=length(q);float c=.66+.40*n1+.16*n2;
 /* water stands where the ground is low */float g=smoothstep(.47,.66,vn(q*.22+61.)*.60+vn(q*.63+17.)*.40);
 /* and in the ruts of the engines that were dragged from the camp to the walls */vec2 d=vec2(${Math.sin(CITY_).toFixed(4)},${Math.cos(CITY_).toFixed(4)}),e=vec2(-d.y,d.x);
 for(int i=0;i<3;i++){float f=float(i),x=dot(q,e)+(f-1.)*6.5+1.3*sin(dot(q,d)*.13+f*2.);float k=smoothstep(.34,.10,abs(abs(x)-1.05));c*=1.-.30*k;g=max(g,k*smoothstep(.36,.60,vn(q*.35+f*9.))*.95);}
 for(int i=0;i<60;i++){if(uCo[i].z<=0.)continue;float d=distance(q,uCo[i].xy)-uCo[i].z*.85;if(d<2.4)c*=1.-.46*exp(-max(d,0.)*1.6);}
 float la=0.;for(int i=0;i<10;i++){if(uLa[i].z<=0.)continue;float d=distance(q,uLa[i].xy);la+=uLa[i].w*pow(max(1.-d/uLa[i].z,0.),2.);}
 o=vec4(clamp(c/1.25,0.,1.),clamp(g+(n3-.5)*.10,0.,1.),smoothstep(.60,.74,vn(q*.4+81.)*.7+n3*.3),clamp(la,0.,1.));}`));
const CMUD=`uniform sampler2D uTr;void main(){vec2 w=p.xz;vec3 n0=normalize(n),N,c;float wet=0.,deep=0.,ds=distance(p,uEye);
 vec4 fm=max(abs(w.x),abs(w.y))<35.5?texture(uFm,w/${FE}.+.5):vec4(.62,vn(w*.2),0.,0.);
 vec3 a=vec3(w*.30,3.),b=vec3(mat2(.80,.60,-.60,.80)*w*.17+.3,3.);vec3 s=texture(uTex,a).rgb*1.3333,g_=texture(uTex,b).rgb*1.3333;vec2 ns=(texture(uNm,a).xy-.5)*4.,ng=(texture(uNm,b).xy-.5)*4.;
 float t=0.;vec2 rl=vec2(0);if(max(abs(w.x),abs(w.y))<27.9){vec2 u=w/${TRW}.+.5;t=texture(uTr,u).r;float nr=smoothstep(17.,8.,ds);if(nr>0.){const float e=1.2/1536.;rl=vec2(texture(uTr,u+vec2(e,0)).r-t,texture(uTr,u+vec2(0,e)).r-t)*nr;}}
 float n3=vn(w*2.3);c=mix(s,g_,.45)*vec3(.98,.94,.90)*fm.r*1.25*(1.-.38*t);c=mix(c,vec3(.110,.092,.055)*(.5+n3),fm.b*.42);
 /* the puddles: old water, and what gathers in the footprints */float low=dot(ns+ng,vec2(.5)),pud=smoothstep(.52,.74,fm.g+(.5-dot(s,vec3(3.2)))*.62+t*.34+(n3-.5)*.30+(vn(w*6.1)-.5)*.24)*smoothstep(.95,.99,n0.y);
 vec2 nm=(ns*.8+ng*.6)+rl*6.;N=normalize(n0+vec3(nm.x,0.,nm.y)*.95);c*=1.-min(.40,length(rl)*1.2);
 /* rings of the drops */vec2 rp=vec2(0);if(pud>.05&&ds<18.){for(int i=0;i<2;i++){vec2 q=w*(1.7+.6*float(i))+float(i)*3.7,j=floor(q),f=q-j-.5;float h=h2(j+float(i)*17.),k=fract(uT*(.9+.5*h)+h*7.);f-=.5*(vec2(h2(j+3.),h2(j+9.))-.5);float l=length(f),z=l-k*.42;rp+=f/max(l,.02)*sin(z*46.)*smoothstep(.07,.0,abs(z))*(1.-k)*.34;}rp*=smoothstep(18.,8.,ds);}
 N=normalize(mix(N,vec3(rp.x,1.,rp.y),pud*.95));c*=1.-.52*pud;c+=vec3(.95,.42,.13)*fm.a*fm.a*uFl*c*4.;
 if(uSk.z<.999){float d=distance(w,uSk.xy);if(d<uSk.w*1.5+.6){float rr=uSk.z*uSk.w*1.45;float v_=abs(vn(w*1.7+vn(w*7.)*.22)-.5),h_=max(fwidth(v_),.003);c*=1.-.72*min(1.,(1.-uSk.z)*1.6)*smoothstep(.014+h_,.003,v_)*smoothstep(uSk.w,uSk.w*.25,d)*step(d,rr);}}
 if(p.y<.02)wet=gore(uBl,w,c,N,deep);
 c=mix(c,vec3(.150,.006,.005)*(.5+.6*n3),wet*.72*(1.-.55*deep));c*=lit(N)*1.95;vec3 V=normalize(uEye-p);float fr=1.-max(dot(N,V),0.);
 {/* everything is wet: clay shines dully, water shows the sky, and the fire of the city lies on it in long strokes */vec3 R=reflect(-V,N);float gl=max(dot(normalize(vec3(R.x,max(R.y,0.)*.42+.10,R.z)),normalize(vec3(SUN.x,.12,SUN.z))),0.);float f2=fr*fr,w_=mix(.20*(1.-t*.4),1.,max(pud,wet*.7));
  c+=(uAm[1]*.62*f2*(.25+.75*f2)+vec3(1.,.44,.13)*pow(gl,mix(7.,26.,pud))*mix(.085,.36,pud)*(.35+.65*f2))*w_;c+=uAm[2]*pow(max(dot(N,normalize(SUN+V)),0.),40.)*.10*w_*gSh;if(wet>.05)c+=vec3(.16,.03,.02)*wet*f2*.4;}
 o=vec4(fin(fogc(c,p),.5),1);}`;
const MUDP=[null,null,null],muddy=i=>{if(!MUDP[i]){const s=[pCF,pCW,pCC][i].s;MUDP[i]=prog(s[0],DEF(s[1].replace('/*SNOWGROUND*/',()=>CMUD),i?['MUD']:['SNOW']))}};
/* ---------- the rain: thin slanting threads round the eye, and where they strike near him, a spark of water ---------- */
let pRain=null;const RNS=PHONE?380:560,RSP=PHONE?36:60;
function rainAir(){pRain=pRain||prog(`#version 300 es
precision highp float;uniform mat4 uVP;uniform vec3 uEye,uR,uU,uPp;uniform float uT,uLi;out vec3 q;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float i=float(gl_InstanceID);
 if(gl_InstanceID<${RSP}){float c=uT*(2.2+h(i)*1.2)+h(i+5.),j=floor(c),t=c-j;vec2 w=(vec2(h(i+j*1.7),h(i*1.3+j*2.3))-.5)*15.;vec3 p=vec3(uPp.x+w.x,.03+.09*t,uPp.z+w.y);if(length(p.xz)>25.5){gl_Position=vec4(9,9,9,1);return;}q=vec3(k,(1.-t)*.22);gl_Position=uVP*vec4(p+(uR*k.x*1.5+uU*k.y)*(.022+.05*t),1);return;}
 vec3 b=vec3(22.,12.,22.),v=vec3(2.6,-17.,1.5);vec3 o=vec3(h(i),h(i+.37),h(i+.71))*b+v*uT*(.9+.2*h(i+4.));vec3 p=mod(o-uEye+b*.5,b)-b*.5;float d=length(p);p+=uEye;if(p.y<0.||d<.9){gl_Position=vec4(9,9,9,1);return;}
 vec3 T=normalize(v),S=normalize(cross(T,p-uEye));q=vec3(k.x,k.y*.25,(.19+.14*h(i+2.)+uLi*.25)*smoothstep(.9,2.2,d)*smoothstep(12.,7.,d));gl_Position=uVP*vec4(p+S*k.x*max(.0045,d*.0011)+T*k.y*.26,1);}`,`#version 300 es
precision mediump float;in vec3 q;out vec4 o;void main(){float d=max(1.-dot(q.xy,q.xy),0.);o=vec4(.62,.68,.78,q.z*d);}`);
 const u=(gl.useProgram(pRain.p),pRain.u);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform3fv(u.uEye,eye);gl.uniform3fv(u.uR,rt);gl.uniform3fv(u.uU,up);gl.uniform3f(u.uPp,P.x,0,P.z);gl.uniform1f(u.uT,time%600);gl.uniform1f(u.uLi,boltL());
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.bindVertexArray(vQ.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,RSP+RNS);gl.depthMask(true);gl.disable(gl.BLEND)}
