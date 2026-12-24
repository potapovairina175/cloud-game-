/* ---------- the city: places that follow one another ----------
   2 the gates, 3 a street, 4 the market. Only the place one stands in is alive; the next one is laid stone by stone in the spare
   moments of every frame, and one passes into it through a closed vault that is the same on both sides. */
const OFF=54,CNAME={2:'Ворота',3:'Улица',4:'Рынок'},CDEEP={2:.22,3:.40,4:.58};
/* where one may walk, and the corners by which one goes round a wall */
const CLAND={2:[[0,6.5,0,21,14.5,1],[0,-10.5,0,3.2,4.6,1],[0,-24,0,4,10.6,1]],
 3:[[0,-13.5,0,4,7.5,1],[5,-4,0,9,3.5,1],[10,5,0,4,9,1],[5,14,0,9,3.5,1],[0,18.4,0,3.4,3,1]],4:[[0,0,0,22,21,1]]},
 NODES={2:[[0,-5.6],[0,-15]],3:[[0,-15],[0,-4],[10,-4],[10,14],[0,14],[0,20]],4:[]},
 VN=[0,25.65,0,3,6.25,1],VS_=[0,-28.35,0,3,6.25,1],LINK=[0,-21,0,2.6,2.4,1];
/* stones are thrown into heaps as soon as they are cut, so no single frame has to carry them all */
function*raise_(k){const cols_=[],fires_=[],lamps=[],gates_=[],lands=CLAND[k].slice();if(k>2)lands.push(VS_,LINK);if(k<4)lands.push(VN);
 const H=[new Map,new Map,new Map],flush=()=>{for(let i=0;i<G.length;i+=27){const ux=G[i+9]-G[i],uy=G[i+10]-G[i+1],uz=G[i+11]-G[i+2],vx=G[i+18]-G[i],vy=G[i+19]-G[i+1],vz=G[i+20]-G[i+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(nx*nx+ny*ny+nz*nz<1e-14)continue;const d=nx*(G[i+3]+G[i+12]+G[i+21])+ny*(G[i+4]+G[i+13]+G[i+22])+nz*(G[i+5]+G[i+14]+G[i+23]),l=G[i+8],mx_=(G[i]+G[i+9]+G[i+18])/3,mz=(G[i+2]+G[i+11]+G[i+20])/3,b=H[l===3?2:l===19||l===9||rimOf(lands,mx_,mz)<-6?0:1],c=Math.floor(mx_/12)+50+(Math.floor(mz/12)+50)*100;let q=b.get(c);if(!q)b.set(c,q=[]);for(const o of d<0?[0,18,9]:[0,9,18])for(let j=0;j<9;j++)q.push(G[i+o+j])}G.length=0};
 const cr=(a,b)=>a+(b-a)*sr(),at=(x,z,y)=>{const c=Math.cos(y),s=Math.sin(y);return(a,b,d)=>[x+a*c+d*s,b,z-a*s+d*c]},solid=(x,z,r)=>cols_.push([x,z,r]);
 /* a fire, how large, and the light it throws */
 const flame=(x,y,z,s=1,l=1)=>{fires_.push([x,y,z,s]);if(l)lamps.push([x,y+.6*s,z,4.2*l,1.75*l,.52*l,9+8*Math.min(1.4,s)])},
 brazier=(x,z,h=1.25)=>{prism(x,z,0,.16,.62,.55,8,2);for(let q=0;q<3;q++){const t=q/3*TAU;tube([[x+Math.sin(t)*.42,.1,z+Math.cos(t)*.42],[x+Math.sin(t)*.14,.7*h,z+Math.cos(t)*.14],[x+Math.sin(t)*.50,1.4*h,z+Math.cos(t)*.50]],[.07,.06,.05],5,5)}prism(x,z,.90*h,1.26*h,.16,.52,9,5);flame(x,1.2*h,z);solid(x,z,.60)},
 torch=(x,y,z)=>{const s=x>0?-1:1;tube([[x,y-.5,z],[x+s*.22,y-.12,z]],[.05,.05],4,5);prism(x+s*.24,z,y-.16,y+.06,.06,.13,6,5);flame(x+s*.24,y,z,.42,.72)},
 pane=(F,x,y,z,w,h,lit)=>{const u=lit?0:.5;quad(F(x-w/2,y,z),F(x+w/2,y,z),F(x+w/2,y+h,z),F(x-w/2,y+h,z),(q=>[q[0]-F(0,0,0)[0],0,q[2]-F(0,0,0)[2]])(F(0,0,1)),[[u+.12,.10],[u+.38,.10],[u+.38,.92],[u+.12,.92]],22)},
 dark=(F,x0,x1,y0,y1,z)=>quad(F(x0,y0,z),F(x1,y0,z),F(x1,y1,z),F(x0,y1,z),(q=>[q[0]-F(0,0,0)[0],0,q[2]-F(0,0,0)[2]])(F(0,0,1)),[[.71,.40],[.72,.40],[.72,.42],[.71,.42]],22),
 roof=(F,w,d,y,h,ov=.55)=>{const a=w/2+ov*.6,b=d/2+ov,n1=Math.hypot(h,b),s=Math.hypot(b,h+.35)/2,O=F(0,0,0),N=(p,u)=>[(p[0]-O[0]),u,(p[2]-O[2])];for(const e of[-1,1]){quad(F(-a,y-.35,e*b),F(a,y-.35,e*b),F(a,y+h,0),F(-a,y+h,0),N(F(0,0,e*h/n1),b/n1),[[0,0],[a,0],[a,s],[0,s]],21);const g=F(e*(w/2),0,0);quad(F(e*w/2,y,-d/2),F(e*w/2,y,d/2),F(e*w/2,y+h,0),F(e*w/2,y+h,0),N(g,0),[[0,0],[d/2,0],[d/4,h/2],[d/4,h/2]],20)}},
 /* a house: stone below, timber above, each floor leaning out over the street. fire: how it burns */
 house=(x,z,yaw,w,d,st,fire=0)=>{const F=at(x,z,yaw),b=(a,y,c,hx,hy,hz,l)=>{const p=F(a,y,c);box(p[0],p[1],p[2],hx,hy,hz,yaw,l)};let y=3.1,o=0;b(0,1.55,0,w/2,1.55,d/2,1);b(0,3.05,0,w/2+.08,.12,d/2+.10,2);const n=Math.max(1,Math.round(w/2.3));
  const dr=sr()*n|0;for(let i=0;i<n;i++){const u=(i-(n-1)/2)*w/n;if(i===dr){const p=F(u,0,d/2+.03),q=F(0,0,1),r=F(0,0,0);quad(F(u-.62,0,d/2+.04),F(u+.62,0,d/2+.04),F(u+.62,2.35,d/2+.04),F(u-.62,2.35,d/2+.04),[q[0]-r[0],0,q[2]-r[2]],[[0,0],[.62,0],[.62,1.18],[0,1.18]],23);b(u,2.44,d/2+.05,.80,.10,.10,2)}else pane(F,u,.75,d/2+.04,1.15,1.7,fire||sr()<.28)}
  for(let f=0;f<st;f++){o+=.32;const h=2.75;b(0,y+h/2,o/2,w/2+.06*f,h/2,d/2+o/2,20);b(0,y+.06,o/2+.03,w/2+.12+.06*f,.11,d/2+o/2+.06,23);for(let i=0;i<n;i++){const u=(i-(n-1)/2)*w/n;if(sr()<.86)pane(F,u,y+.62,d/2+o+.05,1.0,1.65,fire?1:sr()<.34)}y+=h}
  if(fire>1){/* the roof has fallen in: black rafters against the flame */for(let i=0;i<5;i++){const u=(i-2)*w/4.6;for(const e of[-1,1]){const p=F(u,y-.1,e*d/2),q=F(u+cr(-.3,.3),y+d*cr(.25,.5),e*d*cr(.02,.2));tube([p,q],[.12,.08],4,8)}}const p=F(0,y+.3,0),q=F(w*.28,y-.4,d*.2),v=F(-w*.25,y-1.2,d/2+o+.15);fires_.push([p[0],p[1],p[2],3.0],[q[0],q[1],q[2],2.2],[v[0],v[1],v[2],1.3]);const m=F(0,3.2,d/2+2);lamps.push([m[0],m[1],m[2],3.6,1.35,.32,15.5])}
  else{const r_=(d+o)*cr(.62,.85);const Q=at(F(0,0,o/2)[0],F(0,0,o/2)[2],yaw);roof(Q,w,d+o,y,r_);const c=F(w*cr(-.3,.3),y+r_*.55,-d*.12);box(c[0],c[1]+.7,c[2],.34,r_*.42+.5,.34,yaw,1);if(sr()<.6&&w>4){const e=Q(0,0,d*.22);for(const s of[-1,1]){}}if(fire){const v=F(w*.22,y-2.1,d/2+o+.12);fires_.push([v[0],v[1],v[2],1.15]);const m=F(0,3.0,d/2+1.6);lamps.push([m[0],m[1],m[2],2.2,.85,.22,11])}}},
 /* houses shoulder to shoulder along a line; face: where they look */
 row=function*(x0,z0,x1,z1,face,dep,hot=.0,min=4.4,max=6.4,st=2){const L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,nx=Math.sin(face),nz=Math.cos(face),n=Math.max(1,Math.round(L/((min+max)/2)));for(let i=0;i<n;i++){const w=L/n,t=(i+.5)*w,d=dep*cr(.9,1.1),f=sr()<hot?(sr()<.55?2:1):0;house(x0+ux*t-nx*d/2,z0+uz*t-nz*d/2,face,w-.06,d,Math.max(1,st+(sr()*2|0)),f);flush();yield}},
 tower=(x,z,r,h,top=1)=>{prism(x,z,-9,h,r*1.12,r,10,1,.3);prism(x,z,h,h+.6,r*1.02,r*1.22,10,2,.3);prism(x,z,h+.6,h+1.5,r*1.22,r*1.22,10,1,.3);for(let i=0;i<10;i++){const a=.3+(i+.5)/10*TAU;box(x+Math.sin(a)*r*1.14,h+1.95,z+Math.cos(a)*r*1.14,r*.17,.5,.18,a,1)}if(top){prism(x,z,h+1.4,h+1.4+r*3.1,r*1.05,.02,10,21,.3);tube([[x,h+1+r*3.1,z],[x,h+2.6+r*3.1,z]],[.08,.01],4,5)}for(let i=0;i<4;i++){const a=i*1.571+.3,F=at(x+Math.sin(a)*r*.99,z+Math.cos(a)*r*.99,a);pane(F,0,h*.62,.06,.9,1.7,sr()<.6);pane(F,0,h*.30,.06,.7,1.4,sr()<.3)}},
 wall=(x0,z0,x1,z1,t,h,y0=0)=>{const L=Math.hypot(x1-x0,z1-z0),a=Math.atan2(x1-x0,z1-z0),X=(x0+x1)/2,Z=(z0+z1)/2;box(X,(h+y0)/2,Z,t/2,(h-y0)/2,L/2,a,1);box(X,h+.10,Z,t/2+.16,.14,L/2,a,2);const n=Math.round(L/2.1);for(let i=0;i<n;i++){const u=(i+.5)/n;for(const s of[-1,1])box(x0+(x1-x0)*u+Math.cos(a)*s*(t/2-.16),h+.68,z0+(z1-z0)*u-Math.sin(a)*s*(t/2-.16),.17,.46,.58,a,1)}},
 /* a low black door in a wall, from which they pour. a: the way out of the place */
 mouth=(x,z,a,lit=1)=>{const F=at(x,z,a+Math.PI);dark(F,-1.25,1.25,0,2.9,.06);dark(F,-.8,.8,2.9,3.35,.06);for(const s of[-1,1]){const p=F(s*1.45,1.5,.10);box(p[0],p[1],p[2],.22,1.5,.22,a,2);const q=F(s*.95,3.25,.10);box(q[0],q[1],q[2],.55,.18,.22,a,2)}const p=F(0,3.65,.12);box(p[0],p[1],p[2],.7,.24,.24,a,2);if(lit){const q=F(1.95,2.3,.05);tube([[q[0],q[1]-.35,q[2]],F(1.95,2.28,.28)],[.045,.05],4,5);const f=F(1.95,2.36,.30);flame(f[0],f[1],f[2],.45,.6)}gates_.push({a,x,z})},
 barrel=(x,z)=>{prism(x,z,0,.5,.34,.42,8,23,x);prism(x,z,.5,1,.42,.34,8,23,x);solid(x,z,.42)},crate=(x,z,s,a)=>{box(x,s/2,z,s/2,s/2,s/2,a,23);solid(x,z,s*.62)},
 /* the vault between two places: the same stones, the same torches on both sides */
 vault=zc=>{for(const s of[-1,1]){box(s*4.4,2.6,zc,1.4,2.6,6.6,0,1);for(let i=0;i<4;i++){box(s*2.9,2.2,zc-5+i*3.33,.16,2.2,.28,0,2);tube([[s*2.9,4.2,zc-5+i*3.33],[s*1.7,4.85,zc-5+i*3.33],[0,5.05,zc-5+i*3.33]],[.24,.20,.18],5,2)}torch(s*3.0,2.35,zc-3.3);torch(s*3.0,2.35,zc+3.3)}quad([-3,5.2,zc-6.6],[3,5.2,zc-6.6],[3,5.2,zc+6.6],[-3,5.2,zc+6.6],[0,-1,0],[[0,0],[3,0],[3,6.6],[0,6.6]],1);box(0,6.0,zc,5.8,.8,6.6,0,1);quad([-3,0,zc-7],[3,0,zc-7],[3,0,zc+7],[-3,0,zc+7],[0,1,0],[[-1.5,(zc-7)/2],[1.5,(zc-7)/2],[1.5,(zc+7)/2],[-1.5,(zc+7)/2]],19)},
 pave=(x0,z0,x1,z1,l=19)=>quad([x0,0,z0],[x1,0,z0],[x1,0,z1],[x0,0,z1],[0,1,0],[[x0/2,z0/2],[x1/2,z0/2],[x1/2,z1/2],[x0/2,z1/2]],l),
 /* the front of a gate towards z, dir: which way it looks */
 arch=(z,dir)=>{for(const s of[-1,1]){box(s*3.75,2.7,z,.75,2.7,.5,0,2);prism(s*5.2,z+dir*.4,0,8.4,1.5,1.3,8,1,.2);prism(s*5.2,z+dir*.4,8.4,9.0,1.35,1.65,8,2,.2);prism(s*5.2,z+dir*.4,9.0,12.6,1.45,.02,8,21,.2);const F=at(s*5.2,z+dir*1.75,dir>0?0:Math.PI);pane(F,0,4.4,.02,.8,1.9,1)}box(0,5.75,z,4.4,.55,.55,0,2);box(0,7.6,z-dir*.2,4.2,1.5,.7,0,1);const F=at(0,z+dir*.52,dir>0?0:Math.PI);for(const u of[-2.2,0,2.2])pane(F,u,6.6,.02,1.2,2.1,1);for(let i=0;i<4;i++)box((i-1.5)*2.2,9.5,z-dir*.2,.6,.45,.7,0,1)};
 seed=9001+k*77;
 if(k===2){
  // the moat, the far bank where his night began, and the bridge with its fallen rails
  quad([-80,-3.4,-34.5],[80,-3.4,-34.5],[80,-3.4,-13],[-80,-3.4,-13],[0,1,0],[[-8,0],[8,0],[8,3],[-8,3]],9);lamps.push([-11,-1.5,-24,3.2,.85,.18,15],[11,-1.5,-24,3.2,.85,.18,15]);
  quad([-60,-.02,-80],[60,-.02,-80],[60,-.02,-34.4],[-60,-.02,-34.4],[0,1,0],[[-30,-40],[30,-40],[30,-17],[-30,-17]],19);for(let i=0;i<16;i++){const x=-60+i*7.5;box(x+3.7,-4.6,-34.6,3.9,4.6,.6,0,1)}flush();yield;
  pave(-4.35,-34.6,4.35,-13);for(const s of[-1,1]){quad([s*4.35,-1.5,-34.6],[s*4.35,-1.5,-13],[s*4.35,0,-13],[s*4.35,0,-34.6],[s,0,0],[[0,0],[10,0],[10,.75],[0,.75]],1);for(let i=0;i<9;i++){const z=-33+i*2.3;if(sr()<.45){const h=cr(.35,.9);box(s*4.25,h/2,z,.16,h/2,cr(.5,1.0),0,1);if(h>.65)box(s*4.25,h+.05,z,.22,.07,.7,0,2)}}}
  quad([-4.35,-1.5,-34.6],[4.35,-1.5,-34.6],[4.35,-1.5,-13],[-4.35,-1.5,-13],[0,-1,0],[[0,0],[4,0],[4,10],[0,10]],1);for(const z of[-29,-22,-15.5]){box(0,-5.4,z,3.9,4,1.1,0,1);for(const s of[-1,1])prism(s*4,z,-9,-.9,1.2,.95,6,1,.3)}flush();yield;
  // behind him everything already burns
  for(let i=0;i<9;i++){const x=(i-4)*2.7+cr(-.5,.5),z=-36.5-cr(0,2.4);tube([[x-cr(.6,1.6),-.1,z],[x,cr(1.2,3.2),z+cr(-.6,.6)]],[.16,.10],4,8);fires_.push([x,.2+cr(0,.6),z+.5,cr(1.6,2.7)])}lamps.push([0,2.2,-35.5,4.2,1.7,.45,16]);for(const s of[-1,1]){/* a siege tower, half burnt */const X=s*11,Z=-41;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])tube([[X+a*2,0,Z+b*2],[X+a*1.6,9+cr(-2,2),Z+b*1.6]],[.24,.16],5,8);for(let y=2;y<9;y+=2.4)box(X,y,Z,1.9,.10,1.9,.05*y,8);fires_.push([X,3.2,Z+1.6,2.4],[X+.6,6,Z,2.0])}flush();yield;
  // the outer wall and the gatehouse
  for(const s of[-1,1]){box(s*32,1.5,-10.5,28.8,10.5,3,0,1);box(s*32,12.15,-10.5,28.8,.16,3.2,0,2);for(let i=0;i<13;i++)for(const q of[-1,1])box(s*(5.6+i*2.2),12.8,-10.5+q*2.8,.62,.5,.18,0,1);tower(s*7.6,-14.2,3.3,16.5);flush();yield;tower(s*24,-13.6,3.0,14);tower(s*6.9,-7.6,2.1,14.5);
   box(s*3.35,2.5,-13.7,.35,2.5,.45,0,2);box(s*3.35,2.5,-7.3,.35,2.5,.45,0,2);torch(s*3.2,2.4,-12.6);torch(s*3.2,2.4,-8.4);/* the leaves of the gate, torn off */flush();yield}
  box(0,8.6,-10.5,3.4,3.4,3,0,1);quad([-3.2,5.2,-13.6],[3.2,5.2,-13.6],[3.2,5.2,-7.4],[-3.2,5.2,-7.4],[0,-1,0],[[0,0],[3,0],[3,3],[0,3]],1);box(0,5.35,-13.75,3.7,.35,.4,0,2);box(0,5.35,-7.25,3.7,.35,.4,0,2);for(const[z,y]of[[-13.55,Math.PI],[-7.45,0]]){const F=at(0,z,y);for(const u of[-2.1,0,2.1])pane(F,u,7.4,.06,1.25,2.4,1)}for(let i=0;i<4;i++)for(const q of[-1,1])box((i-1.5)*1.9,12.5,-10.5+q*2.8,.55,.5,.18,0,1);pave(-3.4,-13.2,3.4,-7.8);
  {const p=[[-3.3,0,-6.9],[-3.9,0,-4.4]];tube([[-4.4,.18,-6.0],[-6.8,.22,-2.8]],[.0,.0],3,23);box(-6.6,.14,-4.4,2.4,.13,1.4,.5,23);box(6.9,1.6,-7.05,1.4,2.3,.14,.28,23)}flush();yield;
  // the yard
  pave(-22,-8.2,22,21.6);for(const s of[-1,1]){wall(s*22.4,-7.4,s*22.4,21.5,2.8,7);wall(s*3,22.4,s*24,22.4,2.8,7.6);flush();yield;tower(s*23.4,22.6,2.8,12.5);mouth(s*21.0,1.5,s*Math.PI/2);mouth(s*21.0,14.5,s*Math.PI/2);mouth(s*13.5,21.0,0);flush();yield}
  arch(21.4,-1);vault(27);flush();yield;
  // what stands behind the walls
  yield*row(25,24,25,-7,-Math.PI/2,7,.35,5.5,7.5,3);yield*row(-25,-7,-25,24,Math.PI/2,7,.35,5.5,7.5,3);yield*row(6.5,27,24,27,Math.PI,8,.4,5.5,7,3);yield*row(-24,27,-6.5,27,Math.PI,8,.4,5.5,7,3);for(const[x,z,r,h]of[[-15,38,3.2,24],[17,40,3.0,27],[-34,14,3.2,22],[35,6,3.0,23],[3,46,2.6,30]])tower(x,z,r,h);flush();yield;
  // fires, a gallows, carts: little, so that nothing hides the fight
  brazier(-9,2.5);brazier(9,2.5);brazier(-9,14.5);brazier(9,14.5);brazier(-17.6,-4.8);brazier(17.6,-4.8);
  {const x=-15.6,z=8.2;for(const q of[-1,1]){prism(x,z+q*2.1,0,4.3,.17,.14,5,23,.4);solid(x,z+q*2.1,.26)}box(x,4.35,z,.14,.14,2.6,0,23);for(const q of[-1,0,1]){const Z=z+q*1.15,y=1.55+.2*q;tube([[x,4.3,Z],[x,y+1.45,Z]],[.022,.022],3,14);blob(x,y+1.32,Z,.13,.16,.14,14,7,6);tube([[x,y+1.22,Z],[x,y+.7,Z],[x,y+.25,Z]],[.12,.19,.13],6,5);for(const s of[-1,1]){tube([[x+s*.18,y+1.02,Z],[x+s*.25,y+.6,Z],[x+s*.22,y+.2,Z]],[.055,.05,.035],4,14);tube([[x+s*.09,y+.3,Z],[x+s*.09,y-.2,Z],[x+s*.08,y-.7,Z]],[.075,.06,.04],4,14)}}}
  {const x=15.4,z=8.6;box(x,.62,z,.85,.10,1.7,.3,23);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const F=at(x,z,.3),p=F(a*.95,.45,b*1.0),q=F(a*1.10,.45,b*1.0);tube([p,q],[.46,.46],10,23)}for(const q of[-1.2,0,1.2]){const p=at(x,z,.3)(0,0,q);solid(p[0],p[2],.95)}box(x,1.0,z-.4,.6,.30,.5,.7,23)}
  for(const[x,z]of[[19.3,5.6],[19.6,7],[-19.4,18.6],[-18.2,19.4],[18.6,18.9]])barrel(x,z);crate(-19.2,-1.4,1.1,.3);crate(4.6,19.6,1.0,.2);crate(-4.8,19.4,1.2,.5);
  // the winches of the portcullis stand by the wall on both sides
  for(const[x,z]of WINCH){box(x,.5,z,.34,.5,.24,0,2);solid(x,z,.40)}
  // the stand of the ballista
  box(BAL[0],7.75,BAL[1]+.4,1.7,.18,1.5,0,23);
  for(let i=0;i<70;i++){const x=cr(-20,20),z=i<14?cr(-33,-15):cr(-6,20);if(i<14&&Math.abs(x)>3.8||cols_.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.2))continue;if(i%3===0)box(x,.05,z,cr(.08,.3),.07,cr(.08,.25),cr(0,3),1);else if(i%3===1)prism(x,z,0,cr(.7,1.3),.025,.016,4,23,i,cr(-.5,.5));else if(i%9===2)blob(x,.09,z,.13,.11,.15,7,6,4)}
 }
 if(k===3){
  for(const[a,b,c,d]of[[-4.2,-21.4,4.2,-7.4],[-4.2,-7.6,14.2,-.4],[5.8,-.6,14.2,10.6],[-4.2,10.4,14.2,17.6],[-4.2,17.5,4.2,21.6]])pave(a,b,c,d);vault(-27);arch(-21.2,1);vault(27);arch(21.4,-1);flush();yield;
  yield*row(-4,-20.8,-4,-.4,Math.PI/2,6,.30);yield*row(4,-7.6,4,-20.8,-Math.PI/2,5.5,.0);yield*row(4.2,-7.5,14,-7.5,0,6,.5);
  // the block one goes round
  yield*row(5.6,-.5,-4,-.5,Math.PI,4.6,.0);yield*row(6,10.3,6,-.4,Math.PI/2,4.6,.5);yield*row(-4,10.5,5.6,10.5,0,4.6,.35);
  yield*row(14,17.5,14,-7.4,-Math.PI/2,6,.38);yield*row(14,17.5,4.2,17.5,Math.PI,5,.6);yield*row(-4,10.6,-4,21.2,Math.PI/2,6,.3);
  for(const s of[-1,1])box(s*8.8,3,22.4,3.1,3,1.4,0,1);for(const[x,z,r,h]of[[-15,0,2.6,24],[25,14,3,26],[9,34,3,25],[-14,30,2.8,28],[22,-16,2.6,21]])tower(x,z,r,h);flush();yield;
  for(const[x,z]of[[-3.3,-9.5],[13.3,-6.7],[13.4,4],[-3.3,16.6]]){barrel(x,z)}crate(3.3,-17.4,1.1,.3);crate(12.9,16.4,1.2,.4);crate(6.8,9.8,1.0,.2);
  // beams and stones that fell from burning houses
  for(let i=0;i<34;i++){const q=CLAND[3][i%5],x=q[0]+cr(-1,1)*q[3]*.9,z=q[1]+cr(-1,1)*q[4]*.9;if(i%2)box(x,.06,z,cr(.1,.35),.08,cr(.1,.3),cr(0,3),i%4===1?8:1);else{const t=cr(0,3),l=cr(.4,1);tube([[x-Math.sin(t)*l,.07,z-Math.cos(t)*l],[x+Math.sin(t)*l,.07,z+Math.cos(t)*l]],[.07,.05],4,8)}}
 }
 if(k===4){
  pave(-22.4,-21.4,22.4,21.6);vault(-27);arch(-21.2,1);flush();yield;
  for(const s of[-1,1]){yield*row(s*6.6,-21,s*22,-21,0,7,.25,5,7);yield*row(s*22,s>0?21:-21,s*22,s>0?-21:21,-s*Math.PI/2,8,.35,5,7,3);yield*row(s*22,21,s*6.4,21,Math.PI,7,.3,5,7,3);for(const z of[-9,9])mouth(s*21.9,z,s*Math.PI/2);mouth(s*12,20.9,0);flush();yield}
  // the way north is still shut
  wall(-6.6,22.4,6.6,22.4,2.6,8);arch(21.4,-1);{const F=at(0,21.0,Math.PI);quad(F(-3,0,.05),F(3,0,.05),F(3,5.2,.05),F(-3,5.2,.05),[0,0,-1],[[0,0],[3,0],[3,2.6],[0,2.6]],23)}
  for(const[x,z,r,h]of[[-33,20,3.4,30],[32,24,3.4,28],[-14,36,3,34],[13,38,3,36],[-35,-8,3,24],[34,-10,3,26]])tower(x,z,r,h);flush();yield;
  // a dry fountain with a headless king
  prism(0,0,0,.75,2.7,2.6,12,2,.1);prism(0,0,.75,.80,2.25,2.2,12,1,.1);prism(0,0,0,2.2,.75,.6,8,1,.2);prism(0,0,2.2,2.45,.8,.8,8,2,.2);tube([[0,2.4,0],[.05,3.2,0],[0,4.0,.05],[0,4.5,.02]],[.52,.40,.46,.18],8,2);tube([[.4,3.9,0],[.8,3.3,.3],[.7,2.6,.6]],[.14,.12,.09],5,2);tube([[-.4,3.9,0],[-.9,4.3,.4],[-1.1,5.2,.5]],[.14,.11,.05],5,2);solid(0,0,2.75);
  // stalls
  for(const[x,z,a]of[[-9,-9,.3],[9.5,-8.5,-.4],[-10,8.5,2.8],[10,9.5,-2.7],[-15.5,.5,1.5],[15.5,-1,-1.6]]){const F=at(x,z,a);box(x,.5,z,1.5,.5,.55,a,23);for(const[p,q]of[[-1.5,-.7],[1.5,-.7],[-1.5,.8],[1.5,.8]]){const c=F(p,0,q);prism(c[0],c[2],0,2.4,.06,.05,4,23,.3)}quad(F(-1.8,2.6,-.9),F(1.8,2.6,-.9),F(1.8,2.1,1.2),F(-1.8,2.1,1.2),[0,1,0],[[0,0],[1.8,0],[1.8,1],[0,1]],20);quad(F(-1.8,2.58,-.9),F(1.8,2.58,-.9),F(1.8,2.08,1.2),F(-1.8,2.08,1.2),[0,-1,0],[[0,0],[1.8,0],[1.8,1],[0,1]],20);for(const u of[-1,0,1]){const c=F(u,0,0);solid(c[0],c[2],.62)}}flush();yield;
  for(const[x,z]of[[-5.5,-15],[5.5,-15],[-6,15],[6,15],[-18,-15],[18,-15],[-18,15],[18,15]])brazier(x,z);
 }
 flush();yield;
 // every heap goes to its place in one long list; near squares are drawn first
 let n=0;const N=H.map(m=>{let s=0;for(const v of m.values())s+=v.length/9;return s});n=N[0]+N[1]+N[2];const v=mkVao(n*36,[3,3,3],9),cells=new Map;let o=0;gl.bindVertexArray(null);
 for(let b=0;b<3;b++)for(const[c,q]of H[b]){const F=new Float32Array(q),e=cells.get(c)||{p:[[0,0],[0,0],[0,0]],b:[1e9,-1e9,1e9,-1e9]};for(let i=0;i<q.length;i+=9){if(q[i]<e.b[0])e.b[0]=q[i];if(q[i]>e.b[1])e.b[1]=q[i];if(q[i+2]<e.b[2])e.b[2]=q[i+2];if(q[i+2]>e.b[3])e.b[3]=q[i+2]}e.p[b]=[o,q.length/9];gl.bindBuffer(gl.ARRAY_BUFFER,v.b);gl.bufferSubData(gl.ARRAY_BUFFER,o*36,F);o+=q.length/9;e.x=(e.b[0]+e.b[1])/2;e.z=(e.b[2]+e.b[3])/2;e.r=Math.hypot(e.b[1]-e.b[0],e.b[3]-e.b[2])/2;cells.set(c,e);yield}
 const w={city:1,k,cells:[...cells.values()],v,n,n1:N[0],n2:N[0]+N[1],L:{cols:cols_,fires:fires_,PITS:[],GAPS:[],GATES:gates_},lands};
 yield*light_(w,lamps);yield*paint_(w,lands,cols_,lamps);return w}
/* the light of standing fires, a row at a time */
function*light_(w,L){const N=112,D=new Uint8Array(N*N*16*4),u=v=>Math.min(255,Math.sqrt(v/9)*255+.5);for(let j=0;j<N;j++){const z=(j+.5)/N*72-36,Q=L.filter(l=>Math.abs(l[2]-z)<l[6]);for(let k=0;k<8;k++)for(let i=0;i<N;i++){const x=(i+.5)/N*72-36,y=k+.5;let r=0,g=0,b=0,dx=0,dy=0,dz=0,s=0;if(i&&j&&i<N-1&&j<N-1)for(const l of Q){const a=l[0]-x,c=l[1]-y,e=l[2]-z,q2=a*a+c*c+e*e;if(q2>=l[6]*l[6])continue;const q=Math.sqrt(q2);let v=1-q/l[6];v*=v*BAKE;r+=l[3]*v;g+=l[4]*v;b+=l[5]*v;const lm=l[3],m=lm*v/(q+.15);dx+=a*m;dy+=c*m;dz+=e*m;s+=lm*v}
   const o=((k*N+j)*N+i)*4,o2=(((k+8)*N+j)*N+i)*4;s=s||1;D[o]=u(r);D[o+1]=u(g);D[o+2]=u(b);D[o2]=127.5+dx/s*127;D[o2+1]=127.5+dy/s*127;D[o2+2]=127.5+dz/s*127}if(j%3===2)yield}
 const t=gl.createTexture(),T=gl.TEXTURE_3D;gl.activeTexture(gl.TEXTURE6);gl.bindTexture(T,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(T,0,gl.RGBA8,N,N,16,0,gl.RGBA,gl.UNSIGNED_BYTE,D);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(T,p,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(T,p,gl.CLAMP_TO_EDGE);w.vol=t;yield}
/* the floor of the city: one painter for all places, he works in strips */
let pPave=null;const paver=()=>pPave||(pPave=prog(`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,LIB+`in vec2 v;uniform vec4 uLa[8];uniform vec3 uCo[60];uniform vec3 uHo[12];out vec4 o;void main(){vec2 q=(v-.5)*70.;float ed=-99.;for(int i=0;i<8;i++){vec2 d=uLa[i].zw-abs(q-uLa[i].xy);ed=max(ed,min(d.x,d.y));}
 float n1=vn(q*.34+4.),n2=vn(q*1.6+9.),n3=vn(q*6.),c=.52+.62*n1+.26*n2;c*=mix(.42,1.,smoothstep(-.3,1.5,ed));float mu=smoothstep(.56,.74,vn(q*.42+31.)*.72+n2*.28);mu=max(mu,.8*smoothstep(.9,.1,ed+n2*.9)*step(-.6,ed));
 /* wheels have worn two tracks */float ru=smoothstep(.16,.04,abs(abs(q.x+.5*sin(q.y*.21))-.85))*.35;c*=1.-ru*.5;c*=1.-.45*smoothstep(.60,.80,vn(q*.23+70.));
 float em=0.;for(int i=0;i<12;i++){float d=distance(q,uHo[i].xy);if(uHo[i].z>0.&&d<uHo[i].z){float k=1.-d/uHo[i].z;c*=1.-.35*k;vec2 g=floor(q*3.1);float h=h2(g+7.);vec2 f=(vec2(h2(g+11.),h2(g+17.))-.5)*.6;if(h>1.-.16*k)em=max(em,smoothstep(.10,.03,distance(q,(g+.5+f)/3.1)));}}
 for(int i=0;i<60;i++){if(uCo[i].z<=0.)continue;float d=distance(q,uCo[i].xy)-uCo[i].z*.85;if(d<2.)c*=1.-.50*exp(-max(d,0.)*2.4);}
 o=vec4(clamp(c/1.25,0.,1.),clamp(mu*(.55+.5*n3),0.,.9),em,0.);}`));
function*paint_(w,lands,C,lamps){const T2=gl.TEXTURE_2D,FZ=2048,t=gl.createTexture(),fb=gl.createFramebuffer(),vao=gl.createVertexArray();gl.activeTexture(gl.TEXTURE8);gl.bindTexture(T2,t);gl.texStorage2D(T2,12,gl.RGBA8,FZ,FZ);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(T2,an.TEXTURE_MAX_ANISOTROPY_EXT,4);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(T2,q,gl.CLAMP_TO_EDGE);gl.texParameteri(T2,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(T2,gl.TEXTURE_MAG_FILTER,gl.LINEAR);yield;
 const p=paver(),la=new Float32Array(32),co=new Float32Array(180),ho=new Float32Array(36);for(let i=0;i<8;i++){const q=lands[i];la.set(q?[q[0],q[1],q[3],q[4]]:[999,999,0,0],i*4)}C.slice(0,60).forEach((c,i)=>co.set(c,i*3));lamps.filter(l=>l[6]>10).slice(0,12).forEach((l,i)=>ho.set([l[0],l[2],l[6]*.42],i*3));yield;
 for(let s=0;s<16;s++){gl.useProgram(p.p);gl.uniform4fv(p.u.uLa,la);gl.uniform3fv(p.u.uCo,co);gl.uniform3fv(p.u.uHo,ho);gl.bindVertexArray(vao);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,T2,t,0);for(const q of[gl.BLEND,gl.DEPTH_TEST,gl.STENCIL_TEST,gl.CULL_FACE])gl.disable(q);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,s*128,FZ,128);gl.viewport(0,0,FZ,FZ);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);yield 1}
 gl.deleteFramebuffer(fb);gl.deleteVertexArray(vao);gl.activeTexture(gl.TEXTURE8);gl.bindTexture(T2,t);gl.generateMipmap(T2);w.ground=t;yield 1}
const freeW=w=>{gl.deleteVertexArray(w.v.v);gl.deleteBuffer(w.v.b);gl.deleteTexture(w.ground);gl.deleteTexture(w.vol)};
const whole=k=>{const g=raise_(k);for(;;){const r=g.next();if(r.done)return r.value}};
const bindW=()=>{gl.activeTexture(gl.TEXTURE8);gl.bindTexture(gl.TEXTURE_2D,W3.ground);gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_3D,W3.vol)};
/* a few stones in the time that is left of a frame */
function grow_(ms){if(!CT||!CT.gen)return;const t=performance.now();do{const r=CT.gen.next();if(r.done){CT.next=r.value;CT.gen=null;break}if(r.value)break}while(performance.now()-t<ms);bindW()}
/* ---------- things that move: a portcullis, a winch, a door, a ballista ---------- */
const WINCH=[[4.5,-6.8],[-3.45,-14.6]],BAL=[8.6,21.9],MESH={};
function forge(){if(MESH.port)return;const keep_=LANDS,s0=seed;LANDS=null;G.length=0;
 for(let i=0;i<9;i++){const x=(i-4)*.76;prism(x,0,.28,5.3,.085,.085,4,5,.785);prism(x,0,-.02,.28,.01,.10,4,5,.785)}for(let j=0;j<5;j++)tube([[-3.2,.9+j*.95,0],[3.2,.9+j*.95,0]],[.075,.075],4,5);MESH.port=pile();
 tube([[-.32,1.12,0],[.32,1.12,0]],[.20,.20],8,23);for(const q of[-1,1]){tube([[q*.38,1.12,0],[q*.46,1.12,0]],[.44,.44],10,5);for(let i=0;i<4;i++){const a=i*TAU/4+.4;tube([[q*.46,1.12,0],[q*.46,1.12+Math.cos(a)*.60,Math.sin(a)*.60]],[.045,.035],4,23)}}for(const u of[-.12,.12])tube([[u,1.25,.05],[u*.8,3.0,.12],[u*.6,6.4,.15]],[.055,.055,.055],4,4);MESH.winch=pile();
 box(0,2.65,0,3.05,2.65,.16,0,23);for(const y of[.7,2.6,4.5])box(0,y,0,3.08,.14,.20,0,5);for(let i=0;i<5;i++)for(const y of[.7,2.6,4.5])prism((i-2)*1.2,-.24,y-.07,y+.07,.09,.09,6,5);box(0,2.65,-.18,.10,2.6,.04,0,5);box(0,2.65,.18,.10,2.6,.04,0,5);MESH.door=pile();
 box(0,0,0,.20,.14,1.5,0,23);box(0,-.35,0,.5,.12,.5,0,23);prism(0,0,-.9,-.3,.35,.22,6,23);for(const q of[-1,1])tube([[q*.15,.05,1.2],[q*.9,.05,1.05],[q*1.6,.05,.55],[q*1.95,.05,-.05]],[.10,.09,.07,.035],5,5);for(const q of[-1,1])tube([[q*1.95,.05,-.05],[0,.10,-1.1]],[.02,.02],3,7);tube([[0,.20,-1.1],[0,.20,1.7]],[.05,.05],5,23);prism(0,1.7,.10,.30,.10,.10,4,5);MESH.bal=pile();
 tube([[0,0,-1.6],[0,0,1.3]],[.06,.06],5,23);tube([[0,0,1.3],[0,0,1.75]],[.13,.005],5,5);for(const a of[0,2.1,4.2])quad([0,0,-1.6],[Math.cos(a)*.28,Math.sin(a)*.28,-1.7],[Math.cos(a)*.24,Math.sin(a)*.24,-1.15],[0,0,-.9],[Math.sin(a),-Math.cos(a),0],[[0,0],[.3,0],[.3,.3],[0,.3]],23);MESH.bolt=pile();LANDS=keep_;seed=s0}
function props(u,vis){const D=(m,x,y,z,yaw=0,a=0,th=0,s=1)=>{pose_(u,x,y,z,yaw,a,th,s);gl.bindVertexArray(m.v.v);gl.drawArrays(gl.TRIANGLES,0,m.n)},c=CT;if(!c)return;gl.enable(gl.CULL_FACE);
 if(c.k===2){if(vis({x:0,z:-10.5}))D(MESH.port,0,c.port.y,-10.5);WINCH.forEach(([x,z],i)=>{if(vis({x,z}))D(MESH.winch,x,0,z,i?Math.PI/2:0)});D(MESH.bal,BAL[0],8.9-(c.bal.rc||0)*.1,BAL[1],c.bal.a)}
 if(c.k<4&&vis({x:0,z:21.6}))D(MESH.door,0,c.back.y,21.6);if(c.k>2&&vis({x:0,z:-32.4}))D(MESH.door,0,0,-32.4);
 const z=c.k===2||c.ph==='open'||c.ph==='lock'?32.4:-21.6;if(c.k<4&&c.ph!=='door'&&vis({x:0,z:32.4}))D(MESH.door,0,0,32.4,0,c.dh>0&&z>0?0:0,c.dh>0?-.02*Math.sin(c.dh*40)*c.dh*4:0);if(c.ph==='door')D(MESH.door,0,0,-21.6,0,0,c.dh>0?-.02*Math.sin(c.dh*40)*c.dh*4:0);
 for(const b of c.bolts)D(MESH.bolt,b.x,b.y,b.z,b.a,Math.PI/2+b.a,.30);
 gl.disable(gl.CULL_FACE);gl.uniformMatrix4fv(u.uMd,false,ONE4)}
/* ---------- the way through ---------- */
function setCity(w){const old=W3;for(const n in LISTS){LISTS[n].length=0;LISTS[n].push(...w.L[n])}bio=w.k;wd=0;ct=CDEEP[w.k];W3=w;BW=70;land=CLAND[w.k].slice();LANDS=w.lands;deep_=w.k===2?(x,z)=>z<-13.7&&z>-34.5&&Math.abs(x)>4.25:null;bindW();wearWild(0);if(old&&old.city&&old!==w)freeW(old)}
const edge_=o=>!o.hero&&o.z<-14&&o.z>-34;
const newCT=(k,o)=>Object.assign({k,ph:'fight',sp:k===2?[0,-30.5]:[0,-17],port:{y:4.5,v:0,s:0,t:0},bal:{s:0,t:3,a:Math.PI,f:0},bolts:[],back:{y:0,v:0},dh:0,hp:3,gen:null,next:null,ev:0,wt:0},o);
/* from the menu, or once more after a death */
function toCity(){forge();goPlace(0);const k=saveC?4:2,w=whole(k);CT=newCT(k);setCity(w)}
function cityStart(){const k=saveC?4:2;if(CT.gen||CT.next||CT.k!==k){if(CT.next)freeW(CT.next);if(W3.k!==k){const w=whole(k);setCity(w)}}CT=newCT(k);land=CLAND[k].slice();twin=null;$('go').textContent='Ещё раз'}
function cityBegin(){twin=null;gifts=[];if(saveC){wave=saveC.wave;perkAt=wave;for(const g of saveC.gifts){g.f(P);gifts.push(g)}P.hp=P.mx;P.ch=P.mch}$('wv').textContent=CNAME[CT.k]}
const openDoor=()=>{CT.ph='open';if(!CT.gen&&!CT.next&&CT.k<4)CT.gen=raise_(CT.k+1);CT.back.go=1;CT.wt=0;land.push(VN);msg(CT.k===2?'Город открыт':'Вперёд',2);SFX.horn()};
/* everything that lies in the vault moves with him; what is left behind is gone */
function shift_(dz){dropChain();const m=o=>{for(let b=0;b<NB;b++)o.M[b*12+11]+=dz;for(const c of o.cl||[]){for(const A of c.p===c.q?[c.p]:[c.p,c.q])for(let i=2;i<A.length;i+=3)A[i]+=dz;if(c.lp)c.lp[2]+=dz;c.vb=null}};P.z+=dz;P.pz+=dz;for(const f of P.ft){f.z+=dz;if(f.fz!==undefined)f.fz+=dz}m(P);rags=rags.filter(g=>g===P.vic);for(const g of rags){for(const A of[g.p,g.q])for(let i=2;i<A.length;i+=3)A[i]+=dz;g.z+=dz;m(g)}
 cam.z+=dz;for(const p of parts)p.z+=dz;trail=[];ghosts=[];pools=[];souls=[];shots=[];spears=[];burn=[];tele=[];waves_=[];falls=[];cuts.length=0;glints.length=rings.length=0;sk={x:0,z:0,t:1,r:2.8};E=[];queue=[];boss=null;
 const k=BN/BW,x0=(BW/2-3.4)*k|0,w=6.8*k|0,z1=(BW/2+20)*k|0,h=13.4*k|0,d=Math.round(dz*k),T=new Uint8Array(w*h);for(let j=0;j<h;j++)T.set(bMap.subarray((z1+j)*BN+x0,(z1+j)*BN+x0+w),j*w);bMap.fill(0);bWet.clear();for(let j=0;j<h;j++){const y=z1+j+d;if(y>=0&&y<BN)bMap.set(T.subarray(j*w,j*w+w),y*BN+x0)}for(let i=0;i<BG*BG;i++)bDirty.add(i);for(let j=(z1+d)/BT|0;j<=(z1+d+h)/BT;j++)for(let i=x0/BT|0;i<=(x0+w)/BT;i++)if(j>=0)bWet.set(j*BG+i,time)}
function pass_(){const w=CT.next,hp=CT.hp;setCity(w);shift_(-OFF);CT=newCT(w.k,{ph:'door',hp:Math.max(1,hp)});land=[VS_];if(w.k<4)CT.gen=raise_(w.k+1);$('wv').textContent=CNAME[w.k]}
function burstDoor(){const c=CT;c.ph=c.k===3?'walk':'fight';land=CLAND[c.k].slice();land.push(VS_,LINK);SFX.slam();SFX.slam();SFX.tear();shake=1;punch=.8;quake(0,-21.6,3,1);for(let i=0;i<50;i++)if(room())parts.push({x:rnd(2.6,-2.6),y:rnd(4.4,.2),z:-21.4,vx:rnd(3,-3),vz:rnd(11,3),vy:rnd(5,-1),c:WDC[i%3],s:rnd(.22,.06),l:rnd(1.2,.6),g:11});burst(30,0,1.5,-21,6,DST,.16,.9,3);
 if(c.k===3)c.back.go=1,c.back.y=4.8,land.push(VN);else{saveC={wave,gifts:gifts.slice()};nextWave=1.4;msg(CNAME[c.k],2)}}
/* what is struck besides flesh */
function hew(a,R,arc,pw){const c=CT;if(!c)return;let n=0;const near=(x,z,r)=>{const d=Math.hypot(x-P.x,z-P.z);return d<R+r&&(a==null||d<1||Math.abs(angd(a,Math.atan2(x-P.x,z-P.z)))<arc)};
 if(c.k===2&&c.port.s===0)for(const[x,z]of WINCH)if(near(x,z,.4)){n=1;c.port.s=1;c.port.v=5;known.n_port=9;SFX.clang();ring('dash',1.2,.6);burst(26,x,1.6,z,5,SPK,.05,.6,6);break}
 if((c.ph==='lock'||c.ph==='door')&&near(P.x,c.ph==='lock'?32.2:-21.8,.5)&&(a==null||Math.cos(a)>.1)){n=1;c.dh=.25;SFX.thud(1);SFX.bones();ring('log',1.4,.55);const z=c.ph==='lock'?32.1:-21.9;burst(20,P.x,1.4,z,4,WDC,.10,.7,9);if(c.hp>1||c.ph==='door')c.hp-=pw>1?1.5:1;if(c.ph==='door'&&c.hp<=0)burstDoor()}
 if(n){P.nh++;hitstop=Math.max(hitstop,.04);shake=Math.max(shake,.45)}}
/* iron bars and shut doors stop everybody */
function bars(o,r){const c=CT;if(!c)return 0;let h=0;if(c.k===2&&c.port.y<1.6&&Math.abs(o.x)<3.8){const d=o.z+10.5;if(Math.abs(d)<.22+r){o.z=-10.5+(d<0?-1:1)*(.22+r);h=1}}if(Math.abs(o.x)<3.6){if(c.k<4&&c.back.y<2){const d=o.z-21.6;if(Math.abs(d)<.3+r){o.z=21.6+(d<0?-1:1)*(.3+r);h=1}}if(c.k>2&&o.z<-32.1+r)o.z=-32.1+r}return h}
function drop_(){SFX.slam();SFX.clang();SFX.slam();shake=1;quake(0,-10.5,2.6,1);let n=0;for(const e of foes())if(e.z>-11.7-TY[e.ty].rad&&e.z<-9.3+TY[e.ty].rad&&Math.abs(e.x)<3.5){n++;const s=e.z>-10.5?1:-1;if(TY[e.ty].big){if(e.boss)hitFoe(e,0,s,{n:7});else kneel(e)}else{const g=hitFoe(e,0,s,{src:'boom',hard:1,how:n%2?'waist':'none',kb:1});if(g&&g.on&&g.on[4]&&!g.held&&n%2===0){const X=-e.x,Z=-10.5;g.pin=[[4,()=>CT&&CT.port.s<3&&CT.port.s?[X,.75,Z]:null]]}}}
 if(Math.abs(P.z+10.5)<.8&&Math.abs(P.x)<3.4)strike({x:P.x,z:-10.5,ty:'b'},{unp:1});if(n>1)msg('Решётка: '+n,1)}
function cityTick(dt,raw){const c=CT;if(!c)return;grow_(c.ph==='lock'?7:2.4);if(c.dh>0)c.dh=Math.max(0,c.dh-dt);
 const p=c.port;if(p.s===1){p.v+=60*dt;p.y-=p.v*dt;if(p.y<=0){p.y=0;p.s=2;p.t=0;drop_()}}else if(p.s===2){if((p.t+=dt)>5){p.s=3;SFX.chain()}}else if(p.s===3){p.y=Math.min(4.5,p.y+dt*2.0);if(Math.random()<dt*3)SFX.chain();if(p.y>=4.5){p.s=4;p.t=0;for(const g of rags)if(g.pin&&!g.held){g.pin=null;g.rest=0;g.still=0}}}else if(p.s===4&&(p.t+=dt)>5)p.s=0;
 if(c.k===2&&!p.s&&!c.hs&&foes().filter(e=>Math.abs(e.z+10.5)<4&&Math.abs(e.x)<3.6).length>2&&WINCH.some(w=>Math.hypot(w[0]-P.x,w[1]-P.z)<5))c.hs=hint_('port','Руби ворот: решётка раздавит толпу')||1;
 const b=c.back;if(b.go===1&&b.y<4.8)b.y=Math.min(4.8,b.y+dt*2.6);else if(b.go===2&&b.y>0){b.v+=30*dt;b.y-=b.v*dt;if(b.y<=0){b.y=0;SFX.slam();SFX.clang();shake=.9;quake(P.x,21.6,2,.6)}}
 if((c.ph==='open'||c.ph==='walk')&&P.z>24.6&&Math.abs(P.x)<3.2){c.ph='lock';b.go=2;b.v=0;c.hp=3;land=[VN];E=[];queue=[];falls=[];tele=[];boss=null}
 if(c.ph==='lock'&&b.y<=0){if(c.next){pass_();return}}
 if(c.ph==='door'&&!c.hd){c.hd=1;c.wt=0}
 if(c.ph==='walk')street(dt);bolt_(dt);
 for(const q of c.bolts)q.t+=dt;c.bolts=c.bolts.filter(q=>q.t<7);
 if(twin){twin.t-=dt;for(const e of foes())if(lured(e)&&(e.st==='move'||e.st==='atk'&&!e.dn)){const x=twin.x-e.x,z=twin.z-e.z,d=Math.hypot(x,z);if(d>1.25){const v=Math.min(6.5*dt,d-1.2);e.x+=x/d*v;e.z+=z/d*v;e.yaw+=angd(e.yaw,Math.atan2(x,z))*Math.min(1,dt*10)}}if(Math.random()<dt*30)burst(1,twin.x+rnd(.3,-.3),rnd(1.7,.2),twin.z+rnd(.3,-.3),.6,BLD,.07,.5,3);if(twin.t<=0){const q=twin;twin=null;SFX.gore();SFX.slam();shake=Math.max(shake,.5);burst(40,q.x,1,q.z,6,BLD,.11,.7,6);spray(130,q.x,1,q.z,0,1,7,3.1);splash(q.x,q.z,0,1,16,3);quake(q.x,q.z,2.4,.5);for(const e of foes()){const d=Math.hypot(e.x-q.x,e.z-q.z);if(d<2.7+TY[e.ty].rad)hitFoe(e,(e.x-q.x)/(d||1),(e.z-q.z)/(d||1),{src:'boom',hard:1,n:2,kb:6})}}}}
/* the walk through burning streets: somebody always comes round the corner, and roofs come down */
function street(dt){const c=CT,put=(s,x,z,r)=>{[...s].forEach((t,i)=>{const e=placeE(t,{at:{x:x+rnd(r,-r),z:z+rnd(1.6,-1.6)},dl:i*.12});e.cd=rnd(.9,.2)})};
 if(c.ev===0&&P.z>-18.5){c.ev=1;put('cccc',1.5,-3.6,3);put('x',9,-4,1)}else if(c.ev===1&&(P.x>4||P.z>-6&&!E.length)){c.ev=2;put('cccv',10,10,2.6);put('xx',11,14.5,1.5);c.rt=.8}else if(c.ev===2&&P.z>7){c.ev=3;put('cccc',1,14,2.6);put('v',2,15,1)}
 if(c.ev>1&&P.st!=='die'&&(c.rt-=dt)<=0){c.rt=rnd(3.2,2.1);rain(1,1.7,.1,1.6);if(!c.hr)c.hr=hint_('roof','Крыши рушатся! Уходи из круга')||1}}
/* the great crossbow on the wall: it looks for him, holds its breath, and pierces everyone on the line, its own people first */
function bolt_(dt){const c=CT,b=c.bal;if(c.k!==2)return;b.rc=Math.max(0,(b.rc||0)-dt*2);b.f=Math.max(0,b.f-dt);const on=wave>2&&c.ph==='fight'&&E.length&&P.st!=='die'&&P.z>-6.5&&!(boss&&boss.st==='sky');if(b.s===0){if(!on)return;const a=Math.atan2(P.x-BAL[0],P.z-BAL[1]);b.a+=cl(angd(b.a,a),-dt*.8,dt*.8);if((b.t-=dt)<=0){b.s=1;b.t=0;SFX.chain();hint_('bal','Баллиста! Уйди с линии в последний миг')}}
 else if(b.s===1){b.t+=dt;const a=Math.atan2(P.x-BAL[0],P.z-BAL[1]);b.a+=angd(b.a,a)*Math.min(1,dt*9);if(!on&&P.z<=-6.5){b.s=0;b.t=3;return}if(b.t>1.5){b.s=2;b.t=0;SFX.ready()}}
 else{b.t+=dt;if(b.t>.50){b.s=0;b.t=rnd(9,7)-(wave>4?0:1);b.f=.18;b.rc=1;const x=Math.sin(b.a),z=Math.cos(b.a);SFX.bow();SFX.spear();SFX.slam();shake=Math.max(shake,.7);let L=2;while(L<44&&rim(BAL[0]+x*L,BAL[1]+z*L)>-.4||L<4)L+=.5;b.L=L;let n=0;
   for(const e of foes()){const dx=e.x-BAL[0],dz=e.z-BAL[1],f=dx*x+dz*z,s=Math.abs(dx*z-dz*x);if(f>0&&f<L&&s<.70+TY[e.ty].rad){n++;hitFoe(e,x,z,{src:'thrust',hard:1,n:e.boss?5:9,kb:11})}}
   {const dx=P.x-BAL[0],dz=P.z-BAL[1],f=dx*x+dz*z,s=Math.abs(dx*z-dz*x);if(f>0&&f<L&&s<.72)strike({x:P.x-x,z:P.z-z,ty:'b'},{unp:1})}
   const X=BAL[0]+x*(L-1.2),Z=BAL[1]+z*(L-1.2);c.bolts.push({x:X,y:.75,z:Z,a:b.a,t:0});burst(26,X,.6,Z,5,DST,.10,.7,6);burst(12,X,.7,Z,4,SPK,.05,.4,6);if(n>1)msg('Своих: '+n,1)}}}
/* red lines on the ground: where it will fly, and which way the city lies */
function redLine(pt,x,z,a,L,u){const X=Math.sin(a),Z=Math.cos(a),n=L/.42|0;for(let i=2;i<n;i++){const d=i*.42,px=x+X*d,pz=z+Z*d;if(rim(px,pz)<-.3)break;pt(px,.07,pz,.055+.05*u,[1,.10+.25*Math.max(0,u-.7),.05])}}
function lines_(pt){const c=CT;if(!c)return;const b=c.bal;if(c.k===2){if(b.s){const u=b.s===2?1:.45+.3*b.t/1.5,X=Math.sin(b.a),Z=Math.cos(b.a);for(let i=0;i<120;i++){const d=1.5+i*.34,x=BAL[0]+X*d,z=BAL[1]+Z*d;if(rim(x,z)<-.3){if(i>8)break;continue}if(b.s===2||i%2)for(const s of b.s===2?[-1,0,1]:[0])pt(x+Z*s*.34,.07,z-X*s*.34,.06+.05*u,b.s===2?[1,.35,.12]:[1,.10,.05])}}if(b.f>0){const k=b.f/.18,X=Math.sin(b.a),Z=Math.cos(b.a);for(let i=0;i<b.L*3;i++)pt(BAL[0]+X*i/3,mix(1.2,.8,i/(b.L*3)),BAL[1]+Z*i/3,.085*k,[1,.8,.5])}
  if(c.port.s===0&&foes().some(e=>Math.abs(e.z+10.5)<5&&Math.abs(e.x)<4))for(const[x,z]of WINCH)if(Math.hypot(x-P.x,z-P.z)<9)for(let i=0;i<8;i++){const a=i/8*TAU+time*2;pt(x+Math.sin(a)*.62,.10,z+Math.cos(a)*.62,.07,[1,.55,.18])}}
 if(c.ph==='open'||c.ph==='walk'&&!E.length){const N=c.k===3?NODES[3].filter(q=>q[1]>P.z+1.5||Math.abs(q[1]-P.z)<4&&Math.abs(q[0]-P.x)>3):[],g=c.k===3&&!clear_(P.x,P.z,0,25)&&N.length?N.reduce((a,q)=>clear_(P.x,P.z,q[0],q[1])?q:a,N[0]):[0,24],D=Math.hypot(g[0]-P.x,g[1]-P.z),n=Math.min(26,D/.6|0);for(let i=0;i<n;i++){const u=((i+time*3.2)%n)/n;pt(P.x+(g[0]-P.x)*u,.08,P.z+(g[1]-P.z)*u,.04+.04*Math.sin(u*Math.PI),[.85,.06,.03])}}}
/* ---------- nobody runs into a wall when the way goes round it ---------- */
const clear_=(x,z,X,Z)=>{const d=Math.hypot(X-x,Z-z),n=Math.ceil(d/.9);for(let i=1;i<n;i++)if(rim(x+(X-x)*i/n,z+(Z-z)*i/n)<.25)return 0;return 1};
function detour(e,a){const N=NODES[CT.k];if(!N||!N.length)return a;if((e.dt_=(e.dt_||0)-1)<=0){e.dt_=14;e.wy=null;if(!clear_(e.x,e.z,P.x,P.z)){let m=-1;for(let i=0,b=1e9;i<N.length;i++){const d=Math.hypot(N[i][0]-P.x,N[i][1]-P.z);if(clear_(N[i][0],N[i][1],P.x,P.z)&&d<b){b=d;m=i}}let b=1e9;for(let i=0;i<N.length;i++){let d=Math.hypot(N[i][0]-e.x,N[i][1]-e.z);if(d<.8||!clear_(e.x,e.z,N[i][0],N[i][1]))continue;if(m>=0)for(let j=Math.min(i,m);j<Math.max(i,m);j++)d+=Math.hypot(N[j][0]-N[j+1][0],N[j][1]-N[j+1][1]);if(d<b){b=d;e.wy=N[i]}}}}
 return e.wy?Math.atan2(e.wy[0]-e.x,e.wy[1]-e.z):a}
/* ---------- waves of the city ---------- */
const rep=(o)=>Object.entries(o).map(([k,n])=>k.repeat(n)).join(''),CGUARD={1:rep({c:16}),2:rep({c:19,x:4}),3:rep({c:19,v:5,x:4}),4:rep({c:23,v:8,x:6}),5:'J'+rep({c:15,x:4,v:2}),6:rep({c:22,v:8,x:7}),7:rep({c:16,v:14,x:7}),8:rep({c:22,x:13,v:5}),9:rep({c:24,v:13,x:9}),10:'J'+rep({c:22,v:8,x:6})},GSAY={1:'Стража ворот',2:'Арбалетчики',3:'Баллиста заряжена',5:'Капитан на грифоне',8:'Стрелковая сотня',10:'Капитан на грифоне'};
function cityWave(){wave++;const c=CT,S=CGUARD[wave]||rep({c:14+wave|0,v:wave*.7|0,x:wave*.6|0})+(wave%5?'':'j'),L=[...S];moon=0;$('wv').textContent=CNAME[c.k]+' '+(c.k===2?wave+'/5':wave-5);SFX.horn();msg(GSAY[wave]||'Волна '+wave,1.6);queue=[];const J=L[0]==='J'?L.shift():wave>10&&wave%5===0?(L.pop(),'J'):null;if(P.more){const n=L.length*.35|0;for(let i=0;i<n;i++)L.push(L[i])}/* the first ranks are plain, then all together */for(const t of L)queue.splice(wave<3&&t!=='c'?2+Math.random()*(queue.length-1)|0:Math.random()*(queue.length+1)|0,0,t);if(J)queue.unshift(J);if(c.k===2&&wave===4&&!c.gen&&!c.next)c.gen=raise_(3);pump()}
/* returns 1 while the usual order of waves must wait */
function cityFlow(dt){const c=CT;if(!c)return 0;if(c.k===3||c.ph!=='fight')return 1;if(E.length)return 1;if(c.k===2&&wave>=5){if((c.wt+=dt)<1.6)return 1;if(perkAt!==wave){perkAt=wave;perkMenu();return 1}if(!c.evo){c.evo=1;pathMenu();return 1}openDoor();return 1}return 0}
/* ---------- after a master of the city falls, one of his powers changes for ever: he chooses which way ---------- */
const PATHS=[{n:'Кровавый двойник',d:'Рывок оставляет двойника из крови. Враги бросаются на него, и он взрывается',f:p=>p.twin=1},{n:'Рассечение',d:'Рывок рубит всех насквозь, а убийство возвращает заряд',f:p=>{p.dcut=1;p.reap=1}}];
function pathMenu(){mode='perk';freeMouse();letGo();msgT=0;$('msg').className='';$('perk').querySelector('h2').textContent='Рывок меняется навсегда';$('cards').innerHTML='';for(const p of PATHS){const b=document.createElement('button');b.className='card r1';b.innerHTML='<b></b><span></span><i></i>';b.children[0].textContent=p.n;b.children[1].textContent=p.d;b.children[2].textContent='Путь';b.onclick=()=>{if(mode!=='perk')return;p.f(P);gifts.push(p);mode='play';takeMouse();$('perk').className='off';SFX.perk();SFX.roar();burst(40,P.x,1,P.z,4,BLD,.08,.9,-1)};$('cards').append(b)}$('perk').className=''}
/* a double made of blood: they take it for him */
function leaveTwin(){if(!ct||twin||time<twinT)return;twinT=time+4.5;const p=Object.create(P);p.x=P.x;p.z=P.z;p.st='move';p.inv=9;p.mvx=p.mvz=0;p.wrath=0;p.hy=0;twin={x:P.x,z:P.z,t:1.7,p};ghosts.push({ty:'h',M:P.M.slice(),hid:P.hid.slice(),dis:.30,hold:1.7});SFX.orb()}
const lured=e=>!TY[e.ty].big&&e.st!=='rise'&&dst(e,twin)<7.5;
