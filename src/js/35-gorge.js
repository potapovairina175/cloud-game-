/* ---------- the great maw ----------
   It has no neck and no body: the darkness itself stands up and opens. Below it runs out into the floor, threads of it hang and snap between the jaws,
   its edge is never twice the same, and hands reach out of its throat. It is small at first and grows with what the hour has eaten.
   At the press it rears and falls on them, shuts and goes under with one of them in its teeth.
   At the meal it is slow enough to be seen: it takes him by the upper half, lifts him, chews him twice, throws its head back, and the lump goes down the neck to the lord. */
const GOT=1.45,GOB=.25,GOC=[.55,.72],GOS=.91,GOF=1.15,GOH=.62;
const hdF=h=>{const c=Math.cos(h.q[4]);return[Math.sin(h.q[3])*c,Math.sin(h.q[4]),Math.cos(h.q[3])*c]},hdL=h=>h.W*1.62;
/* a point in the mouth: so far from the hinge along the tongue */
const inMaw=(h,z,y=0)=>{const f=hdF(h),s=-Math.sin(h.q[4])*Math.sin(h.q[3]),c=-Math.sin(h.q[4])*Math.cos(h.q[3]),u=Math.cos(h.q[4]);return[h.q[0]+f[0]*z+s*y,h.q[1]+f[1]*z+u*y,h.q[2]+f[2]*z+c*y]};
function rear(o,eat,x,z){const M=MAW,h=M.hd,g=Math.atan2(x-o.x,z-o.z),q=h&&h.t<h.T?h.q.slice():null;/* it chews in profile, so that it can be seen */const sd=Math.sin(g)*rt[0]+Math.cos(g)*rt[2]>=0?1:-1,cw=Math.atan2(fw[0],fw[2]),df=angd(cw,g),/* nor does it ever turn only its nape to the one who looks: it comes round from the side */a=Math.abs(df)<1.2?cw+(df>=0?1.2:-1.2):g;
 M.hd={eat,g,t:0,T:eat?GOT:GOH,x,z,a,q0:q,q:q||[o.x,-1.2,o.z,a,.5,.2],W:(eat?1:.94)*(.23+.27*M.s),bl:q?h.bl:0,lump:-1,sa:Math.atan2(rt[0]*sd,rt[2]*sd),sd:rnd(9)}}
function headTick(o,dt){const M=MAW,h=M.hd;if(!h)return;h.t+=dt;if(h.t>=h.T){M.hd=null;return}
 const R=mawR(o),L=hdL(h),a=h.a,s=Math.sin(a),c=Math.cos(a),bx=o.x+(Math.sin(h.g)*.6-s*.35)*R,bz=o.z+(Math.cos(h.g)*.6-c*.35)*R,t=h.t,K=[],S=.38+.24*M.s;
 /* the hinge that puts the middle of the mouth over him */const over=(p,y,z=.55)=>[h.x-s*Math.cos(p)*L*z,y-Math.sin(p)*L*z,h.z-c*Math.cos(p)*L*z];
 K.push([0,...(h.q0||[mix(bx,h.x-s*L,.55),-1.2,mix(bz,h.z-c*L,.55),a,.9,.3])]);
 if(h.eat){const A=h.sa,X=o.x+Math.sin(A)*(R*.30),Z=o.z+Math.cos(A)*(R*.30),w=t>GOB&&t<.8?.10*Math.sin(t*46)*(1-Math.abs(t-.5)):0,cr=a+angd(a,A);
  K.push([.10,...over(-.80,1.75*S+.55),a,-.35,.95],[.165,...over(-1.0,1.85*S+.65),a,-.62,1.80],[GOB-.02,...over(-1.08,.98),a,-1.08,1.35],[GOB+.03,...over(-1.12,.90),a,-1.12,.16],[.46,X,2.15*S,Z,cr+w,-.10,.20],
   [GOC[0]-.05,X,2.20*S,Z,cr+w,-.02,.62],[GOC[0],X,2.10*S,Z,cr-w,-.12,.12],[GOC[1]-.06,X,2.25*S,Z,cr+w,.06,.66],[GOC[1],X,2.12*S,Z,cr-w,-.06,.10],[.78,X,2.12*S,Z,cr,.45,.80],[.84,X-Math.sin(A)*.2,2.20*S,Z-Math.cos(A)*.2,cr,.98,1.45],[GOS,X-Math.sin(A)*.2,2.42*S,Z-Math.cos(A)*.2,cr,1.10,.05],[1.16,X-Math.sin(A)*.1,2.15*S,Z-Math.cos(A)*.1,cr,.55,.16],[GOT,X,-1.3,Z,cr,.45,.25])}
 else{const w=t>.24&&t<.42?.20*Math.sin(t*62):0;K.push([.085,mix(bx,h.x-s*L,.72),1.60*S,mix(bz,h.z-c*L,.72),a,.22,.95],[.145,mix(bx,h.x-s*L,.86),1.75*S,mix(bz,h.z-c*L,.86),a,.05,1.70],[.205,...over(-.62,.72),a,-.62,1.25],[.235,...over(-.70,.55),a,-.70,.05],[.40,...over(-.62,.62,.72),a+w,-.62,.07],[GOH,mix(bx,h.x-s*L,.6),-1.3,mix(bz,h.z-c*L,.6),a,-.35,.14])}
 let i=1;while(i<K.length-1&&t>K[i][0])i++;const A_=K[i-1],B_=K[i],k0=cl((t-A_[0])/(B_[0]-A_[0]),0,1),snap=B_[6]<A_[6]-.35,k=snap?k0*k0:ssf(k0);for(let n=0;n<6;n++)h.q[n]=n===3?A_[4]+angd(A_[4],B_[4])*k:mix(A_[n+1],B_[n+1],k);
 /* where it stands: the floor under the back of the head */{const f=hdF(h);h.b=[h.q[0]-f[0]*h.W*.70,Math.min(-.12,h.q[1]-.7),h.q[2]-f[2]*h.W*.70]}
 /* the jaw leaves its joint */if(!h.pop&&h.q[5]>1.25){h.pop=1;SFX.bones();shake=Math.max(shake,.25)}
 h.lump=h.eat&&t>GOS?cl((t-GOS)/(GOF-GOS),0,1):-1;h.up=cl(t/.06,0,1);if(h.bl>0&&Math.random()<dt*34){const p=inMaw(h,L*rnd(1,.4),-.1);gout(p[0],p[1],p[2],rnd(TAU),rnd(.7),rnd(.3),rnd(.10,.05))}}
/* he is in its teeth: the upper half inside, the legs still kick */
function snatch(o,e){const M=MAW,h=M.hd,x=e.x,z=e.z,v=slay(e,'none',0,0,0);M.n++;M.gr+=P.grab5?.085:.055;if(!h.eat)o.wrath=Math.min(FURYT*o.furyk,o.wrath+.27);h.bl=1;if(!v||!v.on)return;v.vt=e.ty;fallen(v);SFX.agony(e);v.dead=1;v.drip=2;v.age=0;v.sunk=1;
 const T=h.eat?GOS-GOB:GOH-.24,q={g:v,x,z,t:0,T},L=hdL(h),in_=()=>h.eat?ssf(cl((h.t-.80)/.11,0,1)):ssf(cl((h.t-.42)/.18,0,1)),at=(n,m,y)=>()=>{const k=in_(),p=inMaw(h,L*mix(n,m,k)+(h.eat&&h.t<GOC[1]?.03*Math.sin(h.t*50):0),y*(1-k));q.x=h.b[0];q.z=h.b[2];return[-p[0],p[1],p[2]]};
 v.pin=[[4,at(.62,-.45,-.02)],[0,at(1.0,-.12,-.05)]];v.hd_=h;DROWN.push(q);h.v=v}
/* the legs of the one in the teeth */
function kick_(dt){const h=MAW.hd,v=h&&h.v;if(!v||!v.pin||h.t>.86)return;const s=Math.sin(h.t*31),w=dt*60;ragPush(v,16,s*1.1*w,.5*Math.abs(s)*w,Math.cos(h.t*27)*.8*w);ragPush(v,18,-s*1.1*w,.5*Math.abs(Math.cos(h.t*31))*w,Math.sin(h.t*24)*.8*w)}
/* ---------- what is seen of it ---------- */
let pGor=null,pFan=null,vGor=null,vFan=null;
const GORV=`uniform vec4 uGh;uniform vec4 uGf;uniform vec4 uGu;uniform vec4 uGb;uniform vec4 uGm;uniform vec4 uGs;/* hinge, half width; along the tongue, gape; up, the lump; root, how far out; the bend, blood */
vec3 hd3(vec3 q){vec3 X=cross(uGu.xyz,uGf.xyz);return uGh.xyz+X*q.x+uGu.xyz*q.y+uGf.xyz*q.z;}
vec3 trn(vec3 q,float a){float c=cos(a),s=sin(a),h=uGh.w*.50;q.z+=h;return vec3(q.x,q.y*c+q.z*s,q.z*c-q.y*s-h);}
float jan(float s){return s>0.?uGf.w*.56:-uGf.w*.54;}
/* out of its joint the lower jaw hangs lower and further out */vec3 jaw(vec3 q,float s){vec3 o=trn(q,jan(s));if(s<0.)o+=vec3(0.,-.30,.10)*uGh.w*smoothstep(1.05,1.75,uGf.w);return o;}
vec3 lipg(float a,float s){float W=uGh.w,sn=sin(a),L=W*(s>0.?1.66:1.54);return vec3(cos(a)*W*mix(1.,.74,sn*sn),W*(.055*sin(a*6.+1.)+.034*sin(a*11.+uGs.z*2.3)+.022*sin(a*23.+uGs.z*5.1+s)+(s>0.?.03-.13*pow(sn,6.):-.03+.06*pow(sn,6.))),pow(max(sn,0.),.74)*(L+W*.62)-W*.62);}`;
function gorMake(){if(pGor)return;
 pGor=prog(VH+GORV+`in vec3 a0;out vec3 p;out vec3 n;out vec3 g;out float al;
 vec3 bz(float t){float u=1.-t;return uGb.xyz*u*u+uGm.xyz*2.*u*t+uGh.xyz*t*t;}
 vec3 sf(float k,float a,float b){float W=uGh.w;
  if(k<.5){/* the neck */vec3 c=bz(a),T=normalize(bz(min(a+.02,1.))-bz(max(a-.02,0.))),X=normalize(cross(uGu.xyz,uGf.xyz)+T*.001);X=normalize(X-T*dot(X,T));vec3 Y=cross(T,X);float an=b*6.28318,r=W*(.90+1.05*pow(1.-a,3.2)-.10*sin(a*3.14159))+W*(.10*sin(an*3.+a*5.-uGs.y*2.6+uGs.z)+.07*sin(an*7.+a*9.+uGs.y*3.7))*(1.-.7*a)+W*.22*(1.-smoothstep(0.,.30,a))*sin(an*5.+uGs.z*3.);if(uGu.w>=0.)r+=W*.34*smoothstep(0.,.18,uGu.w)*exp(-pow((a-(.80-uGu.w*.90))*5.,2.));return c+(X*cos(an)+Y*sin(an))*r;}
  if(k<1.5){/* the back of the head: its front wall is the throat */float an=b*6.28318,f=a*3.14159;return hd3(vec3(sin(f)*cos(an)*.86,sin(f)*sin(an)*.62+.02,-.80+cos(f)*.36)*W);}
  if(k<3.5){/* 2 the upper jaw, 3 the lower: a along it from the skull to the snout, b over it from lip to lip. With .2: the same from inside */float s=k<2.5?1.:-1.,in_=fract(k)>.1?1.:0.,an=b*3.14159,u=a*1.5708,sv=sin(an);vec3 l=lipg(u,s),r_=lipg(3.14159-u,s);float m=.5-.5*cos(an),pr=sqrt(max(1.-pow(a,3.),0.));vec3 q=mix(l,r_,m);
   if(in_<.5){float h=s>0.?mix(.68,.86,smoothstep(0.,.32,a))-.52*smoothstep(.30,1.,a):.46-.22*a,cr=exp(-pow((b-.5)*7.,2.)),br=exp(-pow((a-.42)*5.,2.))*exp(-pow((abs(b-.5)-.27)*9.,2.));q.y+=s*W*(h*pow(max(sv,0.),.80)+(s>0.?.07*cr*sin(a*3.1)+.10*br:0.))*pr;q.x*=1.+.13*sin(an*2.)*sin(an*2.);
    /* it is not firm: slow swells pass over it */q+=vec3(q.x*.5,s*W*.5,0.)*(.085*sin(an*3.+a*7.-uGs.y*4.+uGs.z)+.05*sin(an*7.-a*11.+uGs.y*5.6+uGs.z*2.))*sv*pr;}
   else{q.y+=s*W*(s>0.?.36:.17)*sv*pr*(1.-.25*a);if(s<0.)q.y+=W*.17*exp(-pow((b-.5)*6.5,2.))*smoothstep(1.,.7,a)*(1.+.3*sin(uGs.y*13.+a*8.));}
   return hd3(jaw(q,s));}
  if(k>9.){float id=k-10.,h1=fract(sin(id*12.99+uGs.z)*437.5),h2=fract(sin(id*78.2+uGs.z*1.7)*913.1),an=b*6.28318;vec3 c;float r0;
   if(id<11.5){/* they stretch, thin out and snap, each at its own moment */float f=.30+2.54*(id+.5)/12.+.10*(h1-.5),g_=uGf.w,br=smoothstep(.55+.75*h2,.75+.75*h2,g_);vec3 A=hd3(jaw(lipg(f,1.)*vec3(.93,1.,.95),1.)),B=hd3(jaw(lipg(f+.12*(h2-.5),-1.)*vec3(.93,1.,.95),-1.));float t=a;if(br>0.)t=a<.5?a*mix(1.,.55*(1.-.5*h1),br):1.-(1.-a)*mix(1.,.50,br);c=mix(A,B,t);if(br>0.)c=a<.5?mix(c,vec3(A.x,A.y-distance(A,c)*.9,A.z),br*.8):c;c.y-=W*.12*sin(t*3.14159)*(1.-br);r0=W*(.036*pow(abs(a-.5)*2.,1.6)+.010+.012*h1)*(1.-br*smoothstep(.30,.5,.5-abs(a-.5)))*smoothstep(.10,.30,g_);}
   else{/* they run down from its edges and let go */float j=id-12.,f=3.14159*(j+.5)/14.,ph=fract(uGs.y*(.55+.5*h1)+h2),s=h2>.45?-1.:1.;vec3 l=lipg(f,s);l.y+=s*W*(s<0.?.16:.10);l.xz*=1.02;vec3 A=hd3(jaw(l,s));float len=W*(.25+.85*h1)*smoothstep(0.,.75,ph)*(1.-smoothstep(.88,1.,ph));c=A+vec3(.03*sin(uGs.y*5.+j)*a,-len*a,.03*cos(uGs.y*4.+j)*a);r0=W*(.030*(1.-a)*(1.-a)+.009+.024*exp(-pow((a-.90)*9.,2.)))*(1.-smoothstep(.97,1.,a))*smoothstep(.0,.1,ph);}
   vec3 X=cross(uGu.xyz,uGf.xyz);return c+(X*cos(an)+uGf.xyz*sin(an))*r0;}
  /* 4, 5 the sinews between them in the corners */float s=k<4.5?1.:-1.,an=mix(.02,.95,a);if(s<0.)an=3.14159-an;vec3 A=jaw(lipg(an,1.),1.),B=jaw(lipg(an,-1.),-1.),q=mix(A,B,b);q.x-=s*W*.30*sin(b*3.14159)*(.4+a);q.z-=W*.40*sin(b*3.14159)*(.3+a);return hd3(q);}
 void main(){float k=a0.x,e=.012;p=sf(k,a0.y,a0.z);float ka=k>.5&&k<3.5?clamp(a0.y,.03,.96):a0.y,kb=k>.5&&k<9.?clamp(a0.z,.05,.95):a0.z;if(k>.5&&k<1.5){ka=min(ka,.95);kb=a0.z;}vec3 u=sf(k,ka+e,kb)-sf(k,ka-e,kb),v=sf(k,ka,kb+e)-sf(k,ka,kb-e);n=cross(u,v);g=a0;if(k>1.5&&k<3.5){float sv=sin(a0.z*3.14159);g.y=fract(k)>.1?1.+.02+clamp((1.-a0.y)*.95-.08,0.,1.)*sv:1.-pow(max(sv,0.),.50);g.z=a0.y;}al=k<.5?smoothstep(.02,.34,a0.y):1.;
  if(uGs.x>.5){p.xz+=vec2(.18,.10)*p.y;p.y=.027;}gl_Position=uVP*vec4(p,1);}`,
 LIB+`uniform vec4 uGs;uniform vec4 uGh;uniform vec4 uGf;uniform vec4 uGb;uniform vec4 uGm;in vec3 p;in vec3 n;in vec3 g;in float al;out vec4 o;void main(){if(uGs.x>.5){o=vec4(0,0,.003,.46*al*uGb.w);return;}
  if(p.y<.01)discard;float k=g.x,T=uGs.y;vec3 V=normalize(uEye-p),N=normalize(n);if(dot(N,V)<0.)N=-N;float side=k<.5?g.z*18.:g.z*9.;
  float web=k>3.5&&k<9.?1.:0.;if(web>.5){float st=vn(vec2(g.y*17.+g.x*3.,g.z*2.2+uGs.z)),wd=.30+.42*abs(g.z-.5)*2.;if(st>wd+.12*(1.-g.y)+smoothstep(.3,1.2,uGf.w)*-.10+.06)discard;}
  float r0=vn(vec2(p.y*7.+T*2.1,side*1.5)+k*7.),r1=vn(vec2(p.y*3.2+T*1.3+3.,side*3.4)),r2=vn(p.xz*38.+p.y*31.),hh=r0*.55+r1*.45;/* the hide is wet and folded */vec3 dx=dFdx(p),dy=dFdy(p);float hx=dFdx(hh),hy=dFdy(hh);vec3 c1=cross(dy,N),c2=cross(N,dx);float dt=dot(dx,c1);vec3 gr=sign(dt)*(hx*c1+hy*c2);N=normalize(abs(dt)*N-.052*gr);
  bool inn=(k>1.5&&k<3.5&&g.y>1.)||web>.5||k>.5&&k<1.5&&g.y<.22;float de=k>.5&&k<1.5?1.:clamp(g.y-1.,0.,1.);if(web>.5)de=.30;
  vec3 c;float gl=1.,rd=uGm.w;if(inn){float rib=.5+.5*sin(de*34.+r1*3.);c=mix(vec3(.105,.014,.018),vec3(.0012,.0003,.0004),smoothstep(.10,.80,de))*(.40+.55*rib+.5*r2);c=mix(c,vec3(.115,.040,.040),web*.55*r0);if(uCt>.01)c*=.58;gl=1.3*(1.-.75*smoothstep(.3,.9,de));}
  else{float lp=k>1.5&&k<9.?smoothstep(.80+.14*r0,.99,g.y):0.;c=mix(vec3(.0030,.0028,.0046),vec3(.024,.022,.032),smoothstep(.35,.75,hh)*.7+.3*r2);/* the gums */c=mix(c,vec3(.120,.030,.034)*(.5+r2),lp);/* what ran down from the last one */float bl=rd*smoothstep(.50,.36,vn(vec2(side*5.3,g.y*2.2+uGs.z))+.62*smoothstep(.95,.45,g.y))*step(1.5,k)*step(k,9.);c=mix(c,vec3(.036,.0016,.0020)*(.5+r2),bl*.85);gl=1.+bl;}
  vec3 L=lights(p,N,.14),H1=normalize(normalize(vec3(-.35,.62,.70))+V),H2=normalize(normalize(vec3(.62,.50,-.45))+V);float nv=max(dot(N,V),0.),f=pow(1.-nv,2.8),s1=pow(max(dot(N,H1),0.),34.),s2=pow(max(dot(N,H2),0.),52.);
  c=c*L*2.2+(vec3(.150,.165,.240)*s1+vec3(.120,.105,.180)*s2)*gl*(.35+.9*hh)+vec3(.075,.092,.180)*f*(inn?.25:1.);float a=k<.5?smoothstep(.10,.62,al+.55*(r0-.5)):al;o=vec4(fin(mix(c,fogc(c,p),.5),.5),a*uGb.w);}`);
 pFan=prog(VH+GORV+`in vec3 a0;in vec3 a1;/* side of the lip and row, where, chance */out vec3 p;out vec3 n;out vec2 t;void main(){float W=uGh.w,s=a1.x>0.?1.:-1.,rw=abs(a1.x)-1.,a=a1.y,r=a1.z,sn=sin(a);vec3 l=lipg(a,s);vec2 in2=normalize(vec2(-l.x,-(l.z-W*.55))+.0001);l.xz+=in2*W*(.055+.16*rw);l.y+=s*W*(.05+(s>0.?.13:.07)*max(rw-.5,0.));
  /* great fangs at the corners of the snout, small crooked ones between */float big=exp(-pow((abs(a-1.5708)-.50)*5.5,2.)),H=W*mix(.17+.36*r*r,.64+.14*r,big)*(rw<.5?1.:rw<1.5?.66:rw<2.5?.48:.36)*(.55+.45*sn),w=H*mix(.19,.155,big);vec3 ax=normalize(vec3(in2.x*(.20+.16*rw)+.62*(r-.5),-s,in2.y*(.20+.16*rw)+.50*(fract(r*7.)-.5))),sx=normalize(cross(ax,vec3(0,.1,1))),sy=cross(ax,sx);float u=a0.y;
  vec3 q=l+ax*(u*1.06-.06)*H+vec3(in2.x,0,in2.y-.15)*H*.34*u*u,m=sx*a0.x+sy*a0.z;float th=w*(1.-u)*(1.+.35*u);p=hd3(jaw(q+m*th,s));n=hd3(jaw(q+m+ax*.18,s))-hd3(jaw(q,s));t=vec2(u,r);gl_Position=uVP*vec4(p,1);}`,
 LIB+`uniform vec4 uGm;in vec3 p;in vec3 n;in vec2 t;out vec4 o;void main(){if(p.y<.0)discard;vec3 N=normalize(n),V=normalize(uEye-p);float q=vn(p.xy*34.+p.z*21.),st=vn(vec2(atan(N.x,N.z)*5.,t.x*3.+t.y*9.));vec3 c=mix(vec3(.20,.135,.075),vec3(.66,.60,.47),smoothstep(.08,.70,t.x+.22*(st-.5)));c*=.72+.4*q;c=mix(vec3(.085,.014,.016),c,smoothstep(.03,.20,t.x+.10*(q-.5)));c=mix(c,vec3(.090,.004,.005),uGm.w*smoothstep(.85,.20,t.x+.55*st)*.85);
  vec3 L=lights(p,N,.22);float lu=dot(L,vec3(.35,.45,.20));L=mix(vec3(lu),L,.4);L*=.62/(.62+lu*.55);float s=pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),36.);c=c*L*2.1+vec3(.7)*s*.6;o=vec4(fin(mix(c,fogc(c,p),.5),.5),1);}`);
 {const A=[],I=[],grid=(k,U,V,f)=>{const o=A.length/3;for(let j=0;j<=U;j++)for(let i=0;i<=V;i++)A.push(k,f(j/U),i/V);for(let j=0;j<U;j++)for(let i=0;i<V;i++){const a=o+j*(V+1)+i,b=a+V+1;I.push(a,b,a+1,a+1,b,b+1)}},id=t=>t;
  /* the hide first, what is inside after it: what is hidden is not painted */for(const k of[2,3])grid(k,14,16,id);grid(0,22,12,id);for(const k of[2.2,3.2])grid(k,11,12,id);grid(1,7,14,id);grid(4,6,8,id);grid(5,6,8,id);for(let i=0;i<26;i++)grid(10+i,i<12?8:6,4,id);
  vGor=mkVao(new Float32Array(A),[3],3);gl.bindVertexArray(vGor.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);vGor.n=I.length}
 {const K=6,V=4,A=[];for(let j=0;j<V;j++)for(let k=0;k<K;k++){const p=(i,q)=>{const a=i/K*TAU;return[Math.sin(a),q/V,Math.cos(a)]},a=p(k,j),b=p(k+1,j),c=p(k,j+1),d=p(k+1,j+1);A.push(...a,...b,...c);if(j<V-1)A.push(...b,...d,...c)}
  const I=[];for(const s of[1,-1]){const n=s>0?17:16;for(let i=0;i<n;i++)I.push(s,.16+(i+(s>0?.5:.5))/n*2.82+rnd(.03,-.03),rnd(.98,.02));for(const[w,n2,a0]of[[2,12,.34],[3,10,.48],[4,8,.62]])for(let i=0;i<n2;i++)I.push(s*w,a0+(i+.5)/n2*(Math.PI-2*a0)+rnd(.09,-.09),rnd(.98,.02))}
  vFan=mkVao(new Float32Array(A),[3],3);vFan.n=A.length/3;gl.bindVertexArray(vFan.v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(I),gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,12,0);gl.vertexAttribDivisor(1,1);gl.bindVertexArray(null);vFan.k=I.length/3}}
function gorDraw(M,K,sh){const h=M.hd;if(!h||!h.b||window.NOGOR)return;const f=hdF(h),p=h.q[4],y=h.q[3],H=h.q,b=h.b,D=Math.hypot(H[0]-b[0],H[1]-b[1],H[2]-b[2]),m=[mix(b[0],H[0]-f[0]*D*.5,.45),mix(b[1],H[1],.72),mix(b[2],H[2]-f[2]*D*.5,.45)],k=Math.min(1,K)*(h.up||0);
 const set=q=>{const u=use(q);gl.uniform4f(u.uGh,H[0],H[1],H[2],h.W);gl.uniform4f(u.uGf,f[0],f[1],f[2],H[5]);gl.uniform4f(u.uGu,-Math.sin(p)*Math.sin(y),Math.cos(p),-Math.sin(p)*Math.cos(y),h.lump);gl.uniform4f(u.uGb,b[0],b[1],b[2],k);gl.uniform4f(u.uGm,m[0],m[1],m[2],h.bl||0);if(u.uGs)gl.uniform4f(u.uGs,sh?1:0,time%1000,h.sd,0);return u};
 if(sh){set(pGor);gl.bindVertexArray(vGor.v);gl.drawElements(gl.TRIANGLES,vGor.n,gl.UNSIGNED_SHORT,0);return}
 gl.disable(gl.BLEND);set(pFan);gl.bindVertexArray(vFan.v);gl.drawArraysInstanced(gl.TRIANGLES,0,vFan.n,vFan.k);gl.enable(gl.BLEND);
 set(pGor);gl.bindVertexArray(vGor.v);gl.drawElements(gl.TRIANGLES,vGor.n,gl.UNSIGNED_SHORT,0)}
