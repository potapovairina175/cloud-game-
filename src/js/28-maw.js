/* ---------- the hour of horror ----------
   There is no god any more. The dark that lived in him breaks out: one boiling mass, mouths all over it, and before it a maw as wide as itself.
   It rolls over the field, throws out limbs, drags the living in, and with every one of them it grows. In the end it bursts, and he stands up out of the pool.
   The whole of it is one skin of a few thousand points: the card itself bends it into limbs, blisters and mouths, so on the side of the game there is next to nothing to count */
let MAW=null;const MO=10,BUB=20,LB=8,FC=4,MAWR=.98;
const ang3=(a,h)=>{const c=Math.sqrt(Math.max(0,1-h*h));return[Math.sin(a)*c,h,Math.cos(a)*c]};
/* a: where round him, h: how high, s: how wide, for a mass one metre thick. The largest look forward, back and up, for he is seen mostly from behind */
const MOUTHS=[[0,.16,.66],[3.14,.42,.50],[1.45,.10,.36],[-1.45,.12,.36],[2.35,.02,.30],[-2.30,.05,.31],[.75,.62,.30],[-.85,.60,.30],[2.55,.70,.26],[-2.6,.72,.27]];
const mawR=o=>MAW?MAWR*MAW.s*MAW.k:0;
function mawBorn(o){MAW={s:P.mawB?1.45:1,g:0,k:0,kv:0,t:0,yaw:o.yaw,yv:0,gr:0,n:0,ph:0,vx:0,vz:0,end:0,bite:0,sn:0,ln:null,
 m:MOUTHS.map((q,i)=>({a:q[0],h:q[1],s:q[2],o:.2,t:rnd(3),w:rnd(1.5,.8),r:rnd(.35,-.35),sn:0,da:0,dh:0})),b:Array.from({length:BUB},()=>({a:rnd(TAU),h:rnd(.95,-.05),r:0,R:rnd(.30,.12),t:-rnd(1.2),T:rnd(1.1,.5)})),l:Array.from({length:LB},()=>({a:0,h:.1,A:0,k:12,e:null})),f:Array.from({length:FC},(_,i)=>({a:rnd(TAU),h:rnd(.6,.25),k:0,t:-1-i*.5,r:rnd(.4,-.4)}))};
 inky(o.x,o.z,2.2,1.4);SFX.gore();spray(60,o.x,1.4,o.z,0,1,4,3.1,2)}
function mawClear(){if(!MAW)return;for(const l of MAW.l)if(l.e){const v=l.e.g;if(v){v.held=0;v.pin=null;v.dead=1;v.age=0}l.e=null}MAW=null}
/* the nearest mouth turns towards what is coming and snaps */
function snap_(a,h,big){const M=MAW;let b=null,m=9;for(let i=1;i<MO;i++){const q=M.m[i],d=Math.abs(angd(M.yaw+q.a+q.da,a))+Math.abs(q.h-h)*.8+(q.sn>.2?2:0);if(d<m){m=d;b=q}}if(b){b.sn=1;b.da+=cl(angd(M.yaw+b.a+b.da,a),-.9,.9);b.dh=cl(h-b.h,-.3,.3)}}
/* one is swallowed. He is seen for a moment longer: he beats, and then a face comes up under the skin */
function swallow(o,e){const M=MAW,x=e.x-o.x,z=e.z-o.z,d=Math.hypot(x,z)||.1,a=Math.atan2(x,z),R=mawR(o),v=slay(e,'none',0,0,0);M.n++;M.gr+=TY[e.ty].big?.22:P.grab5?.085:.055;o.wrath=Math.min(FURYT*o.furyk,o.wrath+.11);if(e.ty==='dog'){fallen_1(e);snap_(a,.1);return}
 if(!v||!v.on)return;v.vt=e.ty;fallen(v);const l=M.l.slice(2).find(q=>!q.e);if(!l||d<R*.75){v.held=0;v.gone=1;spray(50,e.x,1.1,e.z,x,z,3.4,1.4,2);SFX.gore();snap_(a,.25);return}
 v.held=1;v.drip=1.5;SFX.agony(e);l.a=a;l.h=.12;l.k=34;l.e={g:v,d0:d,t:0,a,n:0};snap_(a,.2);
 const q=l.e;v.pin=[[4,()=>[-(o.x+Math.sin(q.a)*q.d),.95+.35*Math.sin(Math.min(1,q.t*3)*Math.PI),o.z+Math.cos(q.a)*q.d]]];q.d=d}
const fallen_1=e=>died({ty:e.ty,x:e.x,z:e.z,hp:0,sc:1,slot:0},'none',0,1,.6,{src:'body'});
function hourTick(o,dt){const W=o.wrath>0&&o.st!=='die';if(W&&!MAW)mawBorn(o);if(!MAW){o.ecl=0;return}const M=MAW;M.t+=dt;
 /* it swells on a spring, a little too far at first */{const T=W?1:0,w=W?15:20;M.kv+=(w*w*(T-M.k)-2*.42*w*M.kv)*dt;M.k=Math.max(0,M.k+M.kv*dt)}o.ecl=cl(M.t<.5&&W?M.t/.30:M.k,0,1);
 if(!W){if(!M.end){M.end=1;mawBurst(o)}if(M.k<.05||M.t>M.end_+.6){mawClear();o.ecl=0;cam.zt=1;return}}
 M.gr=Math.max(0,M.gr);{const d=Math.min(M.gr,dt*.55*(1+M.gr*3));M.gr-=d;M.s=Math.min(2.25,M.s+d)}
 if(W&&o.st!=='exec')cam.zt=1.16+.24*(M.s-1);
 const mv=Math.hypot(o.mvx,o.mvz),R=mawR(o),jm=o.st==='pounce';M.vx+=(o.mvx-M.vx)*Math.min(1,dt*4);M.vz+=(o.mvz-M.vz)*Math.min(1,dt*4);{const D=angd(M.yaw,o.yaw);M.yv+=(D*60-M.yv*11)*dt;M.yaw+=M.yv*dt}M.ph+=dt*(1.6+mv*.55);
 /* limbs. 0 and 1: the wave that carries it. The rest catch */
 {const va=mv>.5?Math.atan2(o.mvx,o.mvz):M.yaw,q=M.l[0],r=M.l[1],e=1-Math.exp(-dt*8);if(jm){const u=o.pcT/o.pT_,L=u<.22?-.25*(u/.22):u<.5?mix(-.25,1,ssf((u-.22)/.28)):u<.68?1:1-ssf((u-.68)/.32);q.a=o.py_;q.h=.17;q.k=10;q.A=L*o.pd_*.72;r.A+=(0-r.A)*e}else{const m=cl(mv/6,0,1);q.a+=angd(q.a,va)*e;q.h=.02;q.k=5;q.A+=(m*.55*M.s*Math.max(0,Math.sin(M.ph*2.2))-q.A)*e;r.a+=angd(r.a,va+Math.PI+.35*Math.sin(M.ph*1.3))*Math.min(1,dt*5);r.h=-.12;r.k=5.5;r.A+=(m*.95*M.s-r.A)*Math.min(1,dt*5)}
  for(let i=2;i<LB;i++){const l=M.l[i];if(l.e){const q=l.e;q.t+=dt;const g=q.g,T=.17,u=q.t;/* out to him, one breath, and back */if(u<T){l.A=(q.d0-R+.25)*ssf(u/T);q.d=q.d0}else{q.d=mix(q.d0,R*.35,ssf((u-T)/.34));l.A=Math.max(0,q.d-R+.35)}l.a=q.a;if(g&&Math.random()<dt*30)for(const j of[1,2,9,12,14,16,18])if(g.on[j])ragPush(g,j,rnd(6,-6),rnd(5,-2),rnd(6,-6));
    if(u>T+.34||!g||g.gone){if(g){g.held=0;g.pin=null;g.gone=1;const X=o.x+Math.sin(q.a)*R,Z=o.z+Math.cos(q.a)*R;spray(46,X,1.0,Z,Math.sin(q.a),Math.cos(q.a),3.2,1.2,2);if(Math.random()<.6)chunks(3,X,1.1,Z,Math.sin(q.a),Math.cos(q.a),3);splash(X,Z,Math.sin(q.a),Math.cos(q.a),4,1.1);SFS.bite()}const f=M.f.slice().sort((a,b)=>a.t-b.t)[0];f.a=q.a+rnd(.5,-.5);f.h=rnd(.55,.2);f.t=0;f.r=rnd(.5,-.5);f.k=0;l.e=null}}
   else{/* idle, they feel for the living */const t=M.t*1.7+i*2.1;l.h=.10+.25*Math.sin(t*.7);l.k=26;l.a+=dt*.5*Math.sin(t);l.A+=((W?.22+.20*Math.sin(t*1.9):0)*M.s-l.A)*Math.min(1,dt*6)}}}
 /* mouths */
 for(let i=0;i<MO;i++){const q=M.m[i];q.t+=dt*q.w;q.sn=Math.max(0,q.sn-dt*2.6);q.da*=Math.exp(-dt*1.6);q.dh*=Math.exp(-dt*1.6);const c=.5+.5*Math.sin(q.t*2.3+Math.sin(q.t*1.1)*1.6),g=i?.10+.62*c*c:.42+.16*Math.sin(q.t*3.1);let T=q.sn>0?q.sn>.55?1.05:.02:g;if(!i&&jm){const u=o.pcT/o.pT_;T=u<.56?1.25:u<.80?.0:.45}q.o+=(T-q.o)*(1-Math.exp(-dt*(q.sn>0||!i&&jm?26:7)))}
 /* blisters come up and break */
 for(const b of M.b){b.t+=dt;if(b.t<0){b.r=0;continue}const u=b.t/b.T;b.r=b.R*M.s*Math.sqrt(Math.min(1,u))*(1+.10*Math.sin(b.t*30)*u);if(u>=1){const r=R*.98,d=ang3(b.a,b.h);if(room(200))for(let i=0;i<4;i++)parts.push({x:o.x+d[0]*r,y:Math.max(.1,mawY(M)+d[1]*r),z:o.z+d[2]*r,vx:d[0]*2+rnd(1.4,-1.4),vy:rnd(3.2,1),vz:d[2]*2+rnd(1.4,-1.4),c:COAL[i&1],s:rnd(.06,.03),l:.8,g:11});b.a=rnd(TAU);b.h=rnd(.95,-.05);b.R=rnd(.34,.12);b.t=-rnd(.25);b.T=rnd(1.0,.4);b.r=0}}
 for(const f of M.f){f.t+=dt;f.k=f.t<0?0:Math.sin(Math.min(1,f.t/1.5)*Math.PI);if(f.t>1.7){f.t=-rnd(1.4,.3);f.a=M.yaw+Math.PI+rnd(1.7,-1.7);f.h=rnd(.6,.2)}}
 if((M.ik=(M.ik||0)-dt)<=0&&M.k>.4){M.ik=.22;INKY.push({x:o.x-M.vx*.06,z:o.z-M.vz*.06,R:R*1.15,r:R*.7,t:.1,T:1.1});if(INKY.length>9)INKY.shift()}
 if((M.snd=(M.snd||0)-dt)<=0){M.snd=rnd(.42,.20);ring('zbub',.7+.25*M.s,1.15-.22*M.s)}
 if(!W)return;
 /* everything it touches */
 const reach=R+(jm?.2:.95+.15*M.s);o.grT=(o.grT||0)-dt;
 for(const e of foes().sort((a,b)=>dst(a,o)-dst(b,o))){const d=dst(e,o)-TY[e.ty].rad;if(d>reach)break;if(TY[e.ty].big){/* too large for one bite: it clings and gnaws */if(d<R+.35&&!((e.gnT||0)>time)){e.gnT=time+.36;const x=e.x-o.x,z=e.z-o.z,l=Math.hypot(x,z)||1;if(e.st==='kneel'){topple(e,[x/l,z/l]);if(e.gone)M.gr+=.22}else hitFoe(e,x/l,z/l,{src:'turn',how:'all',hard:1,n:1.5,kb:0});snap_(Math.atan2(x,z),.35);SFS.bite()}continue}
  if(d<R*.9||o.grT<=0){if(d>=R*.9)o.grT=P.grab5?.09:.14;swallow(o,e)}}
 for(const w of shots)if(!w.own&&Math.hypot(w.x-o.x,w.z-o.z)<R+.2)w.l=0}
const mawY=M=>.44*MAWR*M.s*M.k;
/* the press: the great maw is thrown forward on a neck of flesh, shuts, and drags the rest after it */
function pounce_(){P.buf=0;coached('fury');const e=prey();P.last=e;const R=mawR(P)||1,a=e?toYaw(P,e):dirIn()??P.yaw,d=e?cl(dst(e,P)-R+.7,1.1,2.9+R*.25):2.0;act(P,'pounce','pounce');P.py_=a;P.pd_=d;P.pcT=0;P.pT_=.46;P.land=0;SFS.swing(1);if(Math.random()<.5)SFS.effort()}
function pounceTick(o,dt){o.pcT+=dt;o.at=Math.min(.45,o.pcT);const u=o.pcT/o.pT_,s=Math.sin(o.py_),c=Math.cos(o.py_);o.yaw+=angd(o.yaw,o.py_)*Math.min(1,dt*16);if(!MAW){free(o);return}const R=mawR(o),L=o.pd_;
 if(u>.42){const v=L*.62/(o.pT_*.58)*dt;o.x+=s*v;o.z+=c*v}
 if(!o.land&&u>.50){o.land=1;const w=.85+.55*MAW.s,F=foes().map(e=>{const x=e.x-o.x,z=e.z-o.z,f=x*s+z*c;return{e,f,w:Math.abs(x*c-z*s),d:Math.hypot(x,z)}}).filter(q=>q.f>-.3&&q.f<R+L+.4+TY[q.e.ty].rad&&q.w<w+TY[q.e.ty].rad||q.d<R+.2).sort((a,b)=>b.f-a.f);let n=0;
  for(const q of F){const e=q.e;if(e.gone)continue;const x=(e.x-o.x)/(q.d||1),z=(e.z-o.z)/(q.d||1);if(TY[e.ty].big){if(e.st==='kneel'){topple(e,[x,z]);if(e.gone)MAW.gr+=.22}else hitFoe(e,x,z,{src:'turn',how:'all',hard:1,n:3,kb:3});n+=2}else if(n<6){n++;swallow(o,e)}else hitFoe(e,x,z,{src:'turn',how:Math.random()<.6?'all':'waist',hard:1,n:9,kb:5})}
  hew(o.py_,R+L+.4,.6,2);const X=o.x+s*(R+L*.8),Z=o.z+c*(R+L*.8);SFS.bite();SFX.thud(1);if(n){SFX.sever();spray(110,X,1.2,Z,s,c,5,1.3,2);chunks(6,X,1.2,Z,s,c,4);splash(X,Z,s,c,10,2);hitstop=.05}quake(X,Z,1.8);shake=Math.max(shake,.5+Math.min(.4,n*.09));punch=.5}
 if(u>.80&&o.buf>0&&o.wrath>0){pounce_();return}if(u>=1)free(o)}
/* it cannot hold what it has eaten */
function mawBurst(o){const M=MAW,R=mawR(o);M.end_=M.t;SFX.slam();SFX.bones();SFS.omut();shake=1;punch=.8;quake(o.x,o.z,3+R,2);inky(o.x,o.z,R*1.6,1.6);for(const l of M.l)if(l.e){const v=l.e.g;if(v)v.gone=1;l.e=null}
 const n=Math.min(46,12+M.n*2);for(let i=0;i<n&&room();i++){const a=rnd(TAU),v=rnd(8.5,3);parts.push({x:o.x+Math.sin(a)*R*.6,y:rnd(1.6,.4)*M.s,z:o.z+Math.cos(a)*R*.6,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(7,2),c:i%3?BONEC[0]:MEAT[i%2],s:rnd(.12,.05),l:rnd(7,4),g:14,m:1})}
 for(let i=0;i<26&&room();i++){const a=rnd(TAU);gout(o.x+Math.sin(a)*R*.5,rnd(1.4,.5)*M.s,o.z+Math.cos(a)*R*.5,a,rnd(7,3),rnd(4,1),rnd(.30,.14));if(i<8)smk_(o.x+Math.sin(a)*R,rnd(1.6,.3),o.z+Math.cos(a)*R,rnd(1.6,.9),.9,Math.sin(a)*3,.6,Math.cos(a)*3)}
 splash(o.x,o.z,0,1,26,R*2.2);const r=2.2+R*1.25;for(const e of foes()){const d=dst(e,o);if(d<r+TY[e.ty].rad)hitFoe(e,(e.x-o.x)/(d||1),(e.z-o.z)/(d||1),{src:'boom',hard:1,n:2+M.s,kb:8})}}
/* ---------- the skin ---------- */
const MAWV=`uniform vec3 uC;uniform vec4 uQ;/* size, how much of it is out, time, lean */uniform vec2 uLn;uniform vec4 uLb[${LB}];uniform float uLk[${LB}];uniform vec4 uMo[${MO}];uniform vec4 uMp[${MO}];uniform vec4 uBb[${BUB}];uniform vec4 uFc[${FC}];uniform sampler2D uNz;
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uNz,(i+f+512.5)/1024.,0.).r;}
float n3(vec3 p){return (vn(p.xy)+vn(p.yz+17.3)+vn(p.zx+41.7))*.3333;}
/* round a mouth: x along it, y across, in metres */
vec2 loc(vec3 d,vec4 m,float ro){vec3 t=normalize(cross(vec3(0,1,0),m.xyz)),b=cross(m.xyz,t);vec2 q=vec2(dot(d,t),dot(d,b))*uQ.x;float c=cos(ro),s=sin(ro);return vec2(q.x*c+q.y*s,q.y*c-q.x*s);}
float rad(vec3 d){float S=uQ.x,T=uQ.z,r=S*(.96+.30*(n3(d*1.9+vec3(0,-T*.55,T*.2))-.5)+.16*(n3(d*4.7+vec3(T*.3,-T*1.1,0))-.5));r+=S*.30*smoothstep(.10,-.42,d.y);
 for(int i=0;i<${LB};i++)r+=uLb[i].w*exp(uLk[i]*(dot(d,uLb[i].xyz)-1.));
 for(int i=0;i<${BUB};i++){float b=uBb[i].w;if(b<.02)continue;float x=distance(d,uBb[i].xyz)*S/b;if(x<1.)r+=b*.80*sqrt(1.-x*x);}
 for(int i=0;i<${MO};i++){if(dot(d,uMo[i].xyz)<.25)continue;float A=uMo[i].w,o=uMp[i].x;vec2 q=loc(d,uMo[i],uMp[i].y);q.y+=q.x*q.x/A*.22;float z=length(q/vec2(A,A*(.10+.80*o)));r+=A*.24*exp(-pow((z-1.18)*2.6,2.))-A*(.30+.75*o)*smoothstep(1.02,.45,z);}
 for(int i=0;i<${FC};i++){float f=uFc[i].w;if(f<.03)continue;vec2 q=loc(d,uFc[i],0.);r+=f*.24*exp(-dot(q,q)/.110);}
 return r*uQ.y;}
vec3 skin(vec3 d){float r=rad(d);vec3 p=uC+d*r;p.xz+=uLn*max(p.y-.3,0.);if(p.y<.02){/* below the floor it only spreads */float k=(uC.y-.02)/max(uC.y-p.y,.001);vec2 h=p.xz-uC.xz;p.xz=uC.xz+h*mix(k,1.,.55);p.y=.02;}return p;}`;
let pMaw=null,pTeeth=null,vMaw=null,vTooth=null,mawN=0;
function mawMake(){if(pMaw)return;
 pMaw=prog(VH+MAWV+`in vec3 a0;out vec3 p;out vec3 n;out vec3 d;void main(){d=a0;p=skin(d);vec3 t=normalize(cross(vec3(.02,1,.01),d)),b=cross(d,t);vec3 A=skin(normalize(d+t*.030)),B=skin(normalize(d+b*.030));n=cross(B-p,A-p);if(dot(n,d)<0.)n=-n;n=length(n)>1e-7?normalize(n):d;gl_Position=uVP*vec4(p,1);}`,
 LIB+`in vec3 p;in vec3 n;in vec3 d;uniform vec4 uQ;uniform vec4 uMo[${MO}];uniform vec4 uMp[${MO}];uniform vec4 uFc[${FC}];uniform vec4 uBb[${BUB}];out vec4 o;
 vec2 loc(vec3 d,vec4 m,float ro){vec3 t=normalize(cross(vec3(0,1,0),m.xyz)),b=cross(m.xyz,t);vec2 q=vec2(dot(d,t),dot(d,b))*uQ.x;float c=cos(ro),s=sin(ro);return vec2(q.x*c+q.y*s,q.y*c-q.x*s);}
 float ell(vec2 p,vec2 r){return length(p/r);}
 void main(){vec3 D=normalize(d),N=normalize(n),V=normalize(uEye-p);float T=uQ.z,S=uQ.x;vec3 c=vec3(.0115,.0100,.0150),em=vec3(0);float gl=1.,h=0.;
  /* folds that crawl, and froth in them */
  vec3 w=D*S;float a=(vn(w.xy*5.+vec2(0,-T*.9))+vn(w.zy*5.+vec2(9.,-T*.9)))*.5,b=(vn(w.xy*15.+vec2(T*.6,-T*1.6))+vn(w.zy*15.+vec2(3.,-T*1.6)))*.5;h=a*.055+smoothstep(.45,.85,b)*.006;c*=.55+1.1*a;
  /* what glows deep inside shows where the skin is thin */
  float ve=abs(a-.5);em+=vec3(.075,.010,.018)*smoothstep(.035,.0,ve)*(.35+.65*vn(w.xz*2.+T*.7));
  for(int i=0;i<${BUB};i++){float r=uBb[i].w;if(r<.05)continue;float x=distance(D,uBb[i].xyz)*S/r;if(x<1.){c=mix(vec3(.050,.010,.018),c,smoothstep(.2,1.,x));em+=vec3(.045,.007,.012)*(1.-x);h*=.35;}}
  /* the faces of the eaten press against the skin from within */
  for(int i=0;i<${FC};i++){float f=uFc[i].w;if(f<.03||dot(D,uFc[i].xyz)<.3)continue;vec2 q=loc(D,uFc[i],0.)/1.5;if(dot(q,q)>.16)continue;vec2 e=vec2(abs(q.x)-.082,q.y-.050);float so=smoothstep(1.25,.55,ell(e,vec2(.044,.020))),mo=smoothstep(1.2,.7,ell(q+vec2(0.,.150),vec2(.055,.085))),no=smoothstep(1.,.0,ell(q+vec2(0.,.010),vec2(.034,.090))),br=smoothstep(1.,.2,ell(q-vec2(0.,.115),vec2(.150,.040))),ck=smoothstep(1.,.2,ell(vec2(abs(q.x)-.100,q.y+.045),vec2(.050,.038))),fa=smoothstep(1.1,.75,ell(q,vec2(.205,.290)));
   h=mix(h,h*.3+.070*fa+.055*no+.028*br+.024*ck-.030*so-.085*mo,f*fa);c=mix(c,vec3(.085,.078,.090),f*fa*.8);c*=1.-.92*f*max(so*.75,mo);em*=1.-f*fa;}
  float inn=0.;
  for(int i=0;i<${MO};i++){if(dot(D,uMo[i].xyz)<.25)continue;float A=uMo[i].w,op=uMp[i].x;vec2 q=loc(D,uMo[i],uMp[i].y);q.y+=q.x*q.x/A*.22;float z=length(q/vec2(A,A*(.10+.80*op)));if(z>1.7)continue;
   /* gums, raw and wet, then the throat: rings of muscle that swallow without end */
   float an=atan(q.y,q.x),gu=smoothstep(1.45,1.10,z+.16*(vn(vec2(an*5.,float(i)*7.))-.5));c=mix(c,vec3(.066,.0085,.0120)*(.45+1.0*vn(vec2(an*11.,z*9.))),gu);h+=gu*.030*vn(vec2(an*16.,z*5.));em*=1.-gu;
   float k=smoothstep(1.02,.90,z);if(k>0.){float ri=.5+.5*sin(z*17.+T*7.+1.2*vn(vec2(an*3.,z*4.)));vec3 th=mix(vec3(.0025,.0004,.0008),vec3(.050,.0045,.0065),smoothstep(.10,.98,z))*(.35+.75*ri);c=mix(c,th,k);em=mix(em,vec3(.20,.018,.008)*smoothstep(.62,.0,z)*(.45+.35*sin(T*5.+float(i)*2.))*op,k);inn=max(inn,k*(1.-smoothstep(.55,1.,z)));h=mix(h,ri*.030,k);}}
  {vec3 dx=dFdx(p),dy=dFdy(p),r1=cross(dy,N),r2=cross(N,dx);float De=dot(dx,r1);vec3 g=sign(De)*(dFdx(h)*r1+dFdy(h)*r2)*1.05;N=normalize(abs(De)*N-g);}
  float nv=max(dot(N,V),0.),f=pow(1.-nv,3.2);vec3 L=lights(p,N,.12),E=vec3(0),W;if(uCt<.01){vol(p,E,W);}else E=uAm[1]*.5;
  float s1=pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),38.),s2=pow(max(dot(N,normalize(normalize(vec3(.62,.50,-.45))+V)),0.),70.),s3=pow(max(dot(N,normalize(vec3(0.,1.,0.)+V)),0.),16.);
  gl*=1.-.85*inn;c=c*L*1.95+em+(vec3(.52,.56,.72)*s1*.75+vec3(.70,.62,.66)*s2*.9+vec3(.10,.11,.15)*s3+(vec3(.055,.070,.125)+E*.10)*f*1.5)*gl;c*=.40+.60*smoothstep(-.05,.75,p.y);
  o=vec4(fin(mix(c,fogc(c,p),.5),.5),1);}`);
 /* a tooth: a bent cone set in the gum. One mesh, many copies: x picks the mouth, y the place on the lip */
 pTeeth=prog(VH+MAWV+`in vec3 a0;in vec3 a1;out vec3 p;out vec3 n;out float t;void main(){int i=int(a1.x+.5);vec4 m=uMo[i];float A=m.w,o=uMp[i].x,ro=uMp[i].y,a=a1.y,rn=fract(a1.z),rw=floor(a1.z);float B=A*(.10+.80*o),zz=rw>.5?.80:1.03;vec2 q=vec2(cos(a)*A,sin(a)*B)*zz;q.y-=q.x*q.x/A*.22;float c=cos(ro),s=sin(ro);vec2 w=vec2(q.x*c-q.y*s,q.y*c+q.x*s)/uQ.x;vec3 X=normalize(cross(vec3(0,1,0),m.xyz)),Y=cross(m.xyz,X);vec3 d=normalize(m.xyz*sqrt(max(.02,1.-dot(w,w)))+X*w.x+Y*w.y);vec3 g=uC+d*(rad(d)-A*.05*uQ.y);g.xz+=uLn*max(g.y-.3,0.);
  /* it leans over the opening and stands a little out of it */vec2 iq=-vec2(cos(a)*.55,sin(a));iq=vec2(iq.x*c-iq.y*s,iq.y*c+iq.x*s);vec3 ax=normalize((X*iq.x+Y*iq.y)*1.15+m.xyz*(.60-.55*rw)),sx=normalize(cross(ax,m.xyz)),sy=cross(ax,sx);float L=smoothstep(.45,.95,uQ.y)*A*(rw>.5?.30:.47)*(.55+.75*rn)*(.45+.55*smoothstep(.0,.5,o))*uQ.y,W=L*.21;float u=a0.y;vec3 v=(sx*a0.x+sy*a0.z)*W*(1.-u)*(1.-.25*u);p=g+ax*(u*L-.12*L)+m.xyz*(u*u*L*.28)+v;n=normalize(sx*a0.x+sy*a0.z+ax*.3);t=u;if(p.y<.0)p.y=.0;gl_Position=uVP*vec4(p,1);}`,
 LIB+`in vec3 p;in vec3 n;in float t;out vec4 o;void main(){vec3 N=normalize(n),V=normalize(uEye-p);vec3 c=mix(vec3(.10,.012,.012),mix(vec3(.30,.235,.150),vec3(.62,.56,.44),t),smoothstep(.05,.42,t+.25*(vn(p.xy*31.+p.z*17.)-.5)));vec3 L=lights(p,N,.22);float lu=dot(L,vec3(.35,.45,.20));L=mix(vec3(lu),L,.35);L*=.62/(.62+lu*.55);float s=pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),30.);c=c*L*2.0+vec3(.65)*s*.55;o=vec4(fin(mix(c,fogc(c,p),.5),.5),1);}`);
 /* points lie closer together above the floor than under it */
 {const U=load>0?92:120,H=load>0?46:58,A=[],I=[];for(let j=0;j<=H;j++){const th=Math.pow(j/H,.92)*2.30;for(let i=0;i<=U;i++){const f=i/U*TAU;A.push(Math.sin(th)*Math.sin(f),Math.cos(th),Math.sin(th)*Math.cos(f))}}for(let j=0;j<H;j++)for(let i=0;i<U;i++){const a=j*(U+1)+i,b=a+U+1;I.push(a,b,a+1,a+1,b,b+1)}
  vMaw=mkVao(new Float32Array(A),[3],3);gl.bindVertexArray(vMaw.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);vMaw.n=I.length}
 {const K=5,A=[];for(let j=0;j<3;j++)for(let k=0;k<K;k++){const p=(i,q)=>{const a=i/K*TAU;return[Math.sin(a),q/3,Math.cos(a)]},a=p(k,j),b=p(k+1,j),c=p(k,j+1),d=p(k+1,j+1);A.push(...a,...b,...c,...b,...d,...c)}const I=[];for(let m=0;m<MO;m++){const n=m<2?30:20;for(let i=0;i<n;i++)I.push(m,(i+.5)/n*TAU+rnd(.06,-.06),rnd(.98,.02));const n2=m<2?20:10;for(let i=0;i<n2;i++)I.push(m,(i+.2)/n2*TAU+rnd(.08,-.08),1+rnd(.98,.02))}
  vTooth=mkVao(new Float32Array(A),[3],3);vTooth.n=A.length/3;gl.bindVertexArray(vTooth.v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(I),gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,12,0);gl.vertexAttribDivisor(1,1);gl.bindVertexArray(null);vTooth.k=I.length/3}}
const mLb=new Float32Array(LB*4),mLk=new Float32Array(LB),mMo=new Float32Array(MO*4),mMp=new Float32Array(MO*4),mBb=new Float32Array(BUB*4),mFc=new Float32Array(FC*4);
function mawDraw(){if(!MAW||MAW.k<.03||P.st==='die')return;mawMake();const M=MAW,S=MAWR*M.s;M.l.forEach((l,i)=>{mLb.set(ang3(l.a,l.h),i*4);mLb[i*4+3]=l.A;mLk[i]=l.k});M.m.forEach((q,i)=>{mMo.set(ang3(M.yaw+q.a+q.da,cl(q.h+q.dh+(i?.03*Math.sin(q.t):0),-.1,.95)),i*4);mMo[i*4+3]=q.s*S*(1+.22*q.sn);mMp[i*4]=q.o;mMp[i*4+1]=q.r+.10*Math.sin(q.t*.8)});
 if(P.st==='pounce'){mMo.set(ang3(P.py_,.17),0);mMo[3]=M.m[0].s*S*1.25/(1+.42*Math.max(0,M.l[0].A)/S)}M.b.forEach((b,i)=>{mBb.set(ang3(b.a,b.h),i*4);mBb[i*4+3]=b.r});M.f.forEach((f,i)=>{mFc.set(ang3(f.a,f.h),i*4);mFc[i*4+3]=f.k});
 for(const[p,v]of[[pMaw,vMaw],[pTeeth,vTooth]]){const u=use(p);gl.uniform3f(u.uC,P.x,mawY(M)+.06,P.z);gl.uniform4f(u.uQ,S,M.k,time%1000,0);gl.uniform4fv(u.uMo,mMo);gl.uniform4fv(u.uMp,mMp);gl.uniform4fv(u.uBb,mBb);gl.uniform4fv(u.uFc,mFc);gl.uniform4fv(u.uLb,mLb);gl.uniform1fv(u.uLk,mLk);gl.uniform2f(u.uLn,M.vx*.045,M.vz*.045);gl.bindVertexArray(v.v);v===vMaw?gl.drawElements(gl.TRIANGLES,v.n,gl.UNSIGNED_SHORT,0):gl.drawArraysInstanced(gl.TRIANGLES,0,v.n,v.k)}gl.bindVertexArray(null)}
/* arms without end: they grope over the floor, haul the mass after them, and hold the one who is being eaten */
function mawArms(tube){if(!MAW||MAW.k<.2||P.st==='die')return;const M=MAW,R=mawR(P),Y=mawY(M),S=M.s*Math.min(1,M.k);
 const arm=(a0,b,r,sd)=>{const s=[P.x+Math.sin(a0)*R*.80,Y*1.15,P.z+Math.cos(a0)*R*.80];tube(t=>{const u=1-t,w=Math.sin(t*7-M.t*7+sd)*.30*t*u*4,cx=(s[0]+b[0])/2,cz=(s[2]+b[2])/2,h=Math.max(s[1],b[1])+.38*S;return[-(u*u*s[0]+2*u*t*cx+t*t*b[0]+Math.cos(a0)*w),u*u*s[1]+2*u*t*h+t*t*b[1],u*u*s[2]+2*u*t*cz+t*t*b[2]-Math.sin(a0)*w]},13,t=>r*1.35*(1-.86*t)*(1+.18*Math.sin(t*22+sd)),sd,3)};
 for(let i=0;i<7;i++){const f=(M.t*(.75+.06*i)+i*.37)%1,a=M.yaw+(i-3)*.86+.25*Math.sin(M.t*1.3+i),L=R+(.75+.55*Math.sin(i*2.7))*S*(1.25-.75*f),y=f<.22?.9*Math.sin(f/.22*Math.PI)*S:0;arm(a,[P.x+Math.sin(a)*L-M.vx*.10*(f-.3),.05+y,P.z+Math.cos(a)*L-M.vz*.10*(f-.3)],.13*S,i+1)}
 for(let i=2;i<LB;i++){const q=M.l[i].e;if(q&&q.g&&!q.g.gone)for(const k of[-.35,.3])arm(q.a+k,[P.x+Math.sin(q.a)*q.d,1.0+k*.5,P.z+Math.cos(q.a)*q.d],.11*S,i*3+k)}}
/* the skin is made ready before the fight, so the first hour of horror does not stumble */
function mawWarm(){if(pMaw&&(!ct||pMaw.c))return;mawMake();for(const[p,v]of[[pMaw,vMaw],[pTeeth,vTooth]]){gl.useProgram((ct?twin(p):p).p);gl.bindVertexArray(v.v);v===vMaw?gl.drawElements(gl.TRIANGLES,3,gl.UNSIGNED_SHORT,0):gl.drawArraysInstanced(gl.TRIANGLES,0,3,1)}gl.bindVertexArray(null)}
