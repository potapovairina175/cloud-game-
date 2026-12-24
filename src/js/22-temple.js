/* ---------- the temple ----------
   The kingdom of the elves begins and ends here: a round terrace over clouds, high in the mountains, under a full moon.
   As wide as the first arena and laid out like it: six doors, three places where the edge has fallen, slender stones to split the crowd.
   The stone is pale and plain. The more he kills, the redder the moon. */
const TS_=[[.25,7.9,4.8],[1.75,8.6,1.4],[3.3,8.2,3.6],[4.8,8.6,5.6],[.62,18.5,6.2],[2.0,17.5,2.2],[2.9,20.6,5.2],[3.9,16.4,6.6],[4.62,18.8,1.8],[5.45,20.4,5.4]],TC_=[[1.35,14.8,3],[3.62,12.8,2],[5.05,14.2,3],[2.28,21.6,3],[.25,14.6,2]],GT_=Array.from({length:6},(_,i)=>(i+.5)/6*TAU);
function*temple_(T){const{cols_,fires_,lamps,gates_,flush,cr,at,solid,portal,heap,jag,pane}=T,S=32,near=(a,L,w)=>L.some(g=>Math.abs(angd(g,a))<w);
 const drum=(x,z,y0,y1,r0,r1,l=S,n=14)=>prism(x,z,y0,y1,r0,r1,n,l,.2),block=(x,y,z,hx,hy,hz,t,l=S)=>box(x,y,z,hx,hy,hz,t,l);
 /* the terrace and the wall that holds it over the clouds */
 {const N=84,ed=i=>{const a=i/N*TAU,g=near(a,GAP0,.165);return(g?24.9+.5*Math.sin(i*5.3)+.35*Math.sin(i*2.1):26.95)};for(let i=0;i<N;i++){const a=i/N*TAU,b=(i+1)/N*TAU,m=(a+b)/2,R0=ed(i),R1=ed((i+1)%N),A=[Math.sin(a)*R0,0,Math.cos(a)*R0],B=[Math.sin(b)*R1,0,Math.cos(b)*R1],C=[Math.sin(a)*12,0,Math.cos(a)*12],D=[Math.sin(b)*12,0,Math.cos(b)*12],U=p=>[p[0]/2,p[2]/2];quad(A,B,D,C,[0,1,0],[U(A),U(B),U(D),U(C)],19);quad(C,D,[0,0,0],[0,0,0],[0,1,0],[U(C),U(D),[0,0],[0,0]],19);
   quad([A[0]*.94,-13,A[2]*.94],[B[0]*.94,-13,B[2]*.94],B,A,[Math.sin(m),-.1,Math.cos(m)],[[i,0],[i+1,0],[i+1,6.5],[i,6.5]],near(m,GAP0,.17)?28:S);
   if(near(m,GAP0,.19)&&i%2===0){const R=cr(24.4,25.4);prism(Math.sin(m)*R,Math.cos(m)*R,-.12,cr(.10,.30),cr(.3,.6),cr(.2,.4),5,28,cr(0,3),cr(-.2,.2))}}
  const q=150;quad([-q,-12,q],[q,-12,q],[q,-12,-q],[-q,-12,-q],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],13)}flush();yield;
 /* a low wall along the edge, and outside it slender piers that rise from the depth and carry pointed arches. Time has taken some */
 for(let i=0;i<60;i++){const a=(i+.5)/60*TAU;if(near(a,GAP0,.17)||near(a,GT_,.10))continue;const h=sr()<.16?cr(.15,.4):.62,x=Math.sin(a)*26.5,z=Math.cos(a)*26.5;block(x,h/2,z,1.40,h/2,.26,a);if(h>.6)block(x,h+.06,z,1.44,.07,.36,a,2)}
 {const N=30,P_=[];for(let i=0;i<N;i++){const a=(i+.5)/N*TAU,R=28.7,x=Math.sin(a)*R,z=Math.cos(a)*R,gone=near(a,GAP0,.16),low=!gone&&(i%7===3||i%11===8),h=gone?cr(-5,-1):low?cr(2.2,6):8.6;drum(x,z,-13,h,.86,.52,S,10);if(!gone&&!low){drum(x,z,8.4,8.7,.54,.74,2,10);drum(x,z,8.7,9.05,.74,.74,2,10)}else if(low)jag(x,z,.52,h,1.0,6);if(!gone)drum(x,z,.55,.85,.80,.72,2,10);P_.push([a,x,z,!gone&&!low])}
  for(let i=0;i<N;i++){const A=P_[i],B=P_[(i+1)%N];if(!A[3]||!B[3]){for(const[E_,O]of[[A,B],[B,A]])if(E_[3]){const dx=O[1]-E_[1],dz=O[2]-E_[2];tube([[E_[1],8.9,E_[2]],[E_[1]+dx*.10,10.1,E_[2]+dz*.10],[E_[1]+dx*.24,11.2,E_[2]+dz*.24]],[.34,.30,.20],7,S)}continue}
   const M=t=>[mix(A[1],B[1],t),0,mix(A[2],B[2],t)],Y=t=>9.0+3.7*Math.pow(Math.sin(Math.min(t,1-t)*Math.PI),.72)*(.86+.28*Math.min(t,1-t)*2),L=[];for(let k=0;k<=10;k++){const t=k/10,m=M(t);L.push([m[0],Y(t),m[2]])}tube(L,L.map(()=>.30),7,S);const m=M(.5),a=(A[0]+(B[0]<A[0]?B[0]+TAU:B[0]))/2;
   if(i%5!==2){block(m[0],13.75,m[2],3.02,.42,.46,a);block(m[0],14.25,m[2],3.02,.10,.62,a,2);for(let k=0;k<3;k++)if(sr()<.8)drum(m[0]+Math.cos(a)*(k-1)*1.9,m[2]-Math.sin(a)*(k-1)*1.9,14.3,cr(15.0,15.5),.16,.03,S,5)}else block(m[0]+Math.cos(a)*cr(-1,1),13.6,m[2]-Math.sin(a)*cr(-1,1),cr(.9,1.6),.35,.44,a)}}flush();yield;
 /* six doors of light, each between two plain towers */
 for(const a of GT_){portal(a,25.9,1.0);const c=Math.cos(a),n=Math.sin(a);for(const e of[-1,1]){const x=n*26.9+c*e*2.95,z=Math.cos(a)*26.9-n*e*2.95;drum(x,z,-13,6.6,.62,.46,S,8);drum(x,z,6.6,6.9,.48,.62,2,8);drum(x,z,6.9,10.2,.44,.03,S,8)}}flush();yield;
 /* standing stones, older than the temple */
 TS_.forEach(([a,R,h],i)=>{const x=Math.sin(a)*R,z=Math.cos(a)*R;drum(x,z,0,.20,1.02,.94,2,8);if(h>3){prism(x,z,.20,h,.60,.40,6,S,a,cr(-.012,.012));prism(x,z,h,h+1.0,.40,.03,6,S,a)}else{prism(x,z,.20,h,.60,.52,6,S,a);jag(x,z,.50,h,.7,6);for(let k=0;k<4;k++){const t=a+k*1.6,q=cr(1.2,2.0);prism(x+Math.sin(t)*q,z+Math.cos(t)*q,-.04,cr(.14,.34),cr(.18,.36),cr(.14,.28),5,S,cr(0,3),cr(-.2,.2))}}solid(x,z,.86)});
 /* what is left of an inner colonnade */
 for(const[a,R,n]of TC_)for(let k=0;k<n;k++){const t=a+(k-(n-1)/2)*2.7/R,x=Math.sin(t)*R,z=Math.cos(t)*R,h=k%2?cr(1.1,1.9):cr(3.4,5.4);block(x,.10,z,.66,.10,.66,t,2);drum(x,z,.20,.46,.60,.50,2,12);drum(x,z,.46,h,.46,.41);if(k%2){const q=t+1,p=(d,y)=>[x+Math.sin(q)*d,y,z+Math.cos(q)*d];tube([p(.95,.44),p(1.75,.44),p(2.75,.44)],[.44,.43,.41],14,S);solid(x+Math.sin(q)*1.3,z+Math.cos(q)*1.3,.50);solid(x+Math.sin(q)*2.2,z+Math.cos(q)*2.2,.50)}else if(sr()<.5){drum(x,z,h,h+.30,.42,.66,2,12);block(x,h+.44,z,.70,.14,.70,t,2)}else jag(x,z,.41,h,.8,7);solid(x,z,.60)}flush();yield;
 /* bowls of fire between the doors, on plain posts by the wall */
 for(const a of[0,TAU/6+.42,TAU/3,TAU/2+.42,TAU*2/3,TAU*5/6+.42]){const x=Math.sin(a)*24.4,z=Math.cos(a)*24.4;drum(x,z,0,.16,.52,.46,2,8);drum(x,z,.16,1.15,.26,.20,S,8);drum(x,z,1.15,1.50,.20,.50,24,10);fires_.push([x,1.42,z,1.05]);lamps.push([x,2.0,z,3.0,1.35,.42,10.5]);solid(x,z,.52)}
 /* long cloths of the elves hang from the arches */
 for(const i of[1,5,10,14,19,24,28]){const a=(i+1)/30*TAU;if(near(a,GAP0,.2)||near(a,GT_,.13))continue;const F=at(Math.sin(a)*28.4,Math.cos(a)*28.4,a+Math.PI);T.cloth_(F,0,8.9,0,1.5,5.2,31)}
 for(let i=0;i<46;i++){const a=cr(0,TAU),R=26-Math.abs(cr(-1,1))*3,x=Math.sin(a)*R,z=Math.cos(a)*R;if(near(a,GT_,.12)||cols_.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.4))continue;const s=cr(.08,.26);prism(x,z,-.05,s*.9,s,s*.8,5,i%3?S:28,cr(0,3),cr(-.2,.2))}flush();yield;
 for(let i=2;i<G.length;i+=9);
 /* far away: peaks, and the towers of the kingdom on their shoulders. All of it goes into one picture */
 const G0=G.splice(0);
 for(let i=0;i<34;i++){const a=i/34*TAU+cr(-.06,.06),R=cr(118,150),h=cr(4,26),w=cr(26,44);prism(Math.sin(a)*R,Math.cos(a)*R,-30,h,w,cr(.5,2),7,28,cr(0,3),cr(-.12,.12));prism(Math.sin(a+.05)*(R-14),Math.cos(a+.05)*(R-14),-30,h*cr(.4,.7),w*.7,1,6,28,cr(0,3))}yield;
 const spire=(x,z,y,h,r)=>{drum(x,z,y-24,y+h,r*1.15,r*.82,S,10);drum(x,z,y+h,y+h+.8,r*.84,r*1.25,2,10);drum(x,z,y+h+.8,y+h+r*1.6,r*.95,r*.86,S,10);drum(x,z,y+h+r*1.6,y+h+r*8.5,r*1.02,.03,S,10);const t=Math.atan2(-x,-z);for(let k=0;k<4;k++){const F=at(x+Math.sin(t+(k-1.5)*.5)*r*1.0,z+Math.cos(t+(k-1.5)*.5)*r*1.0,t+(k-1.5)*.5);pane(F,0,y+h*(.25+.2*((k*3)%4)),.12,.8,2.6,sr()<.55)}};
 /* the sanctuary behind the northern doors: a tall front with a round window, a stair of light to it */
 {const Z=62,F=at(0,Z,Math.PI),b=(u,y0,y1,d,hx,hz,l=S)=>{const p=F(u,0,d);box(p[0],(y0+y1)/2,p[2],hx,(y1-y0)/2,hz,Math.PI,l)};for(let i=0;i<13;i++){const u=(i-6)*2.1;b(u,-20,30-Math.abs(i-6)*2.6,0,1.06,7)}for(const e of[-1,1]){spire(e*17.5,Z-2,0,34,3.6);spire(e*28,Z+6,-4,22,2.6);for(let k=0;k<3;k++){pane(F,e*(5.2+k*2.9),6,7.1,1.3,9-k*1.6,1)}}for(let k=0;k<20;k++){const t=k/20*TAU,p=F(Math.sin(t)*3.9,19+Math.cos(t)*3.9,7.1);box(p[0],p[1],p[2],.68,.34,.35,Math.PI,2)}for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(Math.hypot(i-2,j-2)<2.4)pane(F,(i-2)*1.4,18.3+(j-2)*1.4,7.05,1.3,1.3,1);b(0,-20,2.2,8,2.6,1);for(let i=0;i<14;i++)b(0,-20,1.6-i*.12,9+i*1.7,3.2,.9)}
 for(const[a,R,y,h,r]of[[.62,72,4,24,2.4],[.80,84,10,36,3.4],[.98,78,2,18,2.0],[1.6,95,14,30,3.2],[1.85,88,6,22,2.4],[2.7,96,12,34,3.4],[3.05,80,0,20,2.2],[3.9,90,10,30,3.0],[4.15,82,4,40,3.8],[4.35,90,2,20,2.2],[5.2,88,12,26,2.8],[5.55,76,4,30,2.6],[5.72,86,8,18,2.2]])spire(Math.sin(a)*R,Math.cos(a)*R,y,h,r);yield;
 /* bridges between the towers */
 for(const[a,b,R,y]of[[.62,.80,77,14],[4.15,4.35,85,12],[5.55,5.72,80,16]]){const n=6;for(let i=0;i<n;i++){const t0=mix(a,b,i/n),t1=mix(a,b,(i+1)/n);tube([[Math.sin(t0)*R,y,Math.cos(t0)*R],[Math.sin(t1)*R,y,Math.cos(t1)*R]],[.9,.9],4,S)}}
 const FAR=new Float32Array(G);for(let i=8;i<FAR.length;i+=9)FAR[i]=CMAP[FAR[i]];G.length=0;G.push(...G0);yield;return FAR}
/* the floor of the temple: r light and dark, g moss, b the lines of the seal, a the glow of fires */
let pPaveT=null;const paverT=()=>pPaveT||(pPaveT=prog(`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,LIB+`in vec2 v;uniform vec3 uCo[60];uniform vec4 uLa[10];out vec4 o;
void main(){vec2 q=(v-.5)*${FE}.;float r=length(q),a=atan(q.y,q.x),ed=26.6-r,n1=vn(q*.21+4.),n2=vn(q*1.1+9.),n3=vn(q*4.3);
 float c=.74+.30*n1+.14*n2+.08*n3;c*=mix(.58,1.,smoothstep(-.4,3.2,ed+n2*1.4));
 float mo=.70*smoothstep(.52,.80,vn(q*.17+31.)*.6+vn(q*.52+5.)*.4)+.62*smoothstep(3.6,.2,ed+n2*2.2)+(n2-.5)*.24+(n3-.5)*.14;mo*=smoothstep(6.5,9.5,r+n2);
 /* eight circles meet in the middle; two rings and the words between them hold them */float w=.055,e=.045,l=0.;
 #define LN(d) l=max(l,smoothstep(w,w-e,abs(d)))
 if(r<8.2){LN(r-6.35);LN(r-7.40);LN(r-7.62);LN(r-1.05);if(r<6.35)for(int i=0;i<8;i++){float t=float(i)*.785398;LN(distance(q,vec2(cos(t),sin(t))*3.17)-3.17);}
  float id=floor((a+3.14159)/6.28318*40.);vec2 g=vec2((fract((a+3.14159)/6.28318*40.)-.5)*1.08,r-6.87);float k=h2(vec2(id,3.));if(k>.12){float d=abs(g.x)+step(.30,abs(g.y))*9.;d=min(d,abs(length(g-vec2(.0,k>.55?.12:-.12))-.11));d=min(d,length(vec2(max(abs(g.x)-.17,0.),g.y-(h2(vec2(id,7.))-.5)*.34)));l=max(l,smoothstep(.045,.012,d));}}
 LN(r-17.2);LN(r-17.45);
 l*=.55+.45*smoothstep(.25,.50,vn(q*1.7+3.));
 for(int i=0;i<60;i++){if(uCo[i].z<=0.)continue;float d=distance(q,uCo[i].xy)-uCo[i].z*.85;if(d<2.2){float k=exp(-max(d,0.)*2.1);c*=1.-.46*k;mo+=.34*k;}}
 float la=0.;for(int i=0;i<10;i++){if(uLa[i].z<=0.)continue;float d=distance(q,uLa[i].xy);la+=uLa[i].w*pow(max(1.-d/uLa[i].z,0.),2.);}
 o=vec4(clamp(c/1.25,0.,1.),clamp(mo,0.,1.),clamp(l,0.,1.),clamp(la,0.,1.));}`));
/* where they come from: the doors, and for the light-footed the arches over the wall */
function doorT(ty){if(ty.length<2&&wave>1&&'bsfaj'.includes(ty)&&Math.random()<.35)for(let i=0;i<14;i++){const a=rnd(TAU),s=Math.sin(a),c=Math.cos(a),x=s*24.2,z=c*24.2,d=Math.hypot(x-P.x,z-P.z);if(d<12||d>32&&i<8||GAPS.some(g=>Math.abs(angd(g,a))<.24)||GT_.some(g=>Math.abs(angd(g,a))<.16)||cols.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+.8))continue;return{x,z,a,leap:[s*28.4,c*28.4,x,z,9.4,.80]}}return doorOf(GATES)}
goPlace(0);
