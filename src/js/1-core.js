'use strict';
const $=i=>document.getElementById(i),cv=$('c');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.TEST});
const TAU=Math.PI*2,cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,rnd=(a=1,b=0)=>b+Math.random()*(a-b);
const angd=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
let seed=7;const sr=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- shaders ---------- */
/* only the lights that move are counted for every point; the braziers and pits are baked into a small volume once */
const NL=3;
const LIB=`#version 300 es
precision highp float;precision highp sampler2DArray;
uniform vec3 uLP[${NL}];uniform vec4 uLC[${NL}];uniform vec3 uEye;uniform float uT,uSh;
uniform highp sampler3D uLV;uniform float uFl,uHs,uBw;const float uBi=0.;uniform float uCt;/* uBi: 0 the altar over the fire, 1 the dark forest */
/* E: how much light gathers here, D: where most of it comes from (shorter when it comes from all sides) */
void vol(vec3 p,out vec3 E,out vec3 D){vec3 c=vec3((p.xz+uHs)/(2.*uHs),clamp(p.y,.5,7.5)/16.);vec3 e=textureLod(uLV,c.xyz,0.).rgb;E=e*e*9.*uFl*exp(-max(p.y-7.5,0.)*.35);D=textureLod(uLV,c.xyz+vec3(0,0,.5),0.).rgb*2.-1.;}
float bay(vec2 f){if(uSh>.5)return .5;ivec2 p=ivec2(f)&3;int b[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(b[p.y*4+p.x])+.5)/16.;}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* soft noise: its dice are thrown once into a texture, so every pixel only looks them up */
uniform sampler2D uNz;float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uNz,(i+f+512.5)/1024.,0.).r;}
/* the day over the city. The sun stands still, so its shadows are drawn once into a map */
uniform highp sampler2DShadow uSS;uniform mat4 uSs;const vec3 SUN=vec3(-.4336,.6829,-.5879);
float sunlit(vec3 p,vec3 n){vec4 q=uSs*vec4(p+n*.10,1);q.xyz=q.xyz*.5+.5;if(any(lessThan(q.xy,vec2(.005)))||any(greaterThan(q.xy,vec2(.995))))return 1.;q.z-=.0016;return(texture(uSS,q.xyz)*2.+texture(uSS,q.xyz+vec3(.0009,.0003,0))+texture(uSS,q.xyz+vec3(-.0003,.0009,0))+texture(uSS,q.xyz+vec3(-.0009,-.0003,0))+texture(uSS,q.xyz+vec3(.0003,-.0009,0)))/6.;}
/* what the air is made of here: light from below, from above, the sun or the moon, the haze far away, the haze towards the light */uniform vec3 uAm[5];/* how much thicker the air is than over the city */uniform float uHz;
float gSh=0.;mediump vec3 day(vec3 p,vec3 n){mediump float nl=dot(n,SUN);mediump vec3 s=mix(uAm[0],uAm[1],.5+.5*n.y);gSh=0.;if(nl>0.){gSh=sunlit(p,n);s+=uAm[2]*nl*gSh;}return s;}
mediump vec3 lights(vec3 p,vec3 n,float wrap){if(uCt>.01){mediump vec3 s=day(p,n);for(int i=0;i<3;i++){vec3 d=uLP[i]-p;float l=length(d);if(l>=uLC[i].w)continue;mediump float a=1.-l/uLC[i].w;s+=uLC[i].rgb*a*a*(max(dot(n,d/l),0.)*(1.-wrap)+wrap)*.55;}return s;}
mediump vec3 s=mix(vec3(.108,.108,.122),vec3(.105,.128,.135),uBi)*(.65+.35*n.y);
 s+=mix(vec3(.37,.35,.39),vec3(.62,.76,.75),uBi)*.50*max(dot(n,normalize(vec3(-.35,.62,.70))),0.);
 s+=mix(vec3(.55,.13,.04),vec3(.05,.085,.085),uBi)*smoothstep(17.+9.*uBi,27.5+12.*uBi,length(p.xz))*(.30+.70*max(-n.y*.6+dot(n.xz,normalize(p.xz+.001))*.7,0.))*exp(-max(p.y,0.)*.16);
 {vec3 E,D;vol(p,E,D);s+=mix(E,vec3(dot(E,vec3(.40,.40,.20))),.42)*(max(dot(n,D),0.)*(1.-wrap)+wrap);}
 for(int i=0;i<${NL};i++){vec3 d=uLP[i]-p;float l=length(d);if(l>=uLC[i].w)continue;float a=1.-l/uLC[i].w;a*=a;s+=mix(uLC[i].rgb,vec3(dot(uLC[i].rgb,vec3(.40,.40,.20))),.42)*a*(max(dot(n,d/l),0.)*(1.-wrap)+wrap);}
 return s;}
float gore(sampler2D B,vec2 w,inout vec3 c,inout vec3 N,out float deep){deep=0.;vec2 bu=w/uBw+.5;float bl=texture(B,bu).r;if(bl<.07)return 0.;float n1=vn(w*4.7),n2=vn(w*15.+n1*3.),n3=vn(w*47.),t=bl+(n1-.5)*.16+(n2-.5)*.13+(n3-.5)*.07,wet=smoothstep(.10,.30,t);if(wet<=0.)return 0.;/* the stone drinks it: thin it only darkens the slab and every grain shows through, and it is brown where it has dried; only what stands in the hollows is wet and nearly black */deep=smoothstep(.44,.86,t+(dot(c,vec3(.4))<.05?.10:0.));float rim_=smoothstep(.34,.20,t)*wet;
 vec3 th=c*mix(vec3(.50,.075,.060),vec3(.30,.085,.062),rim_)+vec3(.0105,.0010,.0011)*(.6+.8*n2);c=mix(c,mix(th,vec3(.0170,.0009,.0014),deep),wet*.96);N=normalize(mix(N,vec3((n1-.5)*.05,1.,(n2-.5)*.05),deep*.92));return wet*mix(.22,1.,deep);}
mediump vec3 band(mediump vec3 s,float b,float k){mediump float m=max(s.r,max(s.g,s.b))+1e-4;float q=uSh>.5?m:(floor(m*k+b*.9+.05))/k;return s*(max(q,.045)/m);}
mediump vec3 fogc(mediump vec3 c,vec3 p){float d=distance(p,uEye);if(uCt>.01){mediump float f=1.-exp(-max(d-16.+uHz*14.,0.)*.0098*(1.+uHz*2.));vec3 v=(p-uEye)/max(d,.01);return mix(c,mix(uAm[3],uAm[4],pow(max(dot(v,SUN)*.5+.5,0.),3.)),clamp(f,0.,.86));}float f=1.-exp(-max(d-7.,0.)*(.024+.010*uBi));f=clamp(f,0.,.95);c=mix(c,mix(vec3(.036,.027,.030),vec3(.050,.072,.072),uBi),f);float m=exp(-max(p.y,0.)*1.25)*smoothstep(3.,15.,d);if(m<.02)return c;m*=(1.+.45*uBi)*(.10+.62*smoothstep(.28,.80,vn(p.xz*.22+vec2(uT*.10,uT*.04))*.65+vn(p.xz*.60-vec2(uT*.16,0.))*.35));return mix(c,mix(vec3(.098,.086,.086),vec3(.088,.118,.112),uBi),clamp(m,0.,.72));}
/* light keeps its true strength till the very end; only what is painted once into a picture is pressed at once */
mediump vec3 finl(mediump vec3 c,float b){c=c/(1.+max(max(c.r,max(c.g,c.b))-1.,0.)*.55);return pow(max(c,0.),vec3(.88));}
mediump vec3 fin(mediump vec3 c,float b){return pow(clamp(c,0.,12.),vec3(.88));}
`;
/* Every program is built for one place: the branches of the other are cut out before the chip ever sees them. twin() gives the same program for the city */
const HERE='uniform float uCt;',twin=p=>p.c||(p.c=p.s[1].includes('const float uCt=0.;')?prog(p.s[0],p.s[1].replace('const float uCt=0.;','const float uCt=1.;')):p);
function prog(vs,fs){fs=fs.replace(HERE,'const float uCt=0.;');const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o);gl.deleteShader(o)}
 ['a0','a1','a2','a3','a4','a5'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){
  const logs=gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s));
  throw Error([...logs,gl.getProgramInfoLog(p)].filter(Boolean).join('\n')||'WebGL link failed');
 }
 const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}if(u.uNz){gl.useProgram(p);gl.uniform1i(u.uNz,5)}if(u.uLV){gl.useProgram(p);gl.uniform1i(u.uLV,6)}if(u.uSS){gl.useProgram(p);gl.uniform1i(u.uSS,10)}return{p,u,s:[vs,fs]}}
const nzT=gl.createTexture();{gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,nzT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.R8,1024,1024);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);const f=gl.createFramebuffer(),v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,nzT,0);const p=prog(`#version 300 es
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(q,0,1);}`,`#version 300 es
precision highp float;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}out vec4 o;void main(){o=vec4(h2(floor(gl_FragCoord.xy)-512.));}`);gl.useProgram(p.p);gl.viewport(0,0,1024,1024);gl.disable(gl.DEPTH_TEST);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f)}
const VH='#version 300 es\nprecision highp float;uniform mat4 uVP;';
/* uMd: where the thing stands; the ground itself never moves, a felled tree does */const mkW=D=>prog(VH+`uniform mat4 uMd;in vec3 a0;in vec3 a1;in vec3 a2;out vec3 p;out vec3 n;out vec3 t;void main(){p=(uMd*vec4(a0,1)).xyz;n=mat3(uMd)*a1;t=a2;gl_Position=uVP*vec4(p,1);}`,
LIB+D+`in vec3 p;in vec3 n;in vec3 t;uniform sampler2DArray uTex,uNm;uniform sampler2D uFm;uniform vec3 uPl;uniform vec4 uSk;uniform float uGt;uniform vec4 uPit[4];uniform sampler2D uBl;out vec4 o;
/* stone, relief and the floor are ready pictures (see bake); only lava, glow, blood and signs are alive */
void main(){vec4 s=texture(uTex,t);s.rgb*=1.3333;float b=bay(gl_FragCoord.xy);
#ifndef SOLID
 if(s.a<.3)discard;
 vec3 ab=uPl-uEye;float k=clamp(dot(p-uEye,ab)/dot(ab,ab),0.,.93),qf=(.98-distance(p,uEye+ab*k))/.16;if(qf>0.&&p.y>.12&&h2(floor(gl_FragCoord.xy))<qf)discard;
#endif
 vec3 N=normalize(n),q=p,c=s.rgb,em=vec3(0);vec3 T=abs(N.y)>.6?vec3(1,0,0):normalize(cross(vec3(0,1,0),N));vec3 B=abs(N.y)>.6?vec3(0,0,1):cross(N,T);vec2 nm=(texture(uNm,t).xy-.5)*4.;N=normalize(N+T*nm.x+B*nm.y);float pit=0.;
 if(uBi>.5&&abs(t.z-13.)<.1){if(max(abs(q.x),abs(q.z))<34.6){vec4 fm=texture(uFm,q.xz/70.+.5);c*=fm.r*1.25;c=mix(c,c*vec3(.62,1.02,.60),fm.g);em=vec3(.10,.42,.27)*fm.b*(.55+.45*sin(uT*1.1+q.x*1.7+q.z*2.3));
  if(fm.a>.01)for(int i=0;i<4;i++){float d=distance(q.xz,uPit[i].xy);if(d>uPit[i].z+1.9)continue;d+=(vn(q.xz*2.3+float(i)*9.)-.5)*.75;float R=uPit[i].z;if(d<R){float l=vn(q.xz*1.3+uT*.06)*.6+vn(q.xz*3.6-uT*.10)*.4,v=abs(l-.5),k=smoothstep(R,R-.5,d);c*=1.-k;N=normalize(mix(N,vec3(l-.5,1.6,.5-l),k));em=mix(vec3(.0),vec3(.012,.034,.026)+vec3(.05,.15,.095)*smoothstep(.05,.0,v)+vec3(.20,.55,.34)*smoothstep(.80,.84,vn(q.xz*5.+uT*.12))*.5,k);pit=1.;}else c*=1.-.72*smoothstep(R+1.5,R,d);}}else c*=.62;}
 else if(t.z<.5){vec4 fm=texture(uFm,q.xz/55.+.5);float r=length(q.xz);c*=fm.r*1.25;em=vec3(.80,.055,.022)*(.31+.21*sin(uT*1.3-r*1.1))*fm.g+vec3(1.,.33,.06)*(.55+.45*sin(uT*.9+r))*fm.b;
  if(uSk.z<.999&&distance(q.xz,uSk.xy)<uSk.w*1.5+.6){float d=distance(q.xz,uSk.xy),rr=uSk.z*uSk.w*1.45,an=atan(q.z-uSk.y,q.x-uSk.x);float w=(1.-uSk.z)*step(uSk.z,.999);em+=vec3(1.,.12,.05)*w*.8*smoothstep(.45,0.,abs(d-rr));float v_=abs(vn(q.xz*1.7+vn(q.xz*7.)*.22)-.5),g_=max(fwidth(v_),.003);float ck=smoothstep(.012+g_,.003,v_)*smoothstep(uSk.w,uSk.w*.25,d)*step(d,rr);/* the slabs split in hairlines */em+=vec3(1.,.16,.04)*w*w*.7*ck;c*=1.-.80*min(1.,w*1.6)*ck;}
  if(fm.a>.01)for(int i=0;i<4;i++){float d=distance(q.xz,uPit[i].xy);if(d>uPit[i].z+1.9)continue;d+=(vn(q.xz*2.3+float(i)*9.)-.5)*.55;float R=uPit[i].z;if(d<R){vec2 f=q.xz+normalize(uPit[i].xy-uEye.xz+.01)*.0;float l=vn(f*1.1+uT*.10)*.6+vn(f*3.-uT*.16)*.4,v=abs(l-.5);c=vec3(0);em=mix(vec3(1.,.46,.09),vec3(.24,.035,.02),smoothstep(.02,.13,v));em=mix(em,vec3(1.,.86,.42),step(v,.014));if(uSh<.5)em=floor(em*10.+b)/10.;float dp=smoothstep(R,R-.30,d);em*=dp;pit=1.;}else{float g=smoothstep(R+1.5,R,d);em+=vec3(.95,.24,.05)*g*g*.42;c*=1.-.6*smoothstep(R+.5,R,d);}}
  }
 else c*=.72+.45*vn(vec2(q.x+q.z,q.y)*.9);
 float wet=0.,deep=0.;if(p.y<.02&&p.y>-1.&&pit<.5){wet=gore(uBl,q.xz,c,N,deep);em*=1.-wet*.75;}
#ifndef SOLID
 if(abs(t.z-3.)<.1){vec2 e=t.xy*2.-1.;float rr=length(e*vec2(1.,.8)),an=rr*3.2-uT*.7;if(rr>1.02)discard;vec2 z=mat2(cos(an),-sin(an),sin(an),cos(an))*e;float sw=vn(z*2.6+9.)*.6+vn(z*6.+uT*.2)*.4;if(uSh<.5)sw=floor(sw*7.+b*.8)/7.;c=vec3(0);em=mix(vec3(.050,.070,.075),vec3(.66,.74,.70),smoothstep(.35,.85,sw))*(.20+.85*sw)*smoothstep(1.06,.55,rr)*1.1*uGt;}
#endif
 if(abs(t.z-6.)<.1&&s.r>.55)em=s.rgb*.75;if(abs(t.z-8.)<.1&&s.r>.45)em=s.rgb*(1.05+.35*sin(uT*1.7+q.y*.6))*(1.+2.4*uBi);if((abs(t.z-12.)<.1||abs(t.z-16.)<.1)&&s.r>.55)em=s.rgb*(.65+.45*sin(uT*1.5-q.y*1.3));if(abs(t.z-22.)<.1&&s.r>.42)em=s.rgb*.42;if(t.z>16.5&&t.z<18.5&&s.g>.55)em=s.rgb*(.80+.35*sin(uT*1.7-t.y*3.));
 if(abs(t.z-9.)<.1){vec2 f=uSh>.5?p.xz:floor(p.xz*4.)/4.;float n1=vn(f*.33+uT*.05),n2=vn(f*.9-uT*.08+n1*2.),l=n1*.6+n2*.4;float v=abs(l-.5);c=vec3(0);em=mix(vec3(1.,.42,.08),vec3(.20,.030,.018),smoothstep(.02,.11,v));em=mix(em,vec3(1.,.80,.35),step(v,.012));if(uSh<.5)em=floor(em*10.+b)/10.;if(uBi>.5)em=mix(vec3(.75,.07,.02),vec3(1.5,.55,.14),smoothstep(.35,.65,vn(p.xy*1.6+uT*.25)))*(1.05+.25*sin(uT*1.3));}
 vec3 L=band(lights(q,N,.10),b,11.);/* the Heart lights its own face */if(uBi>.5&&p.z>26.){vec3 hd=vec3(0.,9.6,33.2)-p;float hl=length(hd);if(hl<17.){float ha=1.-hl/17.;L+=vec3(1.7,.42,.16)*ha*ha*(.35+.65*max(dot(N,hd/hl),0.))*(.9+.2*sin(uT*1.3));}}if(wet>.3){vec3 V=normalize(uEye-p),E,D;vol(p,E,D);float gs=.25+.75*deep,f=pow(1.-max(dot(N,V),0.),4.);em+=E*pow(max(dot(N,normalize(normalize(D+vec3(0,.001,0))+V)),0.),40.)*.50*gs*wet+vec3(.34,.27,.29)*pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),46.)*.62*gs*wet+vec3(.10,.085,.10)*f*deep*wet;}
 c=c*L*1.95+em;o=vec4(fin(fogc(c,p),b),1);}`);
const pWorld=mkW(''),pWorldS=mkW('#define SOLID\n');const ONE4=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);for(const p of[pWorld,pWorldS]){gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.uMd,false,ONE4)}
const pSky=prog(`#version 300 es
in vec2 a0;out vec2 v;void main(){v=a0;gl_Position=vec4(a0,.9999,1);}`,LIB+`in vec2 v;uniform vec3 uR,uU,uF;uniform vec2 uK;out vec4 o;
void main(){float b=bay(gl_FragCoord.xy);vec3 d=normalize(uF+uR*v.x*uK.x+uU*v.y*uK.y);float e=d.y;float a=atan(d.x,d.z);
 vec3 c=vec3(0.);if(uCt<.01){c=mix(vec3(.170,.056,.044),vec3(.014,.012,.018),smoothstep(-.02,.50,e));
 vec2 cp=d.xz/(e+.18);float n=vn(cp*1.3+uT*.012)*.55+vn(cp*2.9-uT*.02)*.3+vn(cp*6.)*.15;
 vec3 md=normalize(vec3(.40,.47,.80));float m=distance(d,md);float ang=atan(d.y-md.y,d.x-md.x);
 c+=vec3(.95,.22,.07)*pow(max(1.-m*.80,0.),4.)*.85;c+=vec3(1.,.45,.16)*smoothstep(.40,.17,m)*(.35+.65*vn(vec2(ang*5.,m*9.-uT*.25)))*.75;c=mix(c,vec3(.95,.60,.30),step(m,.184));c=mix(c,vec3(.015,.008,.014),step(m,.166));
 float cl=smoothstep(.46,.72,n);c=mix(c,mix(vec3(.030,.022,.026),vec3(.42,.105,.060),pow(max(1.-m*.8,0.),2.)),cl*.82);
 float st=step(.9975,h2(floor(d.xy*260.+d.zz*91.)))*step(.3,e)*(1.-cl);c+=st*.35;
 float mt=.05+.13*vn(vec2(a*2.2+9.,1.))+.05*vn(vec2(a*9.,4.));if(e<mt)c=mix(vec3(.022,.014,.017),c,.12);
 if(uBi>.5){c=mix(vec3(.078,.108,.108),vec3(.016,.022,.028),smoothstep(-.02,.50,e));c+=vec3(.42,.52,.50)*pow(max(1.-m*.85,0.),5.)*.8;c=mix(c,vec3(.78,.84,.78)*(.72+.45*vn(d.xy*26.)),step(m,.150));c=mix(c,vec3(.020,.026,.030)+vec3(.20,.25,.245)*pow(max(1.-m*.9,0.),3.),cl*.86);float w=a*3.2,t2=.10+.13*vn(vec2(w+3.,1.))+.16*pow(vn(vec2(a*21.,4.)),2.)+.10*pow(vn(vec2(a*63.,7.)),3.);if(e<t2)c=mix(vec3(.016,.022,.024),c,.10);}
 }
 o=vec4(fin(c,b),1);}`);
const LIT=`
uniform highp sampler2DShadow uSM;uniform mat4 uLM;uniform float uKey;uniform vec3 uR3,uU3,uBk;flat in vec4 gFl,gTi;flat in float gDis;uniform float uNr;
mediump vec3 env(mediump vec3 r,mediump vec3 warm){mediump vec3 sky=mix(vec3(.32,.31,.33)+warm*.26,vec3(.10,.10,.13),smoothstep(-.02,.50,r.y));mediump vec3 fl=mix(mix(vec3(.17,.09,.075),vec3(.075,.095,.09),uBi)+warm*.10,vec3(.030,.022,.030),smoothstep(0.,.65,-r.y));mediump float x2=r.x*r.x/(r.x*r.x+r.z*r.z+1e-3),v=1.-2.4*x2*(1.-x2)*(r.x*r.z>0.?1.:.35);return mix(fl,sky*v,smoothstep(-.05,.05,r.y));}
/* what is drawn on the god himself. s: place in the resting body, metres */
float seg(vec2 p,vec2 a,vec2 b){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.));}
vec3 godSkin(vec3 s,inout vec3 col,inout vec3 N){vec3 em=vec3(0);float pu=gTi.w;/* his flesh is dark with what he has drunk */col*=vec3(.80,.655,.62);
 {vec2 g=vec2(s.x,s.y);vec3 h=s-vec3(-.004,1.352,.112);float d=length(h*vec3(1.,.80,1.));vec2 w=g+.018*vec2(vn(g*21.),vn(g*21.+7.));vec2 hv=g-vec2(-.004,clamp(g.y,1.300,1.405));float ha=atan(hv.x,hv.y+(g.y-1.352)*.6)+.55*(vn(g*17.+2.)-.5)+.22*(vn(g*46.)-.5),a=min(abs(vn(vec2(ha*2.3+20.,d*3.2))-.5),abs(vn(vec2(ha*4.6+60.,d*7.))-.5)+.05*smoothstep(.05,.22,d)+.012),b=abs(vn(w*9.+40.)-.5);
   float R=.20+.14*vn(g*7.),fr=step(0.,s.z)*smoothstep(R,R*.30,d);float ln=smoothstep(.026,.006,a)*fr,wd=smoothstep(.085,.0,a)*fr;
   /* the wound where the heart burns */
   float slit=seg(g,vec2(-.004,1.300),vec2(-.004,1.405)),sw=.0085*(1.-smoothstep(.0,.056,abs(g.y-1.352)))+.0012*vn(g*90.);if(s.z>.03){em+=vec3(1.,.42,.10)*smoothstep(sw,sw*.25,slit)*(.8+1.1*pu)+vec3(1.,.09,.02)*smoothstep(sw+.030,sw,slit)*.28*pu;}
   col*=1.-.72*wd;em+=vec3(1.,.10,.022)*ln*(.35+1.15*pu)*smoothstep(R,.02,d);
   /* veins under the skin everywhere else */
   float ve=smoothstep(.030,.004,b)*smoothstep(.42,.60,vn(g*4.+s.z*5.+9.));col=mix(col,col*vec3(.42,.34,.40),ve*.75);}
 /* old wounds, healed by themselves: claws, blades, one arrow. The skin over them is thin, pale and drawn together; they lie on him everywhere */
 {const vec4 SC_[33]=vec4[33](vec4(-0.190,1.432,-0.078,1.288),vec4(-0.166,1.447,-0.058,1.330),vec4(-0.208,1.398,-0.118,1.262),vec4(-0.137,1.452,-0.084,1.392),vec4(0.196,1.402,0.048,1.312),vec4(0.150,1.452,0.118,1.395),vec4(-0.112,1.172,0.040,1.132),vec4(0.092,1.108,0.050,1.018),vec4(-0.074,1.064,-0.066,1.056),vec4(0.158,1.226,0.092,1.176),vec4(0.163,1.194,0.100,1.150),vec4(-0.350,1.372,-0.392,1.262),vec4(-0.377,1.362,-0.420,1.282),vec4(-0.318,1.336,-0.342,1.262),vec4(0.372,1.302,0.416,1.214),vec4(0.338,1.350,0.330,1.282),vec4(0.176,1.424,0.052,1.150),vec4(0.146,1.434,0.034,1.200),vec4(0.206,1.380,0.092,1.128),vec4(0.224,1.310,0.150,1.160),vec4(-0.190,1.372,-0.040,1.268),vec4(-0.168,1.282,-0.036,1.212),vec4(-0.150,1.156,-0.042,1.232),vec4(-0.106,1.078,-0.052,1.140),vec4(-0.345,1.352,-0.400,1.300),vec4(0.350,1.345,0.402,1.262),vec4(-0.196,0.806,-0.112,0.676),vec4(-0.206,0.760,-0.136,0.644),vec4(-0.164,0.822,-0.098,0.742),vec4(0.092,0.748,0.196,0.664),vec4(0.116,0.612,0.168,0.584),vec4(0.148,0.424,0.202,0.330),vec4(-0.142,0.446,-0.176,0.352));const float SW_[33]=float[33](0.0052,0.0036,0.0044,0.0026,0.0048,0.0028,0.0056,0.0036,0.0090,0.0032,0.0026,0.0044,0.0030,0.0028,0.0042,0.0032,0.0056,0.0040,0.0046,0.0028,0.0046,0.0034,0.0038,0.0028,0.0036,0.0038,0.0050,0.0034,0.0026,0.0048,0.0030,0.0038,0.0032);
 int a_=s.y<.96?26:s.z>-.015?0:16,b_=s.y<.96?33:s.z>-.015?16:26;float n1=vn(s.xy*31.+s.z*9.),n2=vn(s.yx*37.+4.),n3=vn(s.xy*150.),h=0.,rd=0.;vec2 wq=s.xy+vec2(n1-.5,n2-.5)*.017+vec2(n3-.5)*.0028;
 for(int i=a_;i<b_;i++){vec4 g=SC_[i];if(abs(s.y-.5*(g.y+g.w))>.5*abs(g.y-g.w)+.03)continue;vec2 d=g.zw-g.xy,q=wq-g.xy;float t=clamp(dot(q,d)/dot(d,d),0.,1.),w=SW_[i]*(.45+.75*sin(3.1416*clamp(t*.9+.06,0.,1.)))*(.55+.95*n1),l=length(q-d*t);
  /* a drawn seam: a ridge, a valley down its middle in the wide ones */float r=smoothstep(w,w*.30,l);h=max(h,r*(.75+.5*n3)-.35*smoothstep(w*.34,0.,l)*step(.0043,SW_[i]));rd=max(rd,smoothstep(w*3.2,w*.8,l));}
 /* far away they melt into the skin instead of glittering */float pw=max(length(dFdx(s)),1e-4),fa_=clamp(.0052/pw,.0,1.);fa_*=fa_;h*=fa_;rd*=.35+.65*fa_;float lu=dot(col,vec3(.35,.45,.20));col=mix(col,vec3(.98,.60,.56)*lu,rd*.62*(.55+.9*n2));col=mix(col,vec3(2.05,1.62,1.50)*lu*(.80+.40*n3),clamp(h,0.,1.)*.80);col*=1.+.55*min(h,0.);
 N=normalize(N-(uR3*clamp(dFdx(h),-.7,.7)+uU3*clamp(dFdy(h),-.7,.7))*.0024/pw);}
 {vec2 u=vec2(s.x+s.z,s.y);float e=.0016,h0=vn(u*170.)+.7*vn(u*63.);N=normalize(N+(uR3*(vn((u+vec2(e,0.))*170.)+.7*vn((u+vec2(e,0.))*63.)-h0)+uU3*(vn((u+vec2(0.,e))*170.)+.7*vn((u+vec2(0.,e))*63.)-h0))*.55);col*=.86+.20*h0*.6;}
 if(s.z<0.&&s.y>.92&&s.y<1.52){float wv=.010*(vn(vec2(s.y*16.,4.))-.5),x=abs(s.x-wv),e1=smoothstep(.92,1.02,s.y)*smoothstep(1.52,1.44,s.y);float w=(.010+.016*vn(vec2(s.y*24.,1.)))*e1;em+=vec3(1.,.40,.09)*smoothstep(w,w*.2,x)*(.45+1.2*pu)+vec3(1.,.08,.018)*smoothstep(w+.045,w,x)*(.10+.40*pu);float rb=abs(vn(vec2(s.x*9.+3.,s.y*17.+abs(s.x)*16.))-.5),fr2=smoothstep(.17,.02,x)*e1;em+=vec3(1.,.10,.022)*smoothstep(.030,.005,rb)*fr2*(.25+1.0*pu);col*=1.-.6*smoothstep(.08,.0,rb)*fr2;}
 {float nk=smoothstep(1.44,1.56,s.y);col*=1.-.30*nk;float c=abs(vn(vec2(atan(s.x,s.z)*5.,s.y*26.))-.5);em+=vec3(1.,.13,.02)*smoothstep(.07,.0,c)*nk*(.10+.30*pu);}
 return em;}
/* the white mask: marble, two slits of fire, and blood that never dries */
vec3 wp;uniform float uMb;uniform vec2 uDv;/* the blade that drinks: how high the blood stands in it, how it burns */
float hf(vec3 k){float ax=abs(k.x),h=.00042*vn(k.xy*310.+k.z*170.)+.00055*vn(k.xy*120.+k.z*60.);if(k.z<.0)return h;
 /* fibres of muscle run from the cheekbone to the jaw */
 vec2 f=vec2(ax*.86+k.y*.50,-ax*.50+k.y*.86);float ck=smoothstep(.010,-.018,k.y)*smoothstep(-.092,-.060,k.y)*smoothstep(.026,.042,ax);h+=.0011*(vn(vec2(f.x*230.,f.y*26.))-.5)*ck;
 /* furrows of the brow, meeting over the slits */
 float br=smoothstep(.020,.034,k.y)*smoothstep(.092,.056,k.y),fl=k.y-.30*ax-.006*vn(vec2(ax*60.,k.y*20.));h-=.00055*smoothstep(.30,.0,abs(fract(fl*62.)-.5))*br*smoothstep(.040,.016,ax);
 h-=.0016*smoothstep(.0022,.0,abs(ax-.0055-.10*(k.y-.020)))*smoothstep(.012,.020,k.y)*smoothstep(.046,.034,k.y);
 /* rays at the outer corner of the eye, folds round the maw */
 float my=-.0610+8.*k.x*k.x,mr=length(vec2(k.x/.0348,(k.y-my)/.0160));h-=.0004*smoothstep(.36,.0,abs(fract(mr*2.4+.3*vn(k.xy*70.))-.5))*smoothstep(1.05,1.15,mr)*smoothstep(2.3,1.4,mr);
 /* three old cuts of the rite on each cheekbone */
 for(int i=0;i<2;i++){float q=float(i),y=-.0225-.0060*q+.42*(ax-.050)+7.*(ax-.050)*(ax-.050);h+=(.0004*smoothstep(.0026,.0012,abs(k.y-y))-.0007*smoothstep(.0009,.0,abs(k.y-y)))*smoothstep(.040+.002*q,.045+.002*q,ax)*smoothstep(.071-.003*q,.064-.003*q,ax);}
 return h;}
vec3 godSkull(vec3 s,inout vec3 col,inout vec3 N){vec3 k=(s-vec3(0.,1.6630,.0460))/1.16;float pu=gTi.w,ax=abs(k.x),sx=sign(k.x);vec3 em=vec3(0);
 {vec3 kx=dFdx(k),ky=dFdy(k);float fw=length(kx)+length(ky),fa=smoothstep(.0045,.0010,fw),h=.0004,hx=0.,hy=0.;if(fa>0.){h=hf(k);hx=hf(k+kx)-h;hy=hf(k+ky)-h;}vec3 a=dFdx(wp),b=dFdy(wp),r1=cross(b,N),r2=cross(N,a);float D=dot(a,r1);vec3 g=sign(D)*(hx*r1+hy*r2)*1.15;N=normalize(abs(D)*N-g*fa);col*=mix(1.,clamp(1.+(h-.0004)*260.,.50,1.30),fa);
  /* smoke in the sockets, hollows under the cheekbones, light on the bone */
  if(k.z>0.){float so=smoothstep(2.1,.9,length(vec2(ax-.0325,k.y-.006)/vec2(.0180,.0125)));col*=1.-.78*so;float ho=smoothstep(1.,.2,length(vec2(ax-.047,k.y+.045-.25*(ax-.047))/vec2(.016,.030)));col*=1.-.50*ho;float bo=smoothstep(1.,.1,length(vec2(ax-.052,k.y+.0105-.42*(ax-.052))/vec2(.020,.0085)));col*=1.+.45*bo;}}
 {vec2 u=vec2(s.x+s.z,s.y);float e=.0016,h0=vn(u*190.)+.7*vn(u*70.);N=normalize(N+(uR3*(vn((u+vec2(e,0.))*190.)+.7*vn((u+vec2(e,0.))*70.)-h0)+uU3*(vn((u+vec2(0.,e))*190.)+.7*vn((u+vec2(0.,e))*70.)-h0))*.24);col*=.86+.16*h0*.75;float ve=smoothstep(.034,.004,abs(vn(k.xy*13.+k.z*6.+30.)-.5))*smoothstep(.40,.62,vn(k.xy*7.+4.));col=mix(col,col*vec3(.50,.40,.46),ve*.8);}
 float mv=abs(vn(k.xy*vec2(22.,14.)+2.*vn(k.xy*30.))-.5);col=mix(col,col*vec3(.80,.80,.83),smoothstep(.05,.0,mv)*.25);
 if(k.z>.0){vec2 e=vec2(ax-.0325,k.y-.0050);vec2 t=vec2(e.x*.951+e.y*.309,-e.x*.309+e.y*.951);
  float d=length(t/vec2(.0245,.0080)),fl=vn(vec2(e.x*150.,e.y*90.-uT*4.));
  /* the sockets are empty and black; deep inside, two red pupils burn */
  col*=1.-.997*smoothstep(1.55,1.02,d);
  {vec2 z=(t-vec2(-.0012,.0002))/vec2(1.,1.);float r=length(z)/.0040,in_=smoothstep(1.30,.95,d);em+=(vec3(1.,.035,.012)*smoothstep(1.05,.70,r)*(1.05+.30*fl+.55*pu)+vec3(1.,.30,.16)*smoothstep(.55,.10,r)*(.75+.4*pu)+vec3(1.,.02,.006)*pow(max(0.,1.-r/3.4),2.2)*(.34+.30*pu))*in_;}
  /* blood from the eyes: no two runs alike */
  float b=0.,run=smoothstep(.80,1.,sin(k.y*70.+uT*2.2+ax*200.))*.5;for(int i=0;i<2;i++){float f=float(i),h=h2(vec2(f*7.3+sx*2.1,3.)),g=h2(vec2(f*3.7+sx*5.9,1.7));float x0=.0215+.0150*f+.0045*(g-.5)+.0030*(vn(vec2(k.y*46.+f*9.+sx*4.,2.))-.5)*2.*smoothstep(.0,-.05,k.y),l=-.030-.050*h*h-.012*g;float w=(.0006+.0021*g*g)*(.55+.9*vn(vec2(k.y*90.+f*5.,7.)))*smoothstep(l-.004,l+.022,k.y)+(.0009+.0011*g)*smoothstep(.0060,.0,abs(k.y-l-.004));float gap=step(.18,vn(vec2(k.y*60.+f*31.,sx)));b=max(b,smoothstep(w+.0006,w-.0003,abs(ax-x0))*step(k.y,.0010)*step(l-.004,k.y)*max(gap,step(k.y,l+.012)));}
  b=max(b,smoothstep(.62,.70,vn(k.xy*150.+sx*3.))*smoothstep(.016,.0,abs(k.y+.010))*smoothstep(.018,.004,abs(ax-.031))*.45);
  col=mix(col,vec3(.115,.0032,.005)*(1.+run),b);
  /* no nose: two slits, as if it had been cut away long ago */
  {vec2 z=vec2(ax-.0060,k.y+.0205);z=vec2(z.x*.94+z.y*.34,-z.x*.34+z.y*.94);col*=1.-.96*smoothstep(1.25,.75,length(z/vec2(.0025,.0072)));}
  /* the maw: a red furnace behind the teeth, and what is left of the last meal on the chin */
  float my=-.0610+8.*k.x*k.x;float mr=length(vec2(k.x/.0348,(k.y-my)/.0160));float in2=smoothstep(1.04,.90,mr)*step(k.z,.086);col=mix(col,vec3(.105,.014,.015),smoothstep(1.24,1.02,mr)*(1.-in2)*.80);col*=1.-.96*in2;em+=vec3(.75,.022,.008)*in2*(.10+.16*fl+.10*pu);col*=1.-.55*smoothstep(1.35,1.0,mr)*(1.-in2);
  float q3=0.;for(int i=0;i<5;i++){float f=float(i),x0=(f-2.)*.0120+.0050*(h2(vec2(f,2.))-.5)+.0016*sin(k.y*80.+f*3.),l=-.084-.034*h2(vec2(f*3.1,6.))*h2(vec2(f*1.7,4.));float w=(.0007+.0016*h2(vec2(f*2.3,9.)))*smoothstep(l-.003,l+.02,k.y)+.0011*smoothstep(.005,.0,abs(k.y-l-.002));q3=max(q3,smoothstep(w+.0006,w-.0004,abs(k.x-x0))*step(l-.004,k.y)*step(k.y,my-.017));}
  col=mix(col,vec3(.115,.0032,.005)*(1.+run),q3);
  if(uMb>0.){float n=vn(k.xy*vec2(95.,40.)+3.)*.6+vn(k.xy*vec2(260.,90.))*.4,z=length(vec2(k.x/.040,(k.y-my+(k.y<my?.022:0.)*step(k.y,my-.022))/(k.y<my?.034:.020)));float g=smoothstep(.25,.0,n-uMb*(1.45-.62*z));col=mix(col,vec3(.066,.0022,.0032)*(.6+.9*n),g*smoothstep(2.6,1.9,z)*.94);}
  /* one crack, from the left eye to the crown */
  float cx=k.x+.034+.006*(vn(vec2(k.y*70.,2.))-.5)*2.+(k.y-.02)*.28;float cr=smoothstep(.0011,.0004,abs(cx))*step(.020,k.y);col*=1.-.9*cr;em+=vec3(1.,.07,.015)*cr*(.10+.55*pu);}
 return em;}
float wdark(vec3 c){return max(c.r,max(c.g,c.b));}
uniform float uGp;
/* faces of mortals. md 0 a man, 1 an elf */
vec3 folk(vec3 k,inout vec3 col,float md){float ax=abs(k.x),y=k.y,sg=sign(k.x);if(k.z<.022)return vec3(0);vec3 em=vec3(0),c0=col;float g=vn(k.xy*vec2(420.,420.)),ex=ax-.0295,tl=mix(-.02,.20,md)*ex,wx=ex/mix(.0145,.0168,md),op=max(1.-wx*wx,0.),yc=.0040+tl,up=yc+mix(.0044,.0057,md)*pow(op,.75),lo=yc-mix(.0038,.0032,md)*pow(op,.85);
 /* the hollow round the eye, the fold of the lid */col*=1.-mix(.52,.42,md)*smoothstep(1.35,.35,length(vec2((ex)/.0215,(y-yc)/.0140)));col*=1.-.45*smoothstep(.0014,.0003,abs(y-up-.0036))*step(abs(wx),1.05);
 float in_=smoothstep(-.0004,.0006,min(up-y,y-lo))*step(abs(wx),1.);vec2 ir=vec2(ax-.0294,y-.0046);float r=length(ir);
 vec3 eye=mix(vec3(.205,.178,.165),vec3(.170,.172,.185),md)*(1.-.55*smoothstep(.0030,.0,up-y));eye=mix(eye,vec3(.16,.07,.06),.5*smoothstep(.6,1.,abs(wx)));vec3 irc=mix(mix(vec3(.080,.050,.028),vec3(.075,.105,.120),step(.5,fract(col.r*61.))),vec3(.30,.46,.56),md);
 eye=mix(eye,irc*(.7+.9*smoothstep(.0012,.0050,r)*vn(vec2(atan(ir.y,ir.x)*7.,r*500.))),smoothstep(.0062,.0055,r));eye*=1.-.75*smoothstep(.0008,.0,abs(r-.0059));eye=mix(eye,vec3(.004),smoothstep(.0027,.0021,r));col=mix(col,eye,in_);
 em+=in_*(vec3(.75)*smoothstep(.0013,.0005,length(vec2(k.x-.0278*sg-.0012,y-.0066)))+md*vec3(.20,.40,.52)*(smoothstep(.0062,.0040,r)*.34+.03));
 /* lashes above, a wet line below */col=mix(col,vec3(.016,.011,.010),.92*smoothstep(.0016,.0005,abs(y-up))*smoothstep(1.12,.95,abs(wx)));col=mix(col,vec3(.090,.040,.034),.6*smoothstep(.0010,.0003,abs(y-lo))*step(abs(wx),1.));
 /* brows: every hair apart */float by=mix(.0225,.0205,md)+mix(.16,.46,md)*(ax-.010)-mix(3.0,7.2,md)*(ax-.010)*(ax-.010),bw=mix(.0046,.0027,md)*smoothstep(.0545,.030,ax)*smoothstep(.0055,.012,ax),bh=vn(vec2(ax*900.-y*700.,y*160.+ax*90.));col=mix(col,mix(vec3(.036,.024,.018),c0*.22,md),smoothstep(bw,bw*.35,abs(y-by))*step(.0005,bw)*mix(.45+.55*smoothstep(.30,.60,bh),.80,md));
 /* the nose: light along the ridge, dark in the nostrils */col*=1.-.55*smoothstep(1.,.3,length(vec2((ax-.0068)/.0042,(y+.0268)/.0026)))-.22*smoothstep(1.,.2,length(vec2((ax-.0125)/.0035,(y+.0215)/.0062)));col*=1.+.16*smoothstep(.0042,.0008,ax)*smoothstep(-.024,-.010,y)*smoothstep(.022,.010,y);
 /* the mouth */float mw=mix(.0205,.0150,md),my=-.0545+1.6*ax*ax*mix(-1.,.8,md),q=clamp(1.-ax/mw,0.,1.),uh=mix(.0022,.0030,md)*pow(q,.65)*(1.-.30*smoothstep(.003,.0,ax)),dh=mix(.0028,.0038,md)*pow(q,.6),li=smoothstep(.0008,-.0006,max(y-my-uh,my-dh-y))*step(ax,mw);col=mix(col,c0*mix(vec3(.80,.56,.52),vec3(.82,.60,.62),md)*(.86+.28*g),li*mix(.45,.72,md));col=mix(col,vec3(.020,.010,.009),.92*smoothstep(.0011,.0003,abs(y-my))*smoothstep(mw*1.12,mw*.86,ax));col*=1.-.15*smoothstep(1.,.2,length(vec2(ax/.013,(y-my+.0108)/.0036)));
 /* from the nose to the corner of the mouth; the hollow of the cheek */float nl=ax-.0165-.36*(-.022-y);col*=1.-mix(.42,.14,md)*smoothstep(.0024,.0004,abs(nl))*smoothstep(-.018,-.026,y)*smoothstep(-.062,-.050,y);col*=1.-mix(.20,.26,md)*smoothstep(1.,.1,length(vec2((ax-.044)/.014,(y+.040-(ax-.044)*.7)/.020)));
 if(md<.5){/* brow lines, crow's feet, bristle, broken veins, a scar on some */float w1=y+.0035*sin(k.x*70.)-.052;col*=1.-.30*smoothstep(.0012,.0002,abs(mod(w1,.0115)-.0057))*smoothstep(-.002,.004,w1)*smoothstep(.030,.024,w1)*smoothstep(.040,.022,ax);col*=1.-.30*smoothstep(.0008,.0002,abs(mod(y-.004+.5*abs(y-.004)*(ax-.047)*30.,.0052)-.0026))*smoothstep(.0465,.050,ax)*smoothstep(.060,.054,ax)*smoothstep(.013,.008,abs(y-.004));
  float ja=smoothstep(-.030,-.046,y+.25*(ax-.03)*step(.03,ax))+.7*smoothstep(.004,-.001,abs(y+.0415)-.0045)*step(ax,.022);col*=1.-.62*clamp(ja,0.,1.)*(1.-li)*smoothstep(.35,.62,vn(k.xy*1500.+k.z*900.))*(1.-.3*g);col*=vec3(1.)-vec3(.0,.10,.11)*smoothstep(.45,.75,vn(k.xy*300.+7.))*smoothstep(1.,.3,length(vec2((ax-.036)/.024,(y+.022)/.018)));
  float sc=k.x+.024-(y-.01)*.24+.0014*sin(y*210.);if(fract(c0.g*83.)>.45)col=mix(col,c0*vec3(1.28,.80,.74),.85*smoothstep(.0021,.0008,abs(sc))*smoothstep(-.048,-.036,y)*smoothstep(.058,.044,y)*(1.-in_));}
 else col*=1.+.10*(g-.5);
 return em;}
vec3 fairFace(vec3 k,inout vec3 col){float ax=abs(k.x);if(k.z<.030)return vec3(0);vec3 em=vec3(0);
 float ex=ax-.0305,wx=ex/.0182,yc=.0046+.36*ex+7.6*ex*abs(ex),op=max(1.-wx*wx,0.),up=yc+.0042*pow(op,.72)*(1.+.34*wx),lo=yc-.0038*pow(op,.85)*(1.-.20*wx),in_=smoothstep(-.0002,.0005,min(up-k.y,k.y-lo))*step(abs(wx),1.);
 /* lids black as if burnt, the black runs out into the skin in ragged edges */float rg=vn(k.xy*430.)*.34+vn(k.xy*1100.)*.14;vec2 sh=vec2((ex-.0016)/.0265,(k.y-yc-.0004)/.0158);float bl=smoothstep(1.14,.52,length(sh)+rg-.20);col=mix(col,vec3(.0060,.0055,.0080),bl*.97);
 /* no white and no slit: a black hollow, and deep in it one round blue ember */vec2 ir=vec2(ax-.0302,k.y-.0050);float r=length(ir),fl=.90+.10*sin(uT*2.3+k.y*900.),ld=1.-.60*smoothstep(.0022,.0002,up-k.y);col=mix(col,vec3(.002,.002,.004),in_);
 em+=(vec3(.80,.94,1.)*1.55*smoothstep(.0025,.0010,r)+vec3(.20,.50,1.)*1.05*smoothstep(.0052,.0016,r))*in_*ld*fl+vec3(.05,.16,.42)*.40*exp(-r*r*16000.)*fl;
 float ls=smoothstep(.0021,.0006,abs(k.y-up-.0006))*smoothstep(1.18,.98,abs(wx));col=mix(col,vec3(.010,.009,.012),ls*.97);col=mix(col,vec3(.022,.018,.024),smoothstep(.0011,.0002,abs(k.y-lo+.0002))*step(abs(wx),1.04)*.85);
 float wg=smoothstep(.0018,.0003,abs(k.y-yc-.34*(ex-.016)))*smoothstep(.0290,.0180,ex)*step(.0150,ex);col=mix(col,vec3(.010,.009,.012),wg*.92);
 /* the hollow under the cheekbone */{vec2 h=vec2((ax-.0400)/.0165,(k.y+.0370-(ax-.0400)*.55)/.0170);col*=1.-.30*smoothstep(1.2,.15,length(h));}
 /*MOUTH*/
 float mo=min(uGp,1.),wd=.0215+.0060*mo,q=clamp(1.-ax/wd,0.,1.),ml=-.0520+mix(-3.4,1.2,mo)*ax*ax-.0012*(1.-mo)*smoothstep(.0045,.0,ax),qp=pow(q,.58),gu=.0050*mo*qp,gd=.0108*mo*qp;
 float uh=gu+.0040*pow(q,.70)*(1.-.28*(1.-mo)*smoothstep(.0028,.0,ax))*(1.-.45*mo),dh=gd+.0054*pow(q,.62)*(1.-.45*mo),d=max(k.y-ml-uh,ml-dh-k.y),li=smoothstep(.0007,-.0007,d)*step(ax,wd);
 float n=vn(vec2(k.x*190.+4.,k.y*150.)),ha=smoothstep(.0110+.010*mo,.0,max(d,0.)+max(ax-wd*.9,0.)*.8)*(.30+.50*n);col=mix(col,vec3(.020,.017,.022),ha*(1.-li)*(.62+.25*mo));
 float cr=smoothstep(.0011,.0002,abs(k.y-ml))*smoothstep(.0330+.010*mo,.0200,ax);col=mix(col,vec3(.010,.009,.012),max(li*.96,cr*.9));
 em+=vec3(.050,.052,.062)*(1.-mo)*li*smoothstep(.0013,.0,abs(k.y-(ml-dh*.50)))*smoothstep(.012,.0,ax);col*=1.-.9*(1.-mo)*smoothstep(.0008,.0001,abs(k.y-ml))*li;
 if(mo>.04&&uGp<1.02){float in2=smoothstep(.0003,-.0005,max(k.y-ml-gu,ml-gd-k.y))*step(ax,wd);col=mix(col,vec3(.006,.004,.007),in2);
  for(int i=0;i<2;i++){float f=float(i),P=.0052,x=k.x/P+.5*f+.25,c=floor(x),h=h2(vec2(c+7.,f+3.)),ee=(fract(x)-.5)*P,ro=i==0?ml+gu+.0004-k.y:k.y-(ml-gd-.0004),L=(i==0?.0078:.0056)*mo*(.62+.55*h)*pow(q,.35);float th=smoothstep(.0003,-.0002,abs(ee)-.00150*clamp(1.-ro/max(L,.0001),0.,1.))*step(0.,ro)*step(ro,L)*in2;vec3 tc=mix(vec3(.10,.095,.10),vec3(.60,.60,.62),smoothstep(-.0004,.0016,ro));col=mix(col,tc,th);em+=vec3(.11,.115,.13)*th*smoothstep(.0,.0012,ro);}}
 /*END*/
 return em;}
vec3 meat(vec3 q){/* what a blade opens: dark bundles of muscle, pale skins between them, wet fat at the edge, blood standing in the hollows */float a=vn(q.xz*34.+q.y*19.),b=vn(q.zy*71.+q.x*37.),f=abs(vn(q.xz*52.+q.yy*23.+a*2.)-.5),r=vn(q.xy*150.+q.z*90.);vec3 c=mix(vec3(.088,.0085,.0090),vec3(.022,.0018,.0026),smoothstep(.30,.72,a*.65+b*.35));c*=.72+.56*r;c=mix(c,vec3(.150,.070,.052),smoothstep(.045,.012,f)*.42);return mix(c,vec3(.200,.140,.088),smoothstep(.70,.80,b)*.45);}
/* wounds of the mortals. No paint over the whole body: the blade leaves cuts, dark inside, bright along the torn edge, and from them it runs down */
void hurt(vec3 lp,float s,bool far,inout vec3 N,inout vec3 col,inout bool met,inout bool iron,inout bool sat,inout bool skin){vec2 w=vec2(lp.x+lp.z*.55,lp.y);float sd=gTi.x*17.,k=0.,co=0.,ri=0.,up=0.;
 for(int i=0;i<2;i++){float f=float(i);vec2 d=i==0?vec2(.62,.785):vec2(-.44,.898);float fq=3.7-.8*f,u=dot(w,d)*fq+sd*.37+f*.41,c=floor(u),v=dot(w,vec2(d.y,-d.x)),n=vn(vec2(v*5.2+c*7.3+sd,c*3.1+f*11.)),a=smoothstep(.86-.44*s,1.02-.36*s,n),wd=.0125*a,dd=abs(fract(u)-.5+.10*(vn(vec2(v*31.,c+4.))-.5))/fq;co=max(co,smoothstep(wd,wd*.45,dd)*step(.05,a));ri=max(ri,smoothstep(wd+.0085,wd+.001,dd)*step(.12,a));float be=(.5-fract(u))/fq;up=max(up,a*step(-wd,be)*smoothstep(.20,.02,be));k=max(k,a);}
 float ru=0.;if(!far){float n=vn(vec2(w.x*44.+sd,w.y*2.6))*.72+vn(vec2(w.x*97.,w.y*7.))*.28;ru=smoothstep(.70-.17*s,.76-.17*s,n)*up*step(.25,s);}
 bool plate=met;ri*=1.-co;if(plate)col=mix(col,min(col*2.1+.06,vec3(.62)),ri*.85);else col=mix(col,vec3(.072,.0065,.0070),ri*.75);
 col=mix(col,vec3(.046,.0015,.0024),ru*.95);col=mix(col,vec3(.030,.0020,.0030),co);if(ru>.5||co>.5){sat=true;skin=false;met=false;iron=false;}}
float gls=.4,emb=0.;uniform float uSn;vec4 shade(vec3 p,vec3 N,mediump vec3 col,int m,float soak,vec3 lp){float b=bay(gl_FragCoord.xy),fray=1.;
#ifndef SOLB
 if(gDis>0.&&h2(floor(gl_FragCoord.xy)*.37+3.)<(gDis>1.5?fract(gDis):gDis))discard;if(gDis<0.){float q=vn(vec2(lp.x*13.+lp.z*9.,lp.y*8.+uT*1.7))*.62+vn(vec2(lp.x-lp.z,lp.y)*34.+uT*3.)*.26+.12*h2(floor(gl_FragCoord.xy)*.37+3.)-(-gDis*1.12-.06);if(q<0.)discard;fray=smoothstep(.0,.20,q);}{float cd=distance(p,uEye);if(cd<uNr&&(uSh>.5?h2(floor(gl_FragCoord.xy)):b)>(cd-1.1)/1.6)discard;}
#endif
#if defined(FOE)&&!defined(CLO)&&!defined(MAP)
 if(m==12){/* rings of mail, row over row */m=2;float nk=clamp((1.-distance(p,uEye)*.10)*2.4,0.,1.);if(nk>0.){vec2 g=vec2(atan(lp.x,lp.z)*9.,lp.y*84.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;float r=length(f),k=smoothstep(.17,.04,abs(r-.35));N=normalize(N+(uR3*f.x+uU3*f.y)*k*1.1*nk);col*=mix(1.,.22+1.25*k,nk);}}
#endif
 if(m==12)m=2;
bool axe_=m>15;if(m==18){/* bone: cracks run along it, pores, the dirt of years in them */vec3 q_=lp*vec3(1.,1.,1.);float nk=clamp(2.1-distance(p,uEye)*.15,0.,1.),a_=vn(q_.xy*vec2(52.,15.)+q_.z*31.),b_=vn(q_.zy*vec2(41.,19.)+q_.x*27.+5.),c_=vn(q_.xy*210.+q_.z*150.),k_=abs(a_-.5)+step(.42,b_);col*=mix(1.,.86+.28*c_,nk)*(.80+.40*b_);col*=1.-.50*smoothstep(.030,.004,k_)*nk;N=normalize(N+(uR3*(a_-.5)+uU3*(b_-.5))*.26*nk);m=1;}
#ifndef FOE
 /* the axe of horror, point by point: x to the edge, y along the shaft, z through the iron */
#ifndef MAP
 if(axe_&&m>15){vec3 d_=lp-vec3(0.52000,0.98000,0.10000),u=vec3(dot(d_,vec3(-0.88406,0.36694,-0.28947)),dot(d_,vec3(0.30017,0.92051,0.25014)),dot(d_,vec3(0.35824,0.13425,-0.92393)));float A=clamp(col.r*2.,0.,1.),kd=col.g/max(col.r,.001),eg=col.b/max(col.r,.001),nk=clamp(2.2-distance(p,uEye)*.17,0.,1.),big=vn(u.xy*8.+u.z*5.);
  if(m==16){u.y-=.98;float x=abs(u.x),y=u.y;vec2 E_=vec2(x+.05,y+.03);float an=atan(E_.y,E_.x)+step(0.,u.x)*3.,e=.490-length(E_),q_=max(x-.05,0.),t=max(y,0.)>0.?(.056+.30*pow(q_/.225,2.1)-y)/sqrt(1.+7.84*pow(q_/.225,2.2)):(.062+.36*pow(q_/.205,1.9)+y)/sqrt(1.+11.13*pow(q_/.205,1.8));
   float bl=smoothstep(.45,.75,kd)*smoothstep(.055,.075,x),bv=bl*smoothstep(.0635,.0615,e),h,h2_,h3_;{vec2 a_=mat2(.8,.6,-.6,.8)*u.xy,b_=mat2(.38,.92,-.92,.38)*u.xy;h=vn(a_*31.)*.6+vn(b_*57.)*.4;h2_=vn((a_+vec2(.0112,-.0084))*31.)*.6+vn((b_+vec2(.0053,-.0129))*57.)*.4;h3_=vn((a_+vec2(.0084,.0112))*31.)*.6+vn((b_+vec2(.0129,.0053))*57.)*.4;}
   vec3 c=vec3(.062,.065,.076)*(.58+.75*big);/* the marks of the hammer */N=normalize(N+(vec3(-0.88406,0.36694,-0.28947)*(h-h2_)+vec3(0.30017,0.92051,0.25014)*(h-h3_))*.50*nk*(1.-bv));c*=1.+(h-.5)*.65*nk;
   /* a double line follows the outline */float o_=min(t-.019,e-.0755),ln=bl*step(0.,min(t,e-.05))*(smoothstep(.0026,.0012,abs(o_))+.7*smoothstep(.0020,.0009,abs(o_-.0065)));c=mix(c,vec3(.006,.006,.008),clamp(ln,0.,1.)*.9*nk);c+=vec3(.10,.10,.115)*bl*smoothstep(.0014,.0,abs(o_+.0034))*nk;
   c=mix(c,vec3(.050,.022,.013),.60*smoothstep(.56,.74,vn(u.xy*13.+3.)*.7+big*.3));
   /* ground on the stone: strokes run to the edge, and the edge itself is white */float st=vn(vec2(an*190.,e*16.)),s2=vn(vec2(an*60.,e*9.+4.));vec3 g=vec3(.185,.190,.206)*(.50+.62*st*nk+.31*(1.-nk)+.35*s2);g=mix(g,vec3(.055,.034,.026),.55*smoothstep(.60,.78,vn(vec2(an*22.,e*30.))));g=mix(g,vec3(.44,.45,.48),smoothstep(.0115,.0035,e));g*=1.-.55*smoothstep(.0045,.0,abs(e-.0600));c=mix(c,g,bv);
   c+=vec3(.17,.17,.185)*min(eg,1.)*(1.-bv)*.55;col=c*A*A;m=bv>.5?2:5;}
  else{float a=atan(u.x,u.z);if(kd>.5){/* one strap wound over itself */float t=fract(u.y/.052+a/6.28318),g=vn(vec2(a*9.,u.y*150.)),g2=vn(vec2(a*21.+u.y*60.,u.y*330.));vec3 c=vec3(.050,.027,.018)*(.50+.55*g+.45*g2*nk+.35*big);N=normalize(N+vec3(0.30017,0.92051,0.25014)*(g2-.5)*.45*nk);c=mix(c,vec3(.135,.085,.055),.55*smoothstep(.70,.86,t)*smoothstep(.93,.88,t)*(.5+g));c*=1.-.68*smoothstep(.915,.945,t)*smoothstep(1.,.965,t);c*=mix(1.,.62,smoothstep(.45,.7,big));col=c*A;m=4;}
   else if(eg>.5){col=vec3(.075,.058,.042)*(.55+.9*step(.5,fract(u.y*230.)))*A;m=1;}
   else{/* ash, dark with hands and years */float g=vn(vec2(a*3.5,u.y*5.)),g2=vn(vec2(a*15.+2.*g,u.y*12.)),g3=vn(vec2(a*42.,u.y*26.));vec3 c=mix(vec3(.036,.021,.013),vec3(.115,.074,.046),g*.45+g2*.40+g3*.25*nk);c*=1.-.6*smoothstep(.62,.80,g2);N=normalize(N+vec3(-0.88406,0.36694,-0.28947)*(g3-.5)*.5*nk);col=c*A*1.05;m=1;}}}
#endif
#endif
 vec3 mf=vec3(0);bool ha=m==15;if(ha){m=1;float x=vn(vec2((lp.x+lp.z*.83)*250.,lp.y*15.)),y=vn(vec2((lp.x-lp.z)*95.+7.,lp.y*9.));N=normalize(N+uR3*(x+y-1.)*.75);col*=.42+.62*x+.55*y;}if(m>12){
#ifdef FOE
#ifndef LITE
  if(distance(p,uEye)<13.)mf=folk((lp-vec3(0.,1.623,.024))/.895,col,float(m-13));
#endif
#endif
  m=6;}
 if(m==10){m=1;vec3 h=lp-vec3(0.,1.690,.020);bool wh=wdark(col)>.1;/* the white hair falls to both sides of the part */float a=wh?(h.z-.80*abs(h.x)-.25*h.y)*9.:atan(h.x,h.y+.05),t=wh?abs(h.x)*5.:length(h.xz)*4.,x=vn(vec2(a*74.,(wh?0.:h.z*9.)+t)),y=vn(vec2(a*27.+9.,wh?t*.7:h.z*6.)),x2=vn(vec2(a*(wh?160.:210.)+3.,(wh?0.:h.z*5.)+t*.6));x2=mix(x2,.5,smoothstep(.4,1.2,length(vec2(dFdx(a),dFdy(a)))*(wh?160.:210.)));x=clamp(x+.75*(x2-.5),0.,1.);N=normalize(N+uR3*((y-.5)*.8+(x-.5)*.5));vec3 V=normalize(uEye-p);if(wh)col*=1.-.80*smoothstep(.0085,.0010,abs(h.x+.0022*sin(h.z*70.)))*smoothstep(.035,.060,h.y);float g=pow(max(1.-abs(dot(N,normalize(V+vec3(0,1.1,0)))-.62-.30*(x-.5))*1.5,0.),7.);col*=wh?.40+1.35*x*(.35+y):.26+1.9*x*(.35+y);col+=(wh?vec3(.105,.110,.132):vec3(.046,.049,.062))*g*x*(.3+y);}
 
#ifdef LITE
 const bool fr=true;
#else
 bool fr=distance(p,uEye)>11.5;
#endif
 bool iron=m==5,skin=m>=6,met=m==2||iron,sat=m==4||skin;float gl=iron?.55:1.;mediump vec3 gem=mf;if(m==9)m=4;sat=m==4||m>=6;skin=m>=6;wp=p;
#ifndef FOE
#ifndef MAP
 if(met&&!axe_){/* old iron: pits, scratches, a worn ridge */float nk=clamp(2.-distance(p,uEye)*.16,0.,1.);vec2 u=vec2(lp.x+lp.z*.83,lp.y);float s_=vn(vec2(u.x*70.+u.y*25.,u.y*190.-u.x*75.)),a_=vn(u*41.),b_=vn(u*19.+4.);N=normalize(N+(uR3*(a_-.5)*.34+uU3*(s_-.5)*.22)*nk);col*=1.+nk*((s_-.5)*.45+(b_-.5)*.6-smoothstep(.60,.85,a_)*.5);col=mix(col,vec3(.062,.020,.010),.45*smoothstep(.60,.80,b_*.6+a_*.4));}
#endif
 if(uDv.x>.004){vec3 d_=lp-vec3(1.78,2.24,1.36)/* the hand, and what bone 18 adds to it */;float t=dot(d_,vec3(0.30017,0.92051,0.25014));if(t>.13&&t<1.5&&abs(dot(d_,vec3(0.95073,-0.31002,0.00000)))<.18&&abs(dot(d_,vec3(-0.07755,-0.23781,0.96821)))<.062){float h=(t-.15)/1.24,ed=uDv.x*1.06+.03*(vn(lp.xy*24.)-.5),in_=smoothstep(ed,ed-.05,h),v1=abs(vn(vec2(t*7.+uT*.5,dot(d_,vec3(0.95073,-0.31002,0.00000))*22.))-.5),v2=abs(vn(vec2(t*19.-uT*.8,dot(d_,vec3(0.95073,-0.31002,0.00000))*46.+3.))-.5),pl=.62+.38*sin(uT*(3.+6.*uDv.y)-t*5.);col=mix(col,vec3(.075,.004,.005),in_*.78);gem+=(vec3(.42,.010,.010)*smoothstep(.075,.0,v1)+vec3(.62,.034,.016)*smoothstep(.045,.0,v2)*(.30+uDv.y))*in_*(.42+.85*uDv.y)*pl;gem+=vec3(.9,.10,.03)*smoothstep(.045,.0,abs(h-ed))*step(uDv.x,.97)*.55;}}
#ifdef MAP
 /* the fire under his skin lies ready in the picture; only its breath is alive */
 if(m==7)gem+=mix(vec3(1.,.09,.020),vec3(1.,.40,.095),smoothstep(.45,1.,emb))*emb*(.42+1.18*gTi.w)*(1.-clamp(soak*.8,0.,.75));else
#else
 if(m==7)gem+=godSkin(lp,col,N)*(1.-clamp(soak*.8,0.,.75));else
#endif
 if(m==11){
#ifndef MAP
 {vec2 u=vec2(lp.x+lp.z,lp.y);float e=.0016,h0=vn(u*170.)+.6*vn(u*63.);N=normalize(N+(uR3*(vn((u+vec2(e,0.))*170.)+.6*vn((u+vec2(e,0.))*63.)-h0)+uU3*(vn((u+vec2(0.,e))*170.)+.6*vn((u+vec2(0.,e))*63.)-h0))*(lp.y>1.52?.12:wdark(col)>.10?.32:.52));}if(lp.y>1.05&&lp.y<1.60&&lp.z>-.2){float ds=min(length(vec3(abs(lp.x)-.205,lp.y-1.385,lp.z+.010)),length(vec3(abs(lp.x)-.120,lp.y-1.370,lp.z+.090)));if(ds<.38){vec2 c_=vec2(abs(lp.x)-.205,lp.y-1.385);float an=atan(c_.y,c_.x),rr=length(c_),wb=1.5*(vn(vec2(rr*13.,3.+step(0.,lp.x)*5.))-.5)+.9*(vn(lp.xy*21.+4.)-.5),g1=abs(fract(an*1.75+wb)-.5)/1.75*rr,g2=abs(fract(an*4.6+wb*2.1+vn(vec2(rr*31.,9.)))-.5)/4.6*rr,k=clamp(1.-rr/.36,0.,1.);
  float v1=smoothstep(.0014+.0066*k,.0004+.0020*k,g1)*smoothstep(.37,.26,rr),v2=smoothstep(.0012+.0030*k,.0003,g2)*smoothstep(.21,.10,rr);col=mix(col,vec3(.026,.022,.040),max(v1*.92,v2*.74));}}if(lp.y>.88&&lp.y<1.27&&abs(lp.x)<.22){vec2 c_=vec2(abs(lp.x)-.075,lp.y-.880);float an=atan(c_.x,c_.y),rr=length(c_),sd=step(0.,lp.x)*5.+step(0.,lp.z)*9.,wb=1.6*(vn(vec2(rr*14.,3.+sd))-.5)+.8*(vn(vec2(lp.x+lp.z,lp.y)*23.+4.)-.5),k=clamp(1.-rr/.37,0.,1.),g1=abs(fract(an*2.1+wb)-.5)/2.1*rr,g2=abs(fract(an*5.2+wb*2.1+vn(vec2(rr*31.,9.+sd)))-.5)/5.2*rr;float v1=smoothstep(.0016+.0074*k,.0004+.0024*k,g1)*smoothstep(.36,.24,rr),v2=smoothstep(.0013+.0034*k,.0003,g2)*smoothstep(.24,.12,rr);col=mix(col,vec3(.024,.020,.036),max(v1*.93,v2*.76));}
#endif
 if(uGp>1.02&&lp.z>.015&&lp.y>1.54&&lp.y<1.66){/* where the cheeks have parted there is no skin */float e=uGp-1.,x=abs(lp.x),my=1.6010+4.5*x*x;if(x<.053*(.42+.58*e)&&lp.y<my+.0062&&lp.y>my-.0135)discard;col*=1.-.72*smoothstep(.020,.0,abs(lp.y-my+.003))*smoothstep(.066,.050,x);}if(lp.y>1.52)gem=fairFace((lp-vec3(0.,1.655,.030))/1.05,col);if(uMb>0.&&lp.z>.0&&lp.y>1.20){vec3 k=(lp-vec3(0.,1.655,.030))/1.05;float y=k.y+.050,n=vn(k.xy*vec2(95.,34.)+3.)*.6+vn(k.xy*vec2(230.,80.))*.4,w=mix(.030,.052,smoothstep(0.,-.22,y)),d=length(vec2(k.x/w,y/(y<0.?.34:.024))),dr=.35*vn(vec2(k.x*130.,2.))*smoothstep(-.02,-.10,y);float g=smoothstep(.0,.16,min(uMb,1.05)*(1.18-.80*d+dr)-n*.80);col=mix(col,mix(vec3(.034,.006,.006),vec3(.058,.0018,.0030),smoothstep(.15,.95,uMb))*(.55+.8*n),g*.96);gem*=1.-g*.9;}}else if(m==8){gem=godSkull(lp,col,N);soak*=.25;}
#endif
#if defined(FOE)&&!defined(CLO)
#ifndef MAP
 /* what a hand would feel: strokes of the whetstone and pits on iron, the thread of cloth, the grain of skin. Only near the eye */
 if(m!=3&&!ha){float nk=1.-distance(p,uEye)*.105;if(nk>0.){nk=min(nk*2.2,1.);vec2 u=vec2(lp.x+lp.z*.83,lp.y);if(met){float s=vn(vec2(u.x*70.+u.y*25.,u.y*210.-u.x*75.)),a=vn(u*46.);N=normalize(N+(uR3*(a-.5)*.20+uU3*(s-.5)*.17)*nk);col*=1.+nk*((s-.5)*.24-smoothstep(.62,.85,a)*.42);}
  else if(skin){float a=vn(u*150.);N=normalize(N+(uR3+uU3)*(a-.5)*.13*nk);col*=1.+nk*(a-.5)*.22;}
  else{float a=vn(u*vec2(260.,70.)),b_=vn(u*vec2(60.,230.)+5.);N=normalize(N+(uR3*(a-.5)+uU3*(b_-.5))*.30*nk);col*=1.+nk*((a+b_)-1.)*.34;}}}
#endif
 if(gTi.w>1.5&&m!=3&&!skin){/* the best of each kind wear black steel with gilded edges; the masters carry light in the cracks of their mail, and every phase opens them wider */float bo=step(2.5,gTi.w),l=dot(col,vec3(.35,.5,.15)),ed=pow(1.-max(dot(N,normalize(uEye-p)),0.),2.2),fi=smoothstep(.022,.004,abs(vn(lp.xy*12.+lp.z*8.)-.5));
  if(bo<.5){if(met){col=mix(vec3(l)*vec3(.34,.35,.43),vec3(.74,.47,.15),clamp(ed*1.25+fi*.45,0.,1.));iron=false;}else col=mix(vec3(l)*vec3(.24,.22,.30)+vec3(.004,.003,.007),vec3(.34,.21,.07),clamp(ed*.7+fi*.18,0.,1.));}
  else{if(met)col=mix(col,vec3(.66,.46,.18),clamp(ed*.8+fi*.35,0.,1.));float k=fract(gTi.w),cr=min(abs(vn(lp.xy*vec2(9.,7.)+lp.z*6.)-.5),abs(vn(lp.xy*vec2(21.,17.)-lp.z*11.+4.)-.5)+.02);gem+=mix(vec3(1.,.34,.07),vec3(.42,.78,1.),step(3.99,gTi.w))*smoothstep(.010+.034*k,.0,cr)*(.10+1.05*k)*(.75+.25*sin(uT*2.4+lp.y*5.));}}
#ifdef LITE
 if(soak>.16&&m!=3){/* far away a wound is one dark wet place */mediump float st=smoothstep(.0,.10,vn(vec2(lp.x+lp.z,lp.y)*9.+3.)-1.+min(soak,1.15)*.60);col=mix(col,vec3(.034,.0024,.0030)+col*.10,st*.92);if(st>.5){sat=true;skin=false;met=false;iron=false;}}
#else
 if(soak>.16&&m!=3)hurt(lp,min(soak,1.15),fr,N,col,met,iron,sat,skin);
#endif
#else
 if(soak>0.&&m!=3){float st=fr?vn(vec2(lp.x+lp.z,lp.y)*9.+3.):vn(vec2(lp.x+lp.z,lp.y)*9.+3.)*.45+vn(vec2(lp.x-lp.z,lp.y*.4)*27.+5.)*.35+vn(vec2(lp.x+lp.z*.7,lp.y)*60.)*.20;
#ifdef CLO
 if(gTi.w>1.5&&gTi.w<2.5)col=mix(vec3(dot(col,vec3(.3)))*vec3(.30,.26,.36)+vec3(.006,.004,.010),vec3(.42,.27,.085),smoothstep(.10,.075,abs(lp.y-.80))+smoothstep(.022,.014,abs(lp.x-.03))*.8);
 soak=min(soak,.95)*.80;
#endif
 st=smoothstep(.0,.06,st-1.+soak*.62);col=mix(col,vec3(.050,.0018,.0028)*(.35+1.0*vn(vec2(lp.x-lp.z,lp.y)*19.))+col*.12,st*.90);if(st>.5){sat=true;skin=false;met=false;iron=false;}}
#endif
 if(m==3)col*=1.45*min(gTi.w,1.6);else{vec3 V=normalize(uEye-p);float wr=sat?.12:.10;mediump vec3 df=uCt>.01?day(p,N)*1.05:vec3(.108,.108,.122)*(1.+.6*uBi)*(.65+.35*N.y)+vec3(.37,.35,.39)*(.50+.22*uBi)*max(dot(N,normalize(vec3(-.35,.62,.70))),0.),sp=vec3(0),warm=vec3(0);{float rr=length(p.xz);if(rr>17.&&uCt<.01)df+=mix(vec3(.55,.13,.04),vec3(.05,.085,.085),uBi)*smoothstep(17.+9.*uBi,27.5+12.*uBi,rr)*(.30+.70*max(-N.y*.6+dot(N.xz,normalize(p.xz+.001))*.7,0.))*exp(-max(p.y,0.)*.16);}
  if(uCt<.01){vec3 E,D;vol(p,E,D);df+=mix(E,vec3(dot(E,vec3(.40,.40,.20))),.42)*(max(dot(N,D),0.)*(1.-wr)+wr);vec3 L=mix(E,vec3(dot(E,vec3(.42,.42,.16))),.55);warm+=L;if(met||sat){vec3 d=normalize(D+vec3(0,.001,0));float nl=smoothstep(0.,.15,dot(N,d)),nh=max(dot(N,normalize(d+V)),0.);sp+=L*nl*(iron?pow(nh,9.)*.50+pow(nh,34.)*.85:met?pow(nh,16.)*.55+pow(nh,90.)*2.2:m>=7?pow(nh,7.)*.055+pow(nh,30.)*.12:skin?pow(nh,12.)*.13+pow(nh,40.)*.12:sat?pow(nh,22.)*.40:pow(nh,6.)*.02);}}
  for(int j=0;j<${NL};j++){vec3 d=uLP[j]-p;float l=length(d);if(l>=uLC[j].w)continue;d/=l;float a=1.-l/uLC[j].w;a*=a;df+=mix(uLC[j].rgb,vec3(dot(uLC[j].rgb,vec3(.40,.40,.20))),.42)*a*(max(dot(N,d),0.)*(1.-wr)+wr);mediump vec3 L=mix(uLC[j].rgb,vec3(dot(uLC[j].rgb,vec3(.42,.42,.16))),.55)*a;warm+=L;
#ifdef LITE
 continue;
#endif
 if(!met&&!sat)continue;float nl=smoothstep(0.,.15,dot(N,d));float nh=max(dot(N,normalize(d+V)),0.);sp+=L*nl*(iron?pow(nh,9.)*.50+pow(nh,34.)*.85:met?pow(nh,16.)*.55+pow(nh,90.)*2.2:m>=7?pow(nh,7.)*.055+pow(nh,30.)*.12:skin?pow(nh,12.)*.13+pow(nh,40.)*.12:sat?pow(nh,22.)*.40:pow(nh,6.)*.02);}
  {vec3 d=normalize(-uR3*.62+uU3*.66+uBk*.42);float raw=dot(N,d),nh=max(dot(N,normalize(d+V)),0.);mediump float sh=1.;/* only the lord wears the shadow of his own arm */
#ifndef FOE
 vec4 sc=uLM*vec4(p+N*.030,1);vec3 sq=sc.xyz*.5+.5;sq.z-=.0012;if(!fr&&all(greaterThan(sq.xy,vec2(.01)))&&all(lessThan(sq.xy,vec2(.99))))sh=(texture(uSM,sq)+texture(uSM,sq+vec3(.0011,.0004,0))+texture(uSM,sq+vec3(-.0004,.0011,0))+texture(uSM,sq+vec3(-.0010,-.0006,0)))*.25;
#endif
 df*=.74+.26*sh;
   mediump vec3 L=vec3(1.10,.98,.93)*uKey;mediump vec3 nl3=skin?smoothstep(vec3(-.26,-.12,-.09),vec3(1.),vec3(raw))*mix(vec3(.17,.05,.05),vec3(1.),sh):vec3(max(raw,0.)*sh);df+=L*nl3*1.12;sp+=L*sh*step(0.,raw)*(iron?pow(nh,8.)*.36+pow(nh,30.)*.55:met?pow(nh,14.)*.42+pow(nh,70.)*1.3:m>=7?pow(nh,7.)*.055+pow(nh,28.)*.13:skin?pow(nh,10.)*.10+pow(nh,34.)*.12:sat?pow(nh,30.)*.35:0.);
   d=normalize(uR3*.80+uU3*.35-uBk*.25);float nl=max(dot(N,d),0.);df+=vec3(.95,.42,.30)*nl*.60;sp+=vec3(1.1,.48,.30)*pow(nl,3.)*(iron?.34:met?.55:.05);}
#ifdef MAP
 if(m>=7)sp*=.30+2.*gls*gls+.5*gls;
#endif
  df=mix(df,vec3(dot(df,vec3(.36,.44,.20))),skin?.30:.45);vec3 md=normalize(vec3(-.35,.75,.5));float fr=pow(1.-max(dot(N,V),0.),3.);mediump vec3 rim=vec3(.88,.96,1.12)*max(dot(N,md),0.)*fr;
  mediump vec3 k;if(met){mediump vec3 F=col+(1.-col)*fr*.35;
#if defined(MAP)&&defined(FOE)
 F*=.40+1.15*gls;
#endif
 mediump vec3 en=env(iron?normalize(reflect(-V,N)+N*.9):reflect(-V,N),min(warm,vec3(1.6)))*(iron?.80:1.45);k=col*df*(iron?1.15:.70)+F*(en+sp*2.1)*mix(1.,gl,.0)+rim*(iron?.22:.35);}else k=col*df*1.75+sp*(sat?1.:.6)+rim*col*1.6;
#ifdef FOE
 /* blood has the colour of blood on whomever it lies: neither his tint nor a fire near by makes it glow */if(sat&&!skin&&max(col.r-col.g*2.2,0.)>0.){k=min(k,vec3(.22,.020,.021))*.80;col=k;}else
#endif
 col=k*gTi.rgb;}col+=gem;col*=fray;
 /* a flash lights the body up, it does not turn him into plaster */if(gFl.a>0.&&gFl.a<.30)col=mix(col,gFl.rgb*(.12+2.7*min(dot(col,vec3(.35,.5,.15)),.5)),min(gFl.a*2.4,.62));else col=mix(col,gFl.rgb,gFl.a);col=mix(col,fogc(col,p),mix(.42,.06,uSn));return vec4(pow(clamp(col,0.,12.),vec3(.86)),1);}
`;
const PAR='const int PAR[33]=int[33](-1,0,0,2,2,2,2,2,6,7,8,9,0,0,12,13,14,15,11,10,8,0,0,0,0,0,0,0,0,0,0,0,0);',FET=`uniform highp sampler2D uBT;uniform float uJw;uniform vec3 uFg;
mat4x3 bone(int b,int r){vec4 x=texelFetch(uBT,ivec2(b*3,r),0),y=texelFetch(uBT,ivec2(b*3+1,r),0),z=texelFetch(uBT,ivec2(b*3+2,r),0);return mat4x3(x.xyz,vec3(x.w,y.xy),vec3(y.zw,z.x),z.yzw);}
float wt(int b,int r){return texelFetch(uBT,ivec2(99+(b>>2),r),0)[b&3];}`,
SKIN=`int r=uI0+gl_InstanceID,b=int(a3.x),b2=int(a1.w*127.+.5);float k=a2.w;if(k>0.){int j=PAR[b]==b2?b:b2;if(wt(j,r)>=8.)k=0.;}vec4 v=vec4(a0*2.6,1);vec3 nn=a1.xyz;
#ifdef MAP
 vec3 bz=normalize(a5),bx=normalize(cross(abs(bz.y)<.9?vec3(0,1,0):vec3(1,0,0),bz)),by=cross(bz,bx);
#endif
 if(uJw!=0.&&(b==3||b==19)){vec3 k=(v.xyz-vec3(0.,uJw<0.?1.6712:1.6630,.0460))/1.16;float my=-.0610+8.*k.x*k.x,w=b==19?1.:a3.y==4u?0.:mix(smoothstep(-.016,-.092,k.y),smoothstep(my+.003,my-.010,k.y),smoothstep(.046,.030,abs(k.x))*smoothstep(.030,.052,k.z))*smoothstep(-.050,.0,k.z);float A=abs(uJw)*w,c=cos(A),d=sin(A);vec2 z=v.yz-vec2(1.6480,.0400);v.yz=vec2(z.x*c-z.y*d,z.x*d+z.y*c)+vec2(1.6480,.0400);nn.yz=vec2(nn.y*c-nn.z*d,nn.y*d+nn.z*c);
#ifdef MAP
 bx.yz=vec2(bx.y*c-bx.z*d,bx.y*d+bx.z*c);by.yz=vec2(by.y*c-by.z*d,by.y*d+by.z*c);
#endif
 }if(uJw<0.&&(b==23||b==24)){float s=b==23?1.:-1.;vec3 X=vec3(0.977,-0.031*s,0.213*s),Y=vec3(0.214*s,0.076,-0.974),Z=vec3(0.014*s,0.997,0.081),l=v.xyz-vec3(-0.522*s,1.463,-0.135);float t=-dot(l,Y)-.445,z=dot(l,Z);if(t>0.){/* every finger bends by itself, round its own joints, and keeps its thickness */float id=z>.0605&&t<.102?4.:clamp(floor(2.-z/(.0279+.072*t)),0.,3.),A=((b==23?uFg.x:uFg.y)+.10*sin(uFg.z*1.25+id*1.9+s))*(id>3.5?1.1:2.0);A=abs(A)<.01?.01:A;float th=A*min(t/.165,1.),R=.165/A,S=sin(th),C=cos(th),e=max(t-.165,0.);vec3 D=-Y,Q=X*s;float xp=dot(l,Q),nd=dot(nn,D),np=dot(nn,Q);v.xyz+=D*(R*S+e*C-t-xp*S)+Q*(R*(1.-C)+e*S+xp*(C-1.));nn+=D*(nd*(C-1.)-np*S)+Q*(nd*S+np*(C-1.));
#ifdef MAP
 nd=dot(bx,D);np=dot(bx,Q);bx+=D*(nd*(C-1.)-np*S)+Q*(nd*S+np*(C-1.));nd=dot(by,D);np=dot(by,Q);by+=D*(nd*(C-1.)-np*S)+Q*(nd*S+np*(C-1.));
#endif
 }}mat4x3 M=bone(b,r);p=M*v;n=mat3(M)*nn;
#ifdef MAP
 X=mat3(M)*bx;Y=mat3(M)*by;
#endif
 if(k>0.){M=bone(b2,r);p=mix(p,M*v,k);n=mix(n,mat3(M)*nn,k);
#ifdef MAP
 X=mix(X,mat3(M)*bx,k);Y=mix(Y,mat3(M)*by,k);
#endif
 }/* the robe of a fallen one has nobody inside: it sinks to the floor in folds and does not stand like a bell */if(b==0&&(b2==12||b2==13)&&texelFetch(uBT,ivec2(110,r),0).w>3.5){/* dead it hangs between both legs, not on one or the other */mat4x3 Mo=bone(25-b2,r);float o_=.5*(1.-smoothstep(0.,.20,abs(v.x)))+.16;p+=k*o_*(Mo*v-bone(b2,r)*v);n=normalize(n+k*o_*(mat3(Mo)*nn-mat3(bone(b2,r))*nn));float A=(1.-smoothstep(.30,.62,bone(0,r)[3].y))*smoothstep(.02,.62,k),L=.105+.035*sin(v.x*31.+v.y*5.)*sin(v.z*27.+1.),h=max(p.y,0.),e=exp(-h/L);p.y=mix(p.y,.012+L*(1.-e),A);n=normalize(mix(n,vec3(n.x*max(e,.12),n.y,n.z*max(e,.12)),A)+1e-5);}`,LOOK='gFl=texelFetch(uBT,ivec2(108,r),0);gTi=texelFetch(uBT,ivec2(109,r),0);gDis=texelFetch(uBT,ivec2(110,r),0).x;',LKV='flat out vec4 gFl,gTi;flat out float gDis;',
/* a body laid flat along the light: only its outline matters */
FLAT_='vec4 sd=texelFetch(uBT,ivec2(110,r),0);p.x=-p.x;p.xz+=sd.yz*max(p.y,0.);p.y=.018;ga=.62*(1.-abs(sd.x))*(1.-mod(sd.w,2.));gl_Position=uVP*vec4(p,1);/* far away the outline melts into a spot */ga*=smoothstep(18.,13.,gl_Position.w);/* under a grey sky a shadow is dark at the feet and is gone before the head: measured on the floor, so that folds lying over each other agree */{vec4 ft=texelFetch(uBT,ivec2(111,r),0);gq=(p.xz-ft.xy)*ft.z;}';
const BV=[VH+PAR+FET+LKV+`uniform int uI0;in vec3 a0;in vec4 a1;in vec4 a2;in uvec2 a3;out vec3 p;out vec3 n;out vec3 q;out vec3 c;out float w;out float sx;flat out int m;
#ifdef MAP
in vec2 a4;in vec3 a5;out vec2 uv;out vec3 X;out vec3 Y;
#endif
void main(){${SKIN}sx=a0.x*2.6;n.x=-n.x;p.x=-p.x;
#ifdef MAP
 uv=a4;X.x=-X.x;Y.x=-Y.x;
#endif
 gl_Position=uVP*vec4(p,1);q=a0*2.6+(a3.y>=7u?0.:float(b)*.07);c=pow(a2.rgb,vec3(1.25));w=mod(wt(b,r),8.);m=int(a3.y);${LOOK}}`,
LIB+LIT+`in vec3 p;in vec3 n;in vec3 q;in vec3 c;in float w;in float sx;flat in int m;out vec4 o;
#ifdef MAP
in vec2 uv;in vec3 X;in vec3 Y;uniform sampler2D uKc,uKn;uniform float uHb;
#endif
void main(){vec3 N=normalize(n),k=c;int M=m;float W=w;
#ifdef MAP
 /* the finished skin: colour, relief and gloss were carved once; here they are only laid on */
 {vec4 a=texture(uKc,uv,-.5);vec4 t_=texture(uKn,uv,-.5);vec2 t=t_.xy*2.-1.;vec3 x=normalize(X),y=normalize(Y);k=a.rgb*a.rgb;N=normalize(x*t.x+y*t.y-cross(x,y)*sqrt(max(1.-dot(t,t),.002)));gls=a.a;
#ifdef FOE
 /* what is iron and what is not is written point by point, so the seams between them are as clean as the picture */
 if(m!=3){if(gls>.5){M=gls>.75?2:5;gls=(gls-(gls>.75?.75:.5))*4.;}else{M=m==6||m==13||m==14?6:m==4?4:1;gls*=2.;}}
 {/* an open wound is dark meat round a pale bone, not a lamp */float rd=smoothstep(.05,.20,k.r-2.4*max(k.g,k.b));if(rd>0.){
#ifdef LITE
 k=mix(k,vec3(.050,.0060,.0060),rd);
#else
 k=mix(k,meat(q),rd);
#endif
 if(M==3)M=4;gls=mix(gls,.55,rd);}}
#else
 if(uHb>.5){if(m==7)emb=t_.z;else if(m!=3&&m!=8&&m!=9){if(gls>.5){M=gls>.75?2:5;gls=(gls-(gls>.75?.75:.5))*4.;}else{M=m==10?10:m==4||m==6?m:1;gls*=2.;}}}
 else if(m==16)M=gls>.5?2:5;else if(m==17)M=gls>.5?4:1;else if(m==10||m==11&&q.y>1.56)/* the line of the hair is drawn, not cut by corners */M=gls>.94?10:11;
#endif
 }
#endif
#ifndef SOLB
 if(gDis>1.5){float e=sx*(gDis>2.5?1.:-1.)+.030*(vn(q.yz*17.)-.5)+.012*(vn(q.yz*61.)-.5);if(e<0.)discard;if(dot(N,uEye-p)<0.){N=-N;k=meat(q);M=4;W=0.;}else W=max(W,smoothstep(.10,.0,e)*1.1);}
#endif
#ifdef FOE
#ifdef LITE
#define VSN .5
#else
#define VSN vn(q.xz*31.+q.y*9.)
#endif
 if(uHz>.3&&M!=3){/* snow on shoulders, hoods and helmets */float s_=smoothstep(.55,.90,N.y+(VSN-.5)*.70)*smoothstep(1.22,1.45,q.y)*step(q.y,1.98)*step(length(q.xz),.34)*step(float(m),17.5)*(1.-W);if(s_>0.){k=mix(k,vec3(.120,.127,.140),s_*.85);gls*=1.-s_*.8;if(s_>.5&&(M==2||M==5))M=1;}}
#endif
 o=shade(p,N,k,M,W,q);}`],DEF=(s,d)=>s.replace('#version 300 es\n','#version 300 es\n'+d.map(x=>'#define '+x+'\n').join('')),pBody=prog(...BV),/* he who wears a finished skin */pMap=()=>pMap.p||(pMap.p=prog(DEF(BV[0],['MAP']),DEF(BV[1],['MAP']))),pFoeM=()=>pFoeM.p||(pFoeM.p=prog(DEF(BV[0],['MAP']),DEF(BV[1],['MAP','FOE']))),pFoeN=()=>pFoeN.p||(pFoeN.p=prog(DEF(BV[0],['MAP']),DEF(BV[1],['MAP','FOE','SOLB']))),/* the same for those who stand far off and for the older dead: no shadow is sought on them, wounds are one stain, the moving lights only colour them */pFarM=()=>pFarM.p||(pFarM.p=prog(DEF(BV[0],['MAP']),DEF(BV[1],['MAP','FOE','LITE']))),pFarN=()=>pFarN.p||(pFarN.p=prog(DEF(BV[0],['MAP']),DEF(BV[1],['MAP','FOE','SOLB','LITE']))),/* mortals: without the skin of gods; and whole ones, which never let anything through, so the chip skips all that is hidden */pFoe=prog(BV[0],DEF(BV[1],['FOE'])),pFoeS=prog(BV[0],DEF(BV[1],['FOE','SOLB']));
const CV_=[VH+FET+LKV+`in vec3 a0;in vec3 a1;in vec4 a2;in vec3 a3;in float a4;in float a5;out vec3 p;out vec3 n;out vec4 t;out vec4 c;void main(){int r=int(a4+.5);p=a0;p.x=-p.x;n=a1;n.x=-n.x;t=a2;c=vec4(a3,a5);gl_Position=uVP*vec4(p,1);${LOOK}}`,
LIB+LIT+`in vec3 p;in vec3 n;in vec4 t;in vec4 c;out vec4 o;float e_(float x){return min(x,1.-x);}void main(){float s=t.x*7.3,rg=t.z*(.35*abs(fract(s)-.5)*2.+.55*h2(vec2(floor(t.x*9.+40.),3.))+.25*h2(vec2(floor(t.x*23.+90.),7.)));bool gh=t.w>1.5&&t.z>.6;float sd=t.z*61.;if(t.w>2.5){}else if(gh){float a=vn(vec2(t.x*64.+sd,t.y*1.6)),b=vn(vec2(t.x*19.+sd*2.,t.y*1.1));float a5=vn(vec2(t.x*170.+sd*5.,t.y*1.3));if(t.y>1.-.40*b-.12*a-.14*a5||min(a,a5+.06)<.05+.36*t.y*t.y*t.y+.12*smoothstep(.15,.6,t.y)||e_(t.x)<(.03*a+.035*a5)*(1.+2.*t.y))discard;}else{if(t.y>1.-rg)discard;if(abs(t.z-.24)<.005&&e_(t.x)<.012+.055*vn(vec2(t.y*19.,step(.5,t.x)*7.+2.))*(.3+t.y))discard;}if(t.z>.45&&t.w<1.5&&abs(t.x-.5+.05*(vn(vec2(t.y*7.,3.))-.5))<(.055+.135*smoothstep(.0,.20,t.y)+.05*vn(vec2(t.y*26.,step(.5,t.x)*9.)))*smoothstep(.40,.29,t.y))discard;if(abs(t.z-.33)<.006&&t.w<1.5&&/* worn through, not punched. Only the lord's own cloth: on a broad robe it looked like a grid */vn(t.xy*vec2(17.,21.)+sd)*.75+vn(t.xy*vec2(61.,70.))*.25>.965-.20*smoothstep(.60,1.15,t.y))discard;
 vec3 N=normalize(n);if(dot(N,uEye-p)<0.)N=-N;bool hr=t.w>1.5;vec3 k=c.rgb;float e=min(t.x,1.-t.x);
 if(t.w>2.5){float x=t.x*2.,q=sin(x*3.14159),a=vn(vec2(q*17.+t.y*3.,t.y*9.)),b=vn(vec2(q*46.,t.y*30.+3.)),v=vn(vec2(q*7.+4.,t.y*7.));N=normalize(N+uR3*(a-.5)*1.1+uU3*(b-.5)*.35);k*=.14+.80*a*(.4+b);k+=vec3(.013,.012,.017)*smoothstep(.46,.50,v)*smoothstep(.56,.51,v);}else if(gh){/* single hairs gathered into locks. Light runs across them, not along: a sharp white line where it glances off, a broad soft one that has been inside the hair and has taken its colour */float w=fwidth(t.x),fx=t.x+.014*(vn(vec2(t.x*17.+sd,t.y*4.))-.5)*(t.y+.2),a=vn(vec2(fx*105.+sd,t.y*2.4)),a2=vn(vec2(fx*280.+sd*3.,t.y*1.7)),b=vn(vec2(fx*24.+sd,t.y*1.5));a=mix(a,.5,smoothstep(.45,1.5,w*105.));a2=mix(a2,.5,smoothstep(.35,1.1,w*280.));
  vec3 T=vec3(.02,-1.,.03);T=normalize(T-N*dot(T,N)*.96);vec3 V=normalize(uEye-p),L1=normalize(vec3(-.35,.62,.70)),L2=normalize(vec3(.62,.50,-.45));float sh=.42*(a-.5)+.30*(a2-.5);N=normalize(N+uR3*((b-.5)*1.0+(a-.5)*.45));vec3 T1=normalize(T-N*(.10-sh)),T2=normalize(T+N*(.16+sh));float d1=dot(T1,normalize(L1+V)),d2=dot(T2,normalize(L1+V)),d3=dot(T1,normalize(L2+V)),s1=pow(1.-d1*d1,60.),s2=pow(max(1.-d2*d2,0.),12.),s3=pow(max(1.-d3*d3,0.),46.);
  bool wh=c.r>.1;float rt_=smoothstep(.0,.13,t.y);vec3 b0=k;k*=(wh?.82:1.)*(.24+1.0*a*(.35+b)+.62*(a2-.5))*mix(.55,1.,rt_);k+=b0*s2*(wh?.12:1.1)*(.3+a);k+=(wh?vec3(.078,.084,.108):vec3(.052,.056,.070))*(s1+.6*s3)*(.25+a*a*1.6)*(.5+a2)*rt_;k=mix(k,c.r>.1?k*.55:vec3(.060,.0035,.0045),smoothstep(.62,1.,t.y+.5*(b-.5))*.75);}else if(hr)k*=.62+.75*vn(vec2(t.x*30.,t.y*3.));else{k*=t.z<.21?.86+.28*vn(t.xy*vec2(14.,22.)):.75+.5*vn(t.xy*vec2(14.,22.));if(t.z<.21){/* heavy wool gathered under the belt: folds run down and open out, the hem is only darker and rubbed. Those of high birth have a thread of old gold along it */float fd=sin(t.x*15.+2.1*sin(t.y*2.4+1.)+t.y*1.8),f2=sin(t.x*33.+t.y*3.+2.*vn(t.xy*3.));N=normalize(N+uR3*(fd*.44+f2*.17)*(.80-.30*t.y));k*=(.76+.27*fd+.09*f2)*(.55+.45*smoothstep(.0,.13,t.y))*(.86+.28*vn(t.xy*vec2(170.,30.)));k*=1.-.45*smoothstep(.075,.040,e+.03*vn(t.yy*vec2(23.,1.)));if(t.z<.18&&abs(e-.088)<.011)k=mix(k,vec3(.150,.108,.044)*(.75+.3*fd),.35+.55*vn(t.yy*vec2(60.,1.)));}if(abs(t.z-.24)<.005){/* old linen torn from something larger: no border, folds gathered under the belt, a coarse thread, stains */float fd=sin(t.x*17.+1.8*sin(t.y*3.1+1.)+t.y*2.2),f2=sin(t.x*31.+t.y*3.7+2.*vn(t.xy*3.)),q=.55-.25*t.y;N=normalize(N+uR3*(fd*.46+f2*.22)*q);k*=(.62+.30*fd+.13*f2)*(.70+.55*vn(t.xy*vec2(9.,5.)))*(.80+.40*vn(t.xy*vec2(150.,24.)));k*=.55+.45*smoothstep(.0,.16,t.y);k=mix(k,vec3(.026,.017,.012),.55*smoothstep(.36,.86,.7*vn(t.xy*vec2(4.5,6.)+3.)+.3*vn(t.xy*vec2(17.,21.))));k=mix(k,vec3(.030,.022,.016),.7*smoothstep(.50,1.,t.y+.3*vn(t.xy*7.)));}else if(t.z<.21)k=mix(k,vec3(.044,.032,.024),smoothstep(.45,1.05,t.y+.4*vn(t.xy*9.)-.1)*.8);else {k=mix(k,vec3(.0075,.0060,.0070),.30+.45*vn(t.xy*vec2(5.,3.)));k*=.80+.40*vn(t.xy*vec2(60.,9.));k=mix(k,vec3(.012,.009,.010),smoothstep(.55,1.,t.y+.35*vn(t.xy*vec2(11.,7.))-.12)*.75);if(abs(t.z-.33)<.002)k=mix(k,vec3(.105,.0055,.0065),smoothstep(.42,1.02,t.y+.45*(vn(vec2(t.x*34.,t.y*2.2))-.5)+.2*(vn(t.xy*vec2(9.,6.))-.5))*.92);}}
 if(gh)/* light goes through loose hair: its underside is never black */{N.y=abs(N.y)+.35;N=normalize(N);}
 o=shade(p,N,k,hr&&!gh&&!(t.w>2.5&&t.z>.25)?4:1,c.a,vec3(t.x*.5,t.y,0.));}`],pCloth=prog(...CV_),pClothF=prog(CV_[0],DEF(CV_[1],['FOE','CLO']));
const FS1=`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1);}`,FSH=`#version 300 es
precision mediump float;flat in float ga;in vec2 gq;out vec4 o;void main(){o=vec4(0,0,0,ga*smoothstep(2.15,.10,length(gq)));}`;
const INS='uniform int uI0;in vec3 a0;in vec4 a1;in vec4 a2;in uvec2 a3;';
const pDepth=prog(VH+PAR+FET+INS+`void main(){vec3 p,n;${SKIN}p.x=-p.x;gl_Position=uVP*vec4(p,1);}`,FS1);
/* the beast smells what lives behind the stone: a cold shape and a heart that beats in it. Only the living have the mark in their row */
const pSense=prog(VH+PAR+FET+INS+`out vec3 q;out vec3 m;out vec3 h;flat out float ph;void main(){vec3 p,n;${SKIN}vec4 sd=texelFetch(uBT,ivec2(110,r),0);vec3 c=bone(2,r)*vec4(-.03,1.30,.05,1.);c.x=-c.x;h=c;ph=c.x*.7+c.z*.4;p.x=-p.x;n.x=-n.x;q=p;m=n;gl_Position=mod(sd.w,4.)<1.5?vec4(9,9,9,1):uVP*vec4(p,1);}`,`#version 300 es
precision highp float;in vec3 q;in vec3 m;in vec3 h;flat in float ph;uniform vec3 uEye;uniform float uT;uniform float uSn;uniform float uSr;out vec4 o;void main(){vec3 V=normalize(uEye-q);float f=pow(1.-abs(dot(normalize(m),V)),1.5);/* far away he is only a spark: let it be brighter */f=min(1.,f+.42*smoothstep(7.,24.,distance(uEye,q)));float t=fract(uT*1.55+ph),b=exp(-t*7.)+.65*exp(-abs(t-.24)*13.);vec2 e=vec2(length((q-h).xz-V.xz*dot((q-h).xz,V.xz)),q.y-h.y-.06);float g=exp(-dot(e,e)*46.)*(.40+.80*b);
 vec3 c=mix(vec3(.10,.13,.34),vec3(.66,.76,1.),f)+vec3(1.,.13,.07)*g;/* the lord of blood sees only what beats in them, and only near him */if(uSr>.5){c=mix(vec3(.10,.012,.012),vec3(.42,.040,.030),f)+vec3(.85,.10,.05)*g;f*=.7;}o=vec4(c,clamp(.46+.50*f+.60*g,0.,.96)*uSn*(uSr>.5?smoothstep(24.,17.,distance(uEye,q)):1.));}`);
const pLay=prog(VH+PAR+FET+INS+`flat out float ga;out vec2 gq;void main(){vec3 p,n;${SKIN}${FLAT_}}`,FSH);
const pDepthC=prog(VH+`in vec3 a0;in vec4 a2;out vec2 t;void main(){t=a2.xy;gl_Position=uVP*vec4(-a0.x,a0.yz,1);}`,`#version 300 es
precision highp float;in vec2 t;out vec4 o;void main(){if(t.y>.95)discard;o=vec4(1);}`);
const pLayC=prog(VH+FET+`in vec3 a0;in float a4;flat out float ga;out vec2 gq;void main(){int r=int(a4+.5);vec3 p=a0;${FLAT_}}`,FSH);
const PV=`#version 300 es
in vec2 a0;out vec2 v;void main(){v=a0*.5+.5;gl_Position=vec4(a0,0,1);}`;
const pBloom=prog(PV,`#version 300 es
precision highp float;in vec2 v;uniform mediump sampler2D uC;uniform vec4 uK;uniform vec2 uRs;out mediump vec4 o;void main(){mediump vec3 s=vec3(0);if(uK.z>0.){for(int i=0;i<4;i++){mediump vec3 c=texture(uC,min((v+(vec2(i&1,i>>1)-.5)*uK.xy*2.)*uRs,uRs-uK.xy)).rgb;mediump float m=max(c.r,max(c.g,c.b));s+=c*smoothstep(.62,1.35,m)*.27/(1.+.16*m);}}else{/* one round blur instead of two long ones */s=texture(uC,v).rgb*.16;for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt(float(i)+.8)*1.55;s+=texture(uC,v+vec2(cos(a),sin(a))*r*uK.xy).rgb*(.115-.0075*float(i));}}o=vec4(s,1);}`);
/* the look along an edge: where light and dark meet, the colour is gathered in the direction the edge runs */
const pEdge=()=>pEdge.p||(pEdge.p=prog(PV,`#version 300 es
precision highp float;in vec2 v;uniform mediump sampler2D uC;uniform vec4 uK;out mediump vec4 o;
mediump vec3 at(vec2 q){return texture(uC,clamp(q,uK.xy*.5,uK.zw-uK.xy*.5)).rgb;}mediump float lu(mediump vec3 c){c=c/(1.+c);return sqrt(dot(c,vec3(.35,.50,.15)));}
void main(){vec2 q=v*uK.zw,e=uK.xy;mediump vec3 M=at(q);mediump float m=lu(M),a=lu(at(q+vec2(-e.x,-e.y))),b=lu(at(q+vec2(e.x,-e.y))),c=lu(at(q+vec2(-e.x,e.y))),d=lu(at(q+e)),lo=min(m,min(min(a,b),min(c,d))),hi=max(m,max(max(a,b),max(c,d)));
 if(hi-lo<max(.028,hi*.10)){o=vec4(M,1);return;}
 vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=1./(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008));g=clamp(g*r,-6.,6.)*e;
 mediump vec3 A=.5*(at(q-g*.16667)+at(q+g*.16667)),B=A*.5+.25*(at(q-g*.5)+at(q+g*.5));mediump float l=lu(B);o=vec4(l<lo||l>hi?A:B,1);}`));
/* the last look: cold ash everywhere, only blood and fire keep their colour */
const pPost=prog(PV,`#version 300 es
precision highp float;in vec2 v;uniform mediump sampler2D uC,uB2;uniform vec4 uK,uVg;uniform float uT,uSh,uVs;uniform vec2 uRs,uPxl;/* the smear: the middle that stays sharp and how strong it is at the edge; the push across; the blade from hand to tip and how far the tip has gone */uniform vec4 uMe,uMh,uMv;uniform float uMw;/* see 49-light.js */uniform mediump sampler2D uDt;uniform vec2 uDs;uniform float uDo;out mediump vec4 o;
mediump vec3 raw_(vec2 q){return texture(uC,clamp(q*uRs,uPxl*.5,uRs-uPxl*.5)).rgb;}
/* hard pixels of even size at any clarity: only the seam between two of them is blended */
mediump vec3 pic(vec2 q){q*=uRs;if(uK.w>.5){vec2 t=q/uPxl,i=floor(t),f=t-i-.5,r=.5-.5*uRs;q=(i+.5+(f-clamp(f,-r,r))/uRs)*uPxl;}return texture(uC,clamp(q,uPxl*.5,uRs-uPxl*.5)).rgb;}
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* enlarging with a soft cross of five looks: curves stay curves, edges stay crisp, no squares */
mediump vec3 big(vec2 q){vec2 P=q*uRs/uPxl,a=floor(P-.5)+.5,f=P-a,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,t0=(a-1.)*uPxl,t3=(a+2.)*uPxl,t=(a+w2/w)*uPxl,hi=uRs-uPxl*.5,lo=uPxl*.5;
 mediump vec3 A=texture(uC,clamp(vec2(t.x,t0.y),lo,hi)).rgb,B=texture(uC,clamp(vec2(t0.x,t.y),lo,hi)).rgb,C=texture(uC,clamp(t,lo,hi)).rgb,D=texture(uC,clamp(vec2(t3.x,t.y),lo,hi)).rgb,E=texture(uC,clamp(vec2(t.x,t3.y),lo,hi)).rgb;
 mediump float a1=w.x*w0.y,b1=w0.x*w.y,c1=w.x*w.y,d1=w3.x*w.y,e1=w.x*w3.y;mediump vec3 s=(A*a1+B*b1+C*c1+D*d1+E*e1)/(a1+b1+c1+d1+e1);return max(s+clamp((C-(A+B+D+E)*.25)*.38,-.09,.09),0.);}
void main(){vec2 d=v-.5;mediump vec3 c;if(uK.w>1.5)c=big(v);else c=pic(v);if(uSh>.5&&uK.w<1.5){vec2 e=uPxl/uRs;vec3 m=(pic(v+vec2(e.x,0))+pic(v-vec2(e.x,0))+pic(v+vec2(0,e.y))+pic(v-vec2(0,e.y)))*.25;c=max(c+clamp((c-m)*.55,-.10,.10),0.);}
 if(uK.x>0.){float a=uK.x*.012*dot(d,d)*4.;c.r=pic(v+d*a*2.).r;c.b=pic(v-d*a*2.).b;}
 float asp=uPxl.y/uPxl.x;if(uMe.z>.004){vec2 e=v-uMe.xy;float m=smoothstep(.30,.74,length(e*vec2(1.18,1.)));if(m>.01){vec2 s=(e*uMe.z*.115+uMh.zw*uMe.w)*m;float j=hh(gl_FragCoord.xy)/8.;vec3 a=vec3(0);for(int i=0;i<8;i++)a+=raw_(v-s*(float(i)/8.+j));c=mix(c,a/8.,smoothstep(.0,.35,m));}}
 if(uMw>0.){/* only the steel is smeared, and only along its own way; the hand hardly moves, the tip flies */vec2 k=vec2(asp,1.),h=uMv.xy*k,b=(uMh.xy-uMv.xy)*k,q=v*k-h;float t=clamp(dot(q,b)/max(dot(b,b),1e-5),0.,1.06);vec2 V=uMv.zw*k*t,d=q-b*t;float L=length(V);if(L>.004&&dot(d,d)<.09){vec2 n=V/L;float s=dot(d,n),r=length(d-n*s),x=max(abs(s)-L*.5,0.)+r,m=smoothstep(uMw,uMw*.35,x);if(m>.01){vec2 z=V/k;float j=hh(gl_FragCoord.xy+7.)/7.;vec3 a=vec3(0);for(int i=0;i<7;i++)a+=raw_(v+z*(float(i)/7.+j-.5));c=mix(c,a/7.,m*.85);}}}
 if(uDo>0.){mediump vec4 q=texture(uDt,v*uDs);q.rgb*=q.rgb;/* what shines by itself is not darkened */c=c*mix(q.a,1.,smoothstep(.75,1.5,max(c.r,c.g)))+q.rgb/max(1.-q.rgb,.1);}
 c+=texture(uB2,v).rgb*vec3(.80,.60,.54);{/* like film: the bright bends softly, and what is very bright pales */mediump vec3 x=max(c-.68,0.);c=min(c,.68)+.32*(1.-exp(-x*2.6));}c=pow(c,vec3(.84));mediump float g=dot(c,vec3(.33,.47,.20)),rd=clamp((c.r-max(c.g,c.b))*3.2,0.,1.);c=mix(mix(vec3(g)*vec3(1.02,.99,.98),c,.50),c,rd);
 c=mix(c,vec3(g)*vec3(1.15,.55,.52),uK.y);c=mix(c,c*c*(3.-2.*c),.42);c*=1.-.62*smoothstep(.30,.86,length(d*vec2(1.,.92)));c=max(c,0.);if(uK.z!=1.)c=pow(c,vec3(1./uK.z))*mix(1.,uK.z,.35);c=max(c+(hh(floor(gl_FragCoord.xy)+fract(floor(uT*15.)*.137)*61.)-.5)*.014*(1.-g),0.);c=mix(c,uVg.rgb,uVg.a*clamp((length((v-vec2(.5,.52))/vec2(.707,.735))-uVs)/(1.-uVs),0.,1.));o=vec4(c,1);}`);
/* the flame is filmed at the start: 8x8 pictures, each shows heat and thickness; the last runs into the first */
const fbT=gl.createTexture();{const T=gl.TEXTURE_2D,N=1024;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(T,fbT);gl.texStorage2D(T,8,gl.RG8,N,N);const f=gl.createFramebuffer(),v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,T,fbT,0);const p=prog(`#version 300 es
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(q,0,1);}`,`#version 300 es
precision highp float;out vec4 o;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* y closes on itself after w cells, so the rise can run for ever */float n(vec2 p,float w){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);float a=mod(i.y,w),b=mod(i.y+1.,w);return mix(mix(h(vec2(i.x,a)),h(vec2(i.x+1.,a)),f.x),mix(h(vec2(i.x,b)),h(vec2(i.x+1.,b)),f.x),f.y);}
void main(){vec2 g=gl_FragCoord.xy/128.,c=floor(g),u=fract(g);float t=(c.y*8.+c.x)/64.,y=u.y,x=(u.x-.5)*2.;
 /* tongues: slow wide swaying, then quick curls, each rising a whole number of its own cells */
 float s=(n(vec2(3.,y*2.-t*4.),4.)-.5)*.9*y+(n(vec2(7.,y*5.-t*8.),8.)-.5)*.35*y;x+=s;
 vec2 w=vec2(n(vec2(x*2.2+11.,y*3.-t*8.),8.),n(vec2(x*2.2+31.,y*3.-t*8.),8.))-.5;vec2 q=vec2(x,y)+w*vec2(.42,.30)*(.25+y);
 float a=n(vec2(q.x*3.1+5.,q.y*3.2-t*8.),8.)*.50+n(vec2(q.x*6.7+19.,q.y*6.4-t*16.),16.)*.28+n(vec2(q.x*14.+3.,q.y*13.-t*32.),32.)*.15+n(vec2(q.x*29.,q.y*26.-t*64.),64.)*.07;
 float wd=mix(.80,.05,pow(y,.75))*smoothstep(-.06,.16,y)+.02,e=1.-abs(q.x)/max(wd,.001);float d=e*1.05+(a-.46)*(1.3+2.1*y)-y*y*.80-smoothstep(.55,.95,abs(u.x*2.-1.))*.8;
 float al=smoothstep(.02,.42,d)*smoothstep(1.,.80,y)*smoothstep(.0,.05,y)*smoothstep(1.,.86,abs(u.x*2.-1.));float ht=clamp(d*1.15-.34*y+(a-.5)*.6,0.,1.);ht*=smoothstep(.0,.10,y)*.75+.25;o=vec4(ht,al,0,1);}`);gl.useProgram(p.p);gl.viewport(0,0,N,N);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);gl.deleteFramebuffer(f);gl.deleteVertexArray(v);gl.deleteProgram(p.p);gl.generateMipmap(T);gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(T,gl.TEXTURE_MAX_LEVEL,3);gl.texParameteri(T,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.bindTexture(T,null)}
const pFire=prog(VH+`uniform vec3 uO,uR,uU;uniform vec2 uZ;in vec2 a0;out vec2 t;void main(){t=vec2(a0.x,1.-a0.y);gl_Position=uVP*vec4(uO+uR*(a0.x-.5)*uZ.x+uU*(1.-a0.y)*uZ.y,1);}`,
LIB+`in vec2 t;uniform float uP,uHl;uniform sampler2D uFb;out vec4 o;void main(){if(uHl<.5){/* a real flame, filmed once: sixty-four pictures that run in a ring */float T=fract(uT*.62+uP*.137)*64.,i=floor(T);vec2 z=vec2(uP>3.&&fract(uP*.27)>.5?1.-t.x:t.x,t.y);z=clamp(z,.004,.996);vec2 A=vec2(mod(i,8.),floor(i/8.)),j=vec2(0.);float k=mod(i+1.,64.);j=vec2(mod(k,8.),floor(k/8.));vec2 f=mix(texture(uFb,(A+z)/8.).rg,texture(uFb,(j+z)/8.).rg,T-i);float h=f.r,a=f.g;if(a<.012)discard;vec3 c=mix(vec3(.80,.115,.018),vec3(1.90,.66,.11),smoothstep(.06,.40,h));c=mix(c,vec3(3.1,1.95,.74),smoothstep(.42,.95,h));if(uBi>.5)c=c.gbr;o=vec4(c*a,a*.55);return;}vec2 q=t;float y=q.y,x=(q.x-.5)*2.;x+=(vn(vec2(y*3.-uT*3.,uP))-.5)*y*1.1;float n=vn(vec2(q.x*6.+uP,y*4.5-uT*4.2))*.6+vn(vec2(q.x*13.,y*9.-uT*6.5+uP))*.4;
 float w=(1.-y)*.78*smoothstep(-.12,.16,y);float f=(w-abs(x))*1.7+(n-.5)*1.35*(.35+y)-y*.15;if(uHl>0.){/* blood climbs from the crown like a second pair of horns made of water */
 vec2 Q=vec2((t.x-.5)*2.,1.-0.);float Y=t.y,g=0.,gx=0.;for(int i=0;i<9;i++){float k=float(i),h=h2(vec2(k+uP,1.3)),x0=(k-4.)/4.6,H=(.50+.42*h)*(1.-.45*x0*x0)*(.86+.14*sin(uT*(1.7+h)+k*2.1));float xx=x0*(.52+.34*Y)+.10*sin(Y*7.-uT*3.1+k*1.9)*Y+.035*sin(Y*17.-uT*5.+k);float yh=clamp(Y/H,0.,1.),w=(.074*(1.-yh*yh)+.004)*smoothstep(-.02,.16,Y)*(.55+.90*vn(vec2(Y*13.-uT*5.2,k*3.7)));float d=1.-abs(Q.x-xx)/w;d=min(d,(H-Y)*16.);d-=smoothstep(.60,.78,vn(vec2(Y*8.5-uT*3.6,k*5.1+2.)))*smoothstep(.34,.66,Y/H)*2.2;
  for(int j=0;j<2;j++){float J=float(j),a=h2(vec2(k*2.7+J*5.,uP)),dy=fract(uT*(.62+.35*a)+a*5.),sx_=(a-.5)*1.1,px=x0*.62+sx_*dy*.55,py=.20+.30*h+1.55*dy*(.62-.52*dy)+.05;vec2 dp=vec2(Q.x-px,(Y-py)*.85);dp.y*=mix(.55,1.1,dy);d=max(d,1.-length(dp)/((.020+.022*h2(vec2(k,J+3.)))*(1.-dy*.55)));}
  if(d>g){g=d;gx=(Q.x-xx)/w;}}
 if(g<=.02)discard;float nx=clamp(gx,-1.,1.),rp=vn(vec2(gx*2.+Y*3.,Y*19.-uT*5.+uP))-.5;vec3 N=normalize(vec3(nx+rp*.55,rp*.7+.12,sqrt(max(1.-nx*nx,.03))));float s1=pow(max(dot(N,normalize(vec3(-.45,.50,.65))),0.),42.),s2=pow(max(dot(N,normalize(vec3(.60,.25,.60))),0.),24.);vec3 cc=mix(vec3(.330,.0080,.0100),vec3(.095,.0020,.0036),smoothstep(.05,.75,g))*(.75+.7*max(N.y,0.))+vec3(.70,.55,.55)*s1*.75+vec3(.34,.05,.04)*s2*.30;o=vec4(cc,1);return;}
 if(f<.06)discard;vec3 c=f>.62?vec3(1.,.93,.62):f>.38?vec3(1.,.66,.18):f>.2?vec3(.93,.33,.07):vec3(.52,.10,.05);if(uSh>.5)c=mix(mix(vec3(.45,.07,.03),vec3(.96,.36,.07),smoothstep(.06,.26,f)),vec3(1.,.90,.55),smoothstep(.24,.72,f));if(uBi>.5)c=vec3(c.g*c.g*.62,c.r*(.50+.50*c.g),c.g*.80);if(uHl>0.)c=mix(mix(vec3(.26,.014,.008),vec3(.86,.075,.014),smoothstep(.06,.30,f)),vec3(1.,.48,.10),smoothstep(.30,.80,f));o=vec4(c,1);}`);
/* sparks and blood: a round grain when it hangs, a long thread when it flies */
const pPt=prog(VH+`uniform vec3 uPx3;in vec4 a0;in vec4 a1;in vec3 a2;out vec4 c;out vec3 q;void main(){vec2 uPx=uPx3.xy;c=a1;vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec4 A=uVP*vec4(a0.xyz,1),B=uVP*vec4(a0.xyz-a2,1);if(A.w<.15||B.w<.15){gl_Position=vec4(9,9,9,1);return;}
vec2 a=A.xy/A.w*uPx,b=B.xy/B.w*uPx,d=a-b;float l=length(d),w=clamp(a0.w*uPx.y*uPx3.z/A.w,.55,uPx.y*(a1.a>3.5?.24:.030));d=l>.01?d/l:vec2(0,1);vec2 n=vec2(-d.y,d.x);float L=l/w;q=vec3(k.x,k.y>0.?1.:-1.-L,L);vec2 p=(k.y>0.?a+d*w:b-d*w)+n*k.x*w;gl_Position=vec4(p/uPx,A.z/A.w,1);}`,`#version 300 es
precision highp float;in vec4 c;in vec3 q;out vec4 o;uniform sampler2D uNz;float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uNz,(i+f+512.5)/1024.,0.).r;}
void main(){if(c.a>3.5){/* a sheet of blood: thick at the front, torn into strands behind, full of holes as it thins */float sd=floor(c.a)*7.31,ag=fract(c.a),y=(q.y+1.+q.z)/(2.+q.z),x=q.x,L_=1.+q.z*.5;
  /* it flies as a wave with a ragged crest: strands along the way of the blow, thin bridges between them, beads torn off at the end */
  float wv=x+.38*(vn(vec2(q.y*.75+sd,sd))-.5)*(1.4-y),lod=clamp(1.35-fwidth(q.x)*7.,0.,1.),n=vn(vec2(wv*3.1+sd,q.y*.62+sd*.7))*.62+mix(.5,vn(vec2(wv*7.5-sd,q.y*1.7+sd)),lod)*.38,w=mix(.50,.98,smoothstep(.05,.80,y)),E=1.-wv*wv/(w*w)-pow(abs(y*2.-1.04),5.);float f=E*.50+(n-.5)*1.80+(mix(.5,vn(vec2(wv*21.+sd,q.y*2.6)),lod)-.5)*.62-.05-ag*.66-.26*(1.-y);if(f<0.)discard;
  vec2 g=vec2(dFdx(f),dFdy(f));vec3 N=normalize(vec3(-g*5.,1.));float th=smoothstep(.0,.85,f),sp=pow(max(dot(N,normalize(vec3(-.42,.58,.70))),0.),18.);/* thin it lets the light through, thick it is almost black; the wet catches the light in small hard points */float fi=(vn(vec2(wv*17.+sd,q.y*5.-sd))-.5)*lod;N=normalize(N+vec3(fi*.9,-fi*.5,0.));sp=pow(max(dot(N,normalize(vec3(-.42,.58,.70))),0.),34.);float s2=pow(max(dot(N,normalize(vec3(.55,.42,.72))),0.),60.);o=vec4(mix(vec3(.165,.0052,.0060),vec3(.040,.0012,.0020),smoothstep(.0,.58,th))*(.62+.62*max(N.y,0.)+.18*fi)+vec3(.55,.46,.46)*sp*.30+vec3(.40,.30,.30)*s2*.18,1);return;}
 float t=q.y>0.?q.y:q.y<-q.z?1.:0.;float L=q.z,u=clamp(-q.y/max(L,.001),0.,1.),w=c.a>2.5?1.-.15*u:mix(1.,c.a>1.5||c.r>4.*c.g?.10:.45,sqrt(u)*step(.4,L));float x=q.x/w;float e=q.y>0.?q.y:max(-q.y-L,0.)/w;float d=x*x+e*e;if(d>1.)discard;if(c.a>1.5||c.r<.80&&c.r>4.*max(c.g,c.b)){/* a drop is a small dark lens */vec3 N=vec3(x,q.y>0.?e*.8:0.,sqrt(1.-d));float s=pow(max(dot(N,normalize(vec3(-.45,.55,.62))),0.),26.);o=vec4(c.rgb*.62*(.48+.46*N.y+.34*pow(1.-N.z,2.))+vec3(.55,.46,.46)*s*.34,1);}else if(max(c.r,max(c.g,c.b))<.05){/* and so is a drop of the dark */vec3 N=vec3(x,q.y>0.?e*.8:0.,sqrt(1.-d));float s=pow(max(dot(N,normalize(vec3(-.45,.55,.62))),0.),30.),s2=pow(max(dot(N,normalize(vec3(.62,.40,.45))),0.),44.);o=vec4(c.rgb*.5+vec3(.045,.052,.085)*pow(1.-N.z,2.)+vec3(.30,.33,.44)*s+vec3(.15,.12,.20)*s2,1);}else{float g=max(c.r,max(c.g,c.b));o=vec4(c.rgb*(1.15-.60*d)*(1.+1.5*smoothstep(.75,1.,g)*(1.-d)),1);}}`);
const pSw=prog(VH+`in vec3 a0;in vec2 a1;out vec2 t;void main(){t=a1;gl_Position=uVP*vec4(a0,1);}`,LIB+`in vec2 t;uniform vec3 uCo;out vec4 o;void main(){/* a veil of blood torn along the way of the blade, and only its very edge is hot */float y=t.y,k=1.-t.x,st=vn(vec2(y*34.,t.x*3.5+uT*2.))*.6+vn(vec2(y*83.,t.x*7.))*.4;float v=k*k*smoothstep(.12,.95,y)*(.16+.95*smoothstep(.38,.78,st));float e=smoothstep(.90,.985,y)*smoothstep(1.02,.99,y)*k;if(v+e<.012)discard;o=vec4(uCo*(v*.62+smoothstep(.70,.95,y)*k*k*.25)+(uCo*1.1+vec3(.85,.42,.24))*e*e*1.35,1);}`);
/* the wake of the axe: cold light along the edge, a breath of black behind it, blood for a stroke or two after a kill */
const pAxe=prog(VH+`in vec3 a0;in vec2 a1;out vec2 t;void main(){t=a1;gl_Position=uVP*vec4(a0,1);}`,LIB+`in vec2 t;uniform vec4 uCo;out vec4 o;void main(){float n=vn(vec2(gl_FragCoord.xy*.07+t.y*9.)),y=t.y*step(t.y,1.),k=max(0.,1.-t.x),f=k*smoothstep(.0,.30,y)*smoothstep(1.02,.90,y);float e=smoothstep(.45,.93,y)*k*k*(.60+.62*n);float s=f*(.30+.55*n)*(1.-.75*e);if(e+s<.02)discard;vec3 c=mix(vec3(.37,.41,.52),vec3(.30,.018,.016),uCo.x*(.55+.45*n));o=vec4(c*e*uCo.y,s*uCo.z);}`);

