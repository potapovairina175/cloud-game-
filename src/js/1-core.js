'use strict';
const $=i=>document.getElementById(i),cv=$('c');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.TEST});
const TAU=Math.PI*2,cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,rnd=(a=1,b=0)=>b+Math.random()*(a-b);
const angd=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
let seed=7;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- shaders ---------- */
const NL=7;
const LIB=`#version 300 es
precision highp float;precision highp sampler2DArray;
uniform vec3 uLP[${NL}];uniform vec4 uLC[${NL}];uniform vec3 uEye;uniform float uT,uSh;
float bay(vec2 f){if(uSh>.5)return .5;ivec2 p=ivec2(f)&3;int b[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(b[p.y*4+p.x])+.5)/16.;}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 lights(vec3 p,vec3 n,float wrap){vec3 s=vec3(.108,.108,.122)*(.65+.35*n.y);
 s+=vec3(.37,.35,.39)*.50*max(dot(n,normalize(vec3(-.35,.62,.70))),0.);
 s+=vec3(.55,.13,.04)*smoothstep(17.,27.5,length(p.xz))*(.30+.70*max(-n.y*.6+dot(n.xz,normalize(p.xz+.001))*.7,0.))*exp(-max(p.y,0.)*.16);
 for(int i=0;i<${NL};i++){vec3 d=uLP[i]-p;float l=length(d);float a=max(1.-l/uLC[i].w,0.);a*=a;s+=mix(uLC[i].rgb,vec3(dot(uLC[i].rgb,vec3(.40,.40,.20))),.42)*a*(max(dot(n,d/l),0.)*(1.-wrap)+wrap);}
 return s;}
vec3 band(vec3 s,float b,float k){float m=max(s.r,max(s.g,s.b))+1e-4;float q=uSh>.5?m:(floor(m*k+b*.9+.05))/k;return s*(max(q,.045)/m);}
vec3 fogc(vec3 c,vec3 p){float d=distance(p,uEye);float f=1.-exp(-max(d-7.,0.)*.024);f=clamp(f,0.,.95);c=mix(c,vec3(.036,.027,.030),f);float m=exp(-max(p.y,0.)*1.25)*smoothstep(3.,15.,d)*(.10+.62*smoothstep(.28,.80,vn(p.xz*.22+vec2(uT*.10,uT*.04))*.65+vn(p.xz*.60-vec2(uT*.16,0.))*.35));return mix(c,vec3(.098,.086,.086),clamp(m,0.,.62));}
vec3 fin(vec3 c,float b){c=c/(1.+max(max(c.r,max(c.g,c.b))-1.,0.)*.55);c=pow(max(c,0.),vec3(.88));return uSh>.5?c:floor(c*36.+b)/36.;}
`;
function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 ['a0','a1','a2','a3','a4'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u}}
const VH='#version 300 es\nprecision highp float;uniform mat4 uVP;';
const pWorld=prog(VH+`in vec3 a0;in vec3 a1;in vec3 a2;out vec3 p;out vec3 n;out vec3 t;void main(){p=a0;n=a1;t=a2;gl_Position=uVP*vec4(a0,1);}`,
LIB+`in vec3 p;in vec3 n;in vec3 t;uniform sampler2DArray uTex;uniform vec3 uPl;uniform vec4 uSk;uniform vec4 uPit[4];uniform vec4 uTg[6];uniform sampler2D uBl;out vec4 o;
void main(){vec4 s=texture(uTex,t);if(s.a<.02)discard;float b=bay(gl_FragCoord.xy);
 vec3 ab=uPl-uEye;float k=clamp(dot(p-uEye,ab)/dot(ab,ab),0.,.93);if(distance(p,uEye+ab*k)<.95&&p.y>.12&&(uSh>.5?h2(floor(gl_FragCoord.xy)):b)<.72)discard;
 vec3 N=normalize(n);vec3 T=abs(N.y)>.6?vec3(1,0,0):normalize(cross(vec3(0,1,0),N));vec3 B=cross(N,T);if(abs(N.y)>.6)B=vec3(0,0,1);
 float e=1./128.;vec2 w=max(fwidth(t.xy)*128.,1.);float hx=texture(uTex,t+vec3(e*w.x,0,0)).a-texture(uTex,t-vec3(e*w.x,0,0)).a,hy=texture(uTex,t+vec3(0,e*w.y,0)).a-texture(uTex,t-vec3(0,e*w.y,0)).a;
 N=normalize(N-(T*hx+B*hy)*1.7/max(w.x,1.));
 vec3 q=uSh>.5?p:(floor(p*56.)+.5)/56.;vec3 c=s.rgb;if(uSh>.5){vec2 g=t.xy*vec2(1.);float a=vn(g*61.),d=vn(g*143.+7.);c*=.74+.30*a+.22*d;N=normalize(N+(T*(a-.5)+B*(d-.5))*.16);}vec3 em=vec3(0);float pit=0.;
 if(t.z<.5){float r=length(q.xz),a=atan(q.z,q.x);
  float ring=step(abs(r-7.35),.05)+step(abs(r-6.35),.05)+step(abs(r-2.05),.045)+step(abs(r-1.75),.03)+step(abs(r-10.4),.04)+step(abs(r-10.65),.03)+step(abs(r-17.2),.05)+step(abs(r-24.2),.05);
  float id=floor((a+3.14159)/6.28318*44.);vec2 g=vec2(fract((a+3.14159)/6.28318*44.)*7.,(r-6.42)/.86*8.);float gl=0.;
  if(g.y>1.&&g.y<7.&&g.x>1.5&&g.x<5.5){vec2 c2=floor(g);gl=step(.46,h2(c2+id*7.3))*step(.16,h2(vec2(id,3.)));gl=max(gl,step(abs(c2.x-3.),.1)*step(.35,h2(vec2(id,9.))));}
  float tri=9.;for(int i=0;i<4;i++){float an=float(i)*.7854+.39;tri=min(tri,abs(abs(dot(q.xz,vec2(cos(an),sin(an))))-1.32)+step(1.75,r)*9.);}
  float sp=abs(fract((a+3.14159)/6.28318*8.)-.5)*r*.785;float m=clamp(ring+gl+step(tri,.035)+step(sp,.028)*(step(2.05,r)*step(r,6.35)+step(10.65,r)*step(r,17.2)*step(.25,vn(q.xz*.8))),0.,1.);
  if(m>.5){float pl=.5+.5*sin(uT*1.3-r*1.1);c*=.30;em=vec3(.80,.055,.022)*(.10+.42*pl)*(.55+.45*vn(q.xz*3.));}
  {float ck=abs(vn(q.xz*.62+20.)-.5);float hot=smoothstep(9.,25.,r);if(ck<.016*hot){c*=.25;em+=vec3(1.,.33,.06)*(.55+.45*sin(uT*.9+r))*hot;}else if(ck<.045*hot)c*=.62;}
  {float d=distance(q.xz,uSk.xy),rr=uSk.z*uSk.w*1.45,an=atan(q.z-uSk.y,q.x-uSk.x);float w=(1.-uSk.z)*step(uSk.z,.999);em+=vec3(1.,.12,.05)*w*.8*smoothstep(.45,0.,abs(d-rr));float ck=vn(vec2(an*5.,d*1.3+uSk.x));em+=vec3(1.,.16,.04)*w*w*1.8*step(abs(ck-.5),.045)*step(d,min(rr,uSk.w));c*=1.-.5*w*step(abs(ck-.5),.07)*step(d,uSk.w);}
  for(int i=0;i<4;i++){float d=distance(q.xz,uPit[i].xy)+(vn(q.xz*2.3+float(i)*9.)-.5)*.55,R=uPit[i].z;if(d<R){vec2 f=q.xz+normalize(uPit[i].xy-uEye.xz+.01)*.0;float l=vn(f*1.1+uT*.10)*.6+vn(f*3.-uT*.16)*.4,v=abs(l-.5);c=vec3(0);em=mix(vec3(1.,.46,.09),vec3(.24,.035,.02),smoothstep(.02,.13,v));em=mix(em,vec3(1.,.86,.42),step(v,.014));if(uSh<.5)em=floor(em*10.+b)/10.;float dp=smoothstep(R,R-.30,d);em*=dp;pit=1.;}else{float g=smoothstep(R+1.5,R,d);em+=vec3(.95,.24,.05)*g*g*.42;c*=1.-.6*smoothstep(R+.5,R,d);}}
  for(int i=0;i<6;i++){if(uTg[i].w<=0.)continue;float d=distance(q.xz,uTg[i].xy),R=uTg[i].z,k=uTg[i].w;float g=step(abs(d-R),.07)+step(abs(d-R*k),.05)+.30*step(d,R*k);em+=vec3(1.,.09,.05)*g*(.55+.45*b);}
  c*=.62+.55*vn(q.xz*.55+4.);float w2=smoothstep(.62,.72,vn(q.xz*.8+11.));c=mix(c,c*vec3(.50,.53,.60),w2*.75);}
 else c*=.72+.45*vn(vec2(q.x+q.z,q.y)*.9);
 float wet=0.;if(p.y<.02&&p.y>-1.&&pit<.5){float bl=texture(uBl,q.xz/56.+.5).r;wet=smoothstep(.12,.34,bl);if(wet>0.){float dk=.55+.55*vn(q.xz*7.);c=mix(c,vec3(.135,.0045,.007)*mix(1.25,.42,smoothstep(.35,.95,bl))*dk,wet*.96);em*=1.-wet*.75;N=normalize(mix(N,vec3((vn(q.xz*9.)-.5)*.35,1.,(vn(q.zx*9.+4.)-.5)*.35),wet*.9));}}
 if(abs(t.z-3.)<.1){vec2 e=t.xy*2.-1.;float rr=length(e*vec2(1.,.8)),an=rr*3.2-uT*.7;if(rr>1.02)discard;vec2 z=mat2(cos(an),-sin(an),sin(an),cos(an))*e;float sw=vn(z*2.6+9.)*.6+vn(z*6.+uT*.2)*.4;if(uSh<.5)sw=floor(sw*7.+b*.8)/7.;c=vec3(0);em=mix(vec3(.050,.070,.075),vec3(.66,.74,.70),smoothstep(.35,.85,sw))*(.20+.85*sw)*smoothstep(1.06,.55,rr)*1.1;}
 if(abs(t.z-6.)<.1&&s.r>.55)em=s.rgb*.75;if(abs(t.z-8.)<.1&&s.r>.45)em=s.rgb*(1.05+.35*sin(uT*1.7+q.y*.6));if(abs(t.z-12.)<.1&&s.r>.55)em=s.rgb*(.65+.45*sin(uT*1.5-q.y*1.3));
 if(abs(t.z-9.)<.1){vec2 f=uSh>.5?p.xz:floor(p.xz*4.)/4.;float n1=vn(f*.33+uT*.05),n2=vn(f*.9-uT*.08+n1*2.),l=n1*.6+n2*.4;float v=abs(l-.5);c=vec3(0);em=mix(vec3(1.,.42,.08),vec3(.20,.030,.018),smoothstep(.02,.11,v));em=mix(em,vec3(1.,.80,.35),step(v,.012));if(uSh<.5)em=floor(em*10.+b)/10.;}
 vec3 L=band(lights(q,N,.10),b,11.);if(wet>.3){vec3 V=normalize(uEye-p);for(int i=0;i<${NL};i++){vec3 d=uLP[i]-p;float l=length(d);float a=max(1.-l/uLC[i].w,0.);em+=uLC[i].rgb*a*a*floor(pow(max(dot(N,normalize(d/l+V)),0.),46.)*4.+.3)/4.*.42*wet;}em+=vec3(.30,.20,.20)*floor(pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),60.)*3.+.4)/3.*.5*wet;}
 c=c*L*1.95+em;o=vec4(fin(fogc(c,p),b),1);}`);
const pSky=prog(`#version 300 es
in vec2 a0;out vec2 v;void main(){v=a0;gl_Position=vec4(a0,.9999,1);}`,LIB+`in vec2 v;uniform vec3 uR,uU,uF;uniform vec2 uK;out vec4 o;
void main(){float b=bay(gl_FragCoord.xy);vec3 d=normalize(uF+uR*v.x*uK.x+uU*v.y*uK.y);float e=d.y;float a=atan(d.x,d.z);
 vec3 c=mix(vec3(.170,.056,.044),vec3(.014,.012,.018),smoothstep(-.02,.50,e));
 vec2 cp=d.xz/(e+.18);float n=vn(cp*1.3+uT*.012)*.55+vn(cp*2.9-uT*.02)*.3+vn(cp*6.)*.15;
 vec3 md=normalize(vec3(.40,.47,.80));float m=distance(d,md);float ang=atan(d.y-md.y,d.x-md.x);
 c+=vec3(.95,.22,.07)*pow(max(1.-m*.80,0.),4.)*.85;c+=vec3(1.,.45,.16)*smoothstep(.40,.17,m)*(.35+.65*vn(vec2(ang*5.,m*9.-uT*.25)))*.75;c=mix(c,vec3(.95,.60,.30),step(m,.184));c=mix(c,vec3(.015,.008,.014),step(m,.166));
 float cl=smoothstep(.46,.72,n);c=mix(c,mix(vec3(.030,.022,.026),vec3(.42,.105,.060),pow(max(1.-m*.8,0.),2.)),cl*.82);
 float st=step(.9975,h2(floor(d.xy*260.+d.zz*91.)))*step(.3,e)*(1.-cl);c+=st*.35;
 float mt=.05+.13*vn(vec2(a*2.2+9.,1.))+.05*vn(vec2(a*9.,4.));if(e<mt)c=mix(vec3(.022,.014,.017),c,.12);
 o=vec4(fin(c,b),1);}`);
const LIT=`
uniform highp sampler2DShadow uSM;uniform mat4 uLM;uniform float uKey;uniform vec3 uR3,uU3,uBk;flat in vec4 gFl,gTi;flat in float gDis;
vec3 env(vec3 r,vec3 warm){vec3 sky=mix(vec3(.32,.31,.33)+warm*.26,vec3(.10,.10,.13),smoothstep(-.02,.50,r.y));vec3 fl=mix(vec3(.17,.09,.075)+warm*.10,vec3(.030,.022,.030),smoothstep(0.,.65,-r.y));float v=.70+.30*sin(atan(r.x,r.z)*4.+1.);return mix(fl,sky*v,smoothstep(-.05,.05,r.y));}
/* what is drawn on the god himself. s: place in the resting body, metres */
float seg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
vec3 godSkin(vec3 s,inout vec3 col,inout vec3 N){vec3 em=vec3(0);float pu=gTi.w;
 {vec2 g=vec2(s.x,s.y);vec3 h=s-vec3(-.004,1.352,.112);float d=length(h*vec3(1.,.80,1.));vec2 w=g+.018*vec2(vn(g*21.),vn(g*21.+7.));vec2 hv=g-vec2(-.004,clamp(g.y,1.300,1.405));float ha=atan(hv.x,hv.y+(g.y-1.352)*.6)+.55*(vn(g*17.+2.)-.5)+.22*(vn(g*46.)-.5),a=min(abs(vn(vec2(ha*2.3+20.,d*3.2))-.5),abs(vn(vec2(ha*4.6+60.,d*7.))-.5)+.05*smoothstep(.05,.22,d)+.012),b=abs(vn(w*9.+40.)-.5);
   float R=.20+.14*vn(g*7.),fr=step(0.,s.z)*smoothstep(R,R*.30,d);float ln=smoothstep(.026,.006,a)*fr,wd=smoothstep(.085,.0,a)*fr;
   /* the wound where the heart burns */
   float slit=seg(g,vec2(-.004,1.300),vec2(-.004,1.405)),sw=.0085*(1.-smoothstep(.0,.056,abs(g.y-1.352)))+.0012*vn(g*90.);if(s.z>.03){em+=vec3(1.,.42,.10)*smoothstep(sw,sw*.25,slit)*(.8+1.1*pu)+vec3(1.,.09,.02)*smoothstep(sw+.030,sw,slit)*.28*pu;}
   col*=1.-.72*wd;em+=vec3(1.,.10,.022)*ln*(.35+1.15*pu)*smoothstep(R,.02,d);
   /* veins under the skin everywhere else */
   float ve=smoothstep(.030,.004,b)*smoothstep(.42,.60,vn(g*4.+s.z*5.+9.));col=mix(col,col*vec3(.42,.34,.40),ve*.75);}
 {vec2 u=vec2(s.x+s.z,s.y);float e=.0016,h0=vn(u*170.)+.7*vn(u*63.);N=normalize(N+(uR3*(vn((u+vec2(e,0.))*170.)+.7*vn((u+vec2(e,0.))*63.)-h0)+uU3*(vn((u+vec2(0.,e))*170.)+.7*vn((u+vec2(0.,e))*63.)-h0))*.55);col*=.86+.20*h0*.6;}
 {float nk=smoothstep(1.44,1.56,s.y);col*=1.-.75*nk;float c=abs(vn(vec2(atan(s.x,s.z)*5.,s.y*26.))-.5);em+=vec3(1.,.13,.02)*smoothstep(.07,.0,c)*nk*(.5+.6*pu);}
 return em;}
/* a skull that burns from the inside and is never consumed */
vec3 godSkull(vec3 s,inout vec3 col,inout vec3 N){vec3 k=(s-vec3(0.,1.6670,.0400))/1.16;float pu=gTi.w,ax=abs(k.x),an=atan(k.x,k.z);vec2 u=vec2(an*1.6,k.y*11.);
 float f=vn(u*vec2(1.6,.55)+vec2(0.,-uT*1.5))*.6+vn(u*vec2(3.7,1.2)+vec2(3.,-uT*2.7))*.4;
 vec3 em=vec3(1.,.06,.012)*(.006+.012*pu)+vec3(1.,.13,.018)*smoothstep(.55,.85,f)*(.05+.10*pu);
 float c=abs(vn(vec2(an*3.1+7.,k.y*26.)+.8*vn(k.xy*60.))-.5),c2=abs(vn(vec2(an*7.,k.y*52.+9.))-.5);
 em+=vec3(1.,.42,.09)*smoothstep(.034,.006,c)*(.30+.55*pu)*(.35+1.1*f)+vec3(1.,.12,.02)*smoothstep(.09,.0,c)*(.05+.10*pu);
 col*=1.-.65*smoothstep(.14,.03,c);
 if(k.z>.0){vec2 e=vec2(ax-.0315,k.y+.0125);float d=length(e/vec2(.0235,.0205));float fl=vn(vec2(e.x*120.,e.y*70.-uT*4.))*.6+vn(vec2(e.x*230.,e.y*150.-uT*7.))*.4;
  if(d<1.5){float in_=smoothstep(1.12,.72,d);col*=1.-.96*in_;em*=1.-in_;vec2 t=vec2(e.x*.90-e.y*.42,e.x*.42+e.y*.90);float sl=length((t-vec2(-.0005,-.0025))/vec2(.0145,.0050)),up=clamp((e.y+.012)/.032,0.,1.);float h=fl*1.15-up*.55-abs(e.x)*13.+.32;vec3 fc=mix(vec3(.55,.03,.004),vec3(1.,.27,.03),smoothstep(.15,.50,h));fc=mix(fc,vec3(1.,.72,.20),max(smoothstep(.52,.82,h),smoothstep(1.25,.45,sl)));fc=mix(fc,vec3(1.,.95,.70),smoothstep(.62,.15,sl));em+=fc*in_*max(smoothstep(.05,.40,h)*smoothstep(1.05,.6,d),smoothstep(1.35,.6,sl))*(.75+.6*fl+.35*pu);em+=vec3(1.,.30,.05)*smoothstep(1.5,.95,d)*(1.-in_)*.10;}
  float nz=length(vec2(k.x/.0125,(k.y+.046)/.0190));if(nz<1.3){float q=smoothstep(1.15,.8,nz);col*=1.-.95*q;em=mix(em,vec3(.55,.035,.008)*fl*.5,q);}
  /* heat stands behind the teeth */
  float ty=abs(k.y+.101),gp=abs(fract(an*9.)-.5);if(k.z>.03&&ty<.021){float g=smoothstep(.40,.48,gp)+smoothstep(.0026,.0012,abs(k.y+.1015));col=mix(col,vec3(.150,.055,.034),.70)*(1.-.8*clamp(g,0.,1.));em*=.3;em+=vec3(1.,.20,.03)*clamp(g,0.,1.)*(.12+.35*fl);}}
 return em;}
vec4 shade(vec3 p,vec3 N,vec3 col,int m,float soak,vec3 lp){float b=bay(gl_FragCoord.xy);if(gDis>0.&&h2(floor(gl_FragCoord.xy)*.37+3.)<gDis)discard;{float cd=distance(p,uEye);if(cd<${window.CLOSE?'.01':'2.7'}&&(uSh>.5?h2(floor(gl_FragCoord.xy)):b)>(cd-1.1)/1.6)discard;}bool iron=m==5,skin=m==6||m==7,met=m==2||iron,sat=m==4||skin;float gl=iron?.55:1.;vec3 gem=vec3(0);if(m==7)gem=godSkin(lp,col,N)*(1.-clamp(soak*.8,0.,.75));else if(m==8){gem=godSkull(lp,col,N);soak*=.25;}
 if(soak>0.&&m!=3){float st=vn(vec2(lp.x+lp.z,lp.y)*9.+3.)*.45+vn(vec2(lp.x-lp.z,lp.y*.4)*27.+5.)*.35+vn(vec2(lp.x+lp.z*.7,lp.y)*60.)*.20;st=smoothstep(.0,.06,st-1.+soak*.62);col=mix(col,vec3(.098,.0035,.006)*(.35+1.0*vn(vec2(lp.x-lp.z,lp.y)*19.))+col*.12,st*.90);if(st>.5){sat=true;skin=false;met=false;iron=false;}}
 if(m==3)col*=1.45*gTi.w;else{vec3 V=normalize(uEye-p);vec3 df=lights(p,N,sat?.12:.10),sp=vec3(0),warm=vec3(0);
  for(int j=0;j<${NL};j++){vec3 d=uLP[j]-p;float l=length(d);d/=l;float a=max(1.-l/uLC[j].w,0.);a*=a;vec3 L=mix(uLC[j].rgb,vec3(dot(uLC[j].rgb,vec3(.42,.42,.16))),.55)*a;warm+=L;float nl=smoothstep(0.,.15,dot(N,d));float nh=max(dot(N,normalize(d+V)),0.);sp+=L*nl*(iron?pow(nh,9.)*.50+pow(nh,34.)*.85:met?pow(nh,16.)*.55+pow(nh,90.)*2.2:m==7?pow(nh,7.)*.055+pow(nh,30.)*.12:skin?pow(nh,12.)*.13+pow(nh,40.)*.12:sat?pow(nh,22.)*.40:pow(nh,6.)*.02);}
  {vec3 d=normalize(-uR3*.62+uU3*.66+uBk*.42);float raw=dot(N,d),nh=max(dot(N,normalize(d+V)),0.);vec4 sc=uLM*vec4(p+N*.030,1);vec3 sq=sc.xyz*.5+.5;sq.z-=.0012;float sh=1.;if(all(greaterThan(sq.xy,vec2(.01)))&&all(lessThan(sq.xy,vec2(.99))))sh=(texture(uSM,sq)+texture(uSM,sq+vec3(.0011,.0004,0))+texture(uSM,sq+vec3(-.0004,.0011,0))+texture(uSM,sq+vec3(-.0010,-.0006,0)))*.25;df*=.74+.26*sh;
   vec3 L=vec3(1.10,.98,.93)*uKey;vec3 nl3=skin?smoothstep(vec3(-.26,-.12,-.09),vec3(1.),vec3(raw))*mix(vec3(.17,.05,.05),vec3(1.),sh):vec3(max(raw,0.)*sh);df+=L*nl3*1.12;sp+=L*sh*step(0.,raw)*(iron?pow(nh,8.)*.36+pow(nh,30.)*.55:met?pow(nh,14.)*.42+pow(nh,70.)*1.3:m==7?pow(nh,7.)*.055+pow(nh,28.)*.13:skin?pow(nh,10.)*.10+pow(nh,34.)*.12:sat?pow(nh,30.)*.35:0.);
   d=normalize(uR3*.80+uU3*.35-uBk*.25);float nl=max(dot(N,d),0.);df+=vec3(.95,.42,.30)*nl*.60;sp+=vec3(1.1,.48,.30)*pow(nl,3.)*(iron?.34:met?.55:.05);}
  df=mix(df,vec3(dot(df,vec3(.36,.44,.20))),skin?.30:.45);vec3 md=normalize(vec3(-.35,.75,.5));float fr=pow(1.-max(dot(N,V),0.),3.);vec3 rim=vec3(.88,.96,1.12)*max(dot(N,md),0.)*fr;
  vec3 k;if(met){vec3 F=col+(1.-col)*fr*.35;vec3 en=env(iron?normalize(reflect(-V,N)+N*.9):reflect(-V,N),min(warm,vec3(1.6)))*(iron?.80:1.45);k=col*df*(iron?1.15:.70)+F*(en+sp*2.1)*mix(1.,gl,.0)+rim*(iron?.22:.35);}else k=col*df*1.75+sp*(sat?1.:.6)+rim*col*1.6;col=k*gTi.rgb;}col+=gem;
 col=mix(col,gFl.rgb,gFl.a);col=mix(col,fogc(col,p),.55);col=col/(1.+max(max(col.r,max(col.g,col.b))-1.,0.)*.55);col=pow(max(col,0.),vec3(.86));return vec4(uSh>.5?col:floor(col*52.+b)/52.,1);}
`;
const PAR='const int PAR[33]=int[33](-1,0,0,2,2,2,2,2,6,7,8,9,0,0,12,13,14,15,11,10,10,0,0,0,0,0,0,0,0,0,0,0,0);',FET=`uniform highp sampler2D uBT;
mat4x3 bone(int b,int r){vec4 x=texelFetch(uBT,ivec2(b*3,r),0),y=texelFetch(uBT,ivec2(b*3+1,r),0),z=texelFetch(uBT,ivec2(b*3+2,r),0);return mat4x3(x.xyz,vec3(x.w,y.xy),vec3(y.zw,z.x),z.yzw);}
float wt(int b,int r){return texelFetch(uBT,ivec2(99+(b>>2),r),0)[b&3];}`,
SKIN=`int r=uI0+gl_InstanceID,b=int(a3.x),b2=int(a1.w*127.+.5);float k=a2.w;if(k>0.){int j=PAR[b]==b2?b:b2;if(wt(j,r)>=8.)k=0.;}vec4 v=vec4(a0*2.6,1);mat4x3 M=bone(b,r);p=M*v;n=mat3(M)*a1.xyz;if(k>0.){M=bone(b2,r);p=mix(p,M*v,k);n=mix(n,mat3(M)*a1.xyz,k);}`,LOOK='gFl=texelFetch(uBT,ivec2(108,r),0);gTi=texelFetch(uBT,ivec2(109,r),0);gDis=texelFetch(uBT,ivec2(110,r),0).x;',LKV='flat out vec4 gFl,gTi;flat out float gDis;',
/* a body laid flat along the light: only its outline matters */
FLAT_='vec4 sd=texelFetch(uBT,ivec2(110,r),0);p.x=-p.x;p.xz+=sd.yz*max(p.y,0.);p.y=.018;ga=.5*(1.-sd.x)*(1.-sd.w);gl_Position=uVP*vec4(p,1);';
const pBody=prog(VH+PAR+FET+LKV+`uniform int uI0;in vec3 a0;in vec4 a1;in vec4 a2;in uvec2 a3;out vec3 p;out vec3 n;out vec3 q;out vec3 c;out float w;flat out int m;
void main(){${SKIN}n.x=-n.x;p.x=-p.x;gl_Position=uVP*vec4(p,1);q=v.xyz+(a3.y>=7u?0.:float(b)*.07);c=pow(a2.rgb,vec3(1.25));w=mod(wt(b,r),8.);m=int(a3.y);${LOOK}}`,
LIB+LIT+`in vec3 p;in vec3 n;in vec3 q;in vec3 c;in float w;flat in int m;out vec4 o;void main(){o=shade(p,normalize(n),c,m,w,q);}`);
const pCloth=prog(VH+FET+LKV+`in vec3 a0;in vec3 a1;in vec4 a2;in vec4 a3;in float a4;out vec3 p;out vec3 n;out vec4 t;out vec4 c;void main(){int r=int(a4+.5);p=a0;p.x=-p.x;n=a1;n.x=-n.x;t=a2;c=a3;gl_Position=uVP*vec4(p,1);${LOOK}}`,
LIB+LIT+`in vec3 p;in vec3 n;in vec4 t;in vec4 c;out vec4 o;void main(){float s=t.x*7.3,rg=t.z*(.35*abs(fract(s)-.5)*2.+.55*h2(vec2(floor(t.x*9.+40.),3.))+.25*h2(vec2(floor(t.x*23.+90.),7.)));if(t.y>1.-rg)discard;if(t.z>.2&&h2(floor(t.xy*vec2(26.,40.)))<smoothstep(.55,1.2,t.y)*.10)discard;
 vec3 N=normalize(n);if(dot(N,uEye-p)<0.)N=-N;bool hr=t.w>1.5;vec3 k=c.rgb;float e=min(t.x,1.-t.x);
 if(hr)k*=.62+.75*vn(vec2(t.x*30.,t.y*3.));else{k*=.75+.5*vn(t.xy*vec2(14.,22.));if(e<.05&&t.z<.2)k=mix(k,vec3(.20,.145,.07),.7);if(t.z<.2)k=mix(k,vec3(.10,.06,.045),smoothstep(.6,1.1,t.y+.3*vn(t.xy*9.)-.1)*.7);else {k=mix(k,vec3(.044,.017,.019),.30+.45*vn(t.xy*vec2(5.,3.)));k*=.80+.40*vn(t.xy*vec2(60.,9.));k=mix(k,vec3(.030,.020,.020),smoothstep(.55,1.,t.y+.35*vn(t.xy*vec2(11.,7.))-.12)*.75);}}
 o=shade(p,N,k,hr?4:1,c.a,vec3(t.x*.5,t.y,0.));}`);
const FS1=`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1);}`,FSH=`#version 300 es
precision mediump float;flat in float ga;out vec4 o;void main(){o=vec4(0,0,0,ga);}`;
const INS='uniform int uI0;in vec3 a0;in vec4 a1;in vec4 a2;in uvec2 a3;';
const pDepth=prog(VH+PAR+FET+INS+`void main(){vec3 p,n;${SKIN}p.x=-p.x;gl_Position=uVP*vec4(p,1);}`,FS1);
const pLay=prog(VH+PAR+FET+INS+`flat out float ga;void main(){vec3 p,n;${SKIN}${FLAT_}}`,FSH);
const pDepthC=prog(VH+`in vec3 a0;in vec4 a2;out vec2 t;void main(){t=a2.xy;gl_Position=uVP*vec4(-a0.x,a0.yz,1);}`,`#version 300 es
precision highp float;in vec2 t;out vec4 o;void main(){if(t.y>.95)discard;o=vec4(1);}`);
const pLayC=prog(VH+FET+`in vec3 a0;in float a4;flat out float ga;void main(){int r=int(a4+.5);vec3 p=a0;${FLAT_}}`,FSH);
const PV=`#version 300 es
in vec2 a0;out vec2 v;void main(){v=a0*.5+.5;gl_Position=vec4(a0,0,1);}`;
const pBloom=prog(PV,`#version 300 es
precision highp float;in vec2 v;uniform sampler2D uC;uniform vec4 uK;uniform vec2 uRs;out vec4 o;void main(){vec3 s=vec3(0);if(uK.z>0.){for(int i=0;i<4;i++){vec3 c=texture(uC,min((v+(vec2(i&1,i>>1)-.5)*uK.xy*2.)*uRs,uRs-uK.xy)).rgb;float m=max(c.r,max(c.g,c.b));s+=c*smoothstep(.52,1.,m)*.25;}}else{float w=0.;for(int i=-5;i<=5;i++){float g=exp(-float(i*i)*.09);s+=texture(uC,v+uK.xy*float(i)).rgb*g;w+=g;}s/=w;}o=vec4(s,1);}`);
/* the last look: cold ash everywhere, only blood and fire keep their colour */
const pPost=prog(PV,`#version 300 es
precision highp float;in vec2 v;uniform sampler2D uC,uB2;uniform vec4 uK;uniform float uT,uSh;uniform vec2 uRs,uPxl;out vec4 o;
vec3 pic(vec2 q){return texture(uC,clamp(q*uRs,uPxl*.5,uRs-uPxl*.5)).rgb;}
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 d=v-.5;vec3 c=pic(v);if(uSh>.5){vec2 e=uPxl/uRs;vec3 m=(pic(v+vec2(e.x,0))+pic(v-vec2(e.x,0))+pic(v+vec2(0,e.y))+pic(v-vec2(0,e.y)))*.25;c=max(c+clamp((c-m)*.55,-.10,.10),0.);}if(uK.x>0.){float a=uK.x*.012*dot(d,d)*4.;c.r=pic(v+d*a*2.).r;c.b=pic(v-d*a*2.).b;}
 c+=texture(uB2,v).rgb*vec3(.80,.60,.54);c/=1.+max(max(c.r,max(c.g,c.b))-.92,0.);c=pow(c,vec3(.84));float g=dot(c,vec3(.33,.47,.20)),rd=clamp((c.r-max(c.g,c.b))*3.2,0.,1.);c=mix(mix(vec3(g)*vec3(1.02,.99,.98),c,.50),c,rd);
 c=mix(c,vec3(g)*vec3(1.15,.55,.52),uK.y);c=mix(c,c*c*(3.-2.*c),.42);c*=1.-.62*smoothstep(.30,.86,length(d*vec2(1.,.92)));c+=(hh(floor(gl_FragCoord.xy)+fract(uT)*61.)-.5)*(uSh>.5?.018:.034)*(1.-g);o=vec4(max(c,0.),1);}`);
const pFire=prog(VH+`uniform vec3 uO,uR,uU;uniform vec2 uZ;in vec2 a0;out vec2 t;void main(){t=vec2(a0.x,1.-a0.y);gl_Position=uVP*vec4(uO+uR*(a0.x-.5)*uZ.x+uU*(1.-a0.y)*uZ.y,1);}`,
LIB+`in vec2 t;uniform float uP,uHl;out vec4 o;void main(){vec2 q=uSh>.5?t:(floor(t*vec2(22,34))+.5)/vec2(22,34);float y=q.y,x=(q.x-.5)*2.;x+=(vn(vec2(y*3.-uT*3.,uP))-.5)*y*1.1;float n=vn(vec2(q.x*6.+uP,y*4.5-uT*4.2))*.6+vn(vec2(q.x*13.,y*9.-uT*6.5+uP))*.4;
 float w=(1.-y)*.78*smoothstep(-.12,.16,y);float f=(w-abs(x))*1.7+(n-.5)*1.35*(.35+y)-y*.15;if(uHl>0.){float n1=vn(vec2(q.x*7.+uP,y*3.4-uT*3.6)),n2=vn(vec2(q.x*15.+uP*2.,y*6.5-uT*6.8)),n3=vn(vec2(q.x*31.,y*13.-uT*11.+uP));float xx=(q.x-.5)*2.+(n1-.5)*y*1.5;float bl=pow(max(1.-y,0.),.75)*.92*smoothstep(-.05,.10,y)-abs(xx);f=bl*1.15+(n1*.45+n2*.38+n3*.22-.62)*(1.1+1.4*y)-.10-smoothstep(.60,.95,y)*1.6-smoothstep(.62,.95,abs(q.x-.5)*2.)*1.6;}if(f<.06)discard;vec3 c=f>.62?vec3(1.,.93,.62):f>.38?vec3(1.,.66,.18):f>.2?vec3(.93,.33,.07):vec3(.52,.10,.05);if(uSh>.5)c=mix(mix(vec3(.45,.07,.03),vec3(.96,.36,.07),smoothstep(.06,.26,f)),vec3(1.,.90,.55),smoothstep(.24,.72,f));if(uHl>0.)c=mix(mix(vec3(.26,.014,.008),vec3(.86,.075,.014),smoothstep(.06,.30,f)),vec3(1.,.48,.10),smoothstep(.30,.80,f));o=vec4(c,1);}`);
/* sparks and blood: a round grain when it hangs, a long thread when it flies */
const pPt=prog(VH+`uniform vec3 uPx3;in vec4 a0;in vec4 a1;in vec3 a2;out vec4 c;out vec3 q;void main(){vec2 uPx=uPx3.xy;c=a1;vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec4 A=uVP*vec4(a0.xyz,1),B=uVP*vec4(a0.xyz-a2,1);if(A.w<.15||B.w<.15){gl_Position=vec4(9,9,9,1);return;}
vec2 a=A.xy/A.w*uPx,b=B.xy/B.w*uPx,d=a-b;float l=length(d),w=clamp(a0.w*uPx.y*uPx3.z/A.w,.55,uPx.y*.030);d=l>.01?d/l:vec2(0,1);vec2 n=vec2(-d.y,d.x);float L=l/w;q=vec3(k.x,k.y>0.?1.:-1.-L,L);vec2 p=(k.y>0.?a+d*w:b-d*w)+n*k.x*w;gl_Position=vec4(p/uPx,A.z/A.w,1);}`,`#version 300 es
precision highp float;in vec4 c;in vec3 q;out vec4 o;void main(){float t=q.y>0.?q.y:q.y<-q.z?1.:0.;float L=q.z,u=clamp(-q.y/max(L,.001),0.,1.),w=c.a>2.5?1.-.15*u:mix(1.,.45,u*step(.4,L));float x=q.x/w;float e=q.y>0.?q.y:max(-q.y-L,0.)/w;float d=x*x+e*e;if(d>1.)discard;o=vec4(c.rgb*(1.15-.60*d)+(c.a>1.5?vec3(.42,.20,.19)*smoothstep(.22,.0,abs(x+.38))*.34:vec3(0)),1);}`);
const pSw=prog(VH+`in vec3 a0;in vec2 a1;out vec2 t;void main(){t=a1;gl_Position=uVP*vec4(a0,1);}`,LIB+`in vec2 t;uniform vec3 uCo;out vec4 o;void main(){float f=(1.-t.x)*smoothstep(.10,.85,t.y);f*=.62+.6*vn(vec2(gl_FragCoord.xy*.07+t.y*9.));float b=bay(gl_FragCoord.xy);float q=uSh>.5?f:floor(f*5.+b*.8)/5.;if(q<=0.)discard;o=vec4(mix(uCo,vec3(1.,.90,.78),step(.62,q)*step(.80,t.y))*q*.62,1);}`);

