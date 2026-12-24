/* ---------- arena geometry ---------- */
const G=[],AR=25.4,cols=[],fires=[];
const quad=(a,b,c,d,n,uv,l)=>{const P=[a,b,c,a,c,d],U=[uv[0],uv[1],uv[2],uv[0],uv[2],uv[3]];P.forEach((p,i)=>G.push(...p,...n,...U[i],l))};
const box=(x,y,z,hx,hy,hz,yaw,l)=>{const c=Math.cos(yaw),s=Math.sin(yaw),w=(a,b,d)=>[x+a*c+d*s,y+b,z-a*s+d*c],N=(a,b,d)=>[a*c+d*s,b,-a*s+d*c],k=.5,o=sr()*3|0;
 for(const[n,u,v,du,dv]of[[[0,0,1],[1,0,0],[0,1,0],hx,hy],[[0,0,-1],[-1,0,0],[0,1,0],hx,hy],[[1,0,0],[0,0,-1],[0,1,0],hz,hy],[[-1,0,0],[0,0,1],[0,1,0],hz,hy],[[0,1,0],[1,0,0],[0,0,-1],hx,hz]]){const H=[hx,hy,hz],p=(i,j)=>w(...[0,1,2].map(q=>(n[q]+u[q]*i+v[q]*j)*H[q]));quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),N(...n),[[o,0],[o+du*2*k,0],[o+du*2*k,dv*2*k],[o,dv*2*k]],l)}};
const prism=(x,z,y0,y1,r0,r1,n,l,rot=0,tilt=0)=>{for(let i=0;i<n;i++){const a=rot+i/n*TAU,b=rot+(i+1)/n*TAU,m=(a+b)/2,P=(t,r,y)=>[x+Math.sin(t)*r+tilt*(y-y0),y,z+Math.cos(t)*r],s=(r0-r1)/(y1-y0),q=Math.hypot(1,s),u0=i*r0*TAU/n*.5,u1=(i+1)*r0*TAU/n*.5;
 quad(P(a,r0,y0),P(b,r0,y0),P(b,r1,y1),P(a,r1,y1),[Math.sin(m)/q,s/q,Math.cos(m)/q],[[u0,y0*.5],[u1,y0*.5],[u1,y1*.5],[u0,y1*.5]],l);
 if(r1>.05){const c=[x+tilt*(y1-y0),y1,z];quad(P(a,r1,y1),P(b,r1,y1),c,c,[0,1,0],[[0,0],[.3,0],[.15,.3],[.15,.3]],l)}}};
/* ---------- arena: the drowned altar of a dead titan ---------- */
const tube=(pts,rad,n,l)=>{const L=pts.length,F=[];for(let i=0;i<L;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(L-1,i+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],m=Math.hypot(...t)||1;t=t.map(v=>v/m);let u=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],x=[u[1]*t[2]-u[2]*t[1],u[2]*t[0]-u[0]*t[2],u[0]*t[1]-u[1]*t[0]];m=Math.hypot(...x);x=x.map(v=>v/m);const y=[t[1]*x[2]-t[2]*x[1],t[2]*x[0]-t[0]*x[2],t[0]*x[1]-t[1]*x[0]];F.push([x,y])}
 for(const[k,m]of[[0,1],[L-1,L-2]])if(rad[k]>.06){const D=[0,1,2].map(q=>pts[k][q]-pts[m][q]),l2=Math.hypot(...D)||1,N=D.map(q=>q/l2),R=j=>{const a=j/n*TAU,c=Math.cos(a),s=Math.sin(a),[x,y]=F[k];return[0,1,2].map(q=>pts[k][q]+(x[q]*c+y[q]*s)*rad[k])};for(let j=0;j<n;j++)quad(R(j),R(j+1),pts[k],pts[k],N,[[0,0],[.3,0],[.15,.3],[.15,.3]],l)}
 let v=0;for(let i=0;i<L-1;i++){const P2=(k,j)=>{const a=j/n*TAU,c=Math.cos(a),s=Math.sin(a),[x,y]=F[k],r=rad[k];return[[pts[k][0]+(x[0]*c+y[0]*s)*r,pts[k][1]+(x[1]*c+y[1]*s)*r,pts[k][2]+(x[2]*c+y[2]*s)*r],[x[0]*c+y[0]*s,x[1]*c+y[1]*s,x[2]*c+y[2]*s]]},dl=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1],pts[i+1][2]-pts[i][2])*.5;
  for(let j=0;j<n;j++){const a=P2(i,j),b=P2(i,j+1),c=P2(i+1,j+1),d=P2(i+1,j),m=P2(i,j+.5)[1],w=l>=14?Math.max(1,Math.round(Math.max(...rad)*2.4))/n:rad[i]*TAU/n*.5;quad(a[0],b[0],c[0],d[0],m,[[j*w,v],[(j+1)*w,v],[(j+1)*w,v+dl],[j*w,v+dl]],l)}v+=dl}};
const bez=(a,b,c,d,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1,2].map(k=>a[k]*u*u*u+3*b[k]*u*u*t+3*c[k]*u*t*t+d[k]*t*t*t)});
const blob=(cx,cy,cz,rx,ry,rz,l,n=9,m=6,j=0)=>{const Q=(a,b)=>{const p=a/n*TAU,t=b/m*Math.PI,k=1+(j?j*(((a%n)*7+b*13)%5-2)*.2:0),N=[Math.sin(p)*Math.sin(t),Math.cos(t),Math.cos(p)*Math.sin(t)];return[[cx+N[0]*rx*k,cy+N[1]*ry*k,cz+N[2]*rz*k],N]};for(let b=0;b<m;b++)for(let a=0;a<n;a++){const A=Q(a,b+1),B=Q(a+1,b+1),C=Q(a+1,b),D=Q(a,b),N=Q(a+.5,b+.5)[1],w=rx/n*3;quad(A[0],B[0],C[0],D[0],N,[[a*w,b*w],[(a+1)*w,b*w],[(a+1)*w,(b+1)*w],[a*w,(b+1)*w]],l)}};
/* places that kill: lava pits and the broken edge above the fire sea */
const FR=26.6,PITS=[],GAP0=[TAU/6,TAU/2,TAU*5/6],GAPS=GAP0.slice(),GATES=[];
const inGap=(x,z)=>{const a=Math.atan2(x,z);return GAPS.some(g=>Math.abs(angd(g,a))<.155)},pitAt=(x,z,k=0)=>PITS.find(p=>Math.hypot(x-p[0],z-p[1])<p[2]+k);
/* the shape of a place. The arena is one circle. The forest is glades and trails between them: land is where one may walk now, LANDS everything that can ever be walked.
   A piece: x, z, half width and, for a trail, its other end */
let land=null,LANDS=null;
const segD=(q,x,z)=>{if(q.length<4)return Math.hypot(x-q[0],z-q[1]);const a=q[3]-q[0],b=q[4]-q[1],t=Math.max(0,Math.min(1,((x-q[0])*a+(z-q[1])*b)/(a*a+b*b)));return Math.hypot(x-q[0]-a*t,z-q[1]-b*t)};
/* a piece of six numbers is a rectangle: middle, nothing, half sides */
const inD=(q,x,z)=>{if(q.length<6)return q[2]-segD(q,x,z);const a=q[3]-Math.abs(x-q[0]),b=q[4]-Math.abs(z-q[1]);return a<0&&b<0?-Math.hypot(a,b):Math.min(a,b)};
const rimOf=(L,x,z)=>{let b=-1e9;for(let i=0;i<L.length;i++){const d=inD(L[i],x,z);if(d>b)b=d}return b};
/* steps to the edge: more than nothing inside */
const rim=(x,z)=>land?rimOf(land,x,z):AR-Math.hypot(x,z);
/* brings back whoever has come nearer to the edge than r */
function hold(o,r,L=land){if(!L){const d=Math.hypot(o.x,o.z);if(d>AR-r){o.x*=(AR-r)/d;o.z*=(AR-r)/d}return}let b=null,m=-1e9;for(const q of L){const d=inD(q,o.x,o.z);if(d>m){m=d;b=q}}if(m>=r)return;if(b.length>5){o.x=cl(o.x,b[0]-Math.max(0,b[3]-r),b[0]+Math.max(0,b[3]-r));o.z=cl(o.z,b[1]-Math.max(0,b[4]-r),b[1]+Math.max(0,b[4]-r));return}let x=b[0],z=b[1];if(b.length>3){const a=b[3]-x,c=b[4]-z,t=Math.max(0,Math.min(1,((o.x-x)*a+(o.z-z)*c)/(a*a+c*c)));x+=a*t;z+=c*t}const k=(b[2]-r)/(b[2]-m);o.x=x+(o.x-x)*k;o.z=z+(o.z-z)*k}
/* the way to the middle of the place */
const hub=o=>land?Math.atan2(land[0][0]-o.x,land[0][1]-o.z):Math.atan2(-o.x,-o.z);
/* where the city has no ground */let deep_=null;const floorY=(x,z)=>{if(land)return deep_&&deep_(x,z)?-6:0;if(x*x+z*z>FR*FR)return -30;for(let i=0;i<PITS.length;i++){const p=PITS[i],a=x-p[0],b=z-p[1],r=p[2]-.25;if(a*a+b*b<r*r)return -30}return 0};
const mkVao=(data,attrs,stride,usage)=>{const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,usage||gl.STATIC_DRAW);let o=0;attrs.forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,stride*4,o*4);o+=n});return{v,b}};
/* every triangle is turned face out, and the arena is laid in three piles: what never fades, what may, and what has two sides */
/* returns the ready buffer of a whole place */
function pile(CS_){const L=[[],[],[]];for(let i=0;i<G.length;i+=27){const p=k=>G.slice(i+k*9,i+k*9+9);let a=p(0),b=p(1),c=p(2);const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]<1e-14)continue;const d=n[0]*(a[3]+b[3]+c[3])+n[1]*(a[4]+b[4]+c[4])+n[2]*(a[5]+b[5]+c[5]);if(d<0){const t=b;b=c;c=t}const l=a[8],far=[a,b,c].every(q=>LANDS?rimOf(LANDS,q[0],q[2])<-7:Math.hypot(q[0],q[2])>30);{const K=L[l===3||l===11||l===15?2:l<.5||l===9||l===13||far?0:1];if(CS_){const n_=Math.floor((a[0]+b[0]+c[0])/3/CS_)+50+(Math.floor((a[2]+b[2]+c[2])/3/CS_)+50)*100;(K[n_]=K[n_]||[]).push(...a,...b,...c)}else K.push(...a,...b,...c)}}let cells=null;/* a large place is cut into squares: those behind the back are not drawn */if(CS_){cells=new Map;let o=0;for(let k=0;k<3;k++){const F=[];for(const n_ in L[k]){const l=L[k][n_],c=cells.get(n_)||{x:0,z:0,r:0,p:[[0,0],[0,0],[0,0]]};c.p[k]=[o,l.length/9];o+=l.length/9;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;if(c.b)[x0,x1,z0,z1]=c.b;for(let i=0;i<l.length;i+=9){x0=Math.min(x0,l[i]);x1=Math.max(x1,l[i]);z0=Math.min(z0,l[i+2]);z1=Math.max(z1,l[i+2]);F.push(l[i],l[i+1],l[i+2],l[i+3],l[i+4],l[i+5],l[i+6],l[i+7],l[i+8])}c.b=[x0,x1,z0,z1];c.x=(x0+x1)/2;c.z=(z0+z1)/2;c.r=Math.hypot(x1-x0,z1-z0)/2;cells.set(n_,c)}L[k]=F}cells=[...cells.values()]}
 const a=L[0].length/9,b=a+L[1].length/9,n=b+L[2].length/9,F=new Float32Array(n*9);let o=0;for(const l of L){F.set(l,o);o+=l.length}G.length=0;return{cells,v:mkVao(F,[3,3,3],9),n,n1:a,n2:b}}
const vQ=mkVao(new Float32Array([0,0,1,0,0,1,1,1]),[2],2),vS=mkVao(new Float32Array([-1,-1,3,-1,-1,3]),[2],2);
const PM=3200,pBuf=new Float32Array(PM*11),PS=11,vP=mkVao(pBuf,[4,4,3],11,gl.DYNAMIC_DRAW);
gl.bindVertexArray(vP.v);for(const i of[0,1,2])gl.vertexAttribDivisor(i,1);gl.bindVertexArray(null);
const SN=64,sBuf=new Float32Array(SN*2*5),vSw=mkVao(sBuf,[3,2],5,gl.DYNAMIC_DRAW);

