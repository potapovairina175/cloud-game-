{
'use strict';
const $=i=>document.getElementById(i),cv=$('c');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:!!window.TEST});
const TAU=Math.PI*2,cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,rnd=(a=1,b=0)=>b+Math.random()*(a-b);
const angd=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
let seed=7;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- shaders ---------- */
const NL=7;
const LIB=`#version 300 es
precision highp float;precision highp sampler2DArray;
uniform vec3 uLP[${NL}];uniform vec4 uLC[${NL}];uniform vec3 uEye;uniform float uT;
float bay(vec2 f){ivec2 p=ivec2(f)&3;int b[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(b[p.y*4+p.x])+.5)/16.;}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 lights(vec3 p,vec3 n,float wrap){vec3 s=vec3(.150,.125,.215)*(.65+.35*n.y);
 s+=vec3(.52,.34,.52)*.50*max(dot(n,normalize(vec3(-.35,.62,.70))),0.);
 s+=vec3(.75,.20,.06)*smoothstep(7.5,14.5,length(p.xz))*(.30+.70*max(-n.y*.6+dot(n.xz,normalize(p.xz+.001))*.7,0.))*exp(-max(p.y,0.)*.16);
 for(int i=0;i<${NL};i++){vec3 d=uLP[i]-p;float l=length(d);float a=max(1.-l/uLC[i].w,0.);a*=a;s+=mix(uLC[i].rgb,vec3(dot(uLC[i].rgb,vec3(.40,.40,.20))),.42)*a*(max(dot(n,d/l),0.)*(1.-wrap)+wrap);}
 return s;}
vec3 band(vec3 s,float b,float k){float m=max(s.r,max(s.g,s.b))+1e-4;float q=(floor(m*k+b*.9+.05))/k;return s*(max(q,.045)/m);}
vec3 fogc(vec3 c,vec3 p){float d=distance(p,uEye);float f=1.-exp(-max(d-5.,0.)*.030);f=clamp(f+.16*exp(-max(p.y,0.)*1.6)*smoothstep(4.,16.,d),0.,.93);return mix(c,vec3(.085,.036,.050),f);}
vec3 fin(vec3 c,float b){c=c/(1.+max(max(c.r,max(c.g,c.b))-1.,0.)*.55);c=pow(max(c,0.),vec3(.88));return floor(c*36.+b)/36.;}
`;
function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 ['a0','a1','a2','a3'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u}}
const VH='#version 300 es\nprecision highp float;uniform mat4 uVP;';
const pWorld=prog(VH+`in vec3 a0;in vec3 a1;in vec3 a2;out vec3 p;out vec3 n;out vec3 t;void main(){p=a0;n=a1;t=a2;gl_Position=uVP*vec4(a0,1);}`,
LIB+`in vec3 p;in vec3 n;in vec3 t;uniform sampler2DArray uTex;uniform vec3 uPl;uniform vec4 uSk;uniform sampler2D uBl;out vec4 o;
void main(){vec4 s=texture(uTex,t);if(s.a<.02)discard;float b=bay(gl_FragCoord.xy);
 vec3 ab=uPl-uEye;float k=clamp(dot(p-uEye,ab)/dot(ab,ab),0.,.93);if(distance(p,uEye+ab*k)<.95&&p.y>.12&&b<.72)discard;
 vec3 N=normalize(n);vec3 T=abs(N.y)>.6?vec3(1,0,0):normalize(cross(vec3(0,1,0),N));vec3 B=cross(N,T);if(abs(N.y)>.6)B=vec3(0,0,1);
 float e=1./128.;vec2 w=max(fwidth(t.xy)*128.,1.);float hx=texture(uTex,t+vec3(e*w.x,0,0)).a-texture(uTex,t-vec3(e*w.x,0,0)).a,hy=texture(uTex,t+vec3(0,e*w.y,0)).a-texture(uTex,t-vec3(0,e*w.y,0)).a;
 N=normalize(N-(T*hx+B*hy)*1.7/max(w.x,1.));
 vec3 q=(floor(p*56.)+.5)/56.;vec3 c=s.rgb;vec3 em=vec3(0);
 if(t.z<.5){float r=length(q.xz),a=atan(q.z,q.x);
  float ring=step(abs(r-7.35),.05)+step(abs(r-6.35),.05)+step(abs(r-2.05),.045)+step(abs(r-1.75),.03)+step(abs(r-10.4),.04);
  float id=floor((a+3.14159)/6.28318*44.);vec2 g=vec2(fract((a+3.14159)/6.28318*44.)*7.,(r-6.42)/.86*8.);float gl=0.;
  if(g.y>1.&&g.y<7.&&g.x>1.5&&g.x<5.5){vec2 c2=floor(g);gl=step(.46,h2(c2+id*7.3))*step(.16,h2(vec2(id,3.)));gl=max(gl,step(abs(c2.x-3.),.1)*step(.35,h2(vec2(id,9.))));}
  float tri=9.;for(int i=0;i<4;i++){float an=float(i)*.7854+.39;tri=min(tri,abs(abs(dot(q.xz,vec2(cos(an),sin(an))))-1.32)+step(1.75,r)*9.);}
  float sp=abs(fract((a+3.14159)/6.28318*8.)-.5)*r*.785;float m=clamp(ring+gl+step(tri,.035)+step(sp,.028)*step(2.05,r)*step(r,6.35),0.,1.);
  if(m>.5){float pl=.5+.5*sin(uT*1.3-r*1.1);c*=.30;em=vec3(1.,.17,.04)*(.10+.42*pl)*(.55+.45*vn(q.xz*3.));}
  {float ck=abs(vn(q.xz*.62+20.)-.5);float hot=smoothstep(4.,12.5,r);if(ck<.016*hot){c*=.25;em+=vec3(1.,.33,.06)*(.55+.45*sin(uT*.9+r))*hot;}else if(ck<.045*hot)c*=.62;}
  {float d=distance(q.xz,uSk.xy),rr=uSk.z*uSk.w*1.45,an=atan(q.z-uSk.y,q.x-uSk.x);float w=(1.-uSk.z)*step(uSk.z,.999);em+=vec3(1.,.12,.05)*w*.8*smoothstep(.45,0.,abs(d-rr));float ck=vn(vec2(an*5.,d*1.3+uSk.x));em+=vec3(1.,.16,.04)*w*w*1.8*step(abs(ck-.5),.045)*step(d,min(rr,uSk.w));c*=1.-.5*w*step(abs(ck-.5),.07)*step(d,uSk.w);}
  c*=.62+.55*vn(q.xz*.55+4.);float w2=smoothstep(.62,.72,vn(q.xz*.8+11.));c=mix(c,c*vec3(.50,.53,.60),w2*.75);}
 else c*=.72+.45*vn(vec2(q.x+q.z,q.y)*.9);
 float wet=0.;if(p.y<.02&&p.y>-1.){float bl=texture(uBl,q.xz/26.+.5).r;wet=smoothstep(.12,.34,bl);if(wet>0.){float dk=.55+.55*vn(q.xz*7.);c=mix(c,vec3(.30,.010,.014)*mix(1.25,.62,smoothstep(.35,.95,bl))*dk,wet*.95);em*=1.-wet*.75;N=normalize(mix(N,vec3((vn(q.xz*9.)-.5)*.35,1.,(vn(q.zx*9.+4.)-.5)*.35),wet*.9));}}
 if(abs(t.z-3.)<.1){vec2 e=t.xy*2.-1.;float rr=length(e*vec2(1.,.8)),an=rr*3.2-uT*.7;if(rr>1.02)discard;vec2 z=mat2(cos(an),-sin(an),sin(an),cos(an))*e;float sw=vn(z*2.6+9.)*.6+vn(z*6.+uT*.2)*.4;sw=floor(sw*7.+b*.8)/7.;c=vec3(0);em=mix(vec3(.04,.30,.34),vec3(.62,1.,.86),smoothstep(.35,.85,sw))*(.25+.95*sw)*smoothstep(1.06,.55,rr)*1.1;}
 if(abs(t.z-6.)<.1&&s.r>.55)em=s.rgb*.75;if(abs(t.z-8.)<.1&&s.r>.45)em=s.rgb*(1.05+.35*sin(uT*1.7+q.y*.6));if(abs(t.z-12.)<.1&&s.r>.55)em=s.rgb*(.65+.45*sin(uT*1.5-q.y*1.3));
 if(abs(t.z-9.)<.1){vec2 f=floor(p.xz*4.)/4.;float n1=vn(f*.33+uT*.05),n2=vn(f*.9-uT*.08+n1*2.),l=n1*.6+n2*.4;float v=abs(l-.5);c=vec3(0);em=mix(vec3(1.,.42,.08),vec3(.20,.030,.018),smoothstep(.02,.11,v));em=mix(em,vec3(1.,.80,.35),step(v,.012));em=floor(em*10.+b)/10.;}
 vec3 L=band(lights(q,N,.10),b,11.);if(wet>.3){vec3 V=normalize(uEye-p);for(int i=0;i<${NL};i++){vec3 d=uLP[i]-p;float l=length(d);float a=max(1.-l/uLC[i].w,0.);em+=uLC[i].rgb*a*a*floor(pow(max(dot(N,normalize(d/l+V)),0.),46.)*4.+.3)/4.*.42*wet;}em+=vec3(.30,.36,.50)*floor(pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),60.)*3.+.4)/3.*.5*wet;}
 c=c*L*1.95+em;o=vec4(fin(fogc(c,p),b),1);}`);
const pSky=prog(`#version 300 es
in vec2 a0;out vec2 v;void main(){v=a0;gl_Position=vec4(a0,.9999,1);}`,LIB+`in vec2 v;uniform vec3 uR,uU,uF;uniform vec2 uK;out vec4 o;
void main(){float b=bay(gl_FragCoord.xy);vec3 d=normalize(uF+uR*v.x*uK.x+uU*v.y*uK.y);float e=d.y;float a=atan(d.x,d.z);
 vec3 c=mix(vec3(.34,.095,.075),vec3(.036,.018,.052),smoothstep(-.02,.55,e));
 vec2 cp=d.xz/(e+.18);float n=vn(cp*1.3+uT*.012)*.55+vn(cp*2.9-uT*.02)*.3+vn(cp*6.)*.15;
 vec3 md=normalize(vec3(.40,.47,.80));float m=distance(d,md);float ang=atan(d.y-md.y,d.x-md.x);
 c+=vec3(.95,.22,.07)*pow(max(1.-m*.80,0.),4.)*.85;c+=vec3(1.,.45,.16)*smoothstep(.40,.17,m)*(.35+.65*vn(vec2(ang*5.,m*9.-uT*.25)))*.75;c=mix(c,vec3(1.,.78,.42),step(m,.186));c=mix(c,vec3(.015,.008,.014),step(m,.166));
 float cl=smoothstep(.46,.72,n);c=mix(c,mix(vec3(.075,.030,.050),vec3(.62,.17,.10),pow(max(1.-m*.8,0.),2.)),cl*.82);
 float st=step(.9975,h2(floor(d.xy*260.+d.zz*91.)))*step(.3,e)*(1.-cl);c+=st*.35;
 float mt=.05+.13*vn(vec2(a*2.2+9.,1.))+.05*vn(vec2(a*9.,4.));if(e<mt)c=mix(vec3(.055,.022,.036),c,.12);
 o=vec4(fin(c,b),1);}`);
const pSpr=prog(VH+`uniform vec3 uO,uR,uU,uBk;uniform vec2 uBb;uniform vec4 uQ;uniform vec4 uA;uniform vec2 uS;in vec2 a0;out vec2 t;out vec3 p;void main(){p=uO+uR*(uQ.x+a0.x*uQ.z)+uU*(uQ.y-a0.y*uQ.w);t=(uA.xy+a0*uA.zw);gl_Position=uVP*vec4(p,1);vec4 z=uVP*vec4(p+uBk*mix(uBb.x,uBb.y,a0.y),1);gl_Position.z=z.z/z.w*gl_Position.w;}`,
LIB+`in vec2 t;in vec3 p;uniform sampler2D uC,uN;uniform vec3 uR,uU,uBk;uniform vec4 uFl;uniform vec3 uTi;uniform float uSh,uDis,uSo,uFx;uniform vec3 uO;out vec4 o;
vec3 env(vec3 r,vec3 warm){vec3 sky=mix(vec3(.44,.44,.50)+warm*.26,vec3(.16,.16,.24),smoothstep(-.02,.50,r.y));vec3 fl=mix(vec3(.17,.09,.075)+warm*.10,vec3(.030,.022,.030),smoothstep(0.,.65,-r.y));
 float v=.70+.30*sin(atan(r.x,r.z)*4.+1.);return mix(fl,sky*v,smoothstep(-.05,.05,r.y));}
void main(){ivec2 i=ivec2(t.yx);vec2 kk=vec2(floor(texelFetch(uC,i,0).r*255.+.5),0.);int id=int(kk.r);if(id>0&&uSh<=0.)kk.g=floor(texelFetch(uC,ivec2(i.x,i.y+textureSize(uC,0).y/2),0).r*255.+.5);vec3 m=vec3(floor(kk.g/16.)*16.,kk.r,mod(kk.g,16.)*16.);if(id==0)discard;if(uSh>0.){o=vec4(0,0,0,uSh);return;}
 float b=bay(gl_FragCoord.xy);if(uDis>0.&&h2(vec2(i))<uDis)discard;vec4 pc=texelFetch(uN,ivec2(id,0),0);float mat=pc.a*255.;vec3 col=pow(pc.rgb,vec3(1.25));
 if(uSo>0.&&(mat<2.5||mat>3.5)){vec3 lp=p-uO;float u=dot(lp,normalize(uR)),v=lp.y;float st=vn(vec2(u*9.+3.,v*3.5))*.45+vn(vec2(u*24.,v*9.+5.))*.35+vn(vec2(u*50.,v*40.))*.20;st=smoothstep(.0,.05,st-1.+uSo*.60);col=mix(col,vec3(.085,.003,.006)+col*.12,st*.9);if(st>.5)mat=4.;}
 vec2 q=(m.rb-128.)/127.;q.x*=uFx;float z=sqrt(max(1.-dot(q,q),0.));vec3 Bk=normalize(uBk);vec3 N=normalize(uR*q.x+uU*q.y+Bk*z);
 if(mat>2.5&&mat<3.5){col*=1.45;}else{vec3 V=normalize(uEye-p);bool met=mat<2.5&&mat>1.5,sat=mat>3.5;
  vec3 df=lights(p,N,sat?.12:.10),sp=vec3(0),warm=vec3(0);
  for(int j=0;j<${NL};j++){vec3 d=uLP[j]-p;float l=length(d);d/=l;float a=max(1.-l/uLC[j].w,0.);a*=a;vec3 L=mix(uLC[j].rgb,vec3(dot(uLC[j].rgb,vec3(.42,.42,.16))),.55)*a;warm+=L;float nl=smoothstep(0.,.15,dot(N,d));float nh=max(dot(N,normalize(d+V)),0.);
   sp+=L*nl*(met?pow(nh,16.)*.55+pow(nh,90.)*2.2:sat?pow(nh,14.)*.14:pow(nh,6.)*.02);}
  {vec3 d=normalize(-uR*.50+uU*.62+Bk*.62);float nl=max(dot(N,d),0.),nh=max(dot(N,normalize(d+V)),0.);vec3 L=vec3(1.02,.93,.90);df+=L*nl*.74;sp+=L*(met?pow(nh,14.)*.42+pow(nh,70.)*1.3:sat?pow(nh,14.)*.10:0.);
   d=normalize(uR*.80+uU*.35-Bk*.25);nl=max(dot(N,d),0.);df+=vec3(.95,.42,.30)*nl*.60;sp+=vec3(1.1,.48,.30)*pow(nl,3.)*(met?.55:.05);}
  df=mix(df,vec3(dot(df,vec3(.36,.44,.20))),.45);vec3 md=normalize(vec3(-.35,.75,.5));float fr=pow(1.-max(dot(N,V),0.),3.);vec3 rim=vec3(.58,.66,.88)*max(dot(N,md),0.)*fr;
  vec3 k;if(met){vec3 F=col+(1.-col)*fr*.35;k=col*df*.70+F*(env(reflect(-V,N),min(warm,vec3(1.6)))*1.45+sp*2.1)+rim*.35;}else k=col*df*1.75+sp*(sat?1.:.6)+rim*col*1.6;
  col=k*uTi;}
 col=mix(col,uFl.rgb,uFl.a);col=mix(col,fogc(col,p),.5);col=col/(1.+max(max(col.r,max(col.g,col.b))-1.,0.)*.55);col=pow(max(col,0.),vec3(.86));o=vec4(floor(col*52.+b)/52.,1);}`);
const pFire=prog(VH+`uniform vec3 uO,uR,uU;uniform vec2 uZ;in vec2 a0;out vec2 t;void main(){t=vec2(a0.x,1.-a0.y);gl_Position=uVP*vec4(uO+uR*(a0.x-.5)*uZ.x+uU*(1.-a0.y)*uZ.y,1);}`,
LIB+`in vec2 t;uniform float uP;out vec4 o;void main(){vec2 q=(floor(t*vec2(22,34))+.5)/vec2(22,34);float y=q.y,x=(q.x-.5)*2.;x+=(vn(vec2(y*3.-uT*3.,uP))-.5)*y*1.1;float n=vn(vec2(q.x*6.+uP,y*4.5-uT*4.2))*.6+vn(vec2(q.x*13.,y*9.-uT*6.5+uP))*.4;
 float w=(1.-y)*.78*smoothstep(-.12,.16,y);float f=(w-abs(x))*1.7+(n-.5)*1.35*(.35+y)-y*.15;if(f<.06)discard;vec3 c=f>.62?vec3(1.,.93,.62):f>.38?vec3(1.,.66,.18):f>.2?vec3(.93,.33,.07):vec3(.52,.10,.05);o=vec4(c,1);}`);
const pPt=prog(VH+`uniform float uPx;in vec4 a0;in vec4 a1;out vec4 c;void main(){c=a1;gl_Position=uVP*vec4(a0.xyz,1);gl_PointSize=max(1.,floor(a0.w*uPx/gl_Position.w+.5));}`,`#version 300 es
precision highp float;in vec4 c;out vec4 o;void main(){o=c;}`);
const pSw=prog(VH+`in vec3 a0;in vec2 a1;out vec2 t;void main(){t=a1;gl_Position=uVP*vec4(a0,1);}`,LIB+`in vec2 t;uniform float uG;uniform vec3 uCo;out vec4 o;void main(){float h=uG*2.;float s=h-t.x;if(s<0.)discard;float f=max(1.-s*1.5,0.)*smoothstep(0.,.55,t.y)*(1.-max(uG*2.2-1.2,0.));f*=.65+.6*vn(vec2(t.x*9.,t.y*14.));float b=bay(gl_FragCoord.xy);float q=floor(f*5.+b*.8)/5.;if(q<=0.)discard;o=vec4(mix(uCo,vec3(1.,.95,.85),step(.62,q)*step(.55,t.y))*q,1);}`);

/* ---------- pixel textures ---------- */
const T=128,LAY=13,texData=new Uint8Array(T*T*4*LAY);
{const H=(x,y,s)=>{x=Math.floor(x*2);y=Math.floor(y*2);let h=(x*374761393+y*668265263+s*1274126177)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)%4096/4096};
const vn=(x,y,f,s)=>{const X=x*f/64,Y=y*f/64,i=Math.floor(X),j=Math.floor(Y);let a=X-i,b=Y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const m=(p,q)=>H(((p%f)+f)%f,((q%f)+f)%f,s);return mix(mix(m(i,j),m(i+1,j),a),mix(m(i,j+1),m(i+1,j+1),a),b)};
const fb=(x,y,s)=>vn(x,y,8,s)*.5+vn(x,y,16,s+1)*.3+vn(x,y,32,s+2)*.2;
const put=(l,f)=>{for(let y=0;y<T;y++)for(let x=0;x<T;x++){const r=f(x/2,y/2),i=(l*T*T+y*T+x)*4;if(!r)continue;for(let k=0;k<3;k++)texData[i+k]=cl(r[k]*255,0,255);texData[i+3]=cl(r[3]*255,8,255)}};
const stone=(x,y,edge,id,base,s)=>{const n=fb(x,y,s),v=.72+.42*H(id,3,s),cr=Math.abs(vn(x,y,7,s+9)-.5)<.022&&H(id,5,s)>.45;let k=v*(.66+.6*n),h=.45+.35*n+.12*v;if(edge<1){k*=.34;h=.12}else if(edge<2){k*=.86;h-=.1}if(cr){k*=.5;h-=.22}if(H(x,y,s)>.965)k*=1.3;const mo=vn(x,y,5,s+20)>.64?.14:0;return[base[0]*k-mo*.10,base[1]*k,base[2]*k-mo*.12,h]};
const conc=(x,y,s,b,o={})=>{const n=fb(x,y,s),bw=o.board||0;let k=.86+.22*n,h=.5+.06*n;if(bw){const i=Math.floor(y/bw),f=y/bw-i;k*=.90+.17*H(i,3,s);if(f<.10){k*=.74;h-=.10}h+=.03*H(i,7,s)}
 const st=vn(x,y*.12,32,s+5);if(st>.70)k*=1-(st-.70)*.85;const big=vn(x,y,5,s+8);k*=.80+.32*big;if(H(x,y,s)>.985)k*=.72;let r=b[0]*k,g=b[1]*k,l=b[2]*k;const ru=vn(x+20,y*.10,32,s+15);if(o.rust&&ru>.88){r=mix(r,.30*k,.55);g=mix(g,.15*k,.55);l=mix(l,.08*k,.55)}
 if(o.tie){const u=((x%o.tie)+o.tie)%o.tie-o.tie/2,v=((y%o.tie)+o.tie)%o.tie-o.tie/2,d=Math.hypot(u,v);if(d<1.3){r*=.22;g*=.22;l*=.22;h-=.35}else if(d<1.9)h+=.08}return[r,g,l,h]};
// 0 flagstones 1 black brick 2 carved trim 3 gate light 4 chain 5 rust 6 far spires 7 bone 8 ember crust 9 lava 10 white bark 11 leaves 12 rune stone
put(0,(x,y)=>{const R=[0,20,44,64],r=y<20?0:y<44?1:2,C=[[0,26,46,64],[0,18,40,64],[0,30,52,64]][r];let c=0;while(x>=C[c+1])c++;const e=Math.min(x-C[c],C[c+1]-.5-x,y-R[r],R[r+1]-.5-y);return stone(x,y,e,r*3+c,[.34,.31,.36],11)});
put(1,(x,y)=>{const r=y>>4,o=(r&1)*16,c=((x+o)%64)>>5,e=Math.min((x+o)%32,31.5-(x+o)%32,y%16,15.5-y%16);return stone(x,y,e,r*2+c,[.25,.22,.27],31)});
put(2,(x,y)=>{const e=Math.min(y%32,31.5-y%32),v=y%32;const s=stone(x,y,e+.6,y>>5,[.42,.38,.43],51),k=v>10&&v<22?(Math.abs(((x+v)%12)-6)<1.4||Math.abs(((x-v+64)%12)-6)<1.4?.55:1.05):1;return[s[0]*k,s[1]*k,s[2]*k,s[3]*(k<1?.6:1)]});
put(3,(x,y)=>[.2,.6,.6,.5]);
put(4,(x,y)=>{const l=y%16,k=l<9?1:.45;return[.20*k,.18*k,.19*k,.3+.5*k]});
put(5,(x,y)=>{const n=fb(x,y,91),k=.6+.8*n;return n>.5?[.26*k,.13*k,.07*k,.4+.4*n]:[.13*k,.125*k,.14*k,.5+.3*n]});
put(6,(x,y)=>{const u=x%16,v=y%32,c=stone(x,y,Math.min(u,y%16)+.7,(x>>4)+(y>>4)*4,[.13,.095,.14],101);if(u>6&&u<10&&v>10&&v<24&&H(x>>4,y>>5,9)>.72)return[.95,.36,.10,.4];return c});
put(7,(x,y)=>{const n=fb(x,y,111),c=Math.abs(vn(x,y*.35,9,113)-.5)<.02,k=(.62+.55*n)*(c?.5:1),m=vn(x,y,4,117)>.58?.72:1;return[.66*k*m,.59*k*m,.47*k,.3+.5*n-(c?.25:0)]});
put(8,(x,y)=>{const v=Math.abs(vn(x,y,7,121)-.5),n=fb(x,y,123);if(v<.022)return[1,.45,.10,.15];const k=.55+.7*n+(v<.05?.35:0);return[(.17+(v<.06?.16:0))*k,.12*k,.12*k,.4+.5*n]});
put(9,(x,y)=>[1,.4,.1,.5]);
put(10,(x,y)=>{const n=fb(x,y,131),st=vn(x*3,y*.4,16,133),k=(.62+.4*n)*(st>.62?.72:1),h=Math.abs(vn(x,y,5,135)-.5)<.016;return h?[.22,.13,.10,.1]:[.60*k,.57*k,.55*k,.3+.5*st]});
put(11,(x,y)=>{const n=H(x>>1,y>>1,141),g=vn(x,y,8,143);if(n<.34)return null;const k=.6+.7*H(x>>1,y>>1,145);return g>.5?[.62*k,.10*k,.07*k,.4]:[.44*k,.055*k,.06*k,.35]});
put(12,(x,y)=>{const n=fb(x,y,151),k=.62+.6*n,u=x%21.33,v=y%16,c=Math.floor(x/21.33)+Math.floor(y/16)*3;if(u>7&&u<14.5&&v>3&&v<13&&(Math.abs(u-10.7)<.9&&H(c,1,9)>.2||H(Math.floor(u/2)+c*3,Math.floor(v/2),7)>.62))return[1,.26,.07,.1];return[.21*k,.18*k,.23*k,.3+.5*n]})}
const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,T,T,LAY,0,gl.RGBA,gl.UNSIGNED_BYTE,texData);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.NEAREST_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST);

/* ---------- arena geometry ---------- */
const G=[],AR=12.4,cols=[],fires=[];
const quad=(a,b,c,d,n,uv,l)=>{const P=[a,b,c,a,c,d],U=[uv[0],uv[1],uv[2],uv[0],uv[2],uv[3]];P.forEach((p,i)=>G.push(...p,...n,...U[i],l))};
const box=(x,y,z,hx,hy,hz,yaw,l)=>{const c=Math.cos(yaw),s=Math.sin(yaw),w=(a,b,d)=>[x+a*c+d*s,y+b,z-a*s+d*c],N=(a,b,d)=>[a*c+d*s,b,-a*s+d*c],k=.5,o=sr()*3|0;
 for(const[n,u,v,du,dv]of[[[0,0,1],[1,0,0],[0,1,0],hx,hy],[[0,0,-1],[-1,0,0],[0,1,0],hx,hy],[[1,0,0],[0,0,-1],[0,1,0],hz,hy],[[-1,0,0],[0,0,1],[0,1,0],hz,hy],[[0,1,0],[1,0,0],[0,0,-1],hx,hz]]){const H=[hx,hy,hz],p=(i,j)=>w(...[0,1,2].map(q=>(n[q]+u[q]*i+v[q]*j)*H[q]));quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),N(...n),[[o,0],[o+du*2*k,0],[o+du*2*k,dv*2*k],[o,dv*2*k]],l)}};
const prism=(x,z,y0,y1,r0,r1,n,l,rot=0,tilt=0)=>{for(let i=0;i<n;i++){const a=rot+i/n*TAU,b=rot+(i+1)/n*TAU,m=(a+b)/2,P=(t,r,y)=>[x+Math.sin(t)*r+tilt*(y-y0),y,z+Math.cos(t)*r],s=(r0-r1)/(y1-y0),q=Math.hypot(1,s),u0=i*r0*TAU/n*.5,u1=(i+1)*r0*TAU/n*.5;
 quad(P(a,r0,y0),P(b,r0,y0),P(b,r1,y1),P(a,r1,y1),[Math.sin(m)/q,s/q,Math.cos(m)/q],[[u0,y0*.5],[u1,y0*.5],[u1,y1*.5],[u0,y1*.5]],l);
 if(r1>.05){const c=[x+tilt*(y1-y0),y1,z];quad(P(a,r1,y1),P(b,r1,y1),c,c,[0,1,0],[[0,0],[.3,0],[.15,.3],[.15,.3]],l)}}};
/* ---------- arena: the drowned altar of a dead titan ---------- */
const tube=(pts,rad,n,l)=>{const L=pts.length,F=[];for(let i=0;i<L;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(L-1,i+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],m=Math.hypot(...t)||1;t=t.map(v=>v/m);let u=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],x=[u[1]*t[2]-u[2]*t[1],u[2]*t[0]-u[0]*t[2],u[0]*t[1]-u[1]*t[0]];m=Math.hypot(...x);x=x.map(v=>v/m);const y=[t[1]*x[2]-t[2]*x[1],t[2]*x[0]-t[0]*x[2],t[0]*x[1]-t[1]*x[0]];F.push([x,y])}
 let v=0;for(let i=0;i<L-1;i++){const P2=(k,j)=>{const a=j/n*TAU,c=Math.cos(a),s=Math.sin(a),[x,y]=F[k],r=rad[k];return[[pts[k][0]+(x[0]*c+y[0]*s)*r,pts[k][1]+(x[1]*c+y[1]*s)*r,pts[k][2]+(x[2]*c+y[2]*s)*r],[x[0]*c+y[0]*s,x[1]*c+y[1]*s,x[2]*c+y[2]*s]]},dl=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1],pts[i+1][2]-pts[i][2])*.5;
  for(let j=0;j<n;j++){const a=P2(i,j),b=P2(i,j+1),c=P2(i+1,j+1),d=P2(i+1,j),m=P2(i,j+.5)[1],w=rad[i]*TAU/n*.5;quad(a[0],b[0],c[0],d[0],m,[[j*w,v],[(j+1)*w,v],[(j+1)*w,v+dl],[j*w,v+dl]],l)}v+=dl}};
const bez=(a,b,c,d,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1,2].map(k=>a[k]*u*u*u+3*b[k]*u*u*t+3*c[k]*u*t*t+d[k]*t*t*t)});
const blob=(cx,cy,cz,rx,ry,rz,l,n=9,m=6,j=0)=>{const Q=(a,b)=>{const p=a/n*TAU,t=b/m*Math.PI,k=1+(j?j*(((a%n)*7+b*13)%5-2)*.2:0),N=[Math.sin(p)*Math.sin(t),Math.cos(t),Math.cos(p)*Math.sin(t)];return[[cx+N[0]*rx*k,cy+N[1]*ry*k,cz+N[2]*rz*k],N]};for(let b=0;b<m;b++)for(let a=0;a<n;a++){const A=Q(a,b+1),B=Q(a+1,b+1),C=Q(a+1,b),D=Q(a,b),N=Q(a+.5,b+.5)[1],w=rx/n*3;quad(A[0],B[0],C[0],D[0],N,[[a*w,b*w],[(a+1)*w,b*w],[(a+1)*w,(b+1)*w],[a*w,(b+1)*w]],l)}};
{const FR=13.3,N=40;for(let i=0;i<N;i++){const a=i/N*TAU,b=(i+1)/N*TAU,m=(a+b)/2,k=.35+.25*Math.sin(i*5.3)+.2*Math.sin(i*2.1),k2=.35+.25*Math.sin(((i+1)%N)*5.3)+.2*Math.sin(((i+1)%N)*2.1),R0=FR+k,R1=FR+k2,A=[Math.sin(a)*R0,0,Math.cos(a)*R0],B=[Math.sin(b)*R1,0,Math.cos(b)*R1],O=[0,0,0];
  const T=[A,B,O].map(p=>[p[0]/2,p[2]/2]);quad(A,B,O,O,[0,1,0],[T[0],T[1],T[2],T[2]],0);
  quad([A[0]*.82,-7,A[2]*.82],[B[0]*.82,-7,B[2]*.82],B,A,[Math.sin(m),-.15,Math.cos(m)],[[i,0],[i+1,0],[i+1,3.5],[i,3.5]],1)}
 // broken parapet with gaps
 for(let i=0;i<30;i++){const a=(i+.5)/30*TAU,g=i%15===0||i%5===2;if(g)continue;const h=.35+sr()*.75+(i%4===0?.5:0);box(Math.sin(a)*13.05,h/2,Math.cos(a)*13.05,1.28,h/2,.24,a,1);if(sr()>.35)box(Math.sin(a)*13.05,h+.07,Math.cos(a)*13.05,1.32,.07,.32,a,2)}
 // lava sea
 {const q=70;quad([-q,-5.2,q],[q,-5.2,q],[q,-5.2,-q],[-q,-5.2,-q],[0,1,0],[[-q/8,q/8],[q/8,q/8],[q/8,-q/8],[-q/8,-q/8]],9)}
 // titan ribs bending over the altar
 for(let i=0;i<5;i++)for(const s of[-1,1]){const z=-9+i*4.6,o=2.2*Math.cos(i*.9-1.8),broken=(i===1&&s>0)||(i===3&&s<0),p=bez([s*(14.2+o*.4),-5.5,z],[s*(19.5+o),4.5,z-.6],[s*(14.5+o),13.8+o*.3,z+.4],[s*2.6,13.6+o*.4,z+1.2],12),n=broken?8:13;tube(p.slice(0,n),p.slice(0,n).map((_,k)=>.78-.045*k),7,7);if(broken)tube([p[7],[p[7][0]-s*.35,p[7][1]+.5,p[7][2]]],[.44,.03],6,7)}
 tube(bez([0,14.6,-13],[.6,15.4,-4],[-.6,15.4,4],[0,13.4,14],12),Array.from({length:13},(_,k)=>.7+.18*(k&1)),7,7);
 // titan skull watching from the north
 {const X=0,Y=4.6,Z=36;blob(X,Y+2.4,Z+1.2,6.2,5.6,6.4,7,14,10,.12);blob(X,Y-2.2,Z-2.6,4.1,3.6,3.6,7,12,8,.12);for(const s of[-1,1]){blob(X+s*2.35,Y+1.1,Z-4.55,1.35,1.15,.9,5,9,6);blob(X+s*2.35,Y+1.0,Z-5.15,.62,.55,.5,9,8,5);tube([[X+s*1.0,Y+2.7,Z-5.1],[X+s*2.6,Y+2.75,Z-5.2],[X+s*4.4,Y+1.9,Z-4.0],[X+s*4.9,Y+.1,Z-2.8],[X+s*3.7,Y-1.6,Z-3.4]],[.5,.66,.58,.5,.42],7,7);
   tube(bez([X+s*4.6,Y+5.4,Z+.6],[X+s*10.5,Y+8,Z+1.6],[X+s*13,Y+14,Z-1.5],[X+s*7.5,Y+18.5,Z-6],11),Array.from({length:12},(_,k)=>1.5*Math.pow(1-k/11,.8)+.04),8,8.0-0)}
  blob(X,Y-.9,Z-5.9,.62,.85,.5,5,8,5);for(let i=-4;i<=4;i++){prism(X+i*.62,Z-5.75+Math.abs(i)*.22,Y-4.5,Y-3.1,.10,.30,5,7,i)}tube([[X-4.2,Y-3,Z-1],[X-3.4,Y-5.6,Z-3.6],[X,Y-6.4,Z-5.1],[X+3.4,Y-5.6,Z-3.6],[X+4.2,Y-3,Z-1]],[.7,.8,.9,.8,.7],7,7);for(let i=-4;i<=4;i++)prism(X+i*.62,Z-5.35+Math.abs(i)*.24,Y-5.9,Y-4.6,.30,.08,5,7,i)}
 // white tree of the elves, burning at the roots, to the south
 {const O=[1.5,-5.5,-22],top=[[-9,17,-24],[-5,21,-18],[2,23,-26],[8,19,-19],[11,15,-25],[-12,12,-20]];tube(bez(O,[.5,1,-22.6],[2.6,5,-21.6],[1.4,9.5,-22],8),[3.2,2.4,1.9,1.7,1.6,1.55,1.5,1.45,1.35],9,8.0+2);for(const t of top){const p=bez([1.4,8+sr()*1.5,-22],[1.4+(t[0]-1.4)*.25,11,-22],[t[0]*.8,t[1]-4,t[2]],t,8);tube(p,p.map((_,k)=>.95*Math.pow(1-k/8.4,.9)+.05),6,10);for(let j=0;j<5;j++){const q=p[3+j],e=[q[0]+(sr()-.5)*5,q[1]+1+sr()*3,q[2]+(sr()-.5)*4];tube([q,[(q[0]+e[0])/2+(sr()-.5),(q[1]+e[1])/2+.4,(q[2]+e[2])/2],e],[.24,.13,.02],4,10);blob(e[0],e[1],e[2],1.0+sr()*.9,.55+sr()*.5,1.0+sr()*.8,11,7,4,.9)}}for(let i=0;i<6;i++){const a=i/6*TAU;tube(bez([O[0]+Math.sin(a)*2,-2.5,O[2]+Math.cos(a)*2],[O[0]+Math.sin(a)*4,-1,O[2]+Math.cos(a)*4],[O[0]+Math.sin(a)*6,-3.5,O[2]+Math.cos(a)*6],[O[0]+Math.sin(a)*8.5,-6,O[2]+Math.cos(a)*8.5],6),[1.1,.9,.75,.6,.5,.4,.3],6,10)}}
 // four elven gates
 for(let i=0;i<4;i++){const a=(i+.5)/4*TAU,x=Math.sin(a)*12.7,z=Math.cos(a)*12.7,c=Math.cos(a),s=Math.sin(a),W=(f,y,o=0)=>[x+c*f-s*o,y,z-s*f-c*o];box(x,.12,z,2.0,.12,.7,a,2);tube([W(-1.45,0),W(-1.5,1.6),W(-1.35,2.8),W(-.8,3.75),W(0,4.35),W(.8,3.75),W(1.35,2.8),W(1.5,1.6),W(1.45,0)],[.34,.25,.24,.24,.30,.24,.24,.25,.34],6,10);tube([W(0,4.2),W(0,5.2)],[.22,.02],5,10);for(const q of[-1,1])tube([W(q*1.4,2.7),W(q*2.1,3.4),W(q*2.2,4.4)],[.14,.10,.01],5,10);
  quad(W(-1.35,.2),W(1.35,.2),W(1.35,4.1),W(-1.35,4.1),[-s,0,-c],[[.004,.004],[.996,.004],[.996,.996],[.004,.996]],3)}
 // braziers
 for(let i=0;i<4;i++){const a=i/4*TAU+.0,x=Math.sin(a)*11.2,z=Math.cos(a)*11.2;prism(x,z,0,.16,.62,.55,8,2);for(let k=0;k<3;k++){const t=k/3*TAU+a;tube([[x+Math.sin(t)*.42,.1,z+Math.cos(t)*.42],[x+Math.sin(t)*.16,.7,z+Math.cos(t)*.16],[x+Math.sin(t)*.46,1.35,z+Math.cos(t)*.46],[x+Math.sin(t)*.40,1.75,z+Math.cos(t)*.40]],[.09,.07,.07,.01],5,7)}prism(x,z,.95,1.28,.16,.52,9,5);fires.push([x,1.2,z]);cols.push([x,z,.62])}
 // rune obelisks, whole and broken
 [[.62,7.6,4.8],[2.35,8.2,1.4],[3.75,7.7,3.4],[5.45,8.2,5.6]].forEach(([a,R,h],i)=>{const x=Math.sin(a)*R,z=Math.cos(a)*R;prism(x,z,0,.28,.98,.88,8,2,a);prism(x,z,.28,.55,.80,.70,8,2,a);prism(x,z,.55,h,.56,.40,6,12,a);if(h>3)prism(x,z,h,h+.9,.40,.02,6,12,a);else for(let k=0;k<4;k++){const t=a+k*1.7,q=1.1+sr()*.7;box(x+Math.sin(t)*q,.13,z+Math.cos(t)*q,.14+sr()*.2,.14,.12+sr()*.18,sr()*3,2)}cols.push([x,z,.86])});
 // chains hanging from the ribs
 for(let i=0;i<7;i++){const a=i/7*TAU+.3,R=6+sr()*4,x=Math.sin(a)*R,z=Math.cos(a)*R,y=5.4+sr()*2.5;tube([[x,13,z],[x+.05,y,z]],[.045,.045],4,5);if(i%2===0){for(let k=0;k<6;k++){const t=k/6*TAU;tube([[x,y,z],[x+Math.sin(t)*.42,y-.35,z+Math.cos(t)*.42],[x+Math.sin(t)*.42,y-1.4,z+Math.cos(t)*.42],[x,y-1.7,z]],[.03,.03,.03,.03],3,5)}blob(x,y-1.35,z,.2,.18,.2,7,6,4)}else tube([[x,y,z],[x+.2,y-.35,z],[x+.05,y-.6,z],[x-.16,y-.4,z]],[.05,.05,.04,.005],4,5)}
 // black spires on the horizon and drifting rocks
 for(let i=0;i<13;i++){const a=i/13*TAU+.12+sr()*.2;if(Math.abs(Math.sin(a/2))<.18||Math.abs(a-Math.PI)<.28)continue;const R=32+sr()*16,h=10+sr()*13,w=1.7+sr()*1.7,x=Math.sin(a)*R,z=Math.cos(a)*R;prism(x,z,-6,h,w*1.35,w*.8,6,6,a);prism(x,z,h,h+8+sr()*6,w*1.05,.02,6,6,a);for(let k=0;k<4;k++){const t=k/4*TAU+a;prism(x+Math.sin(t)*w*1.3,z+Math.cos(t)*w*1.3,-6,h*.7,.5,.35,5,6,a);prism(x+Math.sin(t)*w*1.3,z+Math.cos(t)*w*1.3,h*.7,h*.7+4,.5,.02,5,6,a)}}
 for(let i=0;i<11;i++){const a=sr()*TAU,R=17+sr()*12,y=1+sr()*9,q=.7+sr()*1.6;blob(Math.sin(a)*R,y,Math.cos(a)*R,q,q*.8,q,1,7,5,1.0);prism(Math.sin(a)*R,Math.cos(a)*R,y-q*2.2,y-q*.4,.05,q*.7,6,1)}
 // bones of old wars
 for(let i=0;i<34;i++){const a=sr()*TAU,R=9+sr()*3.2,x=Math.sin(a)*R,z=Math.cos(a)*R;if(cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.2))continue;if(i%4===0)blob(x,.10,z,.13,.12,.15,7,7,5);else{const t=sr()*3,l=.14+sr()*.2;tube([[x-Math.sin(t)*l,.05,z-Math.cos(t)*l],[x,.045,z],[x+Math.sin(t)*l,.05,z+Math.cos(t)*l]],[.05,.026,.05],4,7)}}
 for(let i=0;i<12;i++){const a=sr()*TAU,R=10.4+sr()*1.4;if(cols.some(c=>Math.hypot(c[0]-Math.sin(a)*R,c[1]-Math.cos(a)*R)<1.1))continue;prism(Math.sin(a)*R,Math.cos(a)*R,0,.9+sr()*.7,.035,.022,4,5,a,(sr()-.5)*.6)}}
const mkVao=(data,attrs,stride,usage)=>{const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,usage||gl.STATIC_DRAW);let o=0;attrs.forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,stride*4,o*4);o+=n});return{v,b}};
const vW=mkVao(new Float32Array(G),[3,3,3],9),nW=G.length/9;
const vQ=mkVao(new Float32Array([0,0,1,0,0,1,1,1]),[2],2),vS=mkVao(new Float32Array([-1,-1,3,-1,-1,3]),[2],2);
const PM=1100,pBuf=new Float32Array(PM*8),vP=mkVao(pBuf,[4,4],8,gl.DYNAMIC_DRAW);
const SN=26,sBuf=new Float32Array((SN+1)*2*5),vSw=mkVao(sBuf,[3,2],5,gl.DYNAMIC_DRAW);

/* ---------- sprites ---------- */
let lastT=null;const HS=1.22,atl={},an=(k,st)=>{const A=atl[k].an;return A[st]||(st==="stun"?A.hurt:A.idle)};
// one page: two planes in one 8-bit texture, palette index above, packed normal below
function pageTex(data,w,rows){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texStorage2D(gl.TEXTURE_2D,1,gl.R8,w,rows*2);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,w,rows*2,gl.RED,gl.UNSIGNED_BYTE,data);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);lastT=null;return t}
// milliseconds each frame stays on screen
const DUR={slash:[55,64,55,46,42,20,18,18,19,21,28,40,62,80],back:[36,46,52,36,22,20,18,20,24,32,50,58,60,56],smash:[55,66,60,55,58,22,21,21,21,28,36,60,74,80],dash:[45,60,70,75,60],parry:[25,45,75,60,55,70,90],leap:[45,50,45,42,60,80,62,42,36,44,80,100,90,75,65,55],exec:[42,55,60,60,55,36,30,28,30,55,85,85,75],khurt:[70,130],kdie:[130,200,240,180,130,220,1e9],
atkb:[100,100,112,112,110,45,44,50,88,88,50,50,62,110,110,100],atka:[90,90,90,90,90,90,120,230,110,60,90,110,110,100],atkg:[110,110,130,140,120,40,34,46,110,120,120],atkm:[130,140,170,190,110,70,80,150,150],atkr:[110,130,150,180,190,150,50,45,45,130,180,150,140],sweep:[130,150,170,150,60,45,45,50,90,170,170],hurt:[60,110,120],hop:[60,95,115,110,90]};
/* ---------- state ---------- */
let gibs=[],ghosts=[],pools=[],slow=0,W=320,H=180,fov=.9,dist=4.4,time=0,mode='menu',hitstop=0,shake=0,flash=0,kills=0,wave=0,nextWave=0,best=0;
try{best=+localStorage.getItem('godArena')||0}catch(e){}
const cam={yaw:0,pitch:.30,x:0,z:0,y:1.3,free:0};
let P,E=[],parts=[],sw=null,sk={x:0,z:0,t:1,r:2.8},gfx=1,VP=new Float32Array(16),eye=[0,0,0],fw=[0,0,1],rt=[1,0,0],up=[0,1,0];
const newP=()=>({k:1,x:0,z:-1.5,yaw:0,hp:100,st:'idle',t:0,f:0,fr:0,combo:0,buf:0,vx:0,vz:0,fl:0,inv:0,step:0,hit:null,ch:2,mch:2,cr:0,so:0,mx:100,dm:1,as:1.1,rc:1,df:1,heal:1.2,exh:8,rg:0,rgk:1,pw:.26,pb:0,fire:0,wv:0,hy:0,el:0});
P=newP();
const inp={x:0,y:0,keys:{},cx:0};
function setAnim(o,st){o.st=st;o.f=0;o.t=0}
function frameOf(o){const a=an(o.k?'h':o.ty,o.st);return a[0]+cl(o.f|0,0,a[1]-1)}
// ---- blood
const BN=768,bMap=new Uint8Array(BN*BN),bTex=gl.createTexture();let bLo=0,bHi=BN;
gl.bindTexture(gl.TEXTURE_2D,bTex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,BN,BN,0,gl.RED,gl.UNSIGNED_BYTE,bMap);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
function blot(x,z,rad,v,sx=1,sz=0,st=1){const k=BN/26,cx=(x+13)*k,cy=(z+13)*k,R=Math.max(.8,rad*k),L=R*st,ph=rnd(TAU),e=Math.ceil(L*1.35);for(let j=-e;j<=e;j++)for(let i=-e;i<=e;i++){const X=cx+i|0,Y=cy+j|0;if(X<0||Y<0||X>=BN||Y>=BN)continue;const a=(i*sx+j*sz)/L,b=(j*sx-i*sz)/R,d=Math.hypot(a,b),t=Math.atan2(b,a),w=1+.22*Math.sin(t*3+ph)+.16*Math.sin(t*7+ph*2.3)+(R>4?.08*Math.sin(t*13+ph):0);if(d<w){const q=Y*BN+X,n=v*(1-.45*d/w);bMap[q]=Math.min(255,Math.max(bMap[q],n)+n*.10)}}bLo=Math.min(bLo,Math.max(0,(cy-e|0)));bHi=Math.max(bHi,Math.min(BN,(cy+e|0)+2))}
function splash(x,z,dx,dz,n,far){for(let i=0;i<n;i++){const a=Math.atan2(dx,dz)+rnd(.75,-.75),d=Math.pow(Math.random(),1.5)*far+.15,s=Math.sin(a),c=Math.cos(a);blot(x+s*d,z+c*d,rnd(.11,.025),rnd(230,120),s,c,1+rnd(2.6,.3))}}
function flushBlood(){if(bHi<=bLo)return;gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,bTex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,bLo,BN,bHi-bLo,gl.RED,gl.UNSIGNED_BYTE,bMap,bLo*BN);bLo=BN;bHi=0}
const spray=(n,x,y,z,dx,dz,sp,sd=.8)=>{const b=Math.atan2(dx,dz);for(let i=0;i<n;i++){if(parts.length>=PM-60)parts.shift();const a=b+rnd(sd,-sd),v=rnd(sp,sp*.15);parts.push({x,y:y+rnd(.12,-.12),z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(sp*.75,-.5),c:BLD[Math.random()*3|0],s:rnd(.062,.022),l:2.2,g:11,b:1})}};
// severed parts: 0 head 1 right arm 2 left arm 3 right leg 4 left leg 5 torso 6 hips 7 upper half 8 lower half
function gib(e,p,y,dx,dz,sp,up,spin){if(gibs.length>64){const i=gibs.findIndex(g=>g.rest);gibs.splice(i<0?0:i,1)}gibs.push({k:0,gib:1,ar:e.ar,p,ty:e.ty,x:e.x,y:y*(e.ty==='r'?1.5:1)+(e.ty==='m'?.15:0),z:e.z,vx:dx*sp+e.vx*.2,vz:dz*sp+e.vz*.2,vy:up,rot:0,w:spin,yaw:rnd(TAU),ti:e.ti,rest:0,age:0,fl:0,dis:0,big:p>=5})}
function sever(e,how,dx,dz){const px=dz,pz=-dx,s=Math.random()<.5?-1:1;
 if(how==='head'){setAnim(e,'die');e.neck=1;gib(e,0,1.62,dx*.6+px*s*.5,dz*.6+pz*s*.5,rnd(3.4,2),rnd(5.6,4.2),rnd(15,9)*s)}
 else if(how==='half'){e.gone=1;gib(e,7,1.28,dx*.9+px*s*.45,dz*.9+pz*s*.45,rnd(4.4,3),rnd(3.8,2.6),rnd(9,5)*s);gib(e,8,.52,dx,dz,rnd(1.2,.5),rnd(1.4,.6),rnd(4,2.4))}
 else{e.gone=1;const Y=[1.62,1.25,1.25,.5,.5,1.2,.85];for(let i=0;i<7;i++){const a=Math.atan2(dx,dz)+rnd(1.9,-1.9),v=rnd(i<5?6.4:3,1.8);gib(e,i,Y[i],Math.sin(a),Math.cos(a),v,rnd(i<5?6.5:4,2.6),rnd(16,6)*(Math.random()<.5?-1:1))}}}
function updGibs(dt){for(const g of gibs){g.age+=dt;if(g.rest){if(g.age>16)g.dis=(g.age-16)/2;continue}g.vy-=13*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.z+=g.vz*dt;g.rot+=g.w*dt;const d=Math.hypot(g.x,g.z);if(d>12.2){g.x*=12.2/d;g.z*=12.2/d;g.vx*=-.35;g.vz*=-.35}
  if(Math.random()<dt*(g.big?46:30))parts.length<PM-60&&parts.push({x:g.x,y:g.y,z:g.z,vx:g.vx*.35+rnd(.7,-.7),vz:g.vz*.35+rnd(.7,-.7),vy:rnd(1.2,-.4),c:BLD[Math.random()*3|0],s:rnd(.05,.022),l:2,g:11,b:1});
  if(g.y<.13){g.y=.13;blot(g.x,g.z,g.big?.24:.13,220);splash(g.x,g.z,g.vx,g.vz,g.big?5:3,.7);SFX.thud(g.big);if(g.vy<-2.4){g.vy*=-.30;g.vx*=.55;g.vz*=.55;g.w*=.6}else{g.rest=1;g.age=rnd(3);g.yaw=rnd(TAU);pools.push({x:g.x,z:g.z,t:0,m:g.big?.62:.26})}}}gibs=gibs.filter(g=>g.dis<1);
 for(const p of pools){p.t+=dt;p.n=(p.n||0)-dt;if(p.n<=0){p.n=.13;const k=1-Math.exp(-p.t*1.3);blot(p.x+rnd(.06,-.06)*k,p.z+rnd(.06,-.06)*k,p.m*k*rnd(1,.8),200)}}pools=pools.filter(p=>p.t<2.6)}
// blood on the glass
const lens=$('lens'),lx2=lens.getContext('2d');let lensT=0;function lensHit(n){lensT=1;for(let i=0;i<n;i++){const a=rnd(TAU),x=lens.width*(.5+.5*Math.cos(a)*rnd(1.05,.7)),y=lens.height*(.5+.5*Math.sin(a)*rnd(1.05,.7)),q=rnd(9,2)|0;lx2.fillStyle=['#5c0408','#7a070b','#3d0206'][i%3];for(let k=0;k<7;k++){const w=Math.max(1,q*rnd(1,.3)|0);lx2.fillRect(x+rnd(q,-q)|0,y+rnd(q,-q)|0,w,w)}lx2.fillRect(x|0,y|0,1+(q>5),q*rnd(4,1)|0)}}
const burst=(n,x,y,z,sp,c,s,life,g=9,em=0)=>{for(let i=0;i<n;i++){if(parts.length>=PM-40)parts.shift();const a=rnd(TAU),v=rnd(sp,sp*.25);parts.push({x,y,z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(sp*.95,sp*.1),c:c[Math.random()*c.length|0],s:rnd(s,s*.5)*.72,l:life*rnd(1.2,.6),g})}};
const BONEC=[[.80,.72,.58],[.55,.05,.05],[.62,.64,.66],[.66,.50,.24]],SPK=[[1,.9,.6],[1,.6,.2],[.9,.3,.08]],BLD=[[.48,.015,.025],[.30,.008,.016],[.64,.04,.04]],DST=[[.36,.36,.38],[.24,.24,.26]],TEAL=[[.95,.97,.80],[.60,.85,1]],TEAL2=[[1,.22,.08],[.7,.05,.04],[1,.6,.2]],ORB=[[.45,.78,1],[.70,.50,1]];

/* ---------- sound ---------- */
let ac,nb,mst,bar=0,btT=0,btI=0;function audio(){if(ac){ac.resume&&ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();mst=ac.createGain();mst.gain.value=.5;mst.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const o=ac.createBufferSource();o.buffer=nb;o.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=170;const g=ac.createGain();g.gain.value=.14;o.connect(f).connect(g).connect(mst);o.start()}catch(e){ac=null}}
const noise=(t,f0,f1,v,q=1,type='bandpass')=>{if(!ac)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),n=ac.currentTime;s.buffer=nb;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,n);f.frequency.exponentialRampToValueAtTime(f1,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);s.connect(f).connect(g).connect(mst);s.start(n,Math.random()*.5,t+.05)};
const tone=(t,f0,f1,v,type='square',d=0)=>{if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+d;o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+t);g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(g).connect(mst);o.start(n);o.stop(n+t+.02)};
const SFX={guard:()=>{noise(.10,900,2200,.25,1.2)},clang:()=>{tone(.22,1750,1480,.16,'triangle');tone(.16,2630,2300,.10,'square');noise(.07,4200,2400,.4,.8)},parry:()=>{tone(.55,2093,2080,.20,'triangle');tone(.45,3136,3110,.13,'sine');tone(.30,1046,1040,.16,'square');noise(.12,5200,2600,.7,.7);tone(.25,90,40,.6,'sine')},glint:r=>{r?tone(.22,440,300,.10,'sawtooth'):tone(.16,2400,2900,.06,'sine')},roar:()=>{noise(.7,500,140,.9,.8,'lowpass');tone(.7,95,48,.5,'sawtooth')},beast:()=>{noise(.5,380,120,.7,.9,'lowpass');tone(.55,130,62,.35,'sawtooth')},orb:()=>{tone(.45,520,880,.10,'sine');tone(.45,660,1180,.06,'sine')},pop:()=>{noise(.18,2400,300,.5,.8);tone(.2,700,120,.2,'triangle')},ready:()=>{[392,587,784].forEach((f,i)=>tone(.28,f,f,.10,'sawtooth',i*.06))},perk:()=>{[196,294,392,587].forEach((f,i)=>tone(.5,f,f,.09,'triangle',i*.08))},
 beat:(i,k)=>{if(i%8===0||i===6||(k>1&&i%8===3))tone(.22,82,38,.42,'sine');if(i%8===4)noise(.10,900,300,.16,.8);if(k>2&&i%2===1)noise(.03,6000,5000,.05,1);if(i%16===0)tone(1.3,[55,55,49,58.3][(bar++)%4],[55,55,49,58.3][bar%4],.075,'sawtooth')},thud:b=>{noise(b?.16:.09,b?260:420,70,b?.55:.3,.7,'lowpass')},gore:()=>{noise(.10,3400,900,.5,.9);noise(.30,620,110,1,.6,'lowpass');tone(.16,120,44,.55,'triangle');noise(.22,1500,300,.35,2.5)},dash:()=>{noise(.30,260,1500,.55,1.1);tone(.22,70,46,.4,'sawtooth')},swing:h=>noise(.24,h?500:900,h?160:260,.55,1.4),hit:()=>{noise(.10,2600,700,.7,.8);tone(.09,190,60,.5,'triangle');for(let i=0;i<3;i++)tone(.035,rnd(1300,700),500,.12,'square',.02+i*.035)},bones:()=>{[1568,1319,1047,784].forEach((f,i)=>tone(.5,f,f*.995,.07,'sine',.04+i*.07));noise(.2,1200,300,.25,.8)},slam:()=>{noise(.35,300,60,1,.6,'lowpass');tone(.3,90,32,.8,'sine')},hurt:()=>{noise(.16,900,200,.7,.7);tone(.18,130,55,.5,'sawtooth')},step:()=>{noise(.12,240,60,.42,.7,'lowpass');tone(.13,70,38,.38,'sine')},rise:()=>{[784,1047,1319].forEach((f,i)=>tone(.6,f,f*1.005,.05,'sine',.02+i*.09))},bow:()=>{tone(.12,320,140,.22,'triangle');noise(.16,2600,900,.22,1.5)},horn:()=>{tone(1.1,73,71,.18,'sawtooth');tone(1.1,110,108,.12,'sawtooth')}};

/* ---------- gameplay ---------- */
const TY={b:{hp:2,sp:2.9,rad:.32,name:'мечник',cost:1},a:{hp:1.4,sp:2.6,rad:.32,cost:1},g:{hp:4,sp:2.0,rad:.40,cost:2},m:{hp:2.4,sp:1.7,rad:.34,cost:2},r:{hp:15,sp:2.0,rad:.85,cost:5}};
const PERKS=[
 {n:'Кровавая жатва',d:'Больше жизни за каждое убийство',f:p=>p.heal+=2.5},
 {n:'Второе сердце',d:'Запас жизни +30 и лечение на 30',f:p=>{p.mx+=30;p.hp=Math.min(p.mx,p.hp+30)}},
 {n:'Тень',d:'Ещё один заряд рывка',f:p=>{p.mch++;p.ch++}},
 {n:'Гнев бога',d:'Ярость копится быстрее на 35%',f:p=>p.rgk*=1.35},
 {n:'Тяжёлая сталь',d:'Урон +30%',f:p=>p.dm*=1.3},
 {n:'Быстрые руки',d:'Удары быстрее на 12%',f:p=>p.as*=1.12},
 {n:'Зеркало боли',d:'Парировать легче, вокруг бьёт волна',f:p=>{p.pw+=.07;p.pb+=1}},
 {n:'Огненный шаг',d:'Рывок оставляет горящий след',f:p=>p.fire+=1},
 {n:'Волна клинка',d:'Третий удар выпускает волну',f:p=>p.wv+=1},
 {n:'Пир палача',d:'Казнь лечит вдвое сильнее',f:p=>p.exh+=14},
 {n:'Длинная тень',d:'Удары достают дальше',f:p=>p.rc*=1.16},
 {n:'Каменная кожа',d:'Получаешь меньше урона на 15%',f:p=>p.df*=.85}];
const alive=e=>e.st!=='die'&&e.st!=='rise'&&!e.gone;
function nearest(r){let b=null,d=r;for(const e of E)if(alive(e)){const q=Math.hypot(e.x-P.x,e.z-P.z)-(TY[e.ty].rad-.3);if(q<d){d=q;b=e}}return b}
const inMode=()=>mode==='play'&&P.st!=='die';
const ATK={slash:1,back:1,smash:1};
function dirIn(){const l=Math.hypot(inp.x,inp.y);return l>.3?cam.yaw-Math.atan2(inp.x,inp.y):null}
function dash(){if(!inMode()||P.st==='dash'||P.st==='exec'||P.st==='leap'||P.ch<1)return;if(ATK[P.st]&&P.f>4&&P.f<10)return;P.ch--;const di=dirIn();let a=di??P.yaw,tg=null,bs=di!=null?.6:9,bd=11;for(const e of E)if(alive(e)){const d=Math.hypot(e.x-P.x,e.z-P.z),q=Math.abs(angd(a,Math.atan2(e.x-P.x,e.z-P.z)));if(q<bs&&d<bd){bd=d;tg=e}}if(tg)a=Math.atan2(tg.x-P.x,tg.z-P.z);
 setAnim(P,'dash');P.yaw=a;P.el=0;P.dl=tg?cl(bd-1.35-TY[tg.ty].rad*.6,1.4,5.6):4.6;P.inv=.36;P.vx=P.vz=0;P.gt=0;P.buf=0;P.pd=0;SFX.dash();shake=Math.max(shake,.22);burst(16,P.x,.1,P.z,2.4,DST,.065,.5,3)}
function attack(){if(inMode())P.buf=.34}
function parry(){if(!inMode()||P.st==='dash'||P.st==='exec'||P.st==='leap'||P.st==='parry'&&P.el<.34)return;if(ATK[P.st]&&P.f>4&&P.f<11)return;const e=nearest(6);if(e)P.yaw=Math.atan2(e.x-P.x,e.z-P.z);setAnim(P,'parry');P.el=0;P.buf=0;P.ok=0;SFX.guard()}
function leap(){if(!inMode()||P.rg<100||P.st==='exec'||P.st==='leap')return;P.rg=0;let b=null,bs=-1;for(const e of E)if(alive(e)){const d=Math.hypot(e.x-P.x,e.z-P.z);if(d>9)continue;const s=E.filter(q=>alive(q)&&Math.hypot(q.x-e.x,q.z-e.z)<3.6).length*2-d*.12+(e.ty==='r'?2:0);if(s>bs){bs=s;b=e}}const a=b?Math.atan2(b.x-P.x,b.z-P.z):dirIn()??P.yaw,d=b?Math.max(0,Math.hypot(b.x-P.x,b.z-P.z)-1.6):3.5;setAnim(P,'leap');P.yaw=a;P.ld=d;P.inv=1.2;P.el=0;P.vx=P.vz=0;SFX.roar();burst(24,P.x,.6,P.z,3,TEAL2,.05,.7,-2);shake=.4}
function startAtk(dk){const s=!dk&&E.filter(e=>alive(e)&&e.st==='stun'&&(e.ty!=='r'||1)).map(e=>[Math.hypot(e.x-P.x,e.z-P.z)-TY[e.ty].rad,e]).sort((a,b)=>a[0]-b[0])[0];P.buf=0;
 if(s&&s[0]<3.2){const e=s[1];setAnim(P,'exec');P.tg=e;P.yaw=Math.atan2(e.x-P.x,e.z-P.z);P.inv=1.1;P.el=0;e.stun=Math.max(e.stun,1.2);return}
 const n=dk?'slash':['slash','back','smash'][P.combo];P.dk=dk?1:0;P.combo=dk?1:(P.combo+1)%3;setAnim(P,n);P.hit=new Set;const e=nearest(4.8);if(e)P.yaw=Math.atan2(e.x-P.x,e.z-P.z);else{const d=dirIn();if(d!=null)P.yaw=d}}
/* waves */
let queue=[],waveT=0,boss=null,cmb=0,cmbT=0,cmbBest=0,tot=0,perkN={};
function placeE(ty,opt={}){let x,z,t=0;const far=ty==='a'||ty==='m'?6:4;do{const a=rnd(TAU),r=rnd(10,4);x=Math.sin(a)*r;z=Math.cos(a)*r}while(t++<50&&(Math.hypot(x-P.x,z-P.z)<far||cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.9)||E.some(e=>Math.hypot(e.x-x,e.z-z)<1.4)));
 const T=TY[ty],hp=T.hp*(1+Math.max(0,wave-3)*.09)*(opt.boss?2.3+wave*.05:1);const e={k:0,ty,x,z,yaw:Math.atan2(P.x-x,P.z-z),hp,mhp:hp,st:'rise',f:0,t:-(opt.dl||0),fl:0,cd:rnd(1.4,.4),ti:opt.boss?[1.35,1.02,.86]:ty==='r'?[1.2,1.2,1.2]:[[1.12,1.10,1.06],[1.02,1.08,1.14],[1.16,1.08,1.0]][Math.random()*3|0],sp:T.sp*rnd(1.1,.92),vx:0,vz:0,side:rnd()<.5?-1:1,dis:1,so:0,stun:0,bl:0,tp:rnd(4,2),boss:opt.boss};E.push(e);if(opt.boss)boss=e;return e}
const has=t=>!!atl[t];
function spawnWave(){wave++;$('wv').textContent='Волна '+wave;const B=wave%5===0&&has('r');msg(B?'Хозяин леса':'Волна '+wave);SFX.horn();queue=[];let m=2+wave*1.45+Math.max(0,wave-8)*.5;const pool=[['b',3],['a',wave>1&&has('a')?1.6:0],['g',wave>2&&has('g')?1.5:0],['m',wave>3&&has('m')?1.3:0],['r',wave>6&&!B&&has('r')?.7:0]];
 if(B){queue.push('R');m*=.55}if(wave===3&&has('g')){queue.push('g');m-=2}if(wave===4&&has('m')){queue.push('m');m-=2}let big=0;
 while(m>=1){let s=0;const c=pool.filter(p=>p[1]>0&&TY[p[0]].cost<=m+.5&&!(p[0]==='r'&&big>=1+(wave>12)));for(const p of c)s+=p[1];let r=Math.random()*s,t=c[0][0];for(const p of c){r-=p[1];if(r<=0){t=p[0];break}}if(t==='r')big++;queue.push(t);m-=TY[t].cost}
 pump(1)}
function pump(first){const n=E.filter(e=>e.st!=='die').length,cap=Math.min(4+Math.floor(wave*.6),10);let i=0;while(queue.length&&n+i<cap){const t=queue.shift();placeE(t==='R'?'r':t,{boss:t==='R',dl:.15+i*.22});i++}}
function perkMenu(){mode='perk';const L=PERKS.map((p,i)=>i).filter(i=>!(i===2&&P.mch>=5));const pick=[];while(pick.length<3){const i=L.splice(Math.random()*L.length|0,1)[0];pick.push(i)}
 $('cards').innerHTML='';for(const i of pick){const p=PERKS[i],b=document.createElement('button');b.className='card';const n=perkN[i]||0;b.innerHTML='<b></b><span></span><i></i>';b.children[0].textContent=p.n;b.children[1].textContent=p.d;b.children[2].textContent=n?'Уровень '+(n+1):'Новое';b.onclick=()=>{if(mode!=='perk')return;p.f(P);perkN[i]=n+1;mode='play';$('perk').className='off';nextWave=.5;SFX.perk();burst(30,P.x,1,P.z,3,TEAL2,.05,.8,-2)};$('cards').append(b)}$('perk').className=''}
let msgT=0;function msg(s,t=1.5){const m=$('msg');m.textContent=s;m.className='on';msgT=t}
function collide(o,r){const d=Math.hypot(o.x,o.z);if(d>AR-r){o.x*=(AR-r)/d;o.z*=(AR-r)/d}for(const c of cols){const dx=o.x-c[0],dz=o.z-c[1],l=Math.hypot(dx,dz),m=c[2]+r-.1;if(l<m&&l>0){o.x=c[0]+dx/l*m;o.z=c[1]+dz/l*m}}}
const rage=n=>{const o=P.rg;P.rg=Math.min(100,P.rg+n*P.rgk);if(o<100&&P.rg>=100){SFX.ready();$('rg').classList.add('pop');setTimeout(()=>$('rg').classList.remove('pop'),500)}};
const RANK=[[4,'Резня'],[8,'Бойня'],[13,'Жатва душ'],[20,'Гнев бога'],[30,'Конец эльфов']];
function combo(n=1){cmb+=n;cmbT=3.2;cmbBest=Math.max(cmbBest,cmb);for(const[k,s]of RANK)if(cmb===k)msg(s,1.0);const c=$('cmb');c.textContent='x'+cmb;c.className=cmb>1?'on':'';c.style.transform=`scale(${1.35})`;requestAnimationFrame(()=>c.style.transform='')}
const glints=[];const glint=(x,y,z,red)=>{glints.push({x,y,z,t:0,red});SFX.glint(red)};
/* damage to elves. kind: 0 slash, 'big' smash/leap, 'dash', 'exec', 'burn', 'wave' */
function hurtE(e,dmg,kind,ox=P.x,oz=P.z){const dx=e.x-ox,dz=e.z-oz,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l,R=e.ty==='r',big=kind==='big'||kind==='exec';
 if(e.ty==='g'&&e.st!=='stun'&&!(e.st==='atk'&&e.f>=5)&&kind!=='burn'&&kind!=='exec'&&Math.abs(angd(e.yaw,Math.atan2(-dx,-dz)))<1.25){const X=e.x-ux*.55,Z=e.z-uz*.55;burst(14,X,1.25,Z,4.5,SPK,.035,.3,5);SFX.clang();e.vx=ux*2.2;e.vz=uz*2.2;shake=Math.max(shake,.25);
  if(big){stun(e,1.7);msg('Щит пробит',.8);return}setAnim(e,'block');e.bl++;if(e.bl>=2){e.bl=0;e.cd=0}if(kind==='wave')return;P.vx-=ux*1.6;P.vz-=uz*1.6;return}
 if(e.st==='stun'&&kind!=='burn')dmg*=1.6;e.hp-=dmg;e.fl=1;e.so=Math.min(.85,(e.so||0)+(R?.10:.5));const kb=R?.6:big?6.5:kind==='burn'?1:4.2;if(kind!=='burn'){e.vx=ux*kb;e.vz=uz*kb}
 if(kind!=='burn'){combo(e.hp<=0?0:1);rage(2.5)}
 const y=R?1.7:e.ty==='m'?1.5:1.25;
 if(e.hp<=0){const how=e.ty==='m'?(big?'all':'half'):R?(kind==='exec'||Math.random()<.5?'head':'all'):kind==='dash'||kind==='wave'?'half':big?'all':Math.random()<.42?'head':'half';sever(e,how,ux,uz);SFX.gore();if(how!=='head')SFX.bones();
  const Q=gfx<.8?.6:1;spray((R?130:big?90:60)*Q|0,e.x,y,e.z,ux,uz,big||R?6.5:5.4,big?3.1:.85);burst(6,e.x,y,e.z,3.4,BONEC,.045,.8);splash(e.x,e.z,ux,uz,(big?16:11)*Q|0,big?2.6:2.1);blot(e.x,e.z,R?.8:.34,235);if(big||R)for(let i=0;i<8;i++){const a=rnd(TAU);splash(e.x,e.z,Math.sin(a),Math.cos(a),2,R?2.8:1.8)}
  kills++;combo();$('kl').textContent=kills;P.hp=Math.min(P.mx,P.hp+P.heal+(R?18:0));P.so=Math.min(.85,P.so+(R?.4:.11));rage(R?35:7);slow=Math.max(slow,R?.45:kind==='exec'?.30:big?.16:.09);lensHit(R?10:big?6:3);if(e===boss){boss=null;msg('Хозяин леса повержен',2)}}
 else{spray(R?34:24,e.x-ux*.1,y,e.z-uz*.1,ux,uz,4.4);if(kind!=='burn'){burst(6,e.x-ux*.3,y,e.z-uz*.3,4,SPK,.035,.3,3);SFX.hit()}splash(e.x,e.z,ux,uz,6,1.4);if(e.st==='stun')return;
  if(R){e.pz=(e.pz||0)+dmg;if(e.pz>6&&e.st!=='atk'&&e.st!=='sweep'){e.pz=0;setAnim(e,'hurt')}}else if(kind!=='burn'&&!(e.st==='atk'&&e.f>=6&&e.ty==='b'))setAnim(e,'hurt')}}
function stun(e,t){setAnim(e,'stun');e.stun=t*(e.ty==='r'?.95:1);e.vx*=.6;e.vz*=.6}
function hurtP(e,dmg,stag){dmg*=P.df*(1+Math.max(0,wave-6)*.07);P.hp-=dmg;P.inv=.32;P.fl=1;flash=Math.min(1,.45+dmg/22);shake=Math.max(shake,.35+dmg*.02);hitstop=.045;cmb=0;$('cmb').className='';rage(3);const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1,k=stag?1.4+dmg*.16:1;P.vx=dx/l*k;P.vz=dz/l*k;spray(12,P.x-dx/l*.3,1.6,P.z-dz/l*.3,dx/l,dz/l,3);splash(P.x,P.z,dx/l,dz/l,3,.9);burst(6,P.x-dx/l*.35,1.4,P.z-dz/l*.35,4,SPK,.03,.25,3);SFX.hurt();
 if(P.hp<=0){P.hp=0;setAnim(P,'die');mode='dead';setTimeout(()=>{if(mode!=='dead')return;const T=tot|0;$('ttl').textContent='Бог повержен';$('sub').innerHTML='Волна '+wave+'<br>Убито '+kills+'<br>Лучшая серия '+cmbBest+'<br>Время '+(T/60|0)+':'+String(T%60).padStart(2,'0')+(wave>=best?'<br><b>Новый рекорд</b>':'<br>Рекорд: волна '+best);$('go').textContent='Ещё раз';$('menu').className=''},2000)}
 else if(stag&&!ATK[P.st]&&P.st!=='parry')setAnim(P,'hurt')}
/* every blow against the god passes here: 0 hit, 1 parried, 2 dodged */
function strike(e,dmg,o={}){if(P.st==='die')return 2;const a=Math.atan2(e.x-P.x,e.z-P.z);
 if(o.parry!==0&&P.st==='parry'&&P.el<P.pw&&Math.abs(angd(P.yaw,a))<2){parried(e,o.proj);return 1}
 if(P.inv>0){if(P.st==='dash'&&!P.pd){P.pd=1;rage(10);slow=Math.max(slow,.22);SFX.ready();msg('Идеальный рывок',.6)}return 2}hurtP(e,dmg,o.stag);return 0}
function parried(e,proj){P.ok=1;P.f=3;P.t=0;P.inv=.42;P.el=0;hitstop=.10;slow=Math.max(slow,.24);shake=Math.max(shake,.5);rage(16);combo();SFX.parry();const dx=e.x-P.x,dz=e.z-P.z,l=Math.hypot(dx,dz)||1,X=P.x+dx/l*.9,Z=P.z+dz/l*.9;burst(38,X,1.5,Z,6.5,SPK,.045,.45,7);rings.push({x:X,y:1.5,z:Z,t:0});
 if(!proj&&e.st){e.vx=dx/l*3.5;e.vz=dz/l*3.5;stun(e,2.0)}
 if(P.pb){sk={x:P.x,z:P.z,t:.15};for(const q of E)if(alive(q)&&q!==e&&Math.hypot(q.x-P.x,q.z-P.z)<3.2)hurtE(q,.8*P.pb*P.dm,0)}}
const rings=[];
const adv=(o,D,dt)=>{o.t+=dt*1000;let ch=0;while(o.t>=D[o.f]){o.t-=D[o.f];o.f++;ch=1;if(o.f>=D.length)return 2}return ch};
function blast(x,z,r,dmg,kind,st){sk={x,z,t:0,r};for(let i=0;i<26;i++){const a=i/26*TAU;parts.push({x:x+Math.sin(a)*.4,y:.08,z:z+Math.cos(a)*.4,vx:Math.sin(a)*r*1.5,vz:Math.cos(a)*r*1.5,vy:rnd(1.6,.5),c:DST[i&1],s:.06,l:rnd(.6,.35),g:5})}if(kind)for(const e of E)if(alive(e)&&Math.hypot(e.x-x,e.z-z)<r+TY[e.ty].rad*.6){hurtE(e,dmg,kind,x,z);if(st&&alive(e))stun(e,st)}}
let burn=[];
function updP(dt){const o=P;o.fl=Math.max(0,o.fl-dt*6);o.inv-=dt;o.buf-=dt;o.x+=o.vx*dt;o.z+=o.vz*dt;const fr=Math.exp(-dt*7);o.vx*=fr;o.vz*=fr;o.hy=0;
 if(o.st==='die'){adv(o,DUR.kdie,dt);collide(o,.35);return}
 if(o.ch<o.mch&&(o.cr+=dt)>1.35){o.cr=0;o.ch++}o.so=Math.max(0,o.so-dt*.010);const F=[Math.sin(o.yaw),Math.cos(o.yaw)];
 if(o.st==='dash'){const T=.24,q=adv(o,DUR.dash,dt);o.el+=dt;const v=o.el<T?o.dl/T*(1.35-.7*o.el/T):0;o.x+=F[0]*v*dt;o.z+=F[1]*v*dt;if((o.gt-=dt)<=0){o.gt=.055;ghosts.push({k:1,gh:1,st:'dash',x:o.x,z:o.z,yaw:o.yaw,f:o.f,dis:.52,fl:1});if(o.fire)burn.push({x:o.x,z:o.z,t:0,n:0})}burst(2,o.x,.08,o.z,1.2,DST,.05,.4,2);collide(o,.5);if(o.buf>0&&o.el>T*.75){startAtk(1);o.f=4;o.t=0;return}if(q===2)setAnim(o,'idle');return}
 if(o.st==='parry'){o.el+=dt;const q=adv(o,DUR.parry,dt);if(o.buf>0&&(o.ok||o.el>.30)){startAtk();return}collide(o,.5);if(q===2)setAnim(o,'idle');return}
 if(o.st==='leap'){const f0=o.f,q=adv(o,DUR.leap,dt),A=.40;if(o.f>=2&&o.f<9){o.el+=dt;const k=cl(o.el/A,0,1);o.hy=Math.sin(k*Math.PI)*2.1;const v=o.ld/A*(o.el<A?1:0);o.x+=F[0]*v*dt;o.z+=F[1]*v*dt;if((o.gt-=dt)<=0){o.gt=.06;ghosts.push({k:1,gh:1,st:'leap',x:o.x,z:o.z,yaw:o.yaw,f:o.f,hy:o.hy,dis:.55,fl:1})}}collide(o,.5);
  if(o.f===7&&f0<7)sw={t:0,big:1,yaw:o.yaw};if(o.f>=9&&f0<9){SFX.slam();SFX.gore();shake=1.1;hitstop=.09;blast(o.x+F[0]*1.7,o.z+F[1]*1.7,4.3,4.5*o.dm,'big',1.5)}if(q===2||(o.f>=13&&(o.buf>0||dirIn()!=null)))setAnim(o,'idle');return}
 if(o.st==='exec'){const f0=o.f,q=adv(o,DUR.exec,dt),e=o.tg;if(e&&!e.gone&&o.f<8){const d=Math.hypot(e.x-o.x,e.z-o.z),w=1.35+TY[e.ty].rad*.7;o.yaw=Math.atan2(e.x-o.x,e.z-o.z);const m=(d-w)*Math.min(1,dt*11);o.x+=Math.sin(o.yaw)*m;o.z+=Math.cos(o.yaw)*m}
  if(o.f>=6&&f0<6)SFX.swing(1);if(o.f>=8&&f0<8&&e&&!e.gone&&alive(e)){const full=e.ty!=='r'||e.hp<=9*o.dm;hitstop=.13;shake=Math.max(shake,.8);sw={t:.1,big:0,yaw:o.yaw};if(e.st==='stun')e.stun=.2;hurtE(e,full?e.hp+1:9*o.dm,'exec');o.hp=Math.min(o.mx,o.hp+8+o.exh);rage(10);if(full&&e.ty!=='r')msg('Казнь',.6)}
  if(q===2||(o.f>=10&&(o.buf>0||dirIn()!=null))){if(o.buf>0)startAtk();else setAnim(o,'idle')}collide(o,.5);return}
 if(ATK[o.st]){const big=o.st==='smash',f0=o.f,sf=o.st==='back'?4:big?6:5,h0=big?9:o.st==='back'?5:7,h1=big?11:o.st==='back'?9:10,r=adv(o,DUR[o.st],dt*o.as);
  if(o.f>=3&&f0<3){const e=nearest(5.4),d=e?Math.hypot(e.x-o.x,e.z-o.z)-TY[e.ty].rad+.3:3,l=cl((d-1.5)*5,0,big?7.5:6.5);o.vx+=F[0]*l;o.vz+=F[1]*l}
  if(o.f>=sf&&f0<sf){SFX.swing(big);sw={t:0,big,rev:o.st==='back',yaw:o.yaw}}
  if(o.f>=h0&&o.f<=h1){for(const e of E)if(alive(e)&&!o.hit.has(e)){const dx=e.x-o.x,dz=e.z-o.z,d=Math.hypot(dx,dz)-TY[e.ty].rad+.32;if(d<(big?2.95:o.dk?3.1:2.75)*o.rc&&Math.abs(angd(o.yaw,Math.atan2(dx,dz)))<(big?1.0:1.5)){o.hit.add(e);hurtE(e,(big?3:o.dk?2:1)*o.dm,big?'big':o.dk?'dash':0);hitstop=Math.max(hitstop,big?.09:.055);shake=Math.max(shake,big?.6:.3)}}
   for(const w of shots)if(!w.own&&w.k==='arrow'&&Math.hypot(w.x-o.x,w.z-o.z)<2.8&&Math.abs(angd(o.yaw,Math.atan2(w.x-o.x,w.z-o.z)))<1.5){w.l=0;burst(10,w.x,w.y,w.z,3,SPK,.035,.35,4);SFX.clang()}
   if(big&&f0<9){SFX.slam();sk={x:o.x+F[0]*1.9,z:o.z+F[1]*1.9,t:0,r:2.8};for(let i=0;i<20;i++){const a=i/20*TAU;parts.push({x:sk.x,y:.08,z:sk.z,vx:Math.sin(a)*4.4,vz:Math.cos(a)*4.4,vy:rnd(1.6,.5),c:DST[i&1],s:.06,l:rnd(.6,.35),g:5})}shake=Math.max(shake,.7);if(o.wv)for(let i=0;i<o.wv;i++){const a=o.yaw+(i-(o.wv-1)/2)*.35;shots.push({k:'wave',own:1,x:o.x+F[0],y:1,z:o.z+F[1],vx:Math.sin(a)*13,vz:Math.cos(a)*13,l:.75,hit:new Set})}}}
  if(r===2||(o.f>=11&&o.buf>0)||(o.f>=12&&dirIn()!=null)){if(o.buf>0)startAtk();else{setAnim(o,'idle');o.cm=.7}}collide(o,.5);return}
 if(o.st==='hurt'){if(adv(o,DUR.khurt,dt)===2)setAnim(o,'idle');collide(o,.5);if(o.buf>0)startAtk();return}
 if(o.cm>0){o.cm-=dt;if(o.cm<=0)o.combo=0}if(o.buf>0){startAtk();return}
 const l=Math.min(1,Math.hypot(inp.x,inp.y)),near=nearest(3.9),lock=near||nearest(7);
 if(l>.15){const wy=cam.yaw-Math.atan2(inp.x,inp.y);let rev=0,cyc=1.66,st='walk',sp=3.0*(.5+.5*l);const ang=near?Math.abs(angd(Math.atan2(near.x-o.x,near.z-o.z),wy)):9;
  if(l>.72&&(!near||ang>1.9)){st='run';sp=5.5;cyc=3.05;o.yaw+=angd(o.yaw,wy)*Math.min(1,dt*13)}
  else if(lock){const ty=Math.atan2(lock.x-o.x,lock.z-o.z);o.yaw+=angd(o.yaw,ty)*Math.min(1,dt*12);const a=angd(o.yaw,wy);if(Math.abs(a)>2.2){rev=1;sp*=.75;cyc=1.62}else if(Math.abs(a)>.95){st='side';rev=a>0?1:0;sp*=.8;cyc=.95}}else o.yaw+=angd(o.yaw,wy)*Math.min(1,dt*12);
  o.x+=Math.sin(wy)*sp*dt;o.z+=Math.cos(wy)*sp*dt;if(o.st!==st){o.st=st;o.ph=o.ph||0}const n=an('h',st)[1],p0=o.ph;o.ph=(o.ph+(rev?-1:1)*sp*dt/cyc+1)%1;o.f=Math.floor(o.ph*n)%n;if(Math.floor(p0*2)!==Math.floor(o.ph*2)){SFX.step();shake=Math.max(shake,st==='run'?.12:.08);burst(st==='run'?6:3,o.x,.04,o.z,1.1,DST,.05,.45,1)}
  if(!cam.free&&!lock)cam.yaw+=angd(cam.yaw,wy)*dt*(Math.abs(angd(cam.yaw,wy))<2.4?1.1:0)}
 else{if(o.st!=='idle')setAnim(o,'idle');o.t+=dt;o.f=(o.t*2.6|0)%6;if(lock)o.yaw+=angd(o.yaw,Math.atan2(lock.x-o.x,lock.z-o.z))*Math.min(1,dt*8)}
 collide(o,.5)}
/* arrows, orbs and blade waves */
let shots=[];
function shoot(e,k='arrow',da=0){const dx=P.x-e.x,dz=P.z-e.z,sp=k==='orb'?5.6:13,y=k==='orb'?1.9:1.45,a=Math.atan2(dx,dz)+da;shots.push({k,x:e.x+Math.sin(a)*.8,y,z:e.z+Math.cos(a)*.8,vx:Math.sin(a)*sp,vz:Math.cos(a)*sp,l:k==='orb'?4.2:1.6,src:e});k==='orb'?SFX.orb():SFX.bow()}
function updShots(dt){for(const w of shots){w.l-=dt;if(w.k==='orb'){const t=w.own?w.src&&!w.src.gone&&w.src.st!=='die'?w.src:nearest(9):P;if(t){const a=Math.atan2(w.vx,w.vz),b=Math.atan2(t.x-w.x,t.z-w.z),n=a+cl(angd(a,b),-dt*(w.own?6:1.5),dt*(w.own?6:1.5)),s=w.own?13:5.6;w.vx=Math.sin(n)*s;w.vz=Math.cos(n)*s}w.y+=((w.own?1.3:1.35)-w.y)*dt*2;if(Math.random()<dt*50)parts.push({x:w.x,y:w.y,z:w.z,vx:rnd(.5,-.5),vz:rnd(.5,-.5),vy:rnd(.5,-.3),c:w.own?SPK[1]:ORB[Math.random()*2|0],s:.05,l:.4,g:0})}
  w.x+=w.vx*dt;w.z+=w.vz*dt;let end=0;
  if(w.own){for(const e of E)if(alive(e)&&!(w.hit&&w.hit.has(e))&&Math.hypot(e.x-w.x,e.z-w.z)<(w.k==='wave'?1.25:.7)+TY[e.ty].rad){if(w.hit)w.hit.add(e);else end=1;hurtE(e,(w.k==='wave'?1.5:w.k==='orb'?3:2)*P.dm,w.k==='wave'?'wave':0,w.x-w.vx*.2,w.z-w.vz*.2)}if(w.k==='wave')burst(2,w.x,.2,w.z,1.5,SPK,.04,.3,2)}
  else if(P.st!=='die'&&Math.hypot(w.x-P.x,w.z-P.z)<.58&&(P.hy||0)<.8){const r=strike({x:w.x-w.vx*.1,z:w.z-w.vz*.1},w.k==='orb'?13+wave*.4:7+wave*.25,{proj:1,stag:w.k==='orb'});if(r===1){w.own=1;w.l=1.6;const t=w.src&&!w.src.gone&&w.src.st!=='die'?w.src:nearest(12);const a=t?Math.atan2(t.x-w.x,t.z-w.z):P.yaw;w.vx=Math.sin(a)*17;w.vz=Math.cos(a)*17}else if(r===0){end=1}}
  if(Math.hypot(w.x,w.z)>13.4||cols.some(c=>Math.hypot(c[0]-w.x,c[1]-w.z)<c[2]*.75))end=1;
  if(end){w.l=0;burst(w.k==='orb'?22:6,w.x,w.y,w.z,w.k==='orb'?4:2,w.k==='orb'&&!w.own?ORB:SPK,.04,.4,3);if(w.k==='orb')SFX.pop()}}shots=shots.filter(w=>w.l>0)}
/* elves */
function updE(e,dt){const T=TY[e.ty],R=e.ty==='r';e.fl=Math.max(0,e.fl-dt*7);e.x+=e.vx*dt;e.z+=e.vz*dt;const k=Math.exp(-dt*(e.st==='hop'?3.4:7));e.vx*=k;e.vz*=k;
 const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz)||1,ty=Math.atan2(dx,dz),A=an(e.ty,e.st)||[0,1],turn=s=>{e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*s)},air=(P.hy||0)>.8,see=w=>Math.abs(angd(e.yaw,ty))<w&&!air,
 hop=()=>{setAnim(e,'hop');e.vx=-dx/d*8.5+dz/d*e.side*2;e.vz=-dz/d*8.5-dx/d*e.side*2;e.cd=rnd(1.0,.3)},hard=Math.min(1,wave/12),lunge=(m,o=1.2)=>{turn(9);const l=cl((d-o)*4.5,1,m);e.vx+=Math.sin(e.yaw)*l;e.vz+=Math.cos(e.yaw)*l};
 switch(e.st){
 case'rise':{const t0=e.t;e.t+=dt;if(t0<0&&e.t>=0)R?SFX.beast():SFX.rise();if(e.t>0){e.dis=cl(1-e.t/.6,0,1);if(Math.random()<.7)burst(R?3:1,e.x+rnd(.4,-.4),rnd(R?2.6:1.7,.1),e.z+rnd(.4,-.4),.5,TEAL,.04,.8,-1.2);if(e.t>.65){e.dis=0;setAnim(e,'idle')}}break}
 case'die':{const n=A[1]-1,D=DUR.edie;if(e.neck){e.ft=(e.ft||0)+dt;const q=e.f/n,S=R?1.5:1,NY=(q<.3?1.5:q<.55?1.2:q<.75?.9:.25)*S,bk=(e.ty==='b'||e.ty==='a'?(q<.55?0:q<.75?.4:1.15):(q<.75?-.15:-1.2))*S,nx=e.x-Math.sin(e.yaw)*bk,nz=e.z-Math.cos(e.yaw)*bk,pr=Math.max(0,1-e.ft/2.2)*(.55+.45*Math.sin(e.ft*17));for(let i=0;i<4;i++)if(Math.random()<pr*dt*60*gfx)parts.length<PM-60&&parts.push({x:nx,y:NY,z:nz,vx:rnd(.9,-.9),vz:rnd(.9,-.9),vy:(q<.7?rnd(4.6,2.2):rnd(1.2,.2))*pr*S,c:BLD[i%3],s:rnd(.06,.025),l:2,g:11,b:1});if(e.f>=n&&!e.pl){e.pl=1;blot(nx,nz,.3*S,230);pools.push({x:nx,z:nz,t:0,m:.70*S});SFX.thud(1);if(R)shake=.5}}
  if(e.f<n){e.t+=dt*1000;if(e.t>105){e.t=0;e.f++}}else{e.age=(e.age||0)+dt;if(e.age>10)e.dis=(e.age-10)/1.6}break}
 case'hurt':if(adv(e,DUR.hurt,dt)===2){if(e.ty==='b'&&Math.random()<.5)hop();else{setAnim(e,'idle');e.cd=Math.min(e.cd,.5)}}break;
 case'block':turn(10);if((e.t+=dt)>.28)setAnim(e,'idle');else e.f=e.t>.12?1:0;break;
 case'stun':e.stun-=dt;e.sa=(e.sa||0)+dt;e.f=A[1]-1;if(Math.random()<dt*14){const a=rnd(TAU);parts.push({x:e.x+Math.sin(a)*.35,y:R?2.9:2.05,z:e.z+Math.cos(a)*.35,vx:Math.cos(a)*.6,vz:-Math.sin(a)*.6,vy:.1,c:SPK[0],s:.035,l:.4,g:0})}if(e.stun<=0){setAnim(e,'idle');e.cd=rnd(.7,.2)}break;
 case'hop':turn(6);if(adv(e,DUR.hop,dt)===2)setAnim(e,'idle');break;
 case'sweep':case'atk':{const f0=e.f,D=e.st==='sweep'?DUR.sweep:DUR['atk'+e.ty],sp=1+hard*.22,end=adv(e,D,dt*sp)===2,at=f=>e.f>=f&&f0<f;
  if(end){if(e.ty==='b'&&Math.random()<.65)hop();else{setAnim(e,'idle');e.cd=(R?rnd(1.6,.8):e.ty==='m'?rnd(2.8,1.6):e.ty==='a'?rnd(2.2,1.1):rnd(1.2,.4))*(1.15-hard*.5)}break}
  const hx=e.x+Math.sin(e.yaw)*.6,hz=e.z+Math.cos(e.yaw)*.6;
  if(e.ty==='a'){if(e.f<9)turn(6);if(at(7))glint(hx,1.55,hz,0);if(at(9)){shoot(e);if(wave>9){shoot(e,'arrow',.16);shoot(e,'arrow',-.16)}}}
  else if(e.ty==='m'){if(e.f<6)turn(6);if(e.f<6&&Math.random()<dt*40){const a=rnd(TAU);parts.push({x:e.x+Math.sin(a)*.8,y:2.3+rnd(.4,-.4),z:e.z+Math.cos(a)*.8,vx:-Math.sin(a)*2,vz:-Math.cos(a)*2,vy:0,c:ORB[Math.random()*2|0],s:.05,l:.4,g:0})}if(at(4))glint(hx,2.5,hz,0);if(at(6)){shoot(e,'orb');if(wave>8){shoot(e,'orb',.5);shoot(e,'orb',-.5)}}}
  else if(e.ty==='g'){if(e.f<4)turn(7);if(at(3))glint(hx,1.4,hz,0);if(at(5)){lunge(8,2);SFX.swing(0)}if(at(7)&&d<3.05&&see(.5))strike(e,13+wave*.45,{stag:1})}
  else if(e.ty==='b'){if(e.f<4)turn(8);if(at(3))glint(hx,1.75,hz,0);for(const[a,h]of[[5,7],[10,11]]){if(at(a)){lunge(6.5);SFX.swing(0)}if(at(h)&&d<2.05&&see(.95)){if(h===11&&!e.sec)P.inv=Math.min(P.inv,P.st==='dash'?9:0);if(strike(e,7+wave*.4,{stag:h===11})===1)return}}}
  else if(e.st==='sweep'){if(e.f<4)turn(5);if(at(2))glint(hx,2.4,hz,0);if(at(4)){lunge(6,2.4);SFX.swing(1)}if(at(6)&&d<3.5&&see(1.5))strike(e,18+wave*.5,{stag:1})}
  else{if(e.f<6)turn(3.5);if(at(3)){glint(hx,3.1,hz,1);SFX.beast()}if(at(8)){const X=e.x+Math.sin(e.yaw)*2.1,Z=e.z+Math.cos(e.yaw)*2.1;SFX.slam();shake=Math.max(shake,.85);blast(X,Z,2.9);burst(20,X,.2,Z,4,DST,.09,.8,6);if(Math.hypot(P.x-X,P.z-Z)<2.7&&!air)strike({x:X,z:Z},24+wave*.6,{parry:0,stag:1})}}
  break}
 default:{e.cd-=dt;const busy=E.reduce((n,q)=>n+((q.st==='atk'||q.st==='sweep')&&q.ty!=='a'&&q.ty!=='m'),0),tok=2+(wave>5)+(wave>12);let mv=0,a=ty,face=ty;
  if(P.st==='die'){}
  else if(e.ty==='a'){if(d<4.2){mv=2.8;a=ty+Math.PI+e.side*.5;face=a;if(Math.hypot(e.x,e.z)>10.8&&e.cd<=.4){mv=0;if(e.cd<=0){setAnim(e,'atk');break}}}else if(d>9)mv=2.4;else if(e.cd<=0){setAnim(e,'atk');break}else{mv=1.4;a=ty+e.side*1.45}if(Math.random()<dt*.35)e.side*=-1}
  else if(e.ty==='m'){e.tp-=dt;if(d<3.4&&e.tp<=0){e.tp=rnd(5,3.2);burst(26,e.x,1.3,e.z,2.6,ORB,.05,.6,0);const s=Math.random()<.5?-1:1;for(let i=0;i<14;i++){const b=ty+s*(1.2+i*.15),X=P.x+Math.sin(b)*6.5,Z=P.z+Math.cos(b)*6.5;if(Math.hypot(X,Z)<11&&!cols.some(c=>Math.hypot(c[0]-X,c[1]-Z)<c[2]+.7)){e.x=X;e.z=Z;break}}burst(26,e.x,1.3,e.z,2.6,ORB,.05,.6,0);SFX.orb();e.cd=Math.min(e.cd,.4);e.dis=0;break}if(e.cd<=0&&d<10){setAnim(e,'atk');break}if(d<5){mv=1.8;a=ty+Math.PI+e.side*.6}else if(d>8.5)mv=1.8;else{mv=1.1;a=ty+e.side*1.5}if(Math.random()<dt*.3)e.side*=-1}
  else if(e.ty==='g'){if(e.cd<=0&&busy<tok&&d<3.1){setAnim(e,'atk');break}if(d>2.6)mv=e.sp*(d>5?1.35:1);else if(d<1.7){mv=1.2;a=ty+Math.PI}else{mv=.9;a=ty+e.side*1.45;if(Math.random()<dt*.4)e.side*=-1}}
  else if(R){if(e.cd<=0){if(d<3.4&&busy<tok+1){setAnim(e,Math.random()<.5?'atk':'sweep');break}if(d>4.5&&d<8&&e.boss&&Math.random()<dt*1.2){e.vx=dx/d*13;e.vz=dz/d*13;setAnim(e,'sweep');SFX.beast();break}}if(d>2.7)mv=e.sp*(e.boss?1.3:1);else if(d<1.8){mv=.8;a=ty+Math.PI}}
  else{if(ATK[P.st]&&P.f<6&&P.f>2&&d<2.9&&!e.dd){e.dd=1;if(Math.random()<Math.min(.12+wave*.025,.38)){hop();break}}if(!ATK[P.st])e.dd=0;
   if(e.cd<=0&&busy<tok){if(d<=2.3){setAnim(e,'atk');break}mv=e.sp}else if(d>4.2)mv=e.sp*.95;else if(d<2.3){mv=1.8;a=ty+Math.PI-e.side*.7}else{mv=1.6;a=ty+e.side*1.4;if(Math.random()<dt*.4)e.side*=-1}}
  e.yaw+=angd(e.yaw,face)*Math.min(1,dt*(R?4.5:7));
  if(mv){e.x+=Math.sin(a)*mv*dt;e.z+=Math.cos(a)*mv*dt;e.st='walk';const n=an(e.ty,'walk')[1],bk=Math.cos(angd(e.yaw,a))<-.3?-1:1,c={b:1.4,a:1.4,g:1.05,m:1.8,r:1.8}[e.ty],p0=e.ph||0;e.ph=(p0+bk*mv*dt/c+1)%1;e.f=Math.floor(e.ph*n)%n;if(R&&Math.floor(p0*2)!==Math.floor(e.ph*2)){SFX.step();shake=Math.max(shake,.16);burst(4,e.x,.05,e.z,1,DST,.06,.4,1)}}else{if(e.st!=='idle')setAnim(e,'idle');e.t+=dt;const n=an(e.ty,'idle')[1];e.f=(e.t*n/1.9|0)%n}}}
 if(alive(e)){for(const q of E)if(q!==e&&alive(q)){const x=e.x-q.x,z=e.z-q.z,l=Math.hypot(x,z),m=T.rad+TY[q.ty].rad+.36;if(l<m&&l>0){const w=TY[q.ty].rad>T.rad?.7:.3;e.x+=x/l*(m-l)*w;e.z+=z/l*(m-l)*w}}const m=T.rad+.72;if(d<m&&P.st!=='die'&&P.st!=='dash'&&!air){e.x-=dx/d*(m-d);e.z-=dz/d*(m-d)}collide(e,T.rad)}}
function update(dt){if(slow>0){slow-=dt;dt*=.28}time+=dt;for(const g of ghosts)g.dis+=dt*1.9;ghosts=ghosts.filter(g=>g.dis<1);if(lensT>0){lensT-=dt*.55;if(lensT<=0)lx2.clearRect(0,0,lens.width,lens.height)}
 if(msgT>0&&(msgT-=dt)<=0)$('msg').className='';flash=Math.max(0,flash-dt*3);shake=Math.max(0,shake-dt*2.4);
 if(mode==='perk'){cam.yaw+=dt*.12;P.t+=dt;return}
 const K=inp.keys;if(!inp.touch){inp.x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0);inp.y=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)}if(K.KeyQ)cam.yaw+=dt*2;if(K.KeyE)cam.yaw-=dt*2;
 for(const g of glints)g.t+=dt*3.2;while(glints.length&&glints[0].t>1)glints.shift();for(const g of rings)g.t+=dt*3.6;while(rings.length&&rings[0].t>1)rings.shift();
 if(hitstop>0){hitstop-=dt;return}
 if(mode==='menu'){cam.yaw+=dt*.55;P.t+=dt;P.f=(P.t*2.6|0)%6;P.st='idle'}
 else{if(mode==='play'){tot+=dt;if((btT-=dt)<=0){btT+=.168;if(btT<0)btT=0;if(ac)SFX.beat(btI,1+(wave>2)+(wave>5));btI=(btI+1)%32}}if(cmbT>0&&(cmbT-=dt)<=0){cmb=0;$('cmb').className=''}updP(dt);for(const e of E)updE(e,dt);updShots(dt);updGibs(dt);sk.t=Math.min(1,sk.t+dt/.9);E=E.filter(e=>!e.gone&&(e.st==='rise'||e.dis<1));
  for(const b of burn){b.t+=dt;if(Math.random()<dt*26)parts.push({x:b.x+rnd(.25,-.25),y:.1,z:b.z+rnd(.25,-.25),vx:0,vz:0,vy:rnd(2.4,1),c:SPK[Math.random()*3|0],s:.07,l:.5,g:-1});if((b.n-=dt)<=0){b.n=.3;for(const e of E)if(alive(e)&&Math.hypot(e.x-b.x,e.z-b.z)<.8+TY[e.ty].rad)hurtE(e,.35*P.fire*P.dm,'burn')}}burn=burn.filter(b=>b.t<1.7);
  if(mode==='play'){const n=E.some(e=>e.st!=='die');if(queue.length){pump()}else if(!n){nextWave-=dt;if(nextWave<=0){if(wave>0&&wave%2===1&&perkAt!==wave){perkAt=wave;if(wave>best){best=wave;try{localStorage.setItem('godArena',best)}catch(x){}}perkMenu()}else{if(wave>best){best=wave;try{localStorage.setItem('godArena',best)}catch(x){}}spawnWave();nextWave=1.1}}}}
  const lk=nearest(8);cam.free=Math.max(0,cam.free-dt);if(lk&&!cam.free&&mode==='play'){const a=angd(cam.yaw,Math.atan2(lk.x-P.x,lk.z-P.z));if(Math.abs(a)>.30)cam.yaw+=(a-Math.sign(a)*.30)*Math.min(1,dt*2.6)}}
 if(sw){sw.t+=dt/(sw.big?.22:.22);if(sw.t>=1)sw=null}
 for(const p of parts){p.l-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.b&&p.y<.03){p.l=0;if(Math.random()<.45){const v=Math.hypot(p.vx,p.vz)||1;blot(p.x,p.z,p.s*rnd(1.7,.8),rnd(230,130),p.vx/v,p.vz/v,1+Math.min(2.2,v*.35))}}else if(p.y<.03&&p.g>0){p.y=.03;p.vy*=-.35;p.vx*=.6;p.vz*=.6}}parts=parts.filter(p=>p.l>0);
 for(const f of fires)if(Math.random()<dt*8)parts.push({x:f[0]+rnd(.3,-.3),y:f[1]+.5,z:f[2]+rnd(.3,-.3),vx:rnd(.5,-.5),vz:rnd(.5,-.5),vy:rnd(1.8,.8),c:SPK[Math.random()*3|0],s:.03,l:rnd(1.6,.6),g:-.3});
 if(Math.random()<dt*10&&parts.length<PM-100){const a=rnd(TAU);parts.push({x:Math.sin(a)*rnd(16,3),y:rnd(1,-1),z:Math.cos(a)*rnd(16,3),vx:rnd(.4,-.4),vz:rnd(.4,-.4),vy:rnd(1.1,.4),c:SPK[1+(Math.random()*2|0)],s:.026,l:4,g:-.05})}
 const s=1-Math.exp(-dt*9);cam.x+=(P.x-cam.x)*s;cam.z+=(P.z-cam.z)*s;}
let perkAt=0;

/* ---------- drawing ---------- */
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function camera(){const p=cam.pitch+(mode==='menu'?-.14:0),cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(p),sp=Math.sin(p);fw=[sy*cp,-sp,cy*cp];rt=[-cy,0,sy];up=[sy*sp,cp,cy*sp];
 let d=mode==='menu'?dist*.86:dist;const sh=mode==='menu'?0:(W>H?.42:.12),k=shake*shake*.16,tx=cam.x+rt[0]*sh+rnd(k,-k),ty=(mode==='menu'?(W>H?1.45:.95):W>H?1.62:1.55)+rnd(k,-k),tz=cam.z+rt[2]*sh+rnd(k,-k);
 while(d>1.6&&Math.hypot(tx-fw[0]*d,tz-fw[2]*d)>12.7)d-=.1;eye=[tx-fw[0]*d,ty-fw[1]*d,tz-fw[2]*d];
 const f=1/Math.tan(fov/2),as=W/H,n=.1,fa=120,A=(fa+n)/(n-fa),B=2*fa*n/(n-fa),b=[-fw[0],-fw[1],-fw[2]],ex=-dot(rt,eye),ey=-dot(up,eye),ez=-dot(b,eye);
 for(let i=0;i<3;i++){VP[i*4]=rt[i]*f/as;VP[i*4+1]=up[i]*f;VP[i*4+2]=b[i]*A;VP[i*4+3]=-b[i]}VP[12]=ex*f/as;VP[13]=ey*f;VP[14]=ez*A+B;VP[15]=-ez;return f}
const LP=new Float32Array(NL*3),LC=new Float32Array(NL*4);
function setL(){fires.forEach((f,i)=>{const k=1+.13*Math.sin(time*11+i*2)+.09*Math.sin(time*23+i*5);LP.set([f[0],f[1]+.9,f[2]],i*3);LC.set([3.0*k,1.45*k,.52*k,15.5],i*4)});
 const b=fires.length;LP.set([P.x-fw[0]*1.6+rt[0]*-1.1,2.7,P.z-fw[2]*1.6+rt[2]*-1.1],b*3);LC.set([.62,.56,.62,6.5],b*4);
 const F=[Math.sin(P.yaw),Math.cos(P.yaw)],g=sw?1-sw.t:0;const ob=!sw&&shots.find(w=>w.k==='orb');if(ob){LP.set([ob.x,ob.y,ob.z],(b+1)*3);LC.set(ob.own?[2.4,.9,.3,5]:[.8,1.3,2.4,5],(b+1)*4)}else{LP.set([P.x+F[0]*1.2,1.2,P.z+F[1]*1.2],(b+1)*3);LC.set([2.4*g,.7*g,.22*g,5],(b+1)*4)};
 LP.set([0,.5,0],(b+2)*3);LC.set([.36,.07,.04,5],(b+2)*4)}
function use(p){gl.useProgram(p.p);const u=p.u;if(u.uVP)gl.uniformMatrix4fv(u.uVP,false,VP);if(u.uLP)gl.uniform3fv(u.uLP,LP);if(u.uLC)gl.uniform4fv(u.uLC,LC);if(u.uEye)gl.uniform3fv(u.uEye,eye);if(u.uT)gl.uniform1f(u.uT,time);return u}
function sprite(o,u,sh){if(sh&&(o.gh||o.gib&&!o.rest))return;const a=atl[o.k?'h':o.ty],PPM=a.ppm,nd=a.nd;let fx,fz,R,U;
 if(sh){let b=0,bi=0;fires.forEach((f,i)=>{const q=1/Math.hypot(f[0]-o.x,f[2]-o.z);if(q>b){b=q;bi=i}});fx=o.x-fires[bi][0];fz=o.z-fires[bi][2]}else{fx=o.x-eye[0];fz=o.z-eye[2]}
 const l=Math.hypot(fx,fz)||1;fx/=l;fz/=l;const Fx=Math.sin(o.yaw),Fz=Math.cos(o.yaw);let dir=(Math.round(Math.atan2(fx*-Fz+fz*Fx,fx*Fx+fz*Fz)/(Math.PI/4))+8)%8,mir=1;if(nd===5&&dir>4){dir=8-dir;mir=-1}
 const f=a.f[o.gib?a.gb+o.p*(10+nd)+(o.rest?10+dir:((Math.floor(o.rot/.62832)%10)+10)%10):frameOf(o)*nd+dir],hy=o.hy||0;if(!f)return;
 if(sh){R=[-fz,0,fx];U=[fx*.95,0,fz*.95];gl.uniform1f(u.uSh,.46*(1-(o.dis||0))*(1-hy*.25));gl.uniform3f(u.uO,o.x,.016,o.z);gl.uniform3f(u.uBk,0,1,0);gl.uniform2f(u.uBb,0,0)}
 else{R=rt;U=up;gl.uniform1f(u.uSh,0);gl.uniform3f(u.uO,o.x,o.gib?o.y:.02+hy,o.z);gl.uniform1f(u.uSo,o.gh?0:o.so||0);gl.uniform3f(u.uBk,-fw[0],-fw[1],-fw[2]);const low=Math.max(0,(f[3]-f[5])/PPM);gl.uniform2f(u.uBb,.25,Math.min(2.6,low*up[1]/Math.max(.1,-fw[1])+.3));gl.uniform1f(u.uDis,o.dis||0);
  o.gh?gl.uniform4f(u.uFl,.62,.03,.03,.86):gl.uniform4f(u.uFl,o.k?1:.95,o.k?.25:.30,o.k?.15:.22,o.fl>.3?(o.k?.32:.50):0);gl.uniform3fv(u.uTi,o.ti||[1.27,1.24,1.28])}
 gl.uniform1f(u.uFx,mir);gl.uniform3fv(u.uR,R);gl.uniform3fv(u.uU,U);gl.uniform4f(u.uQ,mir*f[4]/PPM,f[5]/PPM,mir*f[2]/PPM,f[3]/PPM);gl.uniform4f(u.uA,f[0],f[1],f[2],f[3]);
 const t=a.t[f[6]];if(t!==lastT){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,a.p);lastT=t}gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}

function draw(){lastT=null;flushBlood();const f=camera();setL();gl.viewport(0,0,W,H);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);gl.disable(gl.BLEND);
 gl.disable(gl.DEPTH_TEST);let u=use(pSky);gl.uniform3fv(u.uR,rt);gl.uniform3fv(u.uU,up);gl.uniform3fv(u.uF,fw);gl.uniform2f(u.uK,W/H/f,1/f);gl.bindVertexArray(vS.v);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);u=use(pWorld);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.uniform1i(u.uTex,0);gl.uniform1i(u.uBl,3);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,bTex);gl.uniform3f(u.uPl,P.x,1.3,P.z);gl.uniform4f(u.uSk,sk.x,sk.z,sk.t,sk.r||2.8);gl.bindVertexArray(vW.v);gl.drawArrays(gl.TRIANGLES,0,nW);
 const all=[P,...E,...gibs,...ghosts].filter(o=>(o.x-eye[0])*fw[0]+(o.z-eye[2])*fw[2]>-.6).filter(o=>!(o.st==='rise'&&o.t<0));u=use(pSpr);gl.uniform1i(u.uC,1);gl.uniform1i(u.uN,2);gl.bindVertexArray(vQ.v);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);for(const o of all)sprite(o,u,1);gl.depthMask(true);gl.disable(gl.BLEND);for(const o of all)sprite(o,u,0);
 u=use(pFire);fires.forEach((q,i)=>{gl.uniform3fv(u.uO,q);gl.uniform3fv(u.uR,rt);gl.uniform3f(u.uU,0,1,0);gl.uniform2f(u.uZ,1.0,1.45);gl.uniform1f(u.uP,i*3.7);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)});
 let n=0;const pt=(x,y,z,q,c)=>{if(n<PM)pBuf.set([x,y,z,q,c[0],c[1],c[2],1],n++*8)};
 for(const g of glints){const k=Math.sin(g.t*Math.PI),c=g.red?[1,.12,.06]:[1,.88,.45];pt(g.x,g.y,g.z,.16*k,[1,1,.92]);for(let i=1;i<8;i++){const q=i*.075*k*(g.red?1.5:1),z=.085*(1-i/8)*k;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])pt(g.x+(rt[0]*a+up[0]*b)*q-fw[0]*.3,g.y+(rt[1]*a+up[1]*b)*q-fw[1]*.3,g.z+(rt[2]*a+up[2]*b)*q-fw[2]*.3,z,c)}}
 for(const g of rings)for(let i=0;i<34;i++){const a=i/34*TAU,q=.25+g.t*1.7,c=Math.cos(a)*q,v=Math.sin(a)*q;pt(g.x+rt[0]*c+up[0]*v,g.y+rt[1]*c+up[1]*v,g.z+rt[2]*c+up[2]*v,.10*(1-g.t),[1,.85,.5])}
 for(const w of shots){const l=Math.hypot(w.vx,w.vz),a=w.vx/l,b=w.vz/l;if(w.k==='orb'){const c=w.own?[[1,1,.8],[1,.6,.2],[.85,.15,.05]]:[[1,1,1],[.45,.85,1],[.40,.30,.95]],j=1+.12*Math.sin(time*30);pt(w.x,w.y,w.z,.13,c[0]);pt(w.x,w.y,w.z,.25*j,c[1]);pt(w.x,w.y,w.z,.37*j,c[2]);for(let i=0;i<6;i++){const t=time*7+i*1.05;pt(w.x+Math.sin(t)*.34,w.y+Math.cos(t*1.3)*.3,w.z+Math.cos(t)*.34,.05,c[1])}}
  else if(w.k==='wave'){for(let i=-13;i<=13;i++){const t=i/13,q=Math.cos(t*1.35);for(let h=0;h<3;h++)pt(w.x-b*t*1.45+a*q*.7,.35+h*.33+rnd(.05),w.z+a*t*1.45+b*q*.7,.12*q+.03,[[1,.85,.5],[1,.32,.08],[.75,.06,.04]][h])}}
  else for(let i=0;i<22;i++){const q=i*.075,hd=i<11;pt(w.x-a*q,w.y,w.z-b*q,hd?(i<2?.05:.03):.045*(1-(i-11)/11),i<2?[1,1,.95]:hd?[.80,.62,.36]:[.75*(1-(i-11)/14),.85*(1-(i-11)/14),.95*(1-(i-11)/14)])}}
 for(const p of parts){if(n>=PM)break;const k=Math.min(1,p.l*3);pBuf.set([p.x,p.y,p.z,p.s*(.4+.6*k),p.c[0],p.c[1],p.c[2],1],n++*8)}
 if(n){u=use(pPt);gl.uniform1f(u.uPx,H*f/2);gl.bindVertexArray(vP.v);gl.bindBuffer(gl.ARRAY_BUFFER,vP.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,pBuf,0,n*8);gl.drawArrays(gl.POINTS,0,n)}
 if(sw){const F=[Math.sin(sw.yaw),Math.cos(sw.yaw)],R=[-F[1],F[0]];let j=0;for(let i=0;i<=SN;i++){const t=i/SN;for(let q=0;q<2;q++){const r=(q?2.15:.95)*HS;let x,y,z;if(sw.big){const a=mix(1.9,-.45,t);x=P.x+F[0]*(.25+Math.cos(a)*r)+R[0]*.03;z=P.z+F[1]*(.25+Math.cos(a)*r)+R[1]*.03;y=1.15+Math.sin(a)*r}else{const a=(sw.rev?-1:1)*mix(1.75,-1.9,t),c=Math.cos(a)*r,s=Math.sin(a)*r;x=P.x+F[0]*c+R[0]*s;z=P.z+F[1]*c+R[1]*s;y=1.36+s*.16}sBuf.set([x,Math.max(y,.05),z,t,q],j);j+=5}}
  u=use(pSw);gl.uniform1f(u.uG,sw.t);gl.uniform3f(u.uCo,1,.26,.08);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.bindVertexArray(vSw.v);gl.bindBuffer(gl.ARRAY_BUFFER,vSw.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,sBuf);gl.drawArrays(gl.TRIANGLE_STRIP,0,(SN+1)*2);gl.depthMask(true)}
 $('hpf').style.width=P.hp/P.mx*100+'%';$('rgf').style.width=P.rg+'%';$('rg').dataset.on=P.rg>=100?1:0;$('rg').style.setProperty('--k',P.rg/100);const BB=boss&&!boss.gone&&boss.st!=='die';$('bb').className=BB?'on':'';if(BB)$('bbf').style.width=Math.max(0,boss.hp/boss.mhp*100)+'%';$('fl').style.opacity=flash*.38;lens.style.opacity=Math.max(0,Math.min(1,lensT*1.6))*.85;const D=$('dsh');if(D.dataset.c!=P.ch+'/'+P.mch){D.dataset.c=P.ch+'/'+P.mch;$('pips').innerHTML='<i></i>'.repeat(P.mch);[...$('pips').children].forEach((e,i)=>e.className=i<P.ch?'on':'')}D.style.setProperty('--k',P.ch<P.mch?Math.min(1,P.cr/1.35):1)}
function resize(){const w=innerWidth||320,h=innerHeight||480;if(w>h){H=Math.round(440*gfx);W=Math.round(H*w/h);fov=.86;dist=5.4}else{W=Math.round(340*gfx);H=Math.round(W*h/w);fov=1.12;dist=6.0}cv.width=W;cv.height=H;const L=$('lens');L.width=W>>1;L.height=H>>1}
addEventListener('resize',resize);resize();

/* ---------- controls ---------- */
let sid=null,cid=null,bx=0,by=0,lx=0;const st=$('stick'),nub=$('nub');
const stickAt=(x,y)=>{let dx=x-bx,dy=y-by,l=Math.hypot(dx,dy),m=46;if(l>m){dx*=m/l;dy*=m/l}nub.style.transform=`translate(${dx}px,${dy}px)`;inp.x=dx/m;inp.y=-dy/m};
const home=()=>{st.style.left='';st.style.top='';nub.style.transform='';inp.x=inp.y=0;inp.touch=0};
cv.addEventListener('pointerdown',e=>{if(mode==='menu')return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}
 if(e.pointerType==='mouse'){if(e.button===0)attack();else if(e.button===2)parry();cid=e.pointerId;lx=e.clientX;return}
 if(e.clientX<innerWidth*.5&&sid===null){sid=e.pointerId;bx=e.clientX;by=e.clientY;st.style.left=bx+'px';st.style.top=by+'px';inp.touch=1;stickAt(bx,by)}else if(cid===null){cid=e.pointerId;lx=e.clientX}});
cv.addEventListener('pointermove',e=>{if(e.pointerId===sid)stickAt(e.clientX,e.clientY);else if(e.pointerId===cid){cam.yaw-=(e.clientX-lx)*.0075;lx=e.clientX;cam.free=1.6}});
const end=e=>{if(e.pointerId===sid){sid=null;home()}if(e.pointerId===cid)cid=null};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
for(const[i,f]of[['dsh',dash],['par',parry],['rg',leap]])$(i).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()});
$('atk').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();$('atk').className='on';attack()});for(const n of['pointerup','pointercancel','pointerleave'])$('atk').addEventListener(n,()=>$('atk').className='');
addEventListener('keydown',e=>{inp.keys[e.code]=1;if((e.code==='ShiftLeft'||e.code==='KeyK')&&!e.repeat)dash();if(e.code==='KeyL'&&!e.repeat)parry();if((e.code==='KeyI'||e.code==='KeyF')&&!e.repeat)leap();if((e.code==='Space'||e.code==='KeyJ')&&!e.repeat){if(mode==='play'){e.preventDefault();attack()}}});addEventListener('keyup',e=>{inp.keys[e.code]=0});addEventListener('blur',()=>{inp.keys={}});
for(const n of['touchmove','gesturestart','dblclick','contextmenu'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
function start(){audio();P=newP();E=[];parts=[];shots=[];burn=[];gibs=[];ghosts=[];pools=[];glints.length=rings.length=0;queue=[];boss=null;cmb=cmbBest=tot=perkAt=0;perkN={};slow=0;sk={x:0,z:0,t:1,r:2.8};bMap.fill(0);bLo=0;bHi=BN;lx2.clearRect(0,0,lens.width,lens.height);sw=null;kills=0;wave=0;nextWave=.7;mode='play';cam.yaw=0;cam.x=P.x;cam.z=P.z;$('kl').textContent=0;$('cmb').className='';$('perk').className='off';$('menu').className='off';document.body.className='play'}
$('go').addEventListener('click',start);
// sound sleeps with the app and wakes with it
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});addEventListener('pointerdown',()=>{if(ac&&ac.state!=='running'&&!document.hidden)ac.resume()},true);
// pixel icons
{const c=$('ic').getContext('2d'),p=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};c.translate(11.5,11.5);c.rotate(Math.PI/4);p(-3,-13,5,17,'#2a2529');for(let i=0;i<8;i++)p(2,-12+i*2,1+(i&1),2,i%3?'#cfc9c4':'#a01218');p(-1,-12,1,14,'#ff4a1c');p(-5,3,9,2,'#d8c9a3');p(-1,5,2,6,'#8a6f4a');p(-2,11,4,2,'#d8c9a3')}
{const c=$('id').getContext('2d');for(const[o,k]of[[1,'#7a0d10'],[6,'#c9201a'],[11,'#f2e6d8']])for(let i=0;i<7;i++){c.fillStyle=k;c.fillRect(o+(i<4?i:6-i),2+i*2,3,2)}}
{const c=$('ip').getContext('2d');c.fillStyle='#d8c9a3';for(let y=0;y<15;y++){const w=y<8?6:Math.max(0,6-(y-7)*.85|0);c.fillStyle='#b9a98a';c.fillRect(9-w-1,1+y,w*2+2,1);c.fillStyle='#3a3036';if(y>0&&y<13)c.fillRect(9-w,1+y,w*2,1);}c.fillStyle='#ffd27a';for(let i=0;i<7;i++){c.fillRect(4+i,9-i,3,1);}c.fillStyle='#fff3d0';for(const[x,y]of[[12,2],[14,4],[11,5],[15,1]])c.fillRect(x,y,1,1)}
{const c=$('ir').getContext('2d');const M=['..#.....#..','.##.....##.','.##.###.##.','.#########.','..#######..','..#oo#oo#..','..#oo#oo#..','..###.###..','...#####...','...#.#.#...'];M.forEach((l,y)=>[...l].forEach((k,x)=>{if(k==='.')return;c.fillStyle=k==='o'?'#ff4a1c':'#f0e2c8';c.fillRect(x,y,1,1)}))}
let last=0,fA=0,fN=0,fW=0;function loop(t){const raw=t-last;if(raw>0&&raw<120){fA+=raw;fN++;if(fN>=70){const m=fA/fN;fA=fN=0;fW=m>20.5?fW+1:0;if(fW>=2&&gfx>.66){gfx-=.13;fW=0;resize()}}}const dt=Math.min(.05,(t-last)/1000||.016);last=t;update(dt);draw();requestAnimationFrame(loop)}
const palTex=a=>{const t=gl.createTexture(),d=new Uint8Array(1024);a.forEach((c,i)=>d.set(c,i*4));gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,256,1,0,gl.RGBA,gl.UNSIGNED_BYTE,d);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);return t};
/* ---------- art: every file is downloaded once and kept on the phone ---------- */
const KEEP='living-god',art=n=>new URL('art/'+n+'?h='+FILES['art/'+n],document.baseURI).href,wait=ms=>new Promise(f=>setTimeout(f,ms));
async function grab(name,on){const u=art(name);let c=null;try{c=await caches.open(KEEP)}catch(e){}
 const hit=c&&await c.match(u);if(hit){const b=await hit.arrayBuffer();on&&on(b.byteLength,1);return b}
 for(let k=0;;k++){let got=0;try{const r=await fetch(u);if(!r.ok)throw Error(r.status);let b;if(r.body&&r.body.getReader){const R=r.body.getReader(),L=[];for(;;){const{done,value}=await R.read();if(done)break;L.push(value);got+=value.length;on&&on(value.length,0)}b=await new Blob(L).arrayBuffer()}else{b=await r.arrayBuffer();got=b.byteLength;on&&on(got,0)}
   if(c)try{await c.put(u,new Response(b,{headers:{'Content-Type':'application/octet-stream'}}))}catch(e){}return b}
  catch(e){on&&on(-got,0);if(k>40)throw e;$('go').textContent='Жду интернет';await wait(Math.min(8000,700*(k+1)))}}}
// small raw-deflate reader for phones without DecompressionStream
function inflateJS(src,size){const out=new Uint8Array(size);let p=0,o=0,bb=0,bn=0;const bits=n=>{while(bn<n){bb|=src[p++]<<bn;bn+=8}const v=bb&((1<<n)-1);bb>>>=n;bn-=n;return v};
 const tree=L=>{const cnt=new Uint16Array(16),off=new Uint16Array(16),sym=new Uint16Array(L.length);for(const l of L)cnt[l]++;cnt[0]=0;for(let i=1;i<16;i++)off[i]=off[i-1]+cnt[i-1];L.forEach((l,i)=>{if(l)sym[off[l]++]=i});return{cnt,sym}};
 const dec=t=>{let c=0,f=0,x=0;for(let l=1;l<16;l++){c|=bits(1);const n=t.cnt[l];if(c-n<f)return t.sym[x+(c-f)];x+=n;f=(f+n)<<1;c<<=1}throw Error('deflate')};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],OR=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
 for(let last=0;!last;){last=bits(1);const ty=bits(2);if(ty===0){bb=bn=0;const n=src[p]|src[p+1]<<8;p+=4;out.set(src.subarray(p,p+n),o);p+=n;o+=n;continue}let a,b;if(ty===1){a=tree([...Array(144).fill(8),...Array(112).fill(9),...Array(24).fill(7),...Array(8).fill(8)]);b=tree(Array(30).fill(5))}else{const nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,C=Array(19).fill(0);for(let i=0;i<nc;i++)C[OR[i]]=bits(3);const t=tree(C),L=[];while(L.length<nl+nd){const y=dec(t);if(y<16)L.push(y);else{const v=y===16?L[L.length-1]:0;let n=y===16?3+bits(2):y===17?3+bits(3):11+bits(7);while(n--)L.push(v)}}a=tree(L.slice(0,nl));b=tree(L.slice(nl))}
  for(;;){const y=dec(a);if(y<256)out[o++]=y;else if(y===256)break;else{const n=LB[y-257]+bits(LX[y-257]),q=dec(b),d=DB[q]+bits(DX[q]);for(let i=0;i<n;i++,o++)out[o]=out[o-d]}}}return out}
async function unpack(buf,size){if(typeof DecompressionStream==='function'&&!window.NO_DS)try{const b=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();if(b.byteLength===size)return new Uint8Array(b)}catch(e){}return inflateJS(new Uint8Array(buf),size)}
async function loadArt(){const T=JSON.parse(new TextDecoder().decode(await grab('art.json'))),order=['h','b','a','g','m','r'],jobs=[];let sum=0,got=0,net=0,first=0;
 for(const k of order){const A=T[k];A.left=A.files.length;A.tex=[];A.files.forEach(([n,w,rows,bytes],i)=>{jobs.push({k,A,n,w,rows,bytes,i});sum+=bytes;if(k==='h'||k==='b')first+=bytes})}
 const show=()=>{if($('go').disabled)$('go').textContent='Загрузка '+Math.min(99,got/first*100|0)+'%';else if(net)window.dispatchEvent(new CustomEvent('art-progress',{detail:Math.min(99,got/sum*100|0)}))};let start;const ready=new Promise(f=>start=f);
 const run=async()=>{for(let j;j=jobs.shift();){const buf=await grab(j.n,(d,c)=>{got+=d;if(!c)net=1;show()}),data=await unpack(buf,j.w*j.rows*2);j.A.tex[j.i]=pageTex(data,j.w,j.rows);if(--j.A.left===0){const A=j.A;atl[j.k]={ppm:A.ppm,f:A.f,an:A.an,nd:A.nd,gb:A.gb,p:palTex(A.pal),t:A.tex};if(atl.h&&atl.b)start()}}};
 const all=Promise.all([run(),run(),run(),run()]);all.then(()=>{window.artReady=1;window.dispatchEvent(new Event('art-ready'))});await Promise.race([ready,all])}
loadArt().then(()=>{$('go').disabled=false;$('go').textContent='В бой';
 if(window.TEST)window.G={update,draw,start,attack,dash,parry,leap,placeE,perkMenu,get shots(){return shots},get wave(){return wave},set wave(v){wave=v},get queue(){return queue},set queue(v){queue=v},stun,inp,get gibs(){return gibs},get parts(){return parts},cam,get P(){return P},get E(){return E},adv:(n,d=1/60)=>{for(let i=0;i<n;i++)update(d)},resize,get mode(){return mode},lens,hit:(e,d,b)=>hurtE(e,d,b)};else requestAnimationFrame(loop)}).catch(e=>{$('sub').textContent='Не удалось загрузить графику. Обновите страницу.'});
}
