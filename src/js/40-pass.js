/* ---------- the pass ----------
   The last outpost high in the mountains, on a grey winter day. North a gate and what is left of its wall, east the bare rock, west nothing: a drop and mist.
   The old road comes up from the south between them, and six stones older than any people stand along it: they stop arrows and the charge of the giant.
   As wide as the first arena; its middle is empty. The snow remembers the fight: every step, every fall, every drop of blood */
const PG_=[0,.86,3.05,5.30],PASSG=[[0,0,CR_],...PG_.map((a,i)=>[Math.sin(a)*23,Math.cos(a)*23,i?2.4:2.7,Math.sin(a)*32.5,Math.cos(a)*32.5])],
STONES_=[[-5.4,-14.2,5.6],[5.2,-12.6,6.3],[-8.8,-4.8,2.3],[9.0,-3.0,5.2],[-7.6,9.3,6.0],[7.2,11.0,4.7]];
/* where the light-footed jump down from: ledges of the rock and the broken wall; the others climb over the edge */
const passLeap=el=>{const r=Math.random();return el?r<.62?rnd(2.62,1.25):r<.8?rnd(.62,.42):rnd(5.88,5.56):rnd(4.75,3.62)};
const h2_=(i,j)=>{let h=(Math.imul(i,374761393)+Math.imul(j,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296},
nz2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);return mix(mix(h2_(i,j),h2_(i+1,j),a),mix(h2_(i,j+1),h2_(i+1,j+1),a),b)},
/* sharp crests and long slopes between them */
ridge_=(x,y,o)=>{let s=0,k=.5,w=1;for(let i=0;i<o;i++){let n=1-Math.abs(nz2(x,y)*2-1);n*=n;s+=n*k*w;w=cl(n*1.6,0,1);const t=x*.8-y*.6;y=(x*.6+y*.8)*2.03+7.1;x=t*2.03+3.7;k*=.5}return s};
/* a skin over a net of points: every point has its own normal, so the rock is not cut out of paper */
function skinned(P_,nu,nv,wrap,uv,l,sharp=0,out=1){const at=(i,j)=>P_[j*nu+(wrap?(i+nu)%nu:cl(i,0,nu-1))],N=[];
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=sub(at(i+1,j),at(i-1,j)),b=sub(at(i,Math.min(nv-1,j+1)),at(i,Math.max(0,j-1)));N.push(nrm(mul(crs(b,a),out)))}
 const put=(q,n,t)=>G.push(q[0],q[1],q[2],n[0],n[1],n[2],t[0],t[1],l);
 for(let j=0;j<nv-1;j++)for(let i=0;i<(wrap?nu:nu-1);i++){const k=(i+1)%nu,A=[j*nu+i,j*nu+k,(j+1)*nu+k,(j+1)*nu+i],Q=A.map(v=>P_[v]),U=[uv(i,j,Q[0]),uv(i+1,j,Q[1]),uv(i+1,j+1,Q[2]),uv(i,j+1,Q[3])];
  for(const T of(i+j)&1?[[0,1,2],[0,2,3]]:[[0,1,3],[1,2,3]]){let f=nrm(crs(sub(Q[T[1]],Q[T[0]]),sub(Q[T[2]],Q[T[0]])));if(dt3(f,N[A[T[0]]])<0)f=mul(f,-1);for(const v of T)put(Q[v],nrm(add(mul(N[A[v]],1-sharp),mul(f,sharp))),U[v])}}}
/* how high the ground lies: flat where one fights, banks of snow round it, a drop in the west, the road going down in the south */
const ang_=(a,b)=>Math.abs(angd(b,a)),west_=a=>{const w=a<0?a+TAU:a;return cl((w-3.36)/.16,0,1)*cl((5.10-w)/.14,0,1)},edgeW=a=>27.0+.9*(nz2(a*9,3)-.5)+.5*(nz2(a*31,9)-.5);
function lie_(a,r){a=((a%TAU)+TAU)%TAU;const W=west_(a),x=Math.sin(a)*r,z=Math.cos(a)*r,n=nz2(x*.21+40,z*.21+9),m=nz2(x*.7+4,z*.7+31);
 let o=9;for(const g of PG_)o=Math.min(o,ang_(a,g)*r);const c=ss(2.6,5.2,o),d=Math.max(0,r-25.4+(m-.5)*.9);
 let h=c*Math.min(2.3+.05*Math.max(0,r-32),.10*d*d+.12*d)*(.55+.9*n);
 if(ang_(a,PG_[2])*r<9)h-=(1-ss(3,9,ang_(a,PG_[2])*r))*Math.max(0,r-27.5)*.34;else if(r>33)h+=(r-33)*(.12+.34*nz2(x*.055+3,z*.055+6))+(ridge_(x*.05+1,z*.05+4,3)-.4)*Math.min(5,(r-33)*.25);
 if(W>0&&r>edgeW(a))h=mix(h,-(r-edgeW(a))*1.9-.4,W);return h}
function*pass_(T){const{ob,holes_,fires_,gates_,flush,cr,at,solid,heap,jag,tower,curtain,gate,flame,kit}=T,{hull,spot,T_,ob_,wheel,hedge,shafts,pole}=kit,U_g=(i,j,q)=>[q[0]*.33,q[2]*.33];
 /* the ground */
 {const R=[0,9,18,23.5,25.2,26.2,27.1,28,29,30.2,31.6,33.4,36,40,46,54,64],N=150,P_=[];for(const r of R)for(let i=0;i<N;i++){const a=i/N*TAU,h=r<24?0:lie_(a,r),W=west_(a),e=edgeW(a),drop=W>.5&&r>27,k=drop?e+(r-27.1)*.22:r;P_.push([Math.sin(a)*k,drop?-(r-27.1)*1.9+.05:W>.5?Math.min(h,.12):h,Math.cos(a)*k])}
  skinned(P_,N,R.length,1,U_g,19,.15);const q=170;quad([-q,-15,q],[q,-15,q],[q,-15,-q],[-q,-15,-q],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],13)}flush();yield;
 /* the rock: beds of stone that lean over the place, broken by clefts; snow lies on every ledge */
 const crag=(a0,a1,R0,top,seed_,nu,nv,ends=1)=>{const P_=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const u=i/(nu-1),a=mix(a0,a1,u),v=j/(nv-1),L=(a-a0)*R0,hh=top*(.62+.75*nz2(L*.085+seed_,1.5)+.30*(nz2(L*.33+seed_,8)-.5))*(ends?Math.min(1,.30+3.2*Math.min(u,1-u)):1),y=v*hh-1.6,b=y+L*.17,led=1.75*(Math.floor(b/3.1)+ss(.74,.99,(b/3.1)%1+(b<0?1:0))),cl_=Math.pow(1-Math.abs(nz2(L*.19+seed_,y*.05)*2-1),7);
   const r=R0+led*.62+y*.10+2.3*cl_+(nz2(L*.42+seed_,y*.34+3)-.5)*1.9+(nz2(L*1.3+9,y*1.05+seed_)-.5)*.75-.9*ss(.86,1,v)*0;const t=a+(nz2(L*.9,y*.8+50)-.5)*.018;P_.push([Math.sin(t)*r,y+(nz2(L*1.1+20,y*.9)-.5)*.5,Math.cos(t)*r])}
  /* its head goes back into the mist */for(let j=1;j<=2;j++)for(let i=0;i<nu;i++){const q=P_[(nv-1)*nu+i],k=1+j*.13;P_.push([q[0]*k,q[1]+j*.9*(nz2(i*.4,j*3+seed_)),q[2]*k])}
  skinned(P_,nu,nv+2,0,(i,j,q)=>[(i/(nu-1))*(a1-a0)*R0*.30,q[1]*.30],36,.45)};
 crag(1.10,2.82,29.3,17,3.3,62,19);flush();yield;crag(3.24,3.46,29.6,8,31,12,10);flush();yield;
 /* rocks at its foot, half under the snow */
 const drift=(x,z,rx,rz,h,yw=0)=>{const nu=18,nv=7,P_=[],o=cr(0,99),c=Math.cos(yw),s=Math.sin(yw);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=i/nu*TAU,v=1-j/(nv-1),k=v*(.85+.35*nz2(Math.sin(a)*1.4+o,Math.cos(a)*1.4)),X=Math.sin(a)*k*rx,Z=Math.cos(a)*k*rz;P_.push([x+X*c+Z*s,-.05+h*(1-v*v)*(1-v*v*.3),z-X*s+Z*c])}skinned(P_,nu,nv,1,(i,j,q)=>[q[0]*.33,q[2]*.33],35,.05,-1)};
 const rock=(x,z,r,h,s)=>{const nu=16,nv=9,P_=[],o=cr(0,99);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=i/nu*TAU,t=j/(nv-1)*Math.PI*.5,k=.62+.55*nz2(Math.sin(a)*1.6+o,Math.cos(a)*1.6+t*2+o)+.28*nz2(Math.sin(a)*4+o,Math.cos(a)*4+t*5+o);P_.push([x+Math.sin(a)*Math.cos(t)*r*k,-.15+Math.pow(Math.sin(t),.75)*h*(.8+.4*nz2(a+o,t*3)),z+Math.cos(a)*Math.cos(t)*r*k])}drift(x-Math.sin(Math.atan2(x,z))*r*.7,z-Math.cos(Math.atan2(x,z))*r*.7,r*1.3,r*.9,h*.28,Math.atan2(x,z));skinned(P_,nu,nv,1,(i,j,q)=>[(i/nu)*r*1.9,q[1]*.33+j*.1],36,.35,-1)};
 for(const[a,R,r,h]of[[1.22,26.4,1.1,1.3],[1.52,27.2,1.7,2.1],[1.60,25.5,.6,.6],[1.98,26.8,1.4,1.5],[2.32,27.0,1.8,2.4],[2.42,25.3,.7,.7],[2.70,26.6,1.2,1.4],[3.36,26.4,1.0,1.1],[3.46,25.6,.5,.5],[5.0,26.2,1.1,1.2],[4.9,25.4,.5,.4]])rock(Math.sin(a)*R,Math.cos(a)*R,r,h);flush();yield;
 /* the wall from side to side, and the great gate in the middle of it */
 {const Rw=29.4;for(const[a,b,k]of[[.374,.640,1],[1.060,1.200,1],[5.50,5.70,2],[5.70,5.909,1]])curtain(a,b,Rw,9,k);holes_.length=0;flush();yield;
  for(const a of[.86,5.30])for(const s of[-1,1]){const t=a+s*.115,p=[Math.sin(t)*29.6,Math.cos(t)*29.6];heap(p[0],p[1],1.7,1.5,11);const e=a+s*.15;for(let i=0;i<3;i++){const q=e+s*(i-.5)*.035,h=[1.2,2.7,4.4][i],F=at(Math.sin(q)*30.4,Math.cos(q)*30.4,q+Math.PI),c=F(0,0,cr(-.2,.2));box(c[0],h/2,c[2],.66,h/2,1.3,q+Math.PI,25)}}
  tower(Math.sin(5.06)*31.4,Math.cos(5.06)*31.4,2.6,15,-1);gate(0,1);flush();yield}
 /* torches by the gate: the only warm light up here */for(const s of[-1,1]){const x=s*3.35,z=26.35;tube([[x,2.15,z+.35],[x,2.5,z]],[.05,.05],5,5);prism(x,z,2.42,2.72,.07,.15,7,5);flame(x,2.76,z,.5,.8)}
 for(const[a,R]of[[0,31],[.86,31.2],[3.05,31.5],[5.30,31.2]])for(const el of[0,1])gates_.push({a,x:Math.sin(a)*R+el*.6,z:Math.cos(a)*R,...(el?{el:1}:{})});
 {const g=gates_.findIndex(g=>!g.a);if(g>0)gates_.unshift(gates_.splice(g,1)[0])}
 /* the stones along the road: whole slabs set on end by people nobody remembers, once carved with bands and signs, then eaten by a thousand winters */
 STONES_.forEach(([x,z,h],n)=>{const nu=28,low=h<3,nv=low?14:30,P_=[],o=n*13.7,ya=cr(-.35,.35)+(x>0?Math.PI/2:-Math.PI/2),lx=cr(-.045,.045),lz=cr(-.035,.035),c=Math.cos(ya),s=Math.sin(ya),wx=cr(.62,.78),wz=cr(.44,.54),sl=cr(-.5,.5);
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const t=i/nu*TAU,v=Math.min(1,j/(nv-2)),X=Math.sin(t),Z=Math.cos(t),k=1/Math.pow(Math.pow(Math.abs(X),4.5)+Math.pow(Math.abs(Z),4.5),1/4.5),last=j===nv-1,
    /* the head is slanting and broken, the foot is wide */top=h*(1+(low?.30:.085)*(X*sl+(nz2(X*1.6+o,Z*1.6)-.5)*(low?1.6:1.5))),y=v*top,
    q=y/h,foot=.20*Math.exp(-y*2.6),w=(1-.26*q+.05*Math.sin(q*5+o)+foot)*(1-(low?.10:.34)*Math.pow(v,16)),
    gr=low?0:.050*(Math.exp(-Math.pow((y-h*.30)*15,2))+Math.exp(-Math.pow((y-h*.345)*15,2))+Math.exp(-Math.pow((y-h*.72)*15,2))+Math.exp(-Math.pow((y-h*.765)*15,2))),
    /* a row of worn signs between the bands, on its broad sides */sg=!low&&Math.abs(X)<.62&&q>.37&&q<.70?.045*(Math.sin(y*7.3+o)*Math.sin(X*k*9+Math.floor(y*1.7+o)*1.9)>.18?1:0):0,
    er=(nz2(X*1.5+o,Z*1.5+y*.7)-.5)*.24+(nz2(X*3.6+o,Z*3.6+y*2.1)-.5)*.11+(nz2(X*9+o,Z*9+y*5)-.5)*.035,ch=.20*Math.pow(nz2(X*2.2+o*3,y*1.1+Z*2.2),6),
    r=last?.02:k*w+er-gr-sg-ch;
    P_.push([x+X*r*wx*1.25*c+Z*r*wz*1.35*s+lx*y,y-.05,z-X*r*wx*1.25*s+Z*r*wz*1.35*c+lz*y])}
  skinned(P_,nu,nv,1,(i,j,q)=>[i/nu*1.7,q[1]*.33],36,.30,-1);
  drift(x+.62,z+.42,1.25,1.75,.40,Math.atan2(.80,.55))
  if(low){/* its upper half lies beside it */const bx=x+2.0,bz=z-1.3,yw=.9,L=[],m=18,e=12;for(let j=0;j<e;j++)for(let i=0;i<m;i++){const t=i/m*TAU,v=j/(e-1),X=Math.sin(t),Z=Math.cos(t),k=1/Math.pow(Math.pow(Math.abs(X),4)+Math.pow(Math.abs(Z),4),.25),r=(j===0||j===e-1?.05:1)*(k*(.98-.22*v)+(nz2(X*1.6+v*3,Z*1.6+5)-.5)*.30),u=(v-.5)*3.0+(j===0||j===e-1?0:(nz2(X*2,Z*2+v)-.5)*.25);L.push([bx+Math.sin(yw)*u+Math.cos(yw)*X*r*.72,.36+.10*v+Z*r*.46,bz+Math.cos(yw)*u-Math.sin(yw)*X*r*.72])}
   skinned(L,m,e,1,(i,j)=>[i/m*1.5,j*.09],36,.30,1);drift(bx+.6,bz+.7,1.0,2.0,.30,.9);hull(bx-.62,bz-.50,bx+.62,bz+.50,.60)}
  solid(x,z,.92);ob.push([x,z,x,z,.92])});flush();yield;
 /* the drop is marked by what is left of a low wall */
 for(let i=0;i<26;i++){const a=3.52+i*.058;if(sr()<.44)continue;const R=edgeW(a)-.55,h=cr(.25,.75);box(Math.sin(a)*R,h/2-.05,Math.cos(a)*R,cr(.5,.75),h/2,cr(.25,.36),a+cr(-.12,.12),i%4?25:28)}
 for(const[a,b]of[[3.70,3.98],[4.36,4.66]]){const p=[a,b].map(q=>[Math.sin(q)*26.2,Math.cos(q)*26.2]);for(const q of p)tube([[q[0],-.2,q[1]],[q[0]+cr(-.16,.16),1.5,q[1]+cr(-.1,.1)]],[.085,.06],6,23);const L=[];for(let i=0;i<=7;i++){const t=i/7;L.push([mix(p[0][0],p[1][0],t),1.28-.62*Math.sin(t*Math.PI),mix(p[0][1],p[1][1],t)])}tube(L,L.map(()=>.028),4,30)}
 /* a wagon that never got to the gate, sunk to its axles; stakes at the holes; torn colours on their poles */
 {const a=2.76,F=spot(a,22.6,.35);for(let i=0;i<4;i++)ob_(F,[-1.9,.62+.05*i,-.62+i*.42],[2.0-cr(0,.4),.50+.05*i,-.62+i*.42],[0,.1,1],.40,.08);for(const e of[-1,1]){ob_(F,[-1.9,.95,e*.86],[1.9-cr(0,.6),.82,e*.86],[0,1,0],.50,.07);ob_(F,[-1.5,.5,e*.9],[-1.5,1.45,e*.95],[1,0,0],.11,.09);ob_(F,[1.1,.4,e*.9],[1.1,1.35,e*.95],[1,0,0],.11,.09)}
  const x_=nrm(sub(F(0,.05,1),F(0,0,0)));wheel(F(-1.1,.44,1.05),x_,.72);wheel(F(1.2,.36,-1.05),mul(x_,-1),.72);wheel(F(2.7,.16,.7),nrm([.16,1,.1]),.72);ob_(F,[2.0,.35,0],[4.0,.06,.3],[0,0,1],.12,.12);{const b=F(0,.0,0);blob(b[0]-.2,.55,b[2],1.2,.30,.7,35,12,6);drift(b[0]+.4,b[2]+1.2,2.3,1.2,.45,.35)}const p=F(-1.7,0,.2),q=F(1.7,0,.2);hull(p[0],p[2],q[0],q[2],1.05)}
 for(const[a,y,L]of[[.66,.2,3.0],[1.08,-.25,2.4],[5.52,.2,3.0],[5.10,-.2,2.2],[3.30,.25,2.6]])hedge(a,25.6,y,L);
 for(const[a,R,l,h]of[[.17,24.6,26,4.9],[-.17,24.6,26,4.4],[2.84,24.4,31,4.2],[3.27,24.2,26,4.5],[4.86,24.6,31,3.9],[1.16,24.6,26,3.8]])pole(Math.sin(a)*R,Math.cos(a)*R,a+Math.PI+cr(-.3,.3),l,h);
 for(const[x,z]of[[-15,14],[14,17],[17,-9],[-3,20],[4,-21]])shafts(x,z,1.7,4);flush();yield;
 /* far away: other mountains, and on their shoulders the towers of an older watch that nobody answers any more. All of it goes into one picture */
 const G0=G.splice(0);{const N=360,M=34,P_=[],hF=(a,r)=>{const x=Math.sin(a)*r,z=Math.cos(a)*r,w=Math.exp(-(((a<0?a+TAU:a)-4.24)**2)/.42),so=Math.exp(-(angd(3.02,a)**2)/.22),k=ss(44,120,r),b=ridge_(x*.0175+5.2,z*.0175+1.7,6),v=mix(8+k*30,-26+k*24,Math.max(w,so*.7));return v+b*mix(20+78*k,10+74*k,w)+(ridge_(x*.045+2,z*.045+8,3)-.5)*(4+9*k)-8};
   for(let j=0;j<M;j++){const r=50*Math.pow(146/50,j/(M-1));for(let i=0;i<N;i++){const a=i/N*TAU;P_.push([Math.sin(a)*r,hF(a,r),Math.cos(a)*r])}yield}
   skinned(P_,N,M,1,(i,j,q)=>[i/N*(N/60|0)*8,Math.hypot(q[0],q[2])*.10+q[1]*.10],36,.06);yield;
   const spike=(a,r,h,w,br)=>{const x=Math.sin(a)*r,z=Math.cos(a)*r,y=hF(a,r)-3;prism(x,z,y,y+h,w*1.12,w,8,25,.3);if(br)jag(x,z,w,y+h,h*.28,8);else{prism(x,z,y+h,y+h+.9,w,w*1.25,8,2,.3);prism(x,z,y+h+.9,y+h+w*3.4,w*1.15,.05,8,27,.3)}};
   for(const q of[[-.34,72,20,2.8,0],[3.52,92,16,2.8,1]])spike(...q);
   /* the bridge of the old road over the valley: high arches, the middle one has fallen */{const B=i=>{const a=3.56+i*.145;return[Math.sin(a)*112,Math.cos(a)*112,a]};for(let i=0;i<8;i++){const[x,z,a]=B(i);if(i!==4)box(x,-22,z,2.0,35,2.4,a,25);else box(x,-34,z,2.0,20,2.4,a,25);if(i===3||i===4||i===7)continue;const q=B(i+1),L=[],S_=[];for(let k=0;k<=8;k++){const t=k/8;L.push([mix(x,q[0],t),8-1+9.5*Math.sqrt(Math.max(0,1-(t*2-1)**2))-7,mix(z,q[1],t)])}tube(L,L.map(()=>1.5),6,25);box((x+q[0])/2,13.6,(z+q[1])/2,8.6,1.7,2.1,(a+q[2])/2,25);for(let k=0;k<4;k++){const t=(k+.5)/4;if(Math.abs(t-.5)>.2)box(mix(x,q[0],t),10.4,mix(z,q[1],t),2.0,2.4,1.8,(a+q[2])/2,25)}}}}
 const F=new Float32Array(G);for(let i=8;i<F.length;i+=9)F[i]=CMAP[F[i]];G.length=0;G.push(...G0);yield;return F}
/* ---------- the floor: r light and dark, g how much the road was trodden before the fight, b blue ice, a the glow of the torches ---------- */
let pPaveS=null;const paverS=()=>pPaveS||(pPaveS=prog(`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,LIB+`in vec2 v;uniform vec3 uCo[60];uniform vec4 uLa[10];out vec4 o;
float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
void main(){vec2 q=(v-.5)*${FE}.;float n1=vn(q*.16+4.),n2=vn(q*.8+9.),n3=vn(q*3.9),r=length(q);
 float c=.74+.34*n1+.10*n2;
 /* the old road, and the ways from the holes in the wall */vec2 b=q+vec2(1.6*(vn(q.yy*.11+2.)-.5),0);float tr=min(sg(b,vec2(0,33),vec2(.3,4)),sg(b,vec2(.3,4),vec2(3.0,-33)));float g=.62*smoothstep(3.6,.6,tr+(n2-.5)*2.4);
 g=max(g,.40*smoothstep(2.6,.4,min(sg(q,vec2(24.9,21.4),vec2(6,7)),sg(q,vec2(-27.4,18.3),vec2(-7,4)))+(n2-.5)*2.));g*=.45+.9*vn(q*.55+20.);g+=(n3-.5)*.12*step(.05,g);
 {/* ruts of carts */float x=abs(abs(b.x-.1*q.y*step(q.y,4.)*-.08)-.72);g+=.22*smoothstep(.16,.04,x)*smoothstep(.35,.6,vn(q*.3+2.));}
 for(int i=0;i<60;i++){if(uCo[i].z<=0.)continue;float d=distance(q,uCo[i].xy)-uCo[i].z*.85;if(d<2.4)c*=1.-.40*exp(-max(d,0.)*1.7);}
 float ic=smoothstep(.62,.74,vn(q*.17+51.)*.7+n2*.3)*smoothstep(4.,9.,r);
 float la=0.;for(int i=0;i<10;i++){if(uLa[i].z<=0.)continue;float d=distance(q,uLa[i].xy);la+=uLa[i].w*pow(max(1.-d/uLa[i].z,0.),2.);}
 o=vec4(clamp(c/1.25,0.,1.),clamp(g,0.,1.),ic,clamp(la,0.,1.));}`));
/* how the ground of the pass is painted: snow, what feet make of it, the old stones under it */
const TRW=56,CSNOW=`uniform sampler2D uTr;void main(){vec2 w=p.xz;vec3 n0=normalize(n),N,c;float wet=0.,deep=0.,ds=distance(p,uEye);
 if(p.y<-14.){/* mist in the depth */float m=vn(w*.040+uT*.02)*.6+vn(w*.10-uT*.03)*.4;c=mix(uAm[3]*.86,uAm[4]*.92,smoothstep(.25,.85,m));o=vec4(fin(mix(c,uAm[3],1.-exp(-ds*.016)),.5),1);return;}
 vec4 fm=max(abs(w.x),abs(w.y))<35.5?texture(uFm,w/${FE}.+.5):vec4(.78,0.,0.,0.);
 vec3 a=vec3(w*.29,21.),b=vec3(mat2(.94,.34,-.34,.94)*w*.36,1.);vec3 s=texture(uTex,a).rgb*1.3333,g_=texture(uTex,b).rgb*1.3333;vec2 ns=(texture(uNm,a).xy-.5)*4.,ng=(texture(uNm,b).xy-.5)*4.;
 float t=0.;vec2 rl=vec2(0);if(max(abs(w.x),abs(w.y))<27.9){vec2 u=w/${TRW}.+.5;t=texture(uTr,u).r;float nr=smoothstep(17.,8.,ds);if(nr>0.){const float e=1.2/1536.;rl=vec2(texture(uTr,u+vec2(e,0)).r-t,texture(uTr,u+vec2(0,e)).r-t)*nr;}}
 float n3=vn(w*2.3),tr=clamp(max(t*.92,fm.g)+min(t,fm.g)*.45,0.,1.);
 /* trodden it turns grey and glassy; where hundreds have walked the old slabs look out, black and wet */float gone=smoothstep(.66,.95,tr+(n3-.5)*.34+(dot(g_,vec3(.33))-.10)*.9);
 c=s*mix(vec3(1.),vec3(.60,.585,.565),smoothstep(.08,.75,tr));c=mix(c,vec3(.215,.265,.300),fm.b*.55*(1.-tr));c=mix(c,g_*vec3(.62,.60,.58),gone*.90);c*=fm.r*1.25;
 vec2 nm=mix(ns*(1.-.4*tr),ng,gone)+rl*vec2(5.2)*(1.-gone);N=normalize(n0+vec3(nm.x,0.,nm.y)*.85);c*=1.-min(.42,length(rl)*1.15);
 /* where it is too steep for snow, the rock */float rk=smoothstep(.80,.62,n0.y+(n3-.5)*.2);if(rk>0.)c=mix(c,texture(uTex,vec3(w*.3+p.y*.3,22.)).rgb*1.3333,rk);
 c+=vec3(.95,.42,.13)*fm.a*fm.a*uFl*c*2.4;
 if(uSk.z<.999){float d=distance(w,uSk.xy);if(d<uSk.w*1.5+.6){float rr=uSk.z*uSk.w*1.45;float v_=abs(vn(w*1.7+vn(w*7.)*.22)-.5),h_=max(fwidth(v_),.003);c*=1.-.72*min(1.,(1.-uSk.z)*1.6)*smoothstep(.014+h_,.003,v_)*smoothstep(uSk.w,uSk.w*.25,d)*step(d,rr);}}
 if(p.y<.02)wet=gore(uBl,w,c,N,deep);
 {vec2 g2;float nr=smoothstep(10.,4.,ds)*gone*(1.-wet*.8),q=grain_(w*1.37,nr,c,g2);N=normalize(N+vec3(g2.x,0.,g2.y)*.5);c*=lit(N)*1.95;c+=sheen(p,N,(.10+.35*max(fm.b*(1.-tr),gone))*(1.-wet));}
 if(wet>.05){vec3 V=normalize(uEye-p),H=normalize(SUN+V);float f=pow(1.-max(dot(N,V),0.),4.);c+=vec3(.20,.12,.12)*wet*(.03+.50*f)*(.25+.75*deep)+uAm[4]*pow(max(dot(N,H),0.),60.)*wet*.6*(.2+.8*deep);}
 o=vec4(fin(fogc(c,p),.5),1);}`;
/* the three painters of the city, taught what snow is; they are made only when the pass is entered for the first time */
const SNOWP=[null,null,null],snowy=i=>{if(!SNOWP[i]){const s=[pCF,pCW,pCC][i].s;SNOWP[i]=prog(s[0],DEF(s[1].replace('/*SNOWGROUND*/',()=>CSNOW),['SNOW']))}};
/* ---------- the snow remembers ---------- */
const SNZ=1536,SNT=96,SNG=SNZ/SNT;let sMap=null,sTex=null,sDirty=new Set,sT=0;
function treadNew(){if(!sMap)return;sMap.fill(0);sDirty.clear();sDirty.all=1;sT=0}
function stampS(x,z,yw,a,b,v){if(!sMap)return;const k=SNZ/TRW,cx=(x+TRW/2)*k,cz=(z+TRW/2)*k,s=Math.sin(yw),c=Math.cos(yw),A=a*k,B=b*k,e=Math.ceil(Math.max(A,B)*1.3);if(cx<e+2||cz<e+2||cx>SNZ-e-2||cz>SNZ-e-2)return;
 for(let j=-e;j<=e;j++)for(let i=-e;i<=e;i++){const X=cx+i|0,Z=cz+j|0,dx=X+.5-cx,dz=Z+.5-cz,u=(dx*s+dz*c)/A,w=(dx*c-dz*s)/B,d=u*u+w*w;if(d>1.6)continue;const q=Z*SNZ+X,o=sMap[q],f=d<.6?1:(1.6-d);sMap[q]=o+(255-o)*v*f}
 for(let j=(cz-e)/SNT|0;j<=(cz+e)/SNT;j++)for(let i=(cx-e)/SNT|0;i<=(cx+e)/SNT;i++)sDirty.add(j*SNG+i)}
/* a foot: heel and ball. run: how hard it comes down */
function tread(x,z,yw,s,run){const c=Math.cos(yw),n=Math.sin(yw);stampS(x+n*.05*s,z+c*.05*s,yw,.135*s,.060*s,.30+.10*run);if(run>.5&&s>1.2)stampS(x-n*.22*s,z-c*.22*s,yw,.20*s,.05*s,.12)}
/* bodies press the snow where they lie, the dash tears a furrow through it */
function snowTick(dt){if(bio<4)return;if(bio===6)stormTick(dt);windTick();if(!sMap)return;for(const g of rags)if(!g.rest&&!g.held&&g.y<.5&&(g.mv||0)>.02&&Math.random()<dt*16)stampS(g.x,g.z,rnd(TAU),rnd(.42,.26),rnd(.28,.18),.10);
 if(P&&P.st==='dash'&&Math.random()<dt*60)stampS(P.x,P.z,Math.atan2(P.mvx||Math.sin(P.yaw),P.mvz||Math.cos(P.yaw)),.55,.20,.20)}
function treadUp(){if(!sTex){sMap=new Uint8Array(SNZ*SNZ);sTex=gl.createTexture();gl.activeTexture(gl.TEXTURE9);gl.bindTexture(gl.TEXTURE_2D,sTex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.R8,SNZ,SNZ);for(const q of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE)}
 gl.activeTexture(gl.TEXTURE9);gl.bindTexture(gl.TEXTURE_2D,sTex);if(!sDirty.all&&(!sDirty.size||time-sT<.12&&time>=sT))return;sT=time;gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
 if(sDirty.all){sDirty.all=0;sDirty.clear();gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,SNZ,SNZ,gl.RED,gl.UNSIGNED_BYTE,sMap);return}
 gl.pixelStorei(gl.UNPACK_ROW_LENGTH,SNZ);let n=20;for(const t of sDirty){if(!n--)break;sDirty.delete(t);const i=t%SNG,j=t/SNG|0;gl.texSubImage2D(gl.TEXTURE_2D,0,i*SNT,j*SNT,SNT,SNT,gl.RED,gl.UNSIGNED_BYTE,sMap,j*SNT*SNZ+i*SNT)}gl.pixelStorei(gl.UNPACK_ROW_LENGTH,0)}
/* what flies up from under the feet: dust, or snow */
function ashOr(k){const D=k===6?[[.085,.068,.052],[.050,.041,.033]]:k===4?[[.62,.64,.68],[.48,.50,.54]]:[[.36,.36,.38],[.24,.24,.26]];DST[0]=D[0];DST[1]=D[1]};
/* ---------- a slow thin snowfall, breath in the frost, and the steam of fresh blood: one small drawing for all of it ---------- */
let pAirS=null;const PUFF=20,pfB=new Float32Array(PUFF*4),FLK=PHONE?210:320;
function passAir(f){pAirS=pAirS||prog(`#version 300 es
precision highp float;uniform mat4 uVP;uniform vec3 uEye,uR,uU;uniform float uT;uniform vec4 uB[${PUFF}];out vec3 q;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float i=float(gl_InstanceID);vec3 p;float s,a;
 if(gl_InstanceID<${PUFF}){vec4 b=uB[gl_InstanceID];float t=b.w;if(t<=0.){gl_Position=vec4(9,9,9,1);return;}p=b.xyz;float big=step(1.,t);t=fract(t);s=mix(.07+.20*t,.22+.42*t,big);p.y+=t*mix(.10,.85,big);a=mix(.46,.26,big)*smoothstep(0.,.14,t)*pow(1.-t,1.4)*smoothstep(.9,2.4,distance(p,uEye));}
 else{vec3 b=vec3(28.,13.,28.);float v=.55+.5*h(i+7.);vec3 o=vec3(h(i),h(i+.37),h(i+.71))*b+vec3(uT*.55,-uT*v,uT*.38)+.22*vec3(sin(uT*.9+i),0.,cos(uT*.7+i*1.7));p=mod(o-uEye+b*.5,b)-b*.5;s=mix(.011,.024,h(i+3.));float d=length(p);a=.9*smoothstep(1.,2.2,d)*smoothstep(14.,8.,d);s=max(s,d*.0016);p+=uEye;if(p.y<0.){gl_Position=vec4(9,9,9,1);return;}}
 q=vec3(k,a);gl_Position=uVP*vec4(p+(uR*k.x+uU*k.y)*s,1);}`,`#version 300 es
precision mediump float;in vec3 q;out vec4 o;void main(){float d=max(1.-dot(q.xy,q.xy),0.);o=vec4(.80,.82,.86,q.z*d*d);}`);
 pfB.fill(0);let n=0;const add_=(x,y,z,t)=>{if(n<PUFF){pfB[n*4]=x;pfB[n*4+1]=y;pfB[n*4+2]=z;pfB[n*4+3]=t;n++}};
 for(const g of pools){const t=(g.t||0)*.22;if(n<7&&t>.02&&t<2.98)add_(g.x,.12,g.z,1+t%1)}
 for(const e of E){if(e.gone||e.st==='die'||e.st==='rise'&&e.rt<0||!alive(e))continue;const t=(time*.42+(e.slot||0)*.7)%1;if(t<.55&&Math.abs(e.x-P.x)<12&&Math.abs(e.z-P.z)<12)add_(e.x+Math.sin(e.yaw)*(.24+.25*t)*e.sc,1.60*(e.sc||1),e.z+Math.cos(e.yaw)*(.24+.25*t)*e.sc,t/.55*.98+.01)}
 const u=(gl.useProgram(pAirS.p),pAirS.u);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform3fv(u.uEye,eye);gl.uniform3fv(u.uR,rt);gl.uniform3fv(u.uU,up);gl.uniform1f(u.uT,time);gl.uniform4fv(u.uB||u['uB[0]'],pfB);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.bindVertexArray(vQ.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,PUFF+FLK);gl.depthMask(true);gl.disable(gl.BLEND)}
/* ---------- the voice of the place: the wind of the pass or the rain of the siege, one long breath made once and played round and round, so it costs the phone nothing ---------- */
const airB=[null,null,null];let windS=null;
function loopB(k){const R=16000,L=R*14,o=new Float32Array(L),T=L+R,q=new Float32Array(T);let a=0,b=0,c=0,d=0,e=0,dr=0,dp=0;
 for(let i=0;i<T;i++){const t=(i%L)/L*TAU,g=.42+.30*Math.sin(t*2+1)+.20*Math.sin(t*5+2.2)+.08*Math.sin(t*11),n=Math.random()*2-1;c+=(n-c)*.045;d+=(c-d)*.045;
  if(k===1){/* a hollow whistle over a low roar */const f=2*Math.sin(Math.PI*(330+240*g+60*Math.sin(t*7))/R);a+=f*b;const h=n-a-.10*b;b+=f*h;q[i]=b*.055*Math.max(.12,g)+d*1.5*(.4+.6*g)}
  else{/* the even rush of rain, single heavy drops in it */a+=(n-a)*.36;b+=(a-b)*.06;e=a-b;if(Math.random()<.0016){dr=.5+.5*Math.random();dp=.10+.14*Math.random()}dr*=.985;q[i]=e*(.105+.03*g)+dr*Math.sin(i*dp)*.035+d*.5}}
 for(let i=0;i<L;i++){const k_=i<R?i/R:1;o[i]=q[i]*k_+(i<R?q[L+i]*(1-k_):0)}const B=ac.createBuffer(1,L,R);B.copyToChannel(o,0);return B}
function windTick(){const k=bio===4?1:bio===6?2:0,on=k&&ac&&ac.state==='running'&&mst&&OPT.snd>0;if(windS&&(!on||windS.k!==k)){const s=windS;windS=null;try{s.g.gain.setTargetAtTime(0,ac.currentTime,.3);s.stop(ac.currentTime+1.5)}catch(e){}}if(!on||windS)return;
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=airB[k]||(airB[k]=loopB(k));s.loop=true;g.gain.value=0;g.gain.setTargetAtTime(k===1?.34:.42,ac.currentTime,1.2);s.connect(g).connect(mst);s.start();s.g=g;s.k=k;windS=s}
