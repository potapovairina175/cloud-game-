/* ---------- the hour of horror ----------
   There is no body any more. A black stain runs over the floor, quick as water, and light shades stand up out of it and fall apart.
   Every hand has its work: some reach ahead, take hold of the stones and pull the dark after them, some catch the living by the legs, some drag down those who are caught.
   Under each one who goes down a mouth opens in the floor and shuts over him. With every one of them the stain grows */
let MAW=null;const HN=40,JN=6,PBN=9,WN=8,MAWR=.98;
const mawR=o=>MAW?MAWR*MAW.s*MAW.k:0;
function mawBorn(o){MAW={s:P.mawB?1.45:1,k:0,kv:0,t:0,yaw:o.yaw,gr:0,n:0,vx:0,vz:0,end:0,pull:0,tr:Array.from({length:5},()=>({x:o.x,z:o.z})),fx:o.x,fz:o.z,fr:0,
 j:Array.from({length:JN},()=>({t:9,T:1,x:0,z:0,A:1,ro:0,sh:.4,sd:rnd(9)})),
 h:Array.from({length:7},(_,i)=>({a:(i/7-.5)*TAU,u:1,g:0,w:rnd(.4),x:o.x,z:o.z,sx:o.x,sz:o.z,r:rnd(1.15,.9),s:rnd(40),hold:0})),
 w:Array.from({length:WN},(_,i)=>({t:-i*.12,T:1,x:0,z:0,h:1,f:0,k:rnd(40),l:0}))};
 inky(o.x,o.z,2.2,1.4);SFX.gore();for(let i=0;i<9;i++){const a=rnd(TAU);smk_(o.x+Math.sin(a)*.3,rnd(1.7,.3),o.z+Math.cos(a)*.3,rnd(1.1,.6),rnd(1.0,.6),Math.sin(a)*2.2,.4,Math.cos(a)*2.2)}}
function mawClear(){MAW=null}
/* a mouth opens in the floor. sh: when it shuts */
function gulp(x,z,A,T,sh,ro,slot,em=0){const L=MAW.j;let j=slot!=null?L[slot]:L.slice(1).sort((a,b)=>b.t/b.T-a.t/a.T)[0];if(slot==null&&j.t<j.T*.8)return;Object.assign(j,{t:0,T,x,z,A,ro,sh,bit:0,em})}
/* one is taken: hands hold him, he beats, and goes under where he stood */
function swallow(o,e){const M=MAW,x=e.x,z=e.z,v=slay(e,'none',0,0,0);M.n++;M.gr+=TY[e.ty].big?.22:P.grab5?.085:.055;o.wrath=Math.min(FURYT*o.furyk,o.wrath+.11);if(!v||!v.on)return;v.vt=e.ty;fallen(v);SFX.agony(e);
 v.dead=1;v.drip=1.4;v.age=0;v.sunk=1;const q={g:v,x,z,t:0,maw:1,a:rnd(TAU)},Y=()=>{const u=Math.max(0,q.t-.16)/.59;return 1.02+.16*Math.sin(Math.min(1,q.t/.16)*Math.PI)-2.9*u*u};v.pin=[[4,()=>[-x-.10*Math.sin(q.t*31),Y(),z+.08*Math.cos(q.t*27)]],[0,()=>[-x,Y()-.34,z+.04]]];DROWN.push(q);
 gulp(x,z,.62+.10*M.s,.95,.56,rnd(TAU));INKY.push({x,z,R:1.0,r:.2,t:.05,T:1.2});if(INKY.length>9)INKY.shift()}
function hourTick(o,dt){const W=o.wrath>0&&o.st!=='die';if(W&&!MAW)mawBorn(o);if(!MAW){o.ecl=0;return}const M=MAW;M.t+=dt;
 {const T=W?1:0,w=W?13:20;M.kv+=(w*w*(T-M.k)-2*.62*w*M.kv)*dt;M.k=Math.max(0,M.k+M.kv*dt)}o.ecl=cl(M.t<.5&&W?M.t/.26:M.k,0,1);
 if(!W){if(!M.end){M.end=1;mawBurst(o)}if(M.k<.05||M.t>M.end_+.6){mawClear();o.ecl=0;cam.zt=1;return}}
 {const d=Math.min(M.gr,dt*.55*(1+M.gr*3));M.gr-=d;M.s=Math.min(2.25,M.s+d)}
 if(W&&o.st!=='exec')cam.zt=1.12+.18*(M.s-1);
 const mv=Math.hypot(o.mvx,o.mvz),R=mawR(o),jm=o.st==='pounce',q_=Math.sqrt(M.s);M.vx+=(o.mvx-M.vx)*Math.min(1,dt*7);M.vz+=(o.mvz-M.vz)*Math.min(1,dt*7);M.yaw+=angd(M.yaw,mv>.6?Math.atan2(o.mvx,o.mvz):o.yaw)*Math.min(1,dt*10);M.pull=Math.max(0,M.pull-dt*4.5);
 /* the stain: a head that runs ahead, and a tail that cannot keep up */
 {let px=o.x,pz=o.z;M.tr.forEach((q,i)=>{const e=1-Math.exp(-dt*(15-i*1.9));q.x+=(px-q.x)*e;q.z+=(pz-q.z)*e;px=q.x;pz=q.z});const L=jm?ssf(cl(o.pcT/o.pT_/.42,0,1))*(R+o.pd_*.8):mv*.055+.12*Math.sin(M.t*3),a=jm?o.py_:M.yaw,e=1-Math.exp(-dt*(jm?40:9));M.fx+=(o.x+Math.sin(a)*L-M.fx)*e;M.fz+=(o.z+Math.cos(a)*L-M.fz)*e;M.fr+=((jm?.62+.25*M.s:.72*R)-M.fr)*e}
 /* hands that carry: out of the stain, forward, hold, and let go when the dark has come up to them */
 {const dir=M.yaw,mo=cl(mv/5,0,1);let air=0;for(const h of M.h)if(h.u<1)air++;
  for(const h of M.h){h.w-=dt;if(h.u<1){h.u=Math.min(1,h.u+dt/.15);const k=ssf(h.u);h.x=mix(h.sx,h.nx,k);h.z=mix(h.sz,h.nz,k);h.g=Math.min(1,h.g+dt*9);if(h.u>=1){h.hold=0;if(mo>.3){M.pull=1;ring('step',.5,1.25)}if(room(200))burst(2,h.x,.05,h.z,1.1,DST,.05,.3,2)}continue}
   h.hold+=dt;const d=Math.hypot(h.x-o.x,h.z-o.z),f=(h.x-o.x)*Math.sin(dir)+(h.z-o.z)*Math.cos(dir),go=mo>.3?f<R*.45||d>R+2.6:h.hold>1.1+h.r||d>R+1.7;if(h.g>0&&go){h.g=Math.max(0,h.g-dt*8);if(h.g<=0)h.w=rnd(.10);continue}
   if(h.g<=0&&h.w<=0&&air<3&&W){air++;const a=mo>.3?dir+(h.a>0?1:-1)*rnd(.75,.12):h.a+M.t*.3+rnd(.3,-.3),L=R+(mo>.3?rnd(1.9,1.2):rnd(.85,.35))*q_;h.sx=o.x+Math.sin(a)*R*.7;h.sz=o.z+Math.cos(a)*R*.7;h.nx=o.x+Math.sin(a)*L+M.vx*.13;h.nz=o.z+Math.cos(a)*L+M.vz*.13;h.x=h.sx;h.z=h.sz;h.u=0;h.g=.01}}}
 for(const j of M.j){j.t+=dt;if(j.t>=j.sh&&!j.bit){j.bit=1;if(j.em)ring('zbite',.16,1.25);else if(j!==M.j[0]){SFS.bite();spray(24,j.x,.35,j.z,0,1,2.6,1.6,2);splash(j.x,j.z,0,1,3,.8);if(Math.random()<.5)chunks(2,j.x,.5,j.z,rnd(1,-1),rnd(1,-1),3)}}}
 /* now and then one of them opens for no one */if(W&&(M.id=(M.id??.5)-dt)<=0){M.id=rnd(.42,.24);const a=rnd(TAU),d=R*rnd(.95,.45);gulp(o.x+Math.sin(a)*d+M.vx*.34,o.z+Math.cos(a)*d+M.vz*.34,rnd(.68,.44)*q_,rnd(1.15,.85),rnd(.75,.5),rnd(TAU),null,1)}
 /* shades: they stand up, reach, and are blown away */
 M.w.forEach((w,i)=>{w.t+=dt;if(!i){w.t=.5;w.T=1;w.x=o.x;w.z=o.z;w.h=(1.95+.30*M.s)*(.94+.06*Math.sin(M.t*2.3));w.f=1;w.l=mix(w.l,-mv*.042,Math.min(1,dt*6));return}if(w.t>=w.T||w.t<0&&!w.on){w.on=1;w.t=0;const a=rnd(TAU),d=R*rnd(1.05,.62);w.dx=Math.sin(a)*d;w.dz=Math.cos(a)*d;w.x=o.x+w.dx;w.z=o.z+w.dz;w.T=rnd(1.5,.8);w.h=rnd(2.0,1.0)*(.55+.45*M.s);w.f=Math.random()<.68?1:0;w.k=rnd(40)}w.x+=o.mvx*dt*.80;w.z+=o.mvz*dt*.80;w.l=-mv*.075});
 if((M.ik=(M.ik||0)-dt)<=0&&M.k>.4&&mv>1){M.ik=.16;INKY.push({x:M.tr[3].x,z:M.tr[3].z,R:R*.85,r:R*.6,t:.1,T:.9});if(INKY.length>9)INKY.shift()}
 if((M.snd=(M.snd||0)-dt)<=0){M.snd=rnd(.75,.4);ring('zbub',.42+.18*M.s,1.25-.2*M.s)}
 if(!W)return;
 /* whom the hands have reached */
 const reach=R+(jm?.2:.95+.15*M.s);o.grT=(o.grT||0)-dt;
 for(const e of foes().sort((a,b)=>dst(a,o)-dst(b,o))){const d=dst(e,o)-TY[e.ty].rad;if(d>reach)break;if(TY[e.ty].big){/* too heavy to be drowned at once: the mouth under him shuts on his legs again and again */if(d<R+.35&&!((e.gnT||0)>time)){e.gnT=time+.36;const x=e.x-o.x,z=e.z-o.z,l=Math.hypot(x,z)||1;gulp(e.x,e.z,.95,.42,.14,rnd(TAU));if(e.st==='kneel'){topple(e,[x/l,z/l]);if(e.gone)M.gr+=.22}else hitFoe(e,x/l,z/l,{src:'turn',how:'all',hard:1,n:1.5,kb:0})}continue}
  if(d<R*.9||o.grT<=0){if(d>=R*.9)o.grT=P.grab5?.09:.14;swallow(o,e)}}
 for(const w of shots)if(!w.own&&Math.hypot(w.x-o.x,w.z-o.z)<R+.2)w.l=0}
/* the press: the stain darts out, the floor opens under them, and two jaws as tall as a man come up and shut */
function pounce_(){P.buf=0;coached('fury');const e=prey();P.last=e;const R=mawR(P)||1,a=e?toYaw(P,e):dirIn()??P.yaw,d=e?cl(dst(e,P)-R+.7,1.1,2.9+R*.25):2.0;act(P,'pounce','pounce');P.py_=a;P.pd_=d;P.pcT=0;P.pT_=.46;P.land=0;if(MAW){const L=R+d*.62;gulp(P.x+Math.sin(a)*L,P.z+Math.cos(a)*L,1.05+.38*MAW.s,.62,.23,a+Math.PI/2,0)}SFS.swing(1)}
function pounceTick(o,dt){o.pcT+=dt;o.at=Math.min(.45,o.pcT);const u=o.pcT/o.pT_,s=Math.sin(o.py_),c=Math.cos(o.py_);o.yaw+=angd(o.yaw,o.py_)*Math.min(1,dt*16);if(!MAW){free(o);return}const R=mawR(o),L=o.pd_;
 if(u>.42){const v=L*.62/(o.pT_*.58)*dt;o.x+=s*v;o.z+=c*v}
 if(!o.land&&u>.50){o.land=1;const w=.85+.55*MAW.s,F=foes().map(e=>{const x=e.x-o.x,z=e.z-o.z,f=x*s+z*c;return{e,f,w:Math.abs(x*c-z*s),d:Math.hypot(x,z)}}).filter(q=>q.f>-.3&&q.f<R+L+.4+TY[q.e.ty].rad&&q.w<w+TY[q.e.ty].rad||q.d<R+.2).sort((a,b)=>b.f-a.f);let n=0;
  for(const q of F){const e=q.e;if(e.gone)continue;const x=(e.x-o.x)/(q.d||1),z=(e.z-o.z)/(q.d||1);if(TY[e.ty].big){if(e.st==='kneel'){topple(e,[x,z]);if(e.gone)MAW.gr+=.22}else hitFoe(e,x,z,{src:'turn',how:'all',hard:1,n:3,kb:3});n+=2}else if(n<6){n++;swallow(o,e)}else hitFoe(e,x,z,{src:'turn',how:Math.random()<.6?'all':'waist',hard:1,n:9,kb:5})}
  hew(o.py_,R+L+.4,.6,2);const X=o.x+s*(R+L*.8),Z=o.z+c*(R+L*.8);SFS.bite();SFX.thud(1);if(n){SFX.sever();spray(110,X,1.2,Z,s,c,5,1.3,2);chunks(6,X,1.2,Z,s,c,4);splash(X,Z,s,c,10,2);hitstop=.05}quake(X,Z,1.8);shake=Math.max(shake,.5+Math.min(.4,n*.09));punch=.5}
 if(u>.80&&o.buf>0&&o.wrath>0){pounce_();return}if(u>=1)free(o)}
/* it cannot hold what it has eaten */
function mawBurst(o){const M=MAW,R=mawR(o);M.end_=M.t;SFX.slam();SFX.bones();SFS.omut();shake=1;punch=.8;quake(o.x,o.z,3+R,2);inky(o.x,o.z,R*1.6,1.6);
 const n=Math.min(46,12+M.n*2);for(let i=0;i<n&&room();i++){const a=rnd(TAU),v=rnd(8.5,3);parts.push({x:o.x+Math.sin(a)*R*.6,y:rnd(1.6,.4)*M.s,z:o.z+Math.cos(a)*R*.6,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(7,2),c:i%3?BONEC[0]:MEAT[i%2],s:rnd(.12,.05),l:rnd(7,4),g:14,m:1})}
 for(let i=0;i<26&&room();i++){const a=rnd(TAU);gout(o.x+Math.sin(a)*R*.5,rnd(1.4,.5)*M.s,o.z+Math.cos(a)*R*.5,a,rnd(7,3),rnd(4,1),rnd(.30,.14));if(i<8)smk_(o.x+Math.sin(a)*R,rnd(1.6,.3),o.z+Math.cos(a)*R,rnd(1.6,.9),.9,Math.sin(a)*3,.6,Math.cos(a)*3)}
 splash(o.x,o.z,0,1,26,R*2.2);const r=2.2+R*1.25;for(const e of foes()){const d=dst(e,o);if(d<r+TY[e.ty].rad)hitFoe(e,(e.x-o.x)/(d||1),(e.z-o.z)/(d||1),{src:'boom',hard:1,n:2+M.s,kb:8})}}
/* ---------- what is seen ---------- */
let pPool=null,pJaw=null,pTeeth=null,pWisp=null,pArm=null,vArm=null,vJaw=null,vTooth=null;
/* one half of a trap: a runs along the lip, b from the floor over the back to the lip (0..1) and down the throat (1..2) */
const JAWV=`uniform vec4 uJa[${JN}];uniform vec4 uJb[${JN}];/* place, size; turn, how far shut, seed, how far out */
vec3 lip(float a,float A,float th){return vec3(cos(a)*A,sin(a)*A*sin(th)*1.12,sin(a)*A*cos(th));}
vec3 put(vec3 q,vec4 ja,vec4 jb,float sd){q.z*=sd;float c=cos(jb.x),s=sin(jb.x);return vec3(q.x*c+q.z*s,q.y-ja.w*1.25*(1.-jb.w),q.z*c-q.x*s)+ja.xyz;}`;
function mawMake(){if(pPool)return;
 pPool=prog(VH+`in vec2 a0;uniform vec4 uBx;out vec3 p;void main(){p=vec3(mix(uBx.x,uBx.z,a0.x),.031,mix(uBx.y,uBx.w,a0.y));gl_Position=uVP*vec4(p,1);}`,
 LIB+`in vec3 p;uniform vec4 uPb[${PBN}];uniform vec4 uQ;out vec4 o;void main(){float T=uQ.z,s=0.;vec2 fl=vec2(0);for(int i=0;i<${PBN};i++){if(uPb[i].z<.02)continue;float e=exp(-5.*(distance(p.xz,uPb[i].xy)-uPb[i].z));s+=e;fl+=e*(p.xz-uPb[i].xy);}float d=-log(max(s,1e-6))/5.;fl/=max(s,1e-6);
  /* its edge is alive: it runs out in threads and draws them in again */
  vec2 w=p.xz;float n1=vn(w*1.7-uQ.xy*.35+T*.5),n2=vn(w*4.6+vec2(-T*.9,T*.6)),n3=vn(w*13.+vec2(T*1.3,-T*.8));float e=d+(n1-.5)*.62+(n2-.5)*.30+(n3-.5)*.10;float a=smoothstep(.10,-.10,e),h=.42*smoothstep(.85,-.1,d+(n1-.5)*.5);
  /* inside, black silk turns slowly; a little of the cold sky lies on its folds */
  float an=atan(fl.y,fl.x)+length(fl)*1.4-T*.55;vec2 u=w*2.1+vec2(vn(w*1.3+T*.25),vn(w*1.3+9.-T*.2))*2.6;float f=vn(u*1.6),g=vn(u*5.+f*3.);float fo=pow(smoothstep(.44,.72,f*.6+g*.4),3.);vec3 V=normalize(uEye-p);float gl=pow(1.-max(V.y,0.),2.);
  vec3 c=vec3(.0010,.0010,.0018)+vec3(.075,.086,.155)*fo*(.35+gl)+vec3(.085,.098,.175)*smoothstep(-.16,-.02,e)*smoothstep(.08,-.02,e)*.55*g;
  a=max(a*.985,h*(1.-a))*uQ.w;if(a<.01)discard;o=vec4(fin(fogc(c,p),.5),a);}`);
 pJaw=prog(VH+JAWV+`in vec3 a0;out vec3 p;out vec3 g;out vec4 jv;vec3 at(float a,float b,vec4 ja,vec4 jb){float A=ja.w,th=jb.y;vec3 L=lip(a,A,th),F=vec3(cos(a)*A*1.10,0.,sin(a)*A*1.10);if(b<=1.){float k=b;vec3 q=mix(F,L,k);float bu=sin(k*3.14159);q+=vec3(cos(a)*.55,.30+.35*sin(th),sin(a))*A*bu*(.16+.10*sin(a*7.+jb.z)*sin(k*2.6));return q;}
  float k=b-1.;return mix(L,vec3(cos(a)*A*.30,-A*.35,sin(a)*A*.10),k)+vec3(0,-A*.22,0)*sin(k*3.14159);}
 void main(){int i=gl_InstanceID/2;float sd=gl_InstanceID%2==0?1.:-1.;vec4 ja=uJa[i],jb=uJb[i];p=put(at(a0.x,a0.y,ja,jb),ja,jb,sd);g=vec3(a0.xy,sd);jv=vec4(ja.w,jb.y,jb.w,jb.z);gl_Position=jb.w<.02?vec4(9,9,9,1):uVP*vec4(p,1);}`,
 LIB+`in vec3 p;in vec3 g;in vec4 jv;uniform vec4 uQ;out vec4 o;void main(){if(p.y<.015)discard;float T=uQ.z,b=g.y,a=g.x;vec3 V=normalize(uEye-p),N=normalize(cross(dFdx(p),dFdy(p)));if(dot(N,V)<0.)N=-N;
  float s0=vn(vec2(a*9.+jv.w*7.+g.z*5.,b*1.6-T*.5)),s1=vn(vec2(a*30.+g.z*11.,b*2.6-T*.8)),st=s0*.5+s1*.5;vec3 c,sh=vec3(0);float al;
  vec3 H1=normalize(normalize(vec3(-.35,.62,.70))+V),H2=normalize(normalize(vec3(.62,.50,-.45))+V);
  if(b<=1.){float r=smoothstep(.74+.22*(s1-.5),1.,b);c=mix(mix(vec3(.0016,.0015,.0026),vec3(.012,.011,.018),smoothstep(.35,.75,st)),vec3(.050,.0050,.0085)*(.3+1.5*s1),r);vec3 t=normalize(vec3(0,-1,0)+N*(st-.5));float k1=dot(t,H1),k2=dot(t,H2);sh=(vec3(.150,.170,.280)*pow(max(0.,1.-k1*k1),42.)+vec3(.120,.100,.190)*pow(max(0.,1.-k2*k2),70.))*smoothstep(.42,.80,st)*(1.-r)+r*vec3(.40,.36,.40)*pow(max(dot(N,H1),0.),40.);
   /* the back is only shade: it frays and thins towards the floor */al=mix(smoothstep(.02,.55,b+(s0-.5)*.9),1.,r)*smoothstep(.0,.30,p.y+(s1-.5)*.3)*mix(.86,1.,r);}
  else{float k=b-1.,ri=.5+.5*sin(k*21.+T*8.+s0*2.);c=mix(vec3(.034,.0032,.0055),vec3(.0004,.0001,.0002),smoothstep(.05,.62,k))*(.45+.75*ri);sh=vec3(.20,.12,.13)*pow(max(dot(N,H1),0.),30.)*(1.-smoothstep(.0,.35,k));al=1.;}
  vec3 L=lights(p,N,.15);c=c*L*2.1+sh+vec3(.060,.072,.140)*pow(1.-abs(dot(N,V)),2.6)*step(b,1.);al*=uQ.w;if(al<.02)discard;o=vec4(fin(mix(c,fogc(c,p),.5),.5),al);}`);
 /* a tooth stands on the lip and points where the trap will close */
 pTeeth=prog(VH+JAWV+`in vec3 a0;in vec3 a1;/* mouth and half, where on the lip, chance and row */out vec3 p;out vec3 n;out float t;void main(){int k=int(a1.x+.5),i=k/2;float sd=k%2==0?1.:-1.;vec4 ja=uJa[i],jb=uJb[i];float A=ja.w,th=jb.y,a=a1.y,rn=fract(a1.z),rw=floor(a1.z);vec3 L=lip(a,A,th),up=normalize(vec3(0.,cos(th),-sin(th))),in_=normalize(vec3(-cos(a),-sin(a)*sin(th),-sin(a)*cos(th))),ax=normalize(up*(1.-.35*rw)+in_*(.38+.5*rw)),sx=normalize(cross(ax,in_+.01)),sy=cross(ax,sx);
  float H=A*(rw>.5?.24:.42)*(.55+.7*rn)*(.45+.55*sin(a)),W=H*.20;L+=in_*A*.09*rw;float u=a0.y;vec3 q=L+ax*(u*H-.10*H)+in_*(u*u*H*.22)+(sx*a0.x+sy*a0.z)*W*(1.-u)*(1.-.25*u);p=put(q,ja,jb,sd);vec3 m=put(q+sx*a0.x+sy*a0.z+ax*.3,ja,jb,sd)-p;n=normalize(m);t=u;gl_Position=jb.w<.02||p.y<-.25?vec4(9,9,9,1):uVP*vec4(p,1);}`,
 LIB+`in vec3 p;in vec3 n;in float t;out vec4 o;void main(){if(p.y<.0)discard;vec3 N=normalize(n),V=normalize(uEye-p);vec3 c=mix(vec3(.07,.010,.012),mix(vec3(.28,.225,.150),vec3(.60,.55,.44),t),smoothstep(.05,.42,t+.25*(vn(p.xy*31.+p.z*17.)-.5)));vec3 L=lights(p,N,.22);float lu=dot(L,vec3(.35,.45,.20));L=mix(vec3(lu),L,.35);L*=.62/(.62+lu*.55);float s=pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),30.);c=c*L*2.0+vec3(.65)*s*.55;o=vec4(fin(mix(c,fogc(c,p),.5),.5),1);}`);
 /* a shade: smoke that for a moment remembers it had shoulders, a head and hands */
 pWisp=prog(VH+`in vec2 a0;uniform vec4 uWa[${WN}];uniform vec4 uWb[${WN}];uniform vec3 uR;uniform vec3 uWd;out vec2 q;out vec4 w;out vec3 p;void main(){int i=gl_InstanceID;vec4 A=uWa[i],B=uWb[i];q=vec2(a0.x*2.-1.,a0.y);float h=A.w;p=A.xyz+uR*q.x*h*.62+vec3(0,1,0)*q.y*h*1.18+uWd*B.w*q.y*q.y*h;w=B;gl_Position=B.x<=0.?vec4(9,9,9,1):uVP*vec4(p,1);}`,
 LIB+`in vec2 q;in vec4 w;in vec3 p;uniform vec4 uQ;out vec4 o;
 float seg(vec2 x,vec2 a,vec2 b,float r0,float r1){vec2 e=b-a;float h=clamp(dot(x-a,e)/dot(e,e),0.,1.);return length(x-a-e*h)-mix(r0,r1,h);}
 void main(){float T=uQ.z,u=w.x,sd=w.y;vec2 x=q;x.y*=1.9;/* it is torn upward the more the longer it stands */float tr=.10+.55*u*u*step(w.z,1.5)+.10*x.y;x+=vec2(vn(vec2(q.x*2.+sd,x.y*2.2-T*2.1))-.5,vn(vec2(q.x*2.4+sd+7.,x.y*2.-T*1.7))-.5)*tr*(w.z>1.5?.55:1.05);x.x+=(w.z>1.5?.045:.09)*sin(x.y*2.6-T*2.2+sd);
  float d;if(fract(w.z)>.4){float s=sin(T*1.6+sd),c=cos(T*1.3+sd*2.);d=length((x-vec2(.02*s,1.47))*vec2(1.18,.92))-.125;d=min(d,seg(x,vec2(0,1.33),vec2(0,1.12),.045,.10));d=min(d,seg(x,vec2(-.20,1.13),vec2(.20,1.13),.085,.085));d=min(d,seg(x,vec2(0,1.05),vec2(0,.45),.185,.11));d=min(d,seg(x,vec2(0,.5),vec2(0,-.1),.12,.34));d=min(d,seg(x,vec2(.24,1.13),vec2(.46+.05*s,.86+.10*c),.062,.042));d=min(d,seg(x,vec2(.46+.05*s,.86+.10*c),vec2(.62+.06*c,1.22+.14*s),.042,.026));d=min(d,seg(x,vec2(-.24,1.13),vec2(-.47+.05*c,.90-.08*s),.062,.042));d=min(d,seg(x,vec2(-.47+.05*c,.90-.08*s),vec2(-.60-.05*s,1.28+.12*c),.042,.026));}
  else d=abs(x.x)-(.34*(1.-smoothstep(-.1,1.7,x.y))+.03);
  float f=vn(vec2(q.x*5.+sd,x.y*3.4-T*2.6))*.6+vn(vec2(q.x*12.+sd*3.,x.y*7.-T*4.2))*.4,er=mix(.02,.95,w.z>1.5?.05+.12*q.y*q.y:smoothstep(.42,1.,u));float a=smoothstep(.13,-.09,d+(f-.5)*(w.z>1.5?.17:.24))*smoothstep(er-.22,er+.16,f+.20)*smoothstep(1.,.80,q.y)*smoothstep(1.,.78,abs(q.x))*smoothstep(0.,.18,u)*(w.z>1.5?.93:.66);
  /* cold light just catches its edge */vec3 c=vec3(.0020,.0020,.0036)+vec3(.125,.145,.255)*smoothstep(-.07,.035,d)*smoothstep(.25,.75,f)*(w.z>1.5?1.25:1.);if(w.z>1.5){vec2 e=x-vec2(.02*sin(T*1.6+sd),1.475);e.x=abs(e.x)-.048;float g=exp(-dot(e*vec2(1.,1.9),e*vec2(1.,1.9))*1500.);c+=vec3(.62,.70,1.)*g*1.6;a=max(a,g);}
  a*=uQ.w*smoothstep(.0,.12,p.y);if(a<.012)discard;o=vec4(fin(fogc(c,p),.5),a);}`);
 pArm=prog(VH+`uniform vec4 uHa[${HN}];uniform vec4 uHb[${HN}];uniform vec4 uHc[${HN}];uniform vec4 uFz;/* x: laid on the floor as a shadow, yzw: centre */in vec4 a0;in vec2 a1;out vec3 p;out vec3 n;out vec3 g;
 vec3 sp(vec3 A,vec3 M,vec3 B,float t){float w=1.9,u=1.-t,a=u*u,b=2.*w*u*t,c=t*t;return (A*a+M*b+B*c)/(a+b+c);}
 void main(){int i=gl_InstanceID;vec3 A=uHa[i].xyz,B=uHb[i].xyz,M=uHc[i].xyz;float R=uHa[i].w,cu=uHb[i].w,sd=uHc[i].w,t=a0.x,k=a0.y,L=R*1.;
  vec3 e=normalize(B-sp(A,M,B,.93)),ou=normalize(vec3(B.x-uFz.y,.05,B.z-uFz.w)),pn=normalize(mix(vec3(0,-1,0),ou,smoothstep(.25,1.0,B.y)));pn=normalize(pn-e*dot(pn,e)+1e-4);vec3 s=cross(e,pn);
  if(k<.5){/* shoulder, muscle, elbow, forearm, wrist */vec3 c=sp(A,M,B,t),T=normalize(sp(A,M,B,min(t+.02,1.))-sp(A,M,B,max(t-.02,0.))),X=normalize(cross(T,vec3(.13,.31,.94))),Y=cross(T,X);float r=R*(1.55*exp(-t*5.)+.62+.34*exp(-pow((t-.30)*7.,2.))+.10*exp(-pow((t-.50)*18.,2.))+.30*exp(-pow((t-.64)*7.5,2.))-.30*smoothstep(.72,1.,t));float an=a1.x;vec3 q=X*cos(an)+Y*sin(an);r*=1.+.10*sin(an*3.+t*9.+sd);p=c+q*r;n=q;g=vec3(t,an,0.);}
  else{/* k 1: the palm, 2 to 6: fingers, the last is the thumb */float an=a1.x,H=R*3.1;vec3 b,T,U;float r;
   if(k<1.5){b=B+e*H*t;T=e;U=pn;float w=.62+.38*sin(t*2.6);p=b+s*cos(an)*R*1.02*w+pn*sin(an)*R*.42;n=normalize(s*cos(an)*.5+pn*sin(an));}
   else{float j=k-2.,th=step(3.5,j),x=mix(j-1.5,-1.35,th),ln=H*mix(1.55-.16*abs(j-1.2),1.05,th),cc=(cu+.16*sin(uFz.x*0.+sd*3.+j*1.9))*mix(1.9,1.2,th)*t+.001,of=x*.17+mix(0.,-.55,th);vec3 f=normalize(e+s*of),q=pn;float sn=sin(cc),cs=cos(cc);b=B+e*H*mix(.93,.30,th)+s*x*R*.50+(f*sn/cc+q*(1.-cs)/cc)*ln*t;T=f*cs+q*sn;U=q*cs-f*sn;r=R*.235*(1.-.35*t+.28*exp(-pow((t-.42)*11.,2.))+.20*exp(-pow((t-.72)*13.,2.)))*(1.-smoothstep(.80,1.,t)*.93);vec3 X=normalize(cross(T,U));p=b+(X*cos(an)+U*sin(an))*r;n=X*cos(an)+U*sin(an);}g=vec3(1.+t,an,k);}
  if(uFz.x>.5){vec2 v=p.xz-uFz.yw;p.xz=uFz.yw+v*(1.+.42*max(p.y,0.))+vec2(.18,.10)*p.y;p.y=.028;}else p.y=max(p.y,.012);gl_Position=uVP*vec4(p,1);}`,
 LIB+`in vec3 p;in vec3 n;in vec3 g;uniform vec4 uFz;out vec4 o;void main(){if(uFz.x>.5){o=vec4(.0,.0,.004,.50*smoothstep(.0,.35,g.x)*(1.-smoothstep(2.5,7.5,distance(p.xz,uFz.yw))));return;}
  vec3 N=normalize(n),V=normalize(uEye-p);float v=vn(vec2(g.x*26.,g.y*1.6+g.z*3.)),v2=vn(vec2(g.x*9.+4.,sin(g.y)*3.));vec3 c=mix(vec3(.0030,.0028,.0046),vec3(.021,.0195,.028),v*.5+v2*.5);float na=step(1.5,g.z)*smoothstep(1.80,1.88,g.x);c=mix(c,vec3(.0015),na);float nv=max(dot(N,V),0.),f=pow(1.-nv,2.6);vec3 L=lights(p,N,.10),H1=normalize(normalize(vec3(-.35,.62,.70))+V),H2=normalize(normalize(vec3(.62,.50,-.45))+V);float s1=pow(max(dot(N,H1),0.),28.),s2=pow(max(dot(N,H2),0.),44.);
  c=c*L*2.2+(vec3(.105,.118,.180)*s1+vec3(.100,.080,.150)*s2)*(.45+.8*v)*(1.+na*2.)+vec3(.070,.085,.165)*f;float a=smoothstep(.02,.30,g.x+.22*(vn(p.xy*6.+p.z*3.-uT*.6)-.5));o=vec4(fin(mix(c,fogc(c,p),.5),.5),a);}`);
 {const A=[],I=[],strip=(k,R,U,f)=>{const o=A.length/6;for(let j=0;j<=R;j++)for(let i=0;i<=U;i++)A.push(f(j/R),k,0,0,i/U*TAU,0);for(let j=0;j<R;j++)for(let i=0;i<U;i++){const a=o+j*(U+1)+i,b=a+U+1;I.push(a,b,a+1,a+1,b,b+1)}};strip(0,15,6,t=>t);strip(1,2,6,t=>t);for(let q=0;q<5;q++)strip(2+q,5,3,t=>t);
  vArm=mkVao(new Float32Array(A),[4,2],6);gl.bindVertexArray(vArm.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);vArm.n=I.length}
 {const A=[],I=[],U=26,V=15;for(let j=0;j<=V;j++)for(let i=0;i<=U;i++)A.push(i/U*Math.PI,j<9?j/8:1+(j-8)/(V-8),0);for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=j*(U+1)+i,b=a+U+1;I.push(a,b,a+1,a+1,b,b+1)}vJaw=mkVao(new Float32Array(A),[3],3);gl.bindVertexArray(vJaw.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);vJaw.n=I.length}
 {const K=4,A=[];for(let j=0;j<2;j++)for(let k=0;k<K;k++){const p=(i,q)=>{const a=i/K*TAU;return[Math.sin(a),q/2,Math.cos(a)]},a=p(k,j),b=p(k+1,j),c=p(k,j+1),d=p(k+1,j+1);A.push(...a,...b,...c,...b,...d,...c)}const I=[];for(let m=0;m<JN*2;m++){const n=m<2?15:10;for(let i=0;i<n;i++)I.push(m,(i+.5)/n*Math.PI+rnd(.05,-.05),rnd(.98,.02));const n2=m<2?10:6;for(let i=0;i<n2;i++)I.push(m,(i+.5)/n2*Math.PI+rnd(.08,-.08),1+rnd(.98,.02))}
  vTooth=mkVao(new Float32Array(A),[3],3);vTooth.n=A.length/3;gl.bindVertexArray(vTooth.v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(I),gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,12,0);gl.vertexAttribDivisor(1,1);gl.bindVertexArray(null);vTooth.k=I.length/3}}
const mHa=new Float32Array(HN*4),mHb=new Float32Array(HN*4),mHc=new Float32Array(HN*4),mJa=new Float32Array(JN*4),mJb=new Float32Array(JN*4),mPb=new Float32Array(PBN*4),mWa=new Float32Array(WN*4),mWb=new Float32Array(WN*4);
/* where every hand begins and what it holds */
function armSet(M,R){let n=0;const q=Math.sqrt(M.s)*Math.min(1,M.k),put=(ax,ay,az,bx,by,bz,mx,my,mz,r,cu,sd)=>{if(n>=HN)return;const j=n++*4;mHa.set([ax,ay,az,r],j);mHb.set([bx,by,bz,cu],j);mHc.set([mx,my,mz,sd],j)};
 for(const h of M.h){if(h.g<=.02)continue;const g=ssf(h.g),a=Math.atan2(h.x-P.x,h.z-P.z),d=Math.hypot(h.x-P.x,h.z-P.z),r=Math.min(R*.80,d*.5),ax=P.x+Math.sin(a)*r,az=P.z+Math.cos(a)*r,y=.09*q+(h.u<1?.60*Math.sin(h.u*Math.PI)*q:0)-(1-g)*.55;put(ax,-.12,az,h.x,y,h.z,mix(ax,h.x,.5),(.30+.16*h.r)*q*g+(h.u<1?.55:0)-(1-g)*.3,mix(az,h.z,.5),.070*h.r*q*(.35+.65*g),h.u<1?.10:.46,h.s)}
 /* those who are going down */
 for(const v of DROWN){if(!v.maw||v.t>.74)continue;const u=v.t,y=1.02-2.9*Math.max(0,(u-.16)/.59)**2,k=Math.min(1,u*9);for(let i=0;i<3;i++){const a=v.a+i*2.1,x=v.x+Math.sin(a)*.62,z=v.z+Math.cos(a)*.62,by=[.98,.55,1.22][i]+y-1.02;put(x,-.15,z,mix(x,v.x+Math.sin(a)*.20,k),mix(.1,by,k),mix(z,v.z+Math.cos(a)*.20,k),x+Math.sin(a)*.28,Math.max(.15,by*.75+.35)*k,z+Math.cos(a)*.28,.064*(.5+.5*k),.95,i*7+v.a)}}
 /* those who are near: a hand comes up by the edge and goes for the leg */
 const L=foes().filter(e=>dst(e,P)<R+3.0).sort((a,b)=>dst(a,P)-dst(b,P)).slice(0,9);for(const e of L){const d=dst(e,P)||.1,k=cl(1-(d-R-.45)/2.3,0,1);e.mwA=mix(e.mwA||0,k,.18);const g=e.mwA;if(g<.06)continue;const a=Math.atan2(e.x-P.x,e.z-P.z),B=TY[e.ty].big;for(let i=0;i<(B?3:1);i++){const s=(i&1?1:-1)*(.22+.18*i),r=Math.min(R*.9,Math.max(.1,d-.55)),ax=P.x+Math.sin(a+s*.7)*r,az=P.z+Math.cos(a+s*.7)*r,m=Math.max(0,d-TY[e.ty].rad-.05),w=.10*Math.sin(M.t*6+i*2+e.slot),bx=mix(ax,P.x+Math.sin(a+s*.12)*m,g)+w*Math.cos(a),bz=mix(az,P.z+Math.cos(a+s*.12)*m,g)-w*Math.sin(a),by=(B?[.95,.55,1.35][i]:.78)*g+.05*Math.sin(M.t*7+i);put(ax,-.12,az,bx,by,bz,mix(ax,bx,.4)+Math.cos(a)*s*.5,by+.45*g,mix(az,bz,.4)-Math.sin(a)*s*.5,.066*q*(.4+.6*g),g>.9?.85:.25,e.slot*3+i)}}
 /* and those that come up round the great jaws and close with them */
 const j=M.j[0];if(j.t<j.T){const u=j.t/j.T,o=Math.sin(Math.min(1,u*1.15)*Math.PI),c=ssf(cl((j.t-j.sh+.06)/.10,0,1));for(let i=0;i<6;i++){const a=j.ro+i/6*TAU+.5,x=j.x+Math.sin(a)*j.A*1.25,z=j.z+Math.cos(a)*j.A*1.25,r=mix(j.A*1.15,j.A*.45,c);put(x,-.15,z,j.x+Math.sin(a)*r,(1.35+.25*(i&1))*o*q,j.z+Math.cos(a)*r,x+Math.sin(a)*.35,1.0*o*q,z+Math.cos(a)*.35,.074*q*o+.001,mix(.1,.9,c),i*5)}}
 return n}
function mawDraw(){if(!MAW||MAW.k<.03||P.st==='die')return;mawMake();const M=MAW,R=mawR(P),K=Math.min(1,M.k),lite=load>0&&PHONE;
 M.j.forEach((j,i)=>{const on=j.t<j.T,u=j.t,up=on?ssf(cl(u/.12,0,1))*(1-ssf(cl((u-(j.T-.18))/.18,0,1))):0,sh=cl((u-j.sh+.055)/.055,0,1),th=on?mix(.16+.22*ssf(cl(u/.2,0,1))+.05*Math.sin(u*30),1.50,sh*sh):0;mJa.set([j.x,.0,j.z,j.A],i*4);mJb.set([j.ro,th,j.sd,up*K],i*4)});
 mPb.fill(0);mPb.set([P.x,P.z,R*.92,0],0);mPb.set([M.fx,M.fz,M.fr*K,0],4);M.tr.forEach((q,i)=>mPb.set([q.x,q.z,R*(.80-.13*i),0],8+i*4));for(let i=0,n=7;i<JN&&n<PBN;i++){const j=M.j[i];if(j.t<j.T&&(!i||Math.hypot(j.x-P.x,j.z-P.z)>R*.7))mPb.set([j.x,j.z,j.A*1.05*mJb[i*4+3],0],n++*4)}
 let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(let i=0;i<PBN;i++){const r=mPb[i*4+2];if(r<=0)continue;const x=mPb[i*4],z=mPb[i*4+1];x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);z0=Math.min(z0,z-r);z1=Math.max(z1,z+r)}
 const W=M.w.map((w,i)=>[i,(w.x-eye[0])*fw[0]+(w.z-eye[2])*fw[2]]).sort((a,b)=>b[1]-a[1]);W.forEach(([i],k)=>{const w=M.w[i],on=w.on||!i;mWa.set([w.x,0,w.z,w.h*(i?Math.min(1,.45+w.t*3.2):1)*K],k*4);mWb.set([!i?.5:on&&!(lite&&i>6)?w.t/w.T:0,w.k,!i?1.9:w.f?.9:.1,cl(Math.abs(w.l),0,.75)],k*4)});
 const hn=armSet(M,R),v=Math.hypot(M.vx,M.vz)||1,set=p=>{const u=use(p);gl.uniform4f(u.uQ,P.x,P.z,time%1000,K);return u},arms=f=>{const u=use(pArm);gl.uniform4fv(u.uHa,mHa);gl.uniform4fv(u.uHb,mHb);gl.uniform4fv(u.uHc,mHc);gl.uniform4f(u.uFz,f,P.x,0,P.z);gl.bindVertexArray(vArm.v);gl.drawElementsInstanced(gl.TRIANGLES,vArm.n,gl.UNSIGNED_SHORT,0,hn)};
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.CULL_FACE);gl.depthMask(false);
 if(hn){gl.enable(gl.STENCIL_TEST);gl.clear(gl.STENCIL_BUFFER_BIT);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);arms(1);gl.disable(gl.STENCIL_TEST)}
 let u=set(pPool);gl.uniform4f(u.uBx,x0-.9,z0-.9,x1+.9,z1+.9);gl.uniform4fv(u.uPb,mPb);gl.bindVertexArray(vQ.v);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.depthMask(true);
 if(M.j.some(j=>j.t<j.T)){gl.disable(gl.BLEND);u=set(pTeeth);gl.uniform4fv(u.uJa,mJa);gl.uniform4fv(u.uJb,mJb);gl.bindVertexArray(vTooth.v);gl.drawArraysInstanced(gl.TRIANGLES,0,vTooth.n,vTooth.k);gl.enable(gl.BLEND);u=set(pJaw);gl.uniform4fv(u.uJa,mJa);gl.uniform4fv(u.uJb,mJb);gl.bindVertexArray(vJaw.v);gl.drawElementsInstanced(gl.TRIANGLES,vJaw.n,gl.UNSIGNED_SHORT,0,JN*2)}
 if(hn)arms(0);gl.depthMask(false);u=set(pWisp);gl.uniform4fv(u.uWa,mWa);gl.uniform4fv(u.uWb,mWb);gl.uniform3fv(u.uR,rt);gl.uniform3f(u.uWd,-M.vx/v,0,-M.vz/v);gl.bindVertexArray(vQ.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,WN);gl.depthMask(true);gl.disable(gl.BLEND);gl.bindVertexArray(null)}
/* all of it is made ready before the fight, so the first hour of horror does not stumble */
function mawWarm(){if(pPool&&(!ct||pPool.c))return;mawMake();for(const[p,v]of[[pPool,vQ],[pJaw,vJaw],[pTeeth,vTooth],[pWisp,vQ],[pArm,vArm]]){gl.useProgram((ct?twin(p):p).p);gl.bindVertexArray(v.v);v===vQ?gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,3,1):v===vTooth?gl.drawArraysInstanced(gl.TRIANGLES,0,3,1):gl.drawElementsInstanced(gl.TRIANGLES,3,gl.UNSIGNED_SHORT,0,1)}gl.bindVertexArray(null)}
