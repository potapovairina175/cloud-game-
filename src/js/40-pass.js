/* ---------- the pass ----------
   The last outpost high in the mountains, on a grey winter day. North a gate and what is left of its wall, east the bare rock, west nothing: a drop and mist.
   The old road comes up from the south between them, and six stones older than any people stand along it: they stop arrows and the charge of the giant.
   As wide as the first arena; its middle is empty. The snow remembers the fight: every step, every fall, every drop of blood */
const PG_=[0,.86,3.05,5.30],PASSG=[[0,0,CR_],...PG_.map((a,i)=>[Math.sin(a)*23,Math.cos(a)*23,i?2.4:2.7,Math.sin(a)*32.5,Math.cos(a)*32.5])],
STONES_=[[-5.4,-14.2,5.6],[5.2,-12.6,6.3],[-8.8,-4.8,2.3],[9.0,-3.0,5.2],[-7.6,9.3,6.0],[7.2,11.0,4.7]];
/* where the light-footed jump down from: ledges of the rock and the broken wall; the others climb over the edge */
const passLeap=el=>{const r=Math.random();return el?r<.62?rnd(2.62,1.25):r<.8?rnd(.62,.42):rnd(5.88,5.56):CLEFT[Math.random()*3|0]+rnd(.007,-.007)};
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
const ang_=(a,b)=>Math.abs(angd(b,a)),west_=a=>{const w=a<0?a+TAU:a;return ss(3.36,3.66,w)*(1-ss(4.90,5.18,w))},
/* three clefts in the edge: there the rope hangs, and only there somebody can come up */CLEFT=[3.70,4.24,4.80],cleft_=a=>{let m=0;for(const c of CLEFT)m=Math.max(m,1-ss(.026,.062,ang_(a,c)));return m},
edgeW=a=>mix(27.35+1.5*(nz2(a*6.3,3)-.45)+.55*(nz2(a*21,9)-.5),26.55,cleft_(a));
/* west the mountain breaks off: a lip of snow, then rock that goes down in steps; here and there a spur runs out into the mist before it sinks */
function fall_(a,r){const e=edgeW(a),t=r-e,s=Math.pow(nz2(a*5.1+7,2.5),1.6)*1.15,c=cleft_(a),u=t+Math.sqrt(t*t+.05),d=u*.5;if(t<-1.6)return 0;
 const sl=mix(mix(2.5,.30,cl(s,0,1)),7,c),st=d*sl,led=(Math.floor(st/2.6)+ss(.45,.98,(st/2.6)%1))*2.6,x=Math.sin(a)*r,z=Math.cos(a)*r;return Math.max(-30,-mix(st,led,.55)+.16*Math.exp(-((t+.75)**2)*3)*(1-c)+(ridge_(x*.16+3,z*.16+8,4)-.42)*Math.min(3.4,d*1.1)*(1-c)-d*d*.018)}
function lie_(a,r){a=((a%TAU)+TAU)%TAU;const W=west_(a),x=Math.sin(a)*r,z=Math.cos(a)*r,n=nz2(x*.21+40,z*.21+9),m=nz2(x*.7+4,z*.7+31),so=Math.exp(-(angd(3.22,a)**2)/.24);
 let o=9;for(const g of PG_)o=Math.min(o,ang_(a,g)*r);const c=ss(2.6,5.2,o),d=Math.max(0,r-25.4+(m-.5)*.9);
 let h=c*Math.min(2.3+.05*Math.max(0,r-32),.10*d*d+.12*d)*(.55+.9*n)*(1-.55*so*ss(27,31,r));
 if(r>33)h+=((r-33)*(.12+.34*nz2(x*.055+3,z*.055+6))+(ridge_(x*.05+1,z*.05+4,3)-.4)*Math.min(5,(r-33)*.25))*(1-so);
 return W>0?mix(h,fall_(a,r),ss(0,1,W)):h}
function*pass_(T){const{ob,holes_,fires_,gates_,flush,cr,at,solid,heap,jag,tower,curtain,gate,flame,kit,dark}=T,{hull,spot,T_,ob_,wheel,hedge,shafts,pole}=kit,U_g=(i,j,q)=>[q[0]*.33,q[2]*.33];
 /* the ground */
 {const R=[0,9,18,23.5,25,25.8,26.3,26.7,27.1,27.6,28.3,29.2,30.4,32,34,37,41,47,55,66],N=156,P_=[];for(const r of R)for(let i=0;i<N;i++){const a=i/N*TAU;P_.push([Math.sin(a)*r,r<24?0:lie_(a,r),Math.cos(a)*r])}
  skinned(P_,N,R.length,1,U_g,19,.18);const q=170;quad([-q,-15,q],[q,-15,q],[q,-15,-q],[-q,-15,-q],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],13)}flush();yield;
 /* the rock: beds of stone that lean over the place, broken by clefts; snow lies on every ledge */
 const crag=(a0,a1,R0,top,seed_,nu,nv,ends=1,yb=-1.6)=>{top-=yb+1.6;const P_=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const u=i/(nu-1),a=mix(a0,a1,u),v=j/(nv-1),L=(a-a0)*R0,hh=top*(.62+.75*nz2(L*.085+seed_,1.5)+.30*(nz2(L*.33+seed_,8)-.5))*(ends?Math.min(1,.30+3.2*Math.min(u,1-u)):1),y=v*hh+yb,b=y+L*.17,led=1.75*(Math.floor(b/3.1)+ss(.74,.99,(b/3.1)%1+(b<0?1:0))),cl_=Math.pow(1-Math.abs(nz2(L*.19+seed_,y*.05)*2-1),7);
   const r=R0+led*.62+y*.10+2.3*cl_+(nz2(L*.42+seed_,y*.34+3)-.5)*1.9+(nz2(L*1.3+9,y*1.05+seed_)-.5)*.95+(ridge_(L*.55+seed_,y*.7,2)-.4)*1.1-.9*ss(.86,1,v)*0;const t=a+(nz2(L*.9,y*.8+50)-.5)*.018;P_.push([Math.sin(t)*r,y+(nz2(L*1.1+20,y*.9)-.5)*.5,Math.cos(t)*r])}
  /* its head goes back into the mist */for(let j=1;j<=2;j++)for(let i=0;i<nu;i++){const q=P_[(nv-1)*nu+i],k=1+j*.13;P_.push([q[0]*k,q[1]-j*3.2,q[2]*k])}
  skinned(P_,nu,nv+2,0,(i,j,q)=>[(i/(nu-1))*(a1-a0)*R0*.26,q[1]*.26],36,.52)};
 crag(1.10,2.82,29.3,17,3.3,90,24);flush();yield;flush();yield;
 /* rock along any line: pts its foot, in: which way it leans back. loop: it stands alone and is seen from every side */
 const cliff=(pts,top,s,nu,nv,yb,loop,side)=>{const n=pts.length,Q=i=>loop?pts[(i+n)%n]:pts[cl(i,0,n-1)],at_=t=>{const f=t*(loop?n:n-1),i=Math.min(Math.floor(f),loop?n:n-2),k=f-i,A=Q(i-1),B=Q(i),C=Q(i+1),D=Q(i+2);return[0,1].map(j=>crm(A[j],B[j],C[j],D[j],k))},P_=[],row=[];
  for(let i=0;i<nu;i++){const t=i/(loop?nu:nu-1),p=at_(t),a=at_(loop?(t+.004)%1:Math.min(1,t+.004)),b=at_(loop?(t+.996)%1:Math.max(0,t-.004)),d=[a[0]-b[0],a[1]-b[1]],l=Math.hypot(...d)||1;row.push([p,[-d[1]/l*side,d[0]/l*side]])}
  let L=0;const Ls=row.map((q,i)=>{if(i)L+=Math.hypot(q[0][0]-row[i-1][0][0],q[0][1]-row[i-1][0][1]);return L}),w_=(f,l)=>{/* the noise closes on itself */if(!loop)return f(l);const k=ss(L*.86,L,l);return f(l)*(1-k)+f(l-L)*k};
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const[p,o]=row[i],l=Ls[i],v=j/(nv-1),hh=(w_(q=>.62+.75*nz2(q*.085+s,1.5)+.30*(nz2(q*.33+s,8)-.5),l))*(top)-yb,y=v*hh+yb,b=y+w_(q=>q*.0+1.6*nz2(q*.12+s,4),l),led=1.75*(Math.floor(b/3.1)+ss(.74,.99,((b/3.1)%1+1)%1))-1.75*Math.floor(yb/3.1)*0,c_=w_(q=>Math.pow(1-Math.abs(nz2(q*.19+s,y*.05)*2-1),7),l),r=(y>0?(led*.62+y*.10)*(loop?.42:1):y*.12)+2.0*c_+w_(q=>(nz2(q*.42+s,y*.34+3)-.5)*1.9+(nz2(q*1.3+9,y*1.05+s)-.5)*.95+(ridge_(q*.55+s,y*.7,2)-.4)*1.1,l)+.3;P_.push([p[0]+o[0]*r,y+w_(q=>(nz2(q*1.1+20,y*.9)-.5)*.5,l),p[1]+o[1]*r])}
  const cx=row.reduce((a,q)=>a+q[0][0],0)/nu,cz=row.reduce((a,q)=>a+q[0][1],0)/nu;for(let j=1;j<=2;j++)for(let i=0;i<nu;i++){const q=P_[(nv-1)*nu+i],o=row[i][1];const w=loop?.75:2.6;P_.push([q[0]+o[0]*w*j,q[1]-(loop?[0,.15,2.2][j]:3.2*j),q[2]+o[1]*w*j])}
  skinned(P_,nu,nv+2,loop,(i,j,q)=>[(i/nu)*L*.26,q[1]*.26],36,.52,side*(loop?1:1))};
 /* the road from the south comes up through a gorge and turns behind the rock: nobody sees where it begins */
 cliff([[9.6,-27.2],[7.7,-29.3],[7.0,-32],[8.0,-35.5],[11.5,-39],[17.5,-42],[25,-43]],12,11,44,18,-1.6,0,1);
 cliff([[-6.4,-27.2],[-2.6,-28.9],[-1.2,-32],[.1,-36.5],[3.5,-41],[9,-45.5],[17,-48.5],[25,-50],[15,-56],[0,-52],[-8,-45],[-12,-36],[-10.8,-29.2]],9.5,29,84,22,-16,1,-1);
 flush();yield;
 /* rocks at its foot, half under the snow */
 const drift=(x,z,rx,rz,h,yw=0)=>{const nu=18,nv=7,P_=[],o=cr(0,99),c=Math.cos(yw),s=Math.sin(yw);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=i/nu*TAU,v=1-j/(nv-1),k=v*(.85+.35*nz2(Math.sin(a)*1.4+o,Math.cos(a)*1.4)),X=Math.sin(a)*k*rx,Z=Math.cos(a)*k*rz;P_.push([x+X*c+Z*s,-.05+h*(1-v*v)*(1-v*v*.3),z-X*s+Z*c])}skinned(P_,nu,nv,1,(i,j,q)=>[q[0]*.33,q[2]*.33],35,.05,-1)};
 const rock=(x,z,r,h,s)=>{const nu=16,nv=9,P_=[],o=cr(0,99);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=i/nu*TAU,t=j/(nv-1)*Math.PI*.5,k=.62+.55*nz2(Math.sin(a)*1.6+o,Math.cos(a)*1.6+t*2+o)+.28*nz2(Math.sin(a)*4+o,Math.cos(a)*4+t*5+o);P_.push([x+Math.sin(a)*Math.cos(t)*r*k,-.15+Math.pow(Math.sin(t),.75)*h*(.8+.4*(j===nv-1?.5:nz2(a+o,t*3))),z+Math.cos(a)*Math.cos(t)*r*k])}drift(x-Math.sin(Math.atan2(x,z))*r*.7,z-Math.cos(Math.atan2(x,z))*r*.7,r*1.3,r*.9,h*.28,Math.atan2(x,z));skinned(P_,nu,nv,1,(i,j,q)=>[(i/nu)*r*1.9,q[1]*.33+j*.1],36,.35,-1)};
 for(const[a,R,r,h]of[[1.22,26.4,1.1,1.3],[1.52,27.2,1.7,2.1],[1.60,25.5,.6,.6],[1.98,26.8,1.4,1.5],[2.32,27.0,1.8,2.4],[2.42,25.3,.7,.7],[2.70,26.6,1.2,1.4],[3.36,26.4,1.0,1.1],[3.46,25.6,.5,.5],[5.0,26.2,1.1,1.2],[4.9,25.4,.5,.4]])rock(Math.sin(a)*R,Math.cos(a)*R,r,h);flush();yield;
 /* the wall from side to side: great blocks laid by hand, and where it fell, it fell block by block */
 {const Rw=29.2,C28=28,rubble=(x,z,r,n)=>{for(let i=0;i<n;i++){const a=cr(0,TAU),q=r*Math.sqrt(sr()),s=cr(.24,.62),X=x+Math.sin(a)*q,Z=z+Math.cos(a)*q,y=Math.max(0,(1-q/r)*r*.16),p=[X,y+s*.22,Z],d=nrm([cr(-1,1),cr(-.18,.18),cr(-1,1)]);kit.obox(p,add(p,mul(d,s*cr(1.2,2))),[cr(-.4,.4),1,cr(-.4,.4)],s,s*cr(.7,1),C28)}},
  wallS=(a0,a1,s,lo,hi,mid,wide)=>{const x0=Math.sin(a0)*Rw,z0=Math.cos(a0)*Rw,x1=Math.sin(a1)*Rw,z1=Math.cos(a1)*Rw,L=Math.hypot(x1-x0,z1-z0),F=at((x0+x1)/2,(z0+z1)/2,Math.atan2(-(x0+x1),-(z0+z1))),rg=ragged(s,lo,hi,mid,wide),top=u=>rg(u,L);
   mason(cr,F,-L/2-.1,L/2+.1,-.5,top,{thick:2.7,max:12,h:.62,w:1.15,batter:y=>Math.max(0,2.2-y)*.16});const n=Math.ceil(L/.62);for(let i=0;i<n;i++){const u=(i+.5)/n*L-L/2,h=Math.max(.2,top(u)-.55),p=F(u,0,-1.55);box(p[0],h/2-.2,p[2],L/n/2+.02,h/2+.2,1.18,Math.atan2(-(x0+x1),-(z0+z1)),28)}
   for(const e of[-1,1]){/* the end of a broken wall is stone too */const q=F(e*L/2,0,0);mason(cr,at(q[0],q[2],Math.atan2(-(x0+x1),-(z0+z1))+e*Math.PI/2),e>0?0:-2.75,e>0?2.75:0,-.5,()=>top(e*(L/2-.3)),{max:12,h:.62,w:1.0})}for(const e of[-1,1])if(top(e*L/2)<4){const p=F(e*L/2,0,1.1);rubble(p[0],p[2],1.7,13)}return F};
  wallS(.40,.665,3,1.2,9.2,1.02,.75);wallS(1.045,1.20,9,2.0,8.4,-.05,.9);wallS(5.485,5.69,14,1.4,8.8,.0,.7);wallS(5.70,5.885,21,5.8,9.8,.5,.6);holes_.length=0;flush();yield;
  for(const a of[.86,5.30])for(const s of[-1,1]){const e=a+s*.155;rubble(Math.sin(e)*28.9,Math.cos(e)*28.9,1.9,14)}
  /* the tower over the drop, its head struck off */
  const round=(cx,cz,r,a,h,s,o={})=>{const F=(u,y,d)=>{const t=a+u/r;return[cx+Math.sin(t)*(r+d),y,cz+Math.cos(t)*(r+d)]},top=u=>Math.max(2,h+(o.br?(Math.min(.02,nz2(u*.42+s,s)-.55)-.5*Math.pow(Math.abs(u)/(r*1.62),6))*o.br:0));mason(cr,F,-r*1.62,r*1.62,-.6,top,{thick:1.1,max:h+.9,h:.74,w:1.4,batter:y=>Math.max(0,3.2-y)*.17,hole:o.hole});prism(cx,cz,-1,h-(o.br?o.br*.55:.2),r-.24,r-.26,20,8,a);return F};
  round(Math.sin(5.06)*31.4,Math.cos(5.06)*31.4,2.7,5.06+Math.PI,10.5,4,{br:7});flush();yield;
  /* the great gate */
  {const F=at(0,28.4,Math.PI),ice=(G_,u,y,d,l)=>{const p=G_(u,y,d);tube([p,[p[0]+.01,p[1]-l*.55,p[2]],[p[0],p[1]-l,p[2]]],[.05*Math.sqrt(l)+.02,.03*Math.sqrt(l),.003],5,35)},AR=2.9,SP=3.5,arch=(u,y,w)=>Math.abs(u)-w<AR&&y<SP+Math.sqrt(Math.max(0,AR*AR-Math.max(0,Math.abs(u)-w*.4)**2))+.75,win=(u,y,w)=>[-1.5,1.5].some(q=>Math.abs(u-q)-w<.62&&y>8.5&&y<12);
   mason(cr,F,-4.7,4.7,-.5,u=>15.4+(u>0?-u*u*.20:0)+(nz2(u*.7+5,2)-.5)*1.6,{thick:2.4,max:17,h:.74,w:1.35,hole:(u,y,w)=>arch(u,y,w)||win(u,y,w)});
   /* the body behind the face */for(const s of[-1,1]){const p=F(s*3.9,0,-1.9);box(p[0],6.6,p[2],1.0,6.6,1.5,0,8)}{const p=F(0,0,-1.9);box(p[0],10.2,p[2],3.0,3.0,1.5,0,8)}
   /* the stones of the arch itself */for(let i=0;i<13;i++){const t0=(i+.06)/13*Math.PI,t1=(i+.94)/13*Math.PI,r=AR+.46,k=i===6?.16:cr(-.04,.05);kit.obox(F(-Math.cos(t0)*r,SP+Math.sin(t0)*r,.02+k),F(-Math.cos(t1)*r,SP+Math.sin(t1)*r,.02+k),(q=>sub(q,F(0,0,0)))(F(0,0,1)),1.0,.90,C28)}for(const s of[-1,1])for(let i=0;i<5;i++){const y=i*.70;kit.obox(F(s*(AR+.42),y+.02,.05+cr(-.04,.05)),F(s*(AR+.42),y+.68,.05+cr(-.04,.05)),(q=>sub(q,F(0,0,0)))(F(0,0,1)),1.0,i&1?.84:1.0,C28)}
   for(const q of[-1.5,1.5]){dark(F,q-.6,q+.6,8.5,12,-.55);for(const s of[-1,1])ob_(F,[q+s*.68,8.35,.05],[q+s*.68,11.3,.05],[1,0,0],.24,.42,C28);ob_(F,[q-.75,8.4,.10],[q+.75,8.4,.10],[0,1,0],.24,.5,C28);for(let i=0;i<2;i++)ob_(F,[q+(i?.7:-.7),11.2,.05],[q,12.2,.05],[0,1,0],.30,.42,C28)}
   /* the gallery over the gate, half of it gone */for(let i=0;i<9;i++){const u=-4.4+i*1.1;if(i>5&&i!==7)continue;for(let k=0;k<3;k++)ob_(F,[u,13.0+k*.34,-.1],[u,13.0+k*.34,.34+k*.30],[0,1,0],.32,.42,C28)}mason(cr,F,-4.7,1.6,14.0,u=>u>.4?15.4:16.6,{at:1.25,max:17.4,h:.62,w:.9,dep:.9,hole:(u,y)=>y>15.6&&((u+20)%1.5)<.55});ob_(F,[-4.7,13.95,.6],[1.5,13.95,.6],[0,0,1],1.35,.22,C28);
   /* the passage, the grating, the leaves of oak */for(const s of[-1,1])box(...(p=>[p[0],2.9,p[2]])(F(s*3.35,0,-4.6)),.55,2.9,4.0,Math.PI,25);quad(F(-2.8,6.3,-8.6),F(2.8,6.3,-8.6),F(2.8,6.3,-.6),F(-2.8,6.3,-.6),[0,-1,0],[[0,0],[2.8,0],[2.8,5],[0,5]],25);for(let i=0;i<7;i++){const u=(i-3)*.82,p=F(u,0,-.35),y=4.0+Math.abs(i-3)*-.12+(i===5?.5:0);prism(p[0],p[2],y,6.5,.035,.10,4,5,.785);prism(p[0],p[2],y-.28,y,.004,.09,4,5,.785)}for(let i=0;i<4;i++)ob_(F,[-2.8,4.35+i*.52,-.35],[2.8,4.35+i*.52+cr(-.05,.05),-.35],[0,1,0],.12,.09,5);
   for(const s of[-1,1])for(let i=0;i<5;i++)ob_(F,[s*2.72,.05,-1.0-i*.52],[s*2.72,5.0+cr(-.5,.2)-(s>0&&i>2?1.6:0),-1.0-i*.52],[0,0,1],.50,.16,23);for(const s of[-1,1])for(const y of[1.0,3.0])ob_(F,[s*2.60,y,-.8],[s*2.60,y,-3.3],[0,1,0],.18,.06,5);dark(F,-2.95,2.95,0,6.6,-8.3);
   for(let i=0;i<16;i++){const u=cr(-2.6,2.6);ice(F,u,SP+Math.sqrt(AR*AR-u*u)-.05,cr(-.2,.35),cr(.18,.75))}for(let i=0;i<22;i++)ice(F,cr(-4.5,1.4),13.85,cr(.3,1.2),cr(.25,1.1));
   /* the two towers beside it */const TL=round(-(-8.4),27.9,3.9,Math.PI,24.5,7,{}),TR=round(-8.4,27.9,3.9,Math.PI,13.6,11,{br:9});for(const[G_,L]of[[TL,[5.8,12.6,18]],[TR,[5.8]]])for(const y of L)for(const u of[-2.6,1.4]){dark(G_,u-.11,u+.11,y,y+1.9,.07);for(const s of[-1,1])ob_(G_,[u+s*.26,y-.15,.02],[u+s*.26,y+2.05,.02],[1,0,0],.24,.16,C28);ob_(G_,[u-.4,y-.22,.03],[u+.4,y-.22,.03],[0,1,0],.18,.2,C28)}
   /* the crown of the one that stands */for(let i=0;i<15;i++){const u=(i-7)*.98;for(let k=0;k<3;k++)ob_(TL2,[u,21.6+k*.36,-.1],[u,21.6+k*.36,.30+k*.26],[0,1,0],.34,.44,C28)}function TL2(u,y,d){return TL(u,y,d)}mason(cr,TL,-7.4,7.4,22.6,u=>25.6,{at:1.0,max:25.6,h:.62,w:1.05,dep:.8,hole:(u,y)=>y>24.2&&((u+30)%1.9)<.72});
   for(let i=0;i<26;i++)ice(TL,cr(-6,6),22.4,cr(.3,.9),cr(.3,1.3));for(let i=0;i<12;i++){const p=TR(cr(-4,4),0,cr(1.2,2.6));if(i<3)rubble(p[0],p[2],1.5,7)}
   {const at2=(x,z,y)=>at(x,z,y);T.cloth_(at2(8.4,24.0,Math.PI),0,17.6,.25,2.5,9.2);T.cloth_(F,-3.9,11.8,.25,1.5,6.0)}}
  flush();yield}
 /* torches by the gate: the only warm light up here */for(const s of[-1,1]){const x=s*4.05,z=28.0;tube([[x,2.35,z+.35],[x,2.75,z-.35]],[.05,.05],5,5);prism(x,z-.35,2.62,2.95,.07,.16,7,5);flame(x,3.0,z-.35,.62,1)}
 for(const[a,R]of[[0,31],[.86,31.2],[3.05,31.5],[5.30,31.2]])for(const el of[0,1])gates_.push({a,x:Math.sin(a)*R+el*.6,z:Math.cos(a)*R,...(el?{el:1}:{})});
 {const g=gates_.findIndex(g=>!g.a);if(g>0)gates_.unshift(gates_.splice(g,1)[0])}
 /* the stones along the road: whole slabs set on end by people nobody remembers, once carved with bands and signs, then eaten by a thousand winters */
 STONES_.forEach(([x,z,h],n)=>{const nu=22,low=h<3,nv=low?12:22,P_=[],o=n*13.7,ya=cr(-.35,.35)+(x>0?Math.PI/2:-Math.PI/2),lx=cr(-.045,.045),lz=cr(-.035,.035),c=Math.cos(ya),s=Math.sin(ya),wx=cr(.62,.78),wz=cr(.44,.54),sl=cr(-.5,.5);
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const t=i/nu*TAU,v=Math.min(1,j/(nv-2)),X=Math.sin(t),Z=Math.cos(t),k=1/Math.pow(Math.pow(Math.abs(X),4.5)+Math.pow(Math.abs(Z),4.5),1/4.5),last=j===nv-1,
    /* the head is slanting and broken, the foot is wide */top=h*(1+(low?.30:.085)*(X*sl+(nz2(X*1.6+o,Z*1.6)-.5)*(low?1.6:1.5))),y=v*top,
    q=y/h,foot=.08*Math.exp(-y*2.2),w=(1-.26*q+.05*Math.sin(q*5+o)+foot)*(1-(low?.10:.34)*Math.pow(v,16)),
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
 /* the drop. What is left of the wall that once stood along it: a few courses, their stones slipping over the edge one by one */
 {const st_=(a,R,y,w,h,d,tilt)=>{const F=at(Math.sin(a)*R,Math.cos(a)*R,a);kit.obox(F(-w/2,y+h/2,0),F(w/2,y+h/2+tilt*w,cr(-.05,.05)),(q=>sub(q,F(0,0,0)))(F(0,1,cr(-.05,.05))),h,d,28)};
  for(const[a0,a1]of[[3.80,4.08],[4.36,4.52],[4.60,4.71]]){const R=26.45,n=Math.round((a1-a0)*R/.66);for(let k=0;k<6;k++)for(let i=0;i<n;i++){const t=(i+.5+(k&1?.5:0))/n,H_=q=>q<0||q>1?-1:(1.4+4.6*nz2(a0*9+q*2.6,7))*Math.min(1,Math.min(q,1-q)*4.4+.2),hm=Math.min(H_(t),H_(t-.55/n)+(k?0:9),H_(t+.55/n)+(k?0:9));/* a stone lies only where two others carry it */if(k>hm||t>1)continue;st_(mix(a0,a1,t)+cr(-.004,.004),R+cr(-.07,.07)*(1+k*.3),k*.285-.10,.66*cr(.96,1.10),.30,cr(.60,.86),cr(-.02,.02))}for(let i=0;i<4;i++)st_(cr(a0,a1),R+(i&1?cr(.7,1.1):-cr(.6,1.2)),-.12,cr(.5,.9),.36,.5,cr(-.4,.4))}
  for(let i=0;i<9;i++){const a=cr(3.55,4.95);if(cleft_(a)>.1)continue;st_(a,cr(25.6,26.5),-.14,cr(.5,.9),cr(.3,.4),cr(.4,.6),cr(-.35,.35))}
  /* the clefts: hooks driven into the ice, ropes over the edge */for(const a of CLEFT){const F=at(Math.sin(a)*26,Math.cos(a)*26,a);for(const s of[-1,1]){const u=s*.42;T_(F,[[u-.1,-.2,-1.15],[u,.62,-1.45]],[.07,.045],5,23);T_(F,[[u-.16,.40,-1.38],[u+.16,.50,-1.36]],[.035,.03],4,5);T_(F,[[u,.42,-1.38],[u*.95,.10,-.45],[u*.9,.05,.35],[u*.85,-.55,.82],[u*.8,-3.2,1.15],[u*.8,-9,1.7]],[.034,.034,.034,.034,.034,.03],4,30)}for(let i=1;i<9;i++){const y=-.55-i*.62;T_(F,[[-.38,y,.84+i*.055],[.38,y,.84+i*.055]],[.026,.026],4,30)}for(const s of[-1,1]){const p=F(s*1.75,0,.1);rock(p[0],p[2],.95,.75);const q=F(s*1.35,0,-1.0);drift(q[0],q[2],.8,.5,.22,a)}}
  /* the shoulders of the mountain on both sides of the valley and in it: faces of rock that rise out of the mist, the farther the paler */
  crag(3.80,4.12,50,3.5,47,34,15,1,-19);crag(4.33,4.70,41,6.0,63,38,16,1,-18);crag(4.80,5.16,34,5.0,79,34,16,1,-17);crag(4.05,4.45,66,10,95,34,14,1,-20)}
 flush();yield;
 /* dry grass and thorn that the wind keeps bare, small stones: nothing grows higher here */
 for(let i=0;i<46;i++){const a=cr(0,TAU),R=i<30?cr(23.2,26.2):cr(9,22),x=Math.sin(a)*R,z=Math.cos(a)*R;if(PG_.some(g=>ang_(a,g)*R<3)||Math.abs(x)<3.4&&R<23||T.cols_.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.25)||cleft_(a)>.1&&R>22)continue;if(i%4===3){rock(x,z,cr(.14,.34),cr(.12,.30));continue}const n=9+(sr()*7|0);for(let k=0;k<n;k++){const t=cr(0,TAU),q=cr(0,.22),l=cr(.18,.52),X=x+Math.sin(t)*q,Z=z+Math.cos(t)*q,b=cr(.25,.8),p=[X+.80*l*b*.7+Math.sin(t)*l*.3,l,Z+.55*l*b*.7+Math.cos(t)*l*.3],w=.013;quad([X-w,-.03,Z+w],[X+w,-.03,Z-w],[p[0]+.002,p[1],p[2]],[p[0]-.002,p[1],p[2]],nrm([.2,.8,-.5]),[[0,0],[.1,0],[.1,1],[0,1]],30)}}
 /* a wagon that never got to the gate, sunk to its axles; stakes at the holes; torn colours on their poles */
 {const a=2.76,F=spot(a,22.6,.35);for(let i=0;i<4;i++)ob_(F,[-1.9,.62+.05*i,-.62+i*.42],[2.0-cr(0,.4),.50+.05*i,-.62+i*.42],[0,.1,1],.40,.08);for(const e of[-1,1]){ob_(F,[-1.9,.95,e*.86],[1.9-cr(0,.6),.82,e*.86],[0,1,0],.50,.07);ob_(F,[-1.5,.5,e*.9],[-1.5,1.45,e*.95],[1,0,0],.11,.09);ob_(F,[1.1,.4,e*.9],[1.1,1.35,e*.95],[1,0,0],.11,.09)}
  const x_=nrm(sub(F(0,.05,1),F(0,0,0)));wheel(F(-1.1,.44,1.05),x_,.72);wheel(F(1.2,.36,-1.05),mul(x_,-1),.72);wheel(F(2.7,.16,.7),nrm([.16,1,.1]),.72);ob_(F,[2.0,.35,0],[4.0,.06,.3],[0,0,1],.12,.12);{const b=F(0,.0,0);blob(b[0]-.2,.55,b[2],1.2,.30,.7,35,12,6);drift(b[0]+.4,b[2]+1.2,2.3,1.2,.45,.35)}const p=F(-1.7,0,.2),q=F(1.7,0,.2);hull(p[0],p[2],q[0],q[2],1.05)}
 for(const[a,y,L]of[[.66,.2,3.0],[1.08,-.25,2.4],[5.52,.2,3.0],[5.10,-.2,2.2],[3.30,.25,2.6]])hedge(a,25.6,y,L);
 for(const[a,R,l,h]of[[.17,24.6,26,4.9],[-.17,24.6,26,4.4],[2.84,24.4,31,4.2],[3.27,24.2,26,4.5],[4.86,24.6,31,3.9],[1.16,24.6,26,3.8]])pole(Math.sin(a)*R,Math.cos(a)*R,a+Math.PI+cr(-.3,.3),l,h);
 for(const[x,z]of[[-15,14],[14,17],[17,-9],[-3,20],[4,-21]])shafts(x,z,1.7,4);flush();yield;
 /* far away: other mountains, and on their shoulders the towers of an older watch that nobody answers any more. All of it goes into one picture */
 const G0=G.splice(0);{const N=560,M=60,P_=[],hF=(a,r)=>{const x=Math.sin(a)*r,z=Math.cos(a)*r,w=Math.exp(-(((a<0?a+TAU:a)-4.24)**2)/.42),so=Math.exp(-(angd(3.02,a)**2)/.22),k=ss(44,120,r),b=ridge_(x*.0175+5.2,z*.0175+1.7,6),v=mix(8+k*30,-26+k*24,Math.max(w,so*.7));return v+b*mix(20+78*k,10+74*k,w)*(1-.88*Math.exp(-(angd(0,a)**4)/.42)*(1-ss(112,140,r)*.55))+(ridge_(x*.045+2,z*.045+8,3)-.5)*(4+9*k)-8};
   for(let j=0;j<M;j++){const r=50*Math.pow(146/50,j/(M-1));for(let i=0;i<N;i++){const a=i/N*TAU;P_.push([Math.sin(a)*r,hF(a,r),Math.cos(a)*r])}yield}
   skinned(P_,N,M,1,(i,j,q)=>[i/N*(N/60|0)*8,Math.hypot(q[0],q[2])*.10+q[1]*.10],36,.06);yield;
   const spike=(a,r,h,w,br)=>{const x=Math.sin(a)*r,z=Math.cos(a)*r,y=hF(a,r)-3;prism(x,z,y,y+h,w*1.12,w,8,25,.3);if(br)jag(x,z,w,y+h,h*.28,8);else{prism(x,z,y+h,y+h+.9,w,w*1.25,8,2,.3);prism(x,z,y+h+.9,y+h+w*3.4,w*1.15,.05,8,27,.3)}};
   for(const q of[[-.34,72,20,2.8,0],[3.52,92,16,2.8,1]])spike(...q);
   /* the citadel on the ridge behind the gate: seven walls one over another, all of them empty */
   {const wl=(a0,a1,R,y,h,n)=>{for(let i=0;i<n;i++){const a=mix(a0,a1,(i+.5)/n),x=Math.sin(a)*R,z=Math.cos(a)*R,k=sr()<.14?cr(.4,.75):1;box(x,y+h*k/2-9,z,(a1-a0)*R/n/2+.05,h*k/2+9,1.5,a,25);if(k===1&&i%2)box(x,y+h+.6,z,(a1-a0)*R/n/2*.9,.7,1.5,a,25)}},tw=(a,R,y,h,r,br)=>{const x=Math.sin(a)*R,z=Math.cos(a)*R;prism(x,z,y-22,y+h,r*1.16,r,14,25,.3);for(const q of[.45,.72])prism(x,z,y+h*q,y+h*q+.7,r*1.05,r*1.05,14,2,.3);if(br)jag(x,z,r,y+h,h*.22,12);else{prism(x,z,y+h,y+h+1.6,r,r*1.3,14,2,.3);for(let i=0;i<10;i++){const t=i/10*TAU;box(x+Math.sin(t)*r*1.22,y+h+2.4,z+Math.cos(t)*r*1.22,r*.2,.9,.3,t,25)}if(sr()<.75)prism(x,z,y+h+1.6,y+h+1.6+r*3.6,r*.98,.05,14,27,.3)}const t=a+Math.PI,F=at(x+Math.sin(t)*r*1.01,z+Math.cos(t)*r*1.01,t);for(const q of[.3,.58,.86])T.dark(F,-.35,.35,y+h*q-2.4,y+h*q,.10)};
    wl(-.62,.60,84,12,9,64);wl(-.46,.44,92,22,9,50);wl(-.30,.28,101,33,10,34);for(const q of[[-.62,84,10,17,3.2,1],[-.36,84,12,18,3.0,0],[.30,84,12,20,3.4,0],[.60,84,9,14,3.4,1],[-.46,92,20,22,3.2,0],[-.16,92,24,19,2.8,1],[.20,92,24,24,3.2,0],[.44,92,20,17,3.0,1],[-.30,101,31,24,3.6,0],[-.10,103,38,38,5.0,0],[.03,106,38,46,4.2,0],[.14,102,36,30,4.6,1],[.28,101,30,22,3.4,0]])tw(...q);
    for(let i=0;i<16;i++){const a=cr(-.40,.40),R=cr(86,98),x=Math.sin(a)*R,z=Math.cos(a)*R,y=14+(R-86)*1.6,w=cr(2,4),h=cr(6,12);box(x,y+h/2-6,z,w,h/2+6,3,a,25);const p=[x,y+h,z],F=at(x,z,a+Math.PI);for(const e of[-1,1])quad(F(-w-.3,y+h-.2,e*3.3),F(w+.3,y+h-.2,e*3.3),F(w+.3,y+h+3.4,0),F(-w-.3,y+h+3.4,0),nrm([Math.sin(a)*-e,1,Math.cos(a)*-e]),[[0,0],[w,0],[w,2],[0,2]],27)}}
   /* the bridge of the old road over the valley: high arches, the middle one has fallen */{const B=i=>{const a=3.56+i*.145;return[Math.sin(a)*112,Math.cos(a)*112,a]};for(let i=0;i<8;i++){const[x,z,a]=B(i);if(i!==4)box(x,-22,z,2.0,35,2.4,a,25);else box(x,-34,z,2.0,20,2.4,a,25);if(i===3||i===4||i===7)continue;const q=B(i+1),L=[],S_=[];for(let k=0;k<=8;k++){const t=k/8;L.push([mix(x,q[0],t),8-1+9.5*Math.sqrt(Math.max(0,1-(t*2-1)**2))-7,mix(z,q[1],t)])}tube(L,L.map(()=>1.5),6,25);box((x+q[0])/2,13.6,(z+q[1])/2,8.6,1.7,2.1,(a+q[2])/2,25);for(let k=0;k<4;k++){const t=(k+.5)/4;if(Math.abs(t-.5)>.2)box(mix(x,q[0],t),10.4,mix(z,q[1],t),2.0,2.4,1.8,(a+q[2])/2,25)}}}}
 const F=new Float32Array(G);for(let i=8;i<F.length;i+=9)F[i]=CMAP[F[i]];G.length=0;G.push(...G0);yield;return F}
/* ---------- the floor: r light and dark, g how much the road was trodden before the fight, b blue ice, a the glow of the torches ---------- */
let pPaveS=null;const paverS=()=>pPaveS||(pPaveS=prog(`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,LIB+`in vec2 v;uniform vec3 uCo[60];uniform vec4 uLa[10];out vec4 o;
float sg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
/* how the snow lies, in metres: long ridges the wind has cut, a crust that broke, ruts, steps of those who fled up the road days ago */
float rut(vec2 q){vec2 b=q+vec2(1.6*(vn(q.yy*.11+2.)-.5),0);float r=0.;for(int i=0;i<2;i++){float x=abs(abs(b.x-.1*float(i)*q.y-float(i)*.6)-.74);r=max(r,smoothstep(.17,.05,x)*smoothstep(.30,.55,vn(q*.3+2.+float(i)*7.)));}return r;}
float Hs(vec2 q){vec2 W=vec2(.824,.566);float s=dot(q,W),t=q.x*-W.y+q.y*W.x;t+=1.1*(vn(q*.33+3.)-.5)+.35*(vn(q*1.1+8.)-.5);float a=vn(vec2(t*1.15+s*.10,s*.30+7.)),b=vn(vec2(t*3.1,s*.75+2.)),k=smoothstep(.35,.65,vn(q*.19+33.)),h=.16*pow(1.-abs(a*2.-1.),1.6)*(.35+.65*k)+.055*(1.-abs(b*2.-1.))*k;h+=.16*vn(q*.42)+.05*vn(q*1.7+4.)+.018*vn(q*6.1)+.009*vn(q*15.)+.0045*vn(q*31.);h-=.09*rut(q);
 float rd=smoothstep(3.4,1.,abs(q.x+1.6*(vn(q.yy*.11+2.)-.5)));if(rd>0.)for(int i=0;i<2;i++){vec2 g=q*vec2(1.5,1.15)+float(i)*5.3,j=floor(g);if(h2(j+float(i)*31.)<.42)continue;vec2 f=g-j-.5-.5*(vec2(h2(j+5.),h2(j+13.))-.5);float an=(h2(j+21.)-.5)*.9;f=vec2(f.x*cos(an)-f.y*sin(an),f.x*sin(an)+f.y*cos(an));float d=length(f*vec2(6.6,3.0));h-=rd*.050*smoothstep(1.,.55,d);h+=rd*.012*smoothstep(1.6,1.05,d)*smoothstep(.8,1.05,d);}return h;}
void main(){vec2 q=(v-.5)*${FE}.;float n1=vn(q*.16+4.),n2=vn(q*.8+9.),n3=vn(q*3.9),r=length(q);
 const float e=.040;float h=Hs(q),hx=Hs(q+vec2(e,0)),hy=Hs(q+vec2(0,e)),av=(Hs(q+vec2(.22,0))+Hs(q-vec2(.22,0))+Hs(q+vec2(0,.22))+Hs(q-vec2(0,.22)))*.25;vec3 N=normalize(vec3(h-hx,e*1.15,h-hy)),L=normalize(vec3(SUN.x,.44,SUN.z));
 float sh=(.46+.54*(.5+.5*N.y)*0.+.90*max(dot(N,L),0.))/(.46+.90*L.y);float c=(.90+.16*n1)*mix(1.,sh,.90)*(1.-clamp((av-h)*5.5,0.,.42))*(1.+clamp((h-av)*2.2,0.,.12));
 /* the old road, and the ways from the holes in the wall */vec2 b=q+vec2(1.6*(vn(q.yy*.11+2.)-.5),0);float tr=min(sg(b,vec2(0,33),vec2(.3,4)),sg(b,vec2(.3,4),vec2(3.0,-33)));float g=.46*smoothstep(3.6,.6,tr+(n2-.5)*2.4);
 g=max(g,.32*smoothstep(2.6,.4,min(sg(q,vec2(24.9,21.4),vec2(6,7)),sg(q,vec2(-27.4,18.3),vec2(-7,4)))+(n2-.5)*2.));g*=.35+1.0*vn(q*.55+20.);g+=(n3-.5)*.12*step(.05,g)+.34*rut(q)*smoothstep(.35,.7,vn(q*1.3+40.));
 for(int i=0;i<60;i++){if(uCo[i].z<=0.)continue;float d=distance(q,uCo[i].xy)-uCo[i].z*.85;if(d<2.4)c*=1.-.22*exp(-max(d,0.)*1.7);}
 float ic=smoothstep(.62,.74,vn(q*.17+51.)*.7+n2*.3)*smoothstep(4.,9.,r);
 float la=0.;for(int i=0;i<10;i++){if(uLa[i].z<=0.)continue;float d=distance(q,uLa[i].xy);la+=uLa[i].w*pow(max(1.-d/uLa[i].z,0.),2.);}
 o=vec4(clamp(c/1.25,0.,1.),clamp(g,0.,1.),ic,clamp(la,0.,1.));}`));
/* how the ground of the pass is painted: snow, what feet make of it, the old stones under it */
const TRW=56,CSNOW=`uniform sampler2D uTr;void main(){vec2 w=p.xz;vec3 n0=normalize(n),N,c;float wet=0.,deep=0.,ds=distance(p,uEye);
 if(p.y<-13.){/* mist in the depth */float m=vn(w*.040+uT*.02)*.6+vn(w*.10-uT*.03)*.4;o=vec4(fin(mix(uAm[3],uAm[4],.12)*(1.+(m-.5)*.16*exp(-ds*.012)),.5),1);return;}
 vec4 fm=max(abs(w.x),abs(w.y))<35.5?texture(uFm,w/${FE}.+.5):vec4(.78,0.,0.,0.);
 float rt=abs(n0.x)>abs(n0.z)?w.y:w.x;vec3 a=vec3((n0.y<.78?vec2(rt,p.y):w)*.29,21.),b=vec3(mat2(.94,.34,-.34,.94)*w*.36,1.);vec3 s=texture(uTex,a).rgb*1.3333,g_=vec3(.12);vec2 ns=(texture(uNm,a).xy-.5)*4.,ng=vec2(0),bx=dFdx(b.xy),by=dFdy(b.xy);
 float t=0.;vec2 rl=vec2(0);if(max(abs(w.x),abs(w.y))<27.9){vec2 u=w/${TRW}.+.5;t=texture(uTr,u).r;float nr=smoothstep(17.,8.,ds);if(nr>0.&&t>.004){const float e=1.2/1536.;rl=vec2(texture(uTr,u+vec2(e,0)).r-t,texture(uTr,u+vec2(0,e)).r-t)*nr;}}
 float n3=vn(w*2.3),tr=clamp(max(t*.92,fm.g)+min(t,fm.g)*.45,0.,1.);
 /* trodden it turns grey and glassy; where hundreds have walked the old slabs look out, black and wet *//* the slabs are looked up only where they can be seen */if(tr>.42){g_=textureGrad(uTex,b,bx,by).rgb*1.3333;ng=(textureGrad(uNm,b,bx,by).xy-.5)*4.;}float gone=smoothstep(.66,.95,tr+(n3-.5)*.34+(dot(g_,vec3(.33))-.10)*.9);
 c=s*mix(vec3(1.),vec3(.60,.585,.565),smoothstep(.08,.75,tr));c=mix(c,vec3(.215,.265,.300),fm.b*.55*(1.-tr));c=mix(c,g_*vec3(.62,.60,.58),gone*.90);c*=mix(fm.r*1.25,.80,smoothstep(.15,.6,t));
 vec2 nm=mix(ns*(1.-.4*tr),ng,gone)+rl*vec2(5.2)*(1.-gone);N=normalize(n0+vec3(nm.x,0.,nm.y)*.85);c*=1.-min(.42,length(rl)*1.15);
 /* where it is too steep for snow, the rock */float rk=n0.y>.97?0.:smoothstep(.84,.60,n0.y+(vn(vec2(rt,p.y)*.9)-.5)*.34+(vn(vec2(rt,p.y)*3.1)-.5)*.14);if(rk>0.)c=mix(c,texture(uTex,vec3(vec2(rt,p.y)*.30,22.)).rgb*1.3333,rk);
 c+=vec3(.95,.42,.13)*fm.a*fm.a*uFl*c*2.4;
 if(uSk.z<.999){float d=distance(w,uSk.xy);if(d<uSk.w*1.5+.6){float rr=uSk.z*uSk.w*1.45;float v_=abs(vn(w*1.7+vn(w*7.)*.22)-.5),h_=max(fwidth(v_),.003);c*=1.-.72*min(1.,(1.-uSk.z)*1.6)*smoothstep(.014+h_,.003,v_)*smoothstep(uSk.w,uSk.w*.25,d)*step(d,rr);}}
 if(p.y<.02)wet=gore(uBl,w,c,N,deep);
 {c*=litS(p,N,n0)*1.95;if(max(fm.b,gone)>.04)c+=sheen(p,N,(.10+.35*max(fm.b*(1.-tr),gone))*(1.-wet));}
 if(wet>.05){vec3 V=normalize(uEye-p),H=normalize(SUN+V);float f=pow(1.-max(dot(N,V),0.),4.);c+=vec3(.20,.12,.12)*wet*(.03+.50*f)*(.25+.75*deep)+uAm[4]*pow(max(dot(N,H),0.),60.)*wet*.6*(.2+.8*deep);}
 o=vec4(fin(mistS(fogc(c,p),p),.5),1);}`;
/* the three painters of the city, taught what snow is; they are made only when the pass is entered for the first time */
const SNOWP=[null,null,null],snowy=i=>{if(!SNOWP[i]){const s=[pCF,pCW,pCC][i].s;SNOWP[i]=prog(s[0],DEF(s[1].replace('/*SNOWGROUND*/',()=>CSNOW).replace('/* near the eye every stone',()=>SKYL+'/* near the eye every stone'),['SNOW','SKYA']))}};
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
let pAirS=null;const PUFF=20,WSP_=9,pfB=new Float32Array(PUFF*4),FLK=PHONE?210:320;
function passAir(f){pAirS=pAirS||prog(`#version 300 es
precision highp float;uniform mat4 uVP;uniform vec3 uEye,uR,uU;uniform float uT;uniform vec4 uB[${PUFF}];out vec3 q;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;float i=float(gl_InstanceID);vec3 p;float s,a;
 if(gl_InstanceID<${PUFF}){vec4 b=uB[gl_InstanceID];float t=b.w;if(t<=0.){gl_Position=vec4(9,9,9,1);return;}p=b.xyz;float big=step(1.,t);t=fract(t);s=mix(.07+.20*t,.22+.42*t,big);p.y+=t*mix(.10,.85,big);a=mix(.46,.26,big)*smoothstep(0.,.14,t)*pow(1.-t,1.4)*smoothstep(.9,2.4,distance(p,uEye));}
 else if(gl_InstanceID>=${PUFF+FLK}){/* mist breathes up from the drop */float t=fract(uT*.028+h(i)),A=mix(3.45,5.05,h(i+2.));p=vec3(sin(A)*(29.+4.*h(i+5.)),-3.6+4.6*t,cos(A)*(29.+4.*h(i+5.)))+vec3(-.6,0.,.9)*t*3.;s=mix(2.6,4.6,t);a=.30*smoothstep(0.,.3,t)*(1.-t)*smoothstep(3.,9.,distance(p,uEye));}
 else{vec3 b=vec3(28.,13.,28.);float v=.55+.5*h(i+7.);vec3 o=vec3(h(i),h(i+.37),h(i+.71))*b+vec3(uT*.55,-uT*v,uT*.38)+.22*vec3(sin(uT*.9+i),0.,cos(uT*.7+i*1.7));p=mod(o-uEye+b*.5,b)-b*.5;s=mix(.011,.024,h(i+3.));float d=length(p);a=.9*smoothstep(1.,2.2,d)*smoothstep(14.,8.,d);s=max(s,d*.0016);p+=uEye;if(p.y<0.){gl_Position=vec4(9,9,9,1);return;}}
 q=vec3(k,a);gl_Position=uVP*vec4(p+(uR*k.x+uU*k.y)*s,1);}`,`#version 300 es
precision mediump float;in vec3 q;out vec4 o;void main(){float d=max(1.-dot(q.xy,q.xy),0.);o=vec4(.80,.82,.86,q.z*d*d);}`);
 pfB.fill(0);let n=0;const add_=(x,y,z,t)=>{if(n<PUFF){pfB[n*4]=x;pfB[n*4+1]=y;pfB[n*4+2]=z;pfB[n*4+3]=t;n++}};
 for(const g of pools){const t=(g.t||0)*.22;if(n<7&&t>.02&&t<2.98)add_(g.x,.12,g.z,1+t%1)}
 for(const e of E){if(e.gone||e.st==='die'||e.st==='rise'&&e.rt<0||!alive(e))continue;const t=(time*.42+(e.slot||0)*.7)%1;if(t<.55&&Math.abs(e.x-P.x)<12&&Math.abs(e.z-P.z)<12)add_(e.x+Math.sin(e.yaw)*(.24+.25*t)*e.sc,1.60*(e.sc||1),e.z+Math.cos(e.yaw)*(.24+.25*t)*e.sc,t/.55*.98+.01)}
 const u=(gl.useProgram(pAirS.p),pAirS.u);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform3fv(u.uEye,eye);gl.uniform3fv(u.uR,rt);gl.uniform3fv(u.uU,up);gl.uniform1f(u.uT,time);gl.uniform4fv(u.uB||u['uB[0]'],pfB);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.bindVertexArray(vQ.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,PUFF+FLK+WSP_);gl.depthMask(true);gl.disable(gl.BLEND)}
/* ---------- the voice of the place: the wind of the pass or the rain of the siege, one long breath made once and played round and round, so it costs the phone nothing ---------- */
const airB=[null,null,null];let windS=null;
function loopB(k){const R=16000,L=R*14,o=new Float32Array(L),T=L+R,q=new Float32Array(T);let a=0,b=0,c=0,d=0,e=0,dr=0,dp=0;
 for(let i=0;i<T;i++){const t=(i%L)/L*TAU,g=.42+.30*Math.sin(t*2+1)+.20*Math.sin(t*5+2.2)+.08*Math.sin(t*11),n=Math.random()*2-1;c+=(n-c)*.045;d+=(c-d)*.045;
  if(k===1){/* a hollow whistle over a low roar */const f=2*Math.sin(Math.PI*(330+240*g+60*Math.sin(t*7))/R);a+=f*b;const h=n-a-.10*b;b+=f*h;q[i]=b*.055*Math.max(.12,g)+d*1.5*(.4+.6*g)}
  else{/* the even rush of rain, single heavy drops in it */a+=(n-a)*.36;b+=(a-b)*.06;e=a-b;if(Math.random()<.0016){dr=.5+.5*Math.random();dp=.10+.14*Math.random()}dr*=.985;q[i]=e*(.105+.03*g)+dr*Math.sin(i*dp)*.035+d*.5}}
 for(let i=0;i<L;i++){const k_=i<R?i/R:1;o[i]=q[i]*k_+(i<R?q[L+i]*(1-k_):0)}const B=ac.createBuffer(1,L,R);B.copyToChannel(o,0);return B}
function windTick(){const k=bio===4?1:bio===6?2:0,on=k&&ac&&ac.state==='running'&&mst&&OPT.snd>0;if(windS&&(!on||windS.k!==k)){const s=windS;windS=null;try{s.g.gain.setTargetAtTime(0,ac.currentTime,.3);s.stop(ac.currentTime+1.5)}catch(e){}}if(!on||windS)return;
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=airB[k]||(airB[k]=loopB(k));s.loop=true;g.gain.value=0;g.gain.setTargetAtTime(k===1?.34:.42,ac.currentTime,1.2);s.connect(g).connect(mst);s.start();s.g=g;s.k=k;windS=s}
