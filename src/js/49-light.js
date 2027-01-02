/* ---------- depth ----------
   Two things the eye expects of real stone. Where surfaces meet, less of the sky gets in: under the feet, behind the shields,
   in the corners. And worn stone gives back what stands over it. Both are found from the depth of the finished scene, at half
   its size, and both belong to the place itself: nothing hangs in the air and nothing follows the eye. */
const DP={k:'',s:null,t:[],f:[]};let pDp_=null,pDb_=null;
/* how much the floor of a place shines: polished temple, worn fortress; snow and mud give nothing back */
const GLOSS={0:.95,2:.42},deepOn=()=>OPT.deep&&!PHONE&&!edOn;
function deepTex(){const k=TW+','+TH;if(DP.k===k)return;DP.k=k;for(const t of[DP.s,...DP.t])t&&gl.deleteTexture(t);const T=gl.TEXTURE_2D,mk=(f,w,h,m)=>{const t=gl.createTexture(),b=gl.createFramebuffer();gl.activeTexture(gl.TEXTURE13);gl.bindTexture(T,t);gl.texStorage2D(T,1,f,w,h);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(T,p,m);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(T,p,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,f===gl.RGBA8?gl.COLOR_ATTACHMENT0:gl.DEPTH_STENCIL_ATTACHMENT,T,t,0);return[t,b]};
 for(const b of DP.f)gl.deleteFramebuffer(b);const s=mk(gl.DEPTH24_STENCIL8,TW,TH,gl.NEAREST),a=mk(gl.RGBA8,(TW+1)>>1,(TH+1)>>1,gl.LINEAR),b=mk(gl.RGBA8,(TW+1)>>1,(TH+1)>>1,gl.LINEAR);DP.s=s[0];DP.t=[a[0],b[0]];DP.f=[s[1],a[1],b[1]]}
/* before the chip forgets the depth, it is laid aside */
function deepKeep(){if(!deepOn())return;deepTex();gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fbM);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,DP.f[0]);gl.blitFramebuffer(0,0,vw,vh,0,0,vw,vh,gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,fbM)}
const DPZ=`uniform highp sampler2D uD;uniform ivec2 uSz;float zat(ivec2 i){return 38./(190.1-(texelFetch(uD,clamp(i,ivec2(0),uSz-1),0).r*2.-1.)*189.9);}`;
function deepDraw(f){if(!deepOn())return;
 pDp_=pDp_||prog(PV,LIB+`in vec2 v;uniform mediump sampler2D uC;uniform vec3 uR,uU,uF;uniform vec2 uK,uRs;uniform float uGs;out vec4 o;`+DPZ+`
 vec3 at(vec2 q,float z){vec2 n=q*2.-1.;return(uF+uR*n.x*uK.x+uU*n.y*uK.y)*z;}
 vec3 pt(ivec2 i){return at((vec2(i)+.5)/vec2(uSz),zat(i));}
 void main(){ivec2 i=ivec2(gl_FragCoord.xy)*2;float z=zat(i);o=vec4(0,0,0,1);if(z>42.)return;vec3 P=pt(i);
  vec3 a=pt(i+ivec2(1,0))-P,b=P-pt(i-ivec2(1,0)),c=pt(i+ivec2(0,1))-P,d=P-pt(i-ivec2(0,1));vec3 N=normalize(cross(abs(dot(a,uF))<abs(dot(b,uF))?a:b,abs(dot(c,uF))<abs(dot(d,uF))?c:d));if(dot(N,P)>0.)N=-N;
  ivec2 g=ivec2(gl_FragCoord.xy)&3;int B[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);float j=(float(B[g.y*4+g.x])+.5)/16.,s=0.,R=min(1./(uK.y*z)*.5*float(uSz.y),.16*float(uSz.y));
  for(int k=0;k<10;k++){float h=(float(k)+j)/10.,t=(float(k)+j)*2.39996+j*6.2832;ivec2 q=i+ivec2(vec2(cos(t),sin(t))*(1.5+R*h));if(any(lessThan(q,ivec2(0)))||any(greaterThanEqual(q,uSz)))continue;vec3 V=pt(q)-P;float l=dot(V,V);s+=max(dot(V,N)-.012-.004*z,0.)/(l+.03)*max(1.-l/1.1,0.);}
  float ao=max(1.-s*.52,.20);ao=mix(ao,1.,smoothstep(22.,40.,z));vec3 rf=vec3(0);vec3 W=P+uEye;
  if(uGs>0.&&abs(W.y)<.05&&N.y>.9){vec3 V=normalize(P);float fr=pow(1.+V.y,3.);/* hands and years: the stone is worn unevenly */float w=vn(W.xz*.7)*.5+vn(W.xz*2.9)*.3+vn(W.xz*11.)*.2,k=uGs*(.30+.70*fr)*smoothstep(.22,.66,w);
   if(k>.01){vec2 m=vec2(vn(W.xz*6.),vn(W.xz*6.+31.))-.5;vec3 D=normalize(vec3(V.x+m.x*.05,-V.y,V.z+m.y*.05));float t=.10+.12*j,pt_=0.;for(int n=0;n<20;n++){vec3 S=P+D*t;float sz=dot(S,uF);vec2 q=vec2(dot(S,uR)/uK.x,dot(S,uU)/uK.y)/max(sz,.01)*.5+.5;if(sz<.2||q.x<0.||q.y<0.||q.x>1.||q.y>1.)break;float hz=zat(ivec2(q*vec2(uSz))),e=sz-hz;
     if(e>.02&&e<.25+.45*(t-pt_)+.10*t){float ed=smoothstep(0.,.08,min(min(q.x,1.-q.x),min(q.y,1.-q.y)));rf=texture(uC,q*uRs).rgb*k*ed*smoothstep(30.,12.,t);break;}pt_=t;t=t*1.30+.05;if(t>30.)break;}}}
  rf=min(rf,4.);o=vec4(sqrt(rf/(1.+rf)),ao);}`);
 pDb_=pDb_||prog(PV,`#version 300 es
precision highp float;uniform mediump sampler2D uA;out vec4 o;`+DPZ+`void main(){ivec2 i=ivec2(gl_FragCoord.xy);float z=zat(i*2),w=0.;mediump vec4 s=vec4(0);for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){ivec2 q=i+ivec2(x,y);float k=max(1.-abs(zat(q*2)-z)/(.05*z),.002);s+=texelFetch(uA,clamp(q,ivec2(0),uSz/2-1),0)*k;w+=k;}o=s/w;}`);
 gl.bindVertexArray(vS.v);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE13);gl.bindTexture(gl.TEXTURE_2D,DP.s);gl.viewport(0,0,vw>>1,vh>>1);
 let u=use(pDp_);gl.uniform1i(u.uD,13);gl.uniform2i(u.uSz,vw,vh);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texF||texR);gl.uniform1i(u.uC,1);gl.uniform2f(u.uRs,vw/TW,vh/TH);gl.uniform3fv(u.uR,rt);gl.uniform3fv(u.uU,up);gl.uniform3fv(u.uF,fw);gl.uniform2f(u.uK,W/H/f,1/f);gl.uniform1f(u.uGs,GLOSS[tm?0:bio]||0);gl.bindFramebuffer(gl.FRAMEBUFFER,DP.f[1]);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.useProgram(pDb_.p);u=pDb_.u;gl.uniform1i(u.uD,13);gl.uniform2i(u.uSz,vw,vh);gl.activeTexture(gl.TEXTURE14);gl.bindTexture(gl.TEXTURE_2D,DP.t[0]);gl.uniform1i(u.uA,14);gl.bindFramebuffer(gl.FRAMEBUFFER,DP.f[2]);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE1)}
/* the last look takes both */
function deepLook(u){const on=deepOn()&&DP.s;gl.uniform1f(u.uDo,on?1:0);gl.uniform1i(u.uDt,14);if(on){gl.activeTexture(gl.TEXTURE14);gl.bindTexture(gl.TEXTURE_2D,DP.t[1]);gl.uniform2f(u.uDs,(vw>>1)/((TW+1)>>1),(vh>>1)/((TH+1)>>1))}}
