/* ---------- places ----------
   Each place has its own stones, columns, fires, pits and gates. The lists stay the same objects, only what lies in them changes. */
const LISTS={cols,fires,PITS,GAPS,GATES},WORLD=[];
function setPlace(k,lights){const w=pile(k?12:0);w.L={};for(const n in LISTS)w.L[n]=LISTS[n].slice();w.ground=ground(k);w.vol=gather(lights());WORLD[k]=w}
/* ---------- the dark forest: one wide glade ----------
   A little larger than the arena. SPOT: three corners round which things are set: the edge of the wood, the bones of a giant, the foot of the Tree */
const GLADE=[[0,0,28.5]],SPOT=[[-14,-11],[14.5,-8],[0,13.5]],WAYS_IN=[],THINGS={trees:[],caps:[]},SIDE=[],LAMPG=[];
/* the same shape for the painter of the floor: ed steps from the edge of everything, tr of the trails alone */
const LANDG=()=>GLADE.map(g=>`ed=max(ed,${g[2].toFixed(2)}-distance(q,vec2(${g[0].toFixed(2)},${g[1].toFixed(2)})));`).join(''),GCX=()=>SPOT[2].map(v=>v.toFixed(2)).join();
function growWoods(){for(const n in LISTS)LISTS[n].length=0;G.length=0;seed=4177;LANDS=GLADE;WAYS_IN.length=SIDE.length=0;LAMPG.length=0;for(const n in THINGS)THINGS[n].length=0;
 const cr=(a,b)=>a+(b-a)*sr(),mixp=(a,b,t)=>[0,1,2].map(i=>a[i]+(b[i]-a[i])*t),at=(p,t)=>{const x=t*(p.length-1),i=Math.min(p.length-2,x|0);return mixp(p[i],p[i+1],x-i)};
 const far_=(x,z)=>-rimOf(LANDS,x,z),near_=(x,z)=>{let b=null,m=-1e9;for(const q of LANDS){const d=q[2]-segD(q,x,z);if(d>m){m=d;b=q}}if(b.length<4)return b;const a=b[3]-b[0],c=b[4]-b[1],t=cl(((x-b[0])*a+(z-b[1])*c)/(a*a+c*c),0,1);return[b[0]+a*t,b[1]+c*t]};
 const rise=(x,z)=>{const d=far_(x,z)-4.6;return d<0?0:Math.min(4.6,d*.17)+(Math.sin(x*.31)*Math.cos(z*.27)+Math.sin(x*.12+z*.17))*.45*Math.min(1,d/6)};
 for(const a of[.72,1.42,2.12,2.80,3.48,4.16,4.86,5.56]){const q=GLADE[0];WAYS_IN.push({a,x:q[0]+Math.sin(a)*(q[2]-.2),z:q[1]+Math.cos(a)*(q[2]-.2)})}
 const gate_=(x,z,r)=>WAYS_IN.some(g=>Math.hypot(g.x-x,g.z-z)<r),put_=(g,a,R)=>{const x=SPOT[g][0]+Math.sin(a)*R,z=SPOT[g][1]+Math.cos(a)*R,k=Math.min(1,25.6/Math.hypot(x,z));return[x*k,z*k]},solid=(x,z,r)=>{const c=[x,z,r];cols.push(c);SIDE.push(c)},free_=(x,z,r)=>!cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+r);
 // the earth: a net of squares, flat where one walks
 {const q=4,N=22,V=(i,j)=>{const x=i*q,z=j*q;return[x,rise(x,z),z]};for(let j=-N;j<N;j++)for(let i=-N;i<N;i++){const A=V(i,j),B=V(i+1,j),C=V(i+1,j+1),D=V(i,j+1),d=far_(i*q+2,j*q+2),k=d>14?.25:.5;quad(A,B,C,D,[0,1,0],[A,B,C,D].map(p=>[p[0]*k,p[2]*k]),13)}}
 // moss that hangs from a branch
 const moss=(p,w,l)=>{const a=cr(0,TAU),x=Math.sin(a)*w/2,z=Math.cos(a)*w/2,u=cr(0,1);quad([p[0]-x,p[1]-l,p[2]-z],[p[0]+x,p[1]-l,p[2]+z],[p[0]+x,p[1]+.05,p[2]+z],[p[0]-x,p[1]+.05,p[2]-z],[Math.cos(a),.2,-Math.sin(a)],[[u,1],[u+w*.55,1],[u+w*.55,0],[u,0]],15)};
 // a claw of a branch with twigs like fingers
 const claw=(b,d,len,r,o)=>{const e=[b[0]+d[0]*len,b[1]+d[1]*len+len*.18,b[2]+d[2]*len],k=len*.30,p=bez(b,[b[0]+d[0]*len*.35+cr(-k,k)*.5,b[1]+len*cr(.18,.42),b[2]+d[2]*len*.35+cr(-k,k)*.5],[b[0]+d[0]*len*.7+cr(-k,k),b[1]+d[1]*len*.7+len*cr(.0,.4),b[2]+d[2]*len*.7+cr(-k,k)],e,o.sg||5);
  tube(p,p.map((_,i)=>r*Math.pow(1-i/(p.length-.7),.8)+.012),o.s||5,14);
  for(let i=0;i<(o.tw??3);i++){const t=cr(.45,.95),c=at(p,t),g=cr(0,TAU),l=len*cr(.16,.36);tube([c,[c[0]+Math.sin(g)*l*.5+d[0]*l*.4,c[1]+cr(-.1,.5)*l,c[2]+Math.cos(g)*l*.5+d[2]*l*.4],[c[0]+Math.sin(g)*l*.7+d[0]*l*.9,c[1]+cr(-.4,.9)*l,c[2]+Math.cos(g)*l*.7+d[2]*l*.9]],[r*.34,r*.18,.008],3,14)}
  if(o.moss)for(let i=0;i<o.moss;i++)moss(at(p,cr(.3,.95)),cr(.5,1.1),cr(1.1,2.8));return p};
 // a tree. h height, r at the foot, br branches, ro roots; lean pulls the crown towards the clearing
 const tree=(x,z,h,r,o={})=>{const g_=near_(x,z),X_=x-g_[0],Z_=z-g_[1],y=rise(x,z)-.25,a0=cr(0,TAU),R=Math.hypot(X_,Z_)||1,ln=o.lean||0,n=o.n||7,P=[];for(let i=0;i<=n;i++){const t=i/n,w=Math.sin(t*4.2+a0)*r*(.35+1.5*t);P.push([x+Math.cos(a0)*w-X_/R*ln*t*t,y+h*t,z+Math.sin(a0*1.3+t*3)*r*(.2+1.4*t)-Z_/R*ln*t*t])}
  tube(P,P.map((_,i)=>{const t=i/n;return r*((1-t)*.62+.16)*(1+.95*Math.exp(-t*n*.85))*(1+.10*Math.sin(i*2.3+a0))}),o.s||8,o.l||14);
  for(let k=0;k<(o.ro??6);k++){const a=a0+(k+cr(-.3,.3))/(o.ro??6)*TAU,l=r*cr(2.4,4.6),f=[x+Math.sin(a)*l,rise(x+Math.sin(a)*l,z+Math.cos(a)*l)-.10,z+Math.cos(a)*l],m=[x+Math.sin(a+.25)*l*.55,y+.25+r*cr(.25,.7),z+Math.cos(a+.25)*l*.55];tube([[x+Math.sin(a)*r*.45,y+r*cr(1.5,2.5),z+Math.cos(a)*r*.45],m,[x+Math.sin(a+.1)*l*.8,f[1]+.16+r*.12,z+Math.cos(a+.1)*l*.8],f],[r*.48,r*.34,r*.20,.03],5,14)}
  for(let k=0;k<(o.br??5);k++){const t=cr(o.lo||.5,.97),b=at(P,t),a=a0+k*2.4+cr(-.4,.4);let d=[Math.sin(a),cr(-.05,.5),Math.cos(a)];if(o.reach&&k<o.reach){const q=-1/R;d=[X_*q+cr(-.5,.5),cr(.05,.35),Z_*q+cr(-.5,.5)]}claw(b,d,h*cr(.22,.42)*(o.reach&&k<o.reach?1.25:1),r*cr(.20,.34),{moss:o.moss?(sr()<.6?o.moss:0):0,tw:o.tw,s:o.bs,sg:o.sg})}return P};

 // the wall of trees that lets nobody out: it follows the edge of glades and trails
 const edge=(off,step,f)=>{for(const q of GLADE){const n=Math.round(TAU*(q[2]+off)/step);for(let i=0;i<n;i++){const a=(i+cr(.3,.7))/n*TAU,x=q[0]+Math.sin(a)*(q[2]+off),z=q[1]+Math.cos(a)*(q[2]+off);if(far_(x,z)>off-.35)f(x,z,a)}}};
 const heart_=(x,z,r)=>Math.hypot(x,z-42)<r;
 edge(3.0,4.9,(x,z,a)=>{const o=cr(0,1.6);x+=Math.sin(a)*o;z+=Math.cos(a)*o;if(gate_(x,z,2.9)||heart_(x,z,9.5)||far_(x,z)<2.4)return;tree(x,z,cr(13,19),cr(.8,1.3),{lean:cr(0,3),reach:2,br:4,lo:.42,moss:2})});
 edge(1.7,4.4,(x,z,a)=>{if(gate_(x,z,2.6))return;const c=Math.cos(a),s=Math.sin(a),w=cr(2.6,4.6),p=[],h=cr(.4,1.3);for(let k=0;k<=6;k++){const u=(k/6-.5)*w,o=Math.sin(k*2+x)*.3;p.push([x+c*u+s*o,Math.sin(k/6*Math.PI)*h+.05,z-s*u+c*o])}tube(p,p.map((_,k)=>cr(.12,.23)*(k%6?1:.4)),5,14)});
 edge(8.2,6.4,(x,z,a)=>{const o=cr(0,4);x+=Math.sin(a)*o;z+=Math.cos(a)*o;if(far_(x,z)<6||heart_(x,z,12))return;tree(x,z,cr(16,23),cr(.9,1.4),{ro:0,br:4,lo:.45,tw:1,s:6,bs:4,sg:3,n:5})});
 for(let i=0;i<46;i++){const a=i/46*TAU+cr(-.06,.06),R=cr(47,72),x=Math.sin(a)*R,z=Math.cos(a)*R;if(far_(x,z)<13||heart_(x,z,15)||Math.abs(x)<9&&z>40)continue;tree(x,z,cr(19,31),cr(1,1.7),{ro:0,br:3,lo:.4,tw:0,s:4,bs:3,sg:3,n:4})}
 const stump=(x,z,r,h,sp=4)=>{prism(x,z,-.1,h,r*1.35,r,9,14,cr(0,6));for(let k=0;k<sp;k++){const t=k*TAU/sp+x;prism(x+Math.sin(t)*r*.6,z+Math.cos(t)*r*.6,h-.1,h+cr(.1,.5),r*.22,.01,4,14,t)}},
 log=(x,z,t,l,r=1,n=5)=>{const u=[Math.sin(t),Math.cos(t)],P=[];for(let k=0;k<=6;k++){const s=(k/6-.5)*l;P.push([x+u[0]*s,.30*r+Math.sin(k*1.3)*.06,z+u[1]*s])}tube(P,[.52,.42,.40,.38,.35,.32,.20].map(v=>v*r),8,14);for(let k=0;k<3;k++){const c=at(P,cr(.4,1));claw(c,[cr(-.8,.8),1,cr(-.8,.8)],cr(.8,1.7)*r,.09*r,{tw:1,sg:3,s:4})}for(let k=0;k<5;k++){const g=k/5*TAU;tube([P[0],[P[0][0]-u[0]*.4+Math.cos(t)*Math.sin(g)*.4*r,.35*r+Math.cos(g)*.4*r,P[0][2]-u[1]*.4-Math.sin(t)*Math.sin(g)*.4*r],[P[0][0]-u[0]*.7+Math.cos(t)*Math.sin(g)*.9*r,.40*r+Math.cos(g)*.85*r,P[0][2]-u[1]*.7-Math.sin(t)*Math.sin(g)*.9*r]],[.17*r,.10*r,.01],4,14)}for(let k=0;k<n;k++){const s=(k/(n-1)-.5)*l*.88;solid(x+u[0]*s,z+u[1]*s,.50*r)}},
 stone_=(x,z,h,a)=>{const tl=cr(-.12,.12);prism(x,z,-.2,h*.75,.62,.50,5,12,a,tl);prism(x+tl*h*.75,z,h*.75,h,.50,.22,5,1,a,tl);for(let k=0;k<4;k++)blob(x+cr(-.7,.7),.08,z+cr(-.7,.7),cr(.15,.35),cr(.10,.22),cr(.15,.35),1,6,4,.8);solid(x,z,.72)},
 /* a skull on a stake; its fire can be knocked down on foes */
 lamp=(x,z,i)=>{for(let k=0;k<4;k++){const t=k/4*TAU+i;tube([[x+Math.sin(t)*.62,-.05,z+Math.cos(t)*.62],[x+Math.sin(t+.9)*.24,.42,z+Math.cos(t+.9)*.24],[x+Math.sin(t+1.9)*.13,.95,z+Math.cos(t+1.9)*.13],[x+Math.sin(t+3)*.24,1.30,z+Math.cos(t+3)*.24]],[.10,.085,.06,.012],5,14)}blob(x,1.18,z,.19,.21,.23,7,9,7);blob(x,1.02,z+.10,.12,.09,.12,7,7,5);for(let k=0;k<5;k++){const t=cr(0,TAU);blob(x+Math.sin(t)*cr(.3,.6),.09,z+Math.cos(t)*cr(.3,.6),.12,.11,.14,7,7,5)}fires.push([x,1.24,z]);solid(x,z,.46);LAMPG.push({t:9})},
 hanged=(x,z)=>{const y=cr(4.4,5.6);tube([[x,19,z],[x+.04,y+1.5,z]],[.028,.028],3,14);blob(x,y+1.32,z+.05,.13,.16,.14,7,7,6);tube([[x,y+1.22,z],[x,y+.7,z],[x,y+.25,z]],[.12,.19,.13],6,5);for(const s of[-1,1]){tube([[x+s*.18,y+1.02,z],[x+s*.26,y+.6,z+.03],[x+s*.24,y+.2,z+.05]],[.055,.05,.035],4,7);tube([[x+s*.09,y+.3,z],[x+s*.10,y-.2,z+.03],[x+s*.09,y-.7,z]],[.075,.06,.04],4,14)}moss([x,y+.5,z+.06],.6,1.0)},
 /* a tree with living sap: this one falls where it is struck */
 sap=(g,a,R)=>{const[x,z]=put_(g,a,R);prism(x,z,-.1,.44,.74,.50,9,14,a);for(let k=0;k<5;k++){const t=a+k*1.257,l=cr(1.1,1.9);tube([[x+Math.sin(t)*.3,.42,z+Math.cos(t)*.3],[x+Math.sin(t+.2)*l*.55,.20,z+Math.cos(t+.2)*l*.55],[x+Math.sin(t+.1)*l,-.06,z+Math.cos(t+.1)*l]],[.24,.15,.03],5,14)}solid(x,z,.56);THINGS.trees.push({x,z,yaw:cr(0,TAU),st:0,th:0,w:0,a:0,t:0,hit:0,up:1})},
 cap_=(g,a,R)=>{const[x,z]=put_(g,a,R);THINGS.caps.push({x,z,yaw:cr(0,TAU),k:1,t:0})};
 // 0. the edge of the wood: stumps, the hanged, swords left in the leaves
 sap(0,.95,6.2);sap(0,3.05,7.0);sap(0,5.05,6.4);cap_(0,2.05,8.2);cap_(0,4.25,8.8);cap_(0,6.1,8.6);
 for(const[a,R]of[[1.75,4.6],[4.15,4.9],[5.75,9.6],[2.55,9.6]]){const[x,z]=put_(0,a,R),r=cr(.34,.5);stump(x,z,r,cr(.5,1.0));solid(x,z,r*1.2)}
 {const[x,z]=put_(0,4.75,9.9);log(x,z,3.4,4.4)}lamp(...put_(0,1.95,10.7),0);lamp(...put_(0,3.6,9.9),1);lamp(...put_(0,.05,9.8),2);for(const a of[.7,2.8,4.6])hanged(...put_(0,a,8.4));
 // 1. the graveyard of giants: ribs like a hall, a skull half in the earth, trunks that make the crowd come one after another
 {const g=SPOT[1],t=.62,u=[Math.sin(t),Math.cos(t)],v=[Math.cos(t),-Math.sin(t)],Q=(s,o,y)=>[g[0]+u[0]*s+v[0]*o,y,g[1]+u[1]*s+v[1]*o];
  for(let k=0;k<6;k++){const s=-4.6+k*1.85,w=2.75-.16*Math.abs(k-2.2),h=4.3-.28*Math.abs(k-2);for(const e of[-1,1]){if(k===3&&e>0)continue;const br=k===1&&e<0,p=bez(Q(s+.25,e*w*.92,-.3),Q(s,e*w*1.32,h*.55),Q(s-.1,e*w*.95,h*1.02),Q(s-.25,e*.16,h),9),n=br?6:p.length;tube(p.slice(0,n),p.slice(0,n).map((_,i)=>.21-.011*i),6,7);const c=Q(s+.25,e*w*.95,0);solid(c[0],c[2],.24)}}
  tube([-6.4,-4.6,-2.6,-.6,1.4,3.4,5.2].map((s,i)=>Q(s,Math.sin(i)*.10,i===0?2.2:i===6?2.4:4.1-.10*Math.abs(i-3))),[.10,.24,.29,.31,.30,.26,.12],7,7);for(let k=0;k<9;k++){const c=Q(-5+k*1.15,0,4.2);prism(c[0],c[2],3.9,4.75,.15,.03,4,7,t)}
  {const c=Q(8.4,.6,0);blob(c[0],.72,c[2],1.30,1.12,1.45,7,12,9);const f=Q(6.9,.9,0);blob(f[0],.48,f[2],.78,.58,.85,7,10,7);for(const e of[-1,1]){const o=Q(7.35,.75+e*.58,0);blob(o[0],.98,o[2],.34,.32,.34,9,8,6);tube(bez(Q(8.7,.6+e*1.0,1.2),Q(8.9,.6+e*2.3,2.0),Q(7.6,.6+e*3.0,2.6),Q(6.6,.6+e*2.3,3.5),9),[.36,.34,.31,.28,.24,.20,.16,.12,.07,.02],7,7)}for(let k=0;k<6;k++){const q=Q(6.25,.9+(k-2.5)*.24,0);prism(q[0],q[2],-.02,.36,.02,.075,4,7,k)}solid(c[0],c[2],1.35);solid(f[0],f[2],.75)}}
 {const[x,z]=put_(1,3.85,8.0);log(x,z,2.5,5.4,1.5,5)}{const[x,z]=put_(1,1.75,8.6);log(x,z,3.0,5.0,1.45,5)}
 sap(1,2.75,6.4);sap(1,5.05,7.8);sap(1,.95,10.4);cap_(1,2.35,10.2);cap_(1,4.75,3.6);cap_(1,.1,10.6);cap_(1,1.35,4.4);
 for(const[a,R,h]of[[5.75,10.8,2.9],[2.9,11.3,3.3],[4.05,11.4,2.3]]){const[x,z]=put_(1,a,R);stone_(x,z,h,a)}lamp(...put_(1,1.25,12.0),3);lamp(...put_(1,3.65,11.2),4);lamp(...put_(1,5.25,11.4),5);lamp(...put_(1,.15,9.2),6);
 // 2. the glade of the Tree: a ring of stones, roots that run from the Heart
 for(let i=0;i<5;i++){const[x,z]=put_(2,[1.15,2.05,3.1,4.15,5.05][i],[8.6,9.4,8.8,9.4,8.6][i]);stone_(x,z,cr(2.6,3.7),i)}
 sap(2,.55,9.8);sap(2,1.60,12.2);sap(2,4.70,12.2);sap(2,5.75,9.8);cap_(2,1.05,12.4);cap_(2,5.25,12.4);cap_(2,3.1,12.6);cap_(2,.0,6.0);
 lamp(...put_(2,.30,12.4),7);lamp(...put_(2,5.98,12.4),8);lamp(...put_(2,2.05,13.2),9);lamp(...put_(2,4.15,13.2),10);for(const a of[.9,2.6,3.7,5.3])hanged(...put_(2,a,10.8));
 for(let k=0;k<9;k++){const a=(k-4)*.30,P=[];for(let i=0;i<=7;i++){const s=i/7,l=13.5+k%3*2.4;P.push([Math.sin(a*(1-.4*s))*(4.5+s*4)*(k===4?1:1)+Math.sin(i*1.7+k)*.4,.55*(1-s)*(1-s)-.03+.04*Math.sin(i*2),32.5-s*l+Math.cos(i*1.3+k)*.3])}tube(P,P.map((_,i)=>.42*(1-i/7.6)+.02),6,14)}
 // gates: two trunks that grew into one another
 for(const g of WAYS_IN){const a=g.a,x=g.x+Math.sin(a)*.6,z=g.z+Math.cos(a)*.6,c=Math.cos(a),s=Math.sin(a),W=(f,y,o=0)=>[x+c*f-s*o,y,z-s*f-c*o];for(const q of[-1,1]){tube([W(q*2.0,-.2),W(q*1.85,1.2,.15),W(q*1.95,2.6,-.1),W(q*1.5,4.0,.1),W(q*.6,4.9),W(-q*.5,5.3,.12),W(-q*1.6,6.4)],[.62,.44,.40,.36,.32,.24,.03],7,14);for(let k=0;k<3;k++)tube([W(q*1.9,.9+k*.9),W(q*(2.6+k*.2),1.3+k*1.0,.2),W(q*(3.1+k*.3),1.1+k*1.5,-.1)],[.15,.10,.01],4,14)}for(let k=0;k<4;k++)moss(W(cr(-1.3,1.3),cr(4.2,4.9),.05),cr(.4,.8),cr(.6,1.3));quad(W(-1.55,.12),W(1.55,.12),W(1.55,4.7),W(-1.55,4.7),[-s,0,-c],[[.004,.004],[.996,.004],[.996,.996],[.004,.996]],3)}

 // roots across the earth, bones and swords in the leaves
 const any=()=>{for(;;){const x=cr(-28,28),z=cr(-28,28);if(far_(x,z)<-.8)return[x,z]}};
 for(let i=0;i<64;i++){const[x,z]=any(),t=cr(0,TAU),l=cr(1.2,3.4),P=[];for(let k=0;k<=5;k++){const s=(k/5-.5)*l;P.push([x+Math.sin(t)*s+Math.sin(k*1.9+i)*.18,Math.sin(k/5*Math.PI)*cr(.03,.10)-.03,z+Math.cos(t)*s+Math.cos(k*2.3+i)*.18])}tube(P,P.map((_,k)=>.02+.075*Math.sin((k+.4)/5.8*Math.PI)),5,14)}
 for(let i=0;i<84;i++){const[x,z]=any();if(!free_(x,z,.2))continue;if(i%4===0)blob(x,.10,z,.13,.12,.15,7,7,5);else if(i%4===1)prism(x,z,0,cr(.7,1.3),.032,.02,4,5,i,cr(-.35,.35));else{const t=cr(0,3),l=cr(.12,.3);tube([[x-Math.sin(t)*l,.05,z-Math.cos(t)*l],[x,.045,z],[x+Math.sin(t)*l,.05,z+Math.cos(t)*l]],[.05,.026,.05],4,7)}}
 /* the Heart of the forest: a tree with a face. It watches from the north */
 {const Z=42,y=rise(0,Z)-1;const P=[[0,y,Z],[.4,y+5,Z-.4],[-.5,y+10,Z-.9],[.3,y+16,Z-.5],[1.2,y+23,Z],[0,y+31,Z+1]];tube(P,[7.2,5.0,5.3,4.4,3.0,1.6],16,16);
  for(let k=0;k<13;k++){const a=k/13*TAU,l=cr(9,15),f=[Math.sin(a)*l,rise(Math.sin(a)*l,Z+Math.cos(a)*l)-.2,Z+Math.cos(a)*l];tube([[Math.sin(a)*3.4,y+cr(4,7),Z+Math.cos(a)*3.4],[Math.sin(a+.2)*6,y+cr(2,3.6),Z+Math.cos(a+.2)*6],[Math.sin(a+.1)*l*.8,f[1]+.8,Z+Math.cos(a+.1)*l*.8],f],[1.9,1.4,.8,.08],7,14)}
  for(const s of[-1,1]){blob(s*2.1,y+12.4,Z-4.9,1.35,.95,1.0,5,10,7);blob(s*2.0,y+12.3,Z-5.55,.78,.42,.55,9,9,6);tube([[s*.5,y+12.9,Z-5.7],[s*2.0,y+14.0,Z-6.0],[s*3.9,y+13.7,Z-4.6],[s*5.0,y+15.2,Z-3.2]],[.42,.66,.52,.06],6,14);tube([[s*.9,y+10.6,Z-5.6],[s*2.7,y+9.6,Z-5.7],[s*3.4,y+7.0,Z-5.2],[s*2.4,y+4.4,Z-5.6]],[.25,.52,.50,.12],6,14);
   for(let k=0;k<4;k++){const b=[s*cr(1.5,2.6),y+cr(17,25),Z-cr(0,1.5)],e=[s*cr(8,17),y+cr(19,31),Z-cr(6,19)],p=bez(b,[s*6,b[1]+cr(2,6),Z-3],[e[0]*.8,e[1]+cr(1,5),e[2]+4],e,7);tube(p,p.map((_,i)=>1.05*Math.pow(1-i/7.6,.85)+.04),6,14);for(let j=0;j<5;j++){const c=at(p,cr(.45,.98)),l=cr(1.6,3.8),g=cr(0,TAU);tube([c,[c[0]+Math.sin(g)*l*.5,c[1]+cr(-.2,1),c[2]+Math.cos(g)*l*.5-.6],[c[0]+Math.sin(g)*l,c[1]+cr(-1.4,1.2),c[2]+Math.cos(g)*l-1.2]],[.24,.13,.015],4,14)}for(let j=0;j<3;j++)moss(at(p,cr(.3,.95)),cr(1,2),cr(2.5,5))}}
  blob(0,y+7.3,Z-5.0,1.9,2.6,1.2,5,12,9);for(let k=-3;k<=3;k++){prism(k*.52,Z-5.95+Math.abs(k)*.14,y+8.4-Math.abs(k)*.22,y+9.7-Math.abs(k)*.28,.02,.24,5,14,k);prism(k*.50,Z-6.0+Math.abs(k)*.15,y+5.0+Math.abs(k)*.18,y+6.3+Math.abs(k)*.12,.26,.02,5,14,k)}blob(0,y+7.1,Z-5.5,1.15,1.9,.75,9,9,7,.3)}

 setPlace(1,()=>[...fires.map(f=>[f[0],f[1]+.9,f[2],1.25,2.55,1.70,12.0]),...THINGS.trees.map(c=>[c.x,2.2,c.z,.35,1.25,.70,5.5]),...THINGS.caps.map(c=>[c.x,.9,c.z,.30,1.05,.60,4.2]),[SPOT[2][0],.5,SPOT[2][1],.10,.34,.22,8]]);
 /* things that move: a tree with sap, a mushroom. Each is made once at the middle of the world and set where it is needed */
 const keep_=LANDS;LANDS=null;
 {const P=[];for(let i=0;i<=8;i++){const t=i/8;P.push([Math.sin(t*4)*.22*t*2,t*8.6,Math.cos(t*3.3)*.20*t*2-.1])}tube(P,P.map((_,i)=>.47*(1-i/9.4)+.05+.03*Math.sin(i*2.3)),9,18);const s0=seed;for(let k=0;k<7;k++){const t=.48+.074*k,a=k*2.4;claw(at(P,t),[Math.sin(a),cr(.1,.6),Math.cos(a)],cr(1.5,2.7),.13,{tw:3,sg:4,s:5,moss:k%2})}THINGS.tree=pile()}
 {const cup=(x,z,h,r)=>{tube([[x,-.05,z],[x+.04,h*.5,z],[x,h,z]],[r*.26,r*.17,r*.21],7,7);const N=12,V=(k,j)=>{const a=k/N*TAU,t=j/4*1.45,q=Math.sin(t)*r,y=h-.04+Math.cos(t)*r*.62;return[x+Math.sin(a)*q,y,z+Math.cos(a)*q]};for(let k=0;k<N;k++){for(let j=0;j<4;j++){const A=V(k,j+1),B=V(k+1,j+1),C=V(k+1,j),D=V(k,j),a=(k+.5)/N*TAU,t=(j+.5)/4*1.45,u=k/N*2;quad(A,B,C,D,[Math.sin(a)*Math.sin(t),Math.cos(t),Math.cos(a)*Math.sin(t)],[[u,(j+1)*.22],[u+2/N,(j+1)*.22],[u+2/N,j*.22],[u,j*.22]],17)}const A=V(k,4),B=V(k+1,4),c=[x,h-.10,z];quad(A,B,c,c,[0,-1,0],[[0,0],[.3,0],[.15,.3],[.15,.3]],7)}};cup(0,0,.92,.62);cup(.62,.28,.42,.32);cup(-.45,.52,.34,.26);cup(-.30,-.55,.52,.30);THINGS.cap=pile()}
 LANDS=keep_}
