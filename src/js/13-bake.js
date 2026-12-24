/* ---------- what never moves is counted once ----------
   At the start every stone gets its grain and relief written into ready pictures, and the whole floor - runes, cracks, stains,
   the dark at the foot of columns - into one large map. After that a point of the arena is a few looks into pictures. */
{const VQ=`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,vao=gl.createVertexArray(),fb=gl.createFramebuffer(),T2=gl.TEXTURE_2D,TA=gl.TEXTURE_2D_ARRAY,Z=256,mip=n=>Math.floor(Math.log2(n))+1;
 gl.bindVertexArray(vao);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.STENCIL_TEST);
 const mk=(unit,arr,n)=>{const t=gl.createTexture(),K=arr?TA:T2;gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(K,t);arr?gl.texStorage3D(K,mip(n),gl.RGBA8,n,n,LAY):gl.texStorage2D(K,mip(n),gl.RGBA8,n,n);return t};
 // the stones: colour with grain, and relief
 const A=mk(9,1,Z),B=mk(7,1,Z),pT=prog(VQ,LIB+`in vec2 v;uniform sampler2DArray uTex;uniform float uL;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){vec3 t=vec3(v,uL);vec4 s=textureLod(uTex,t,0.);float e=1./128.,hx=(textureLod(uTex,t+vec3(e,0,0),0.).a-s.a)*2.,hy=(textureLod(uTex,t+vec3(0,e,0),0.).a-s.a)*2.,a=vn(v*61.),d=vn(v*143.+7.);vec3 c=s.rgb;
 bool lit=(abs(uL-6.)<.1||abs(uL-8.)<.1||abs(uL-12.)<.1||abs(uL-16.)<.1)&&s.r>.44||uL>16.5&&uL<18.5&&s.g>.44||uL>21.5&&uL<22.5&&s.r>.42;if(!lit)c*=.74+.30*a+.22*d;o0=vec4(c*.75,s.a<.02?0.:1.);o1=vec4(vec2(-hx*1.7+(a-.5)*.16,-hy*1.7+(d-.5)*.16)*.25+.5,0.,1.);}`);
 gl.useProgram(pT.p);gl.uniform1i(pT.u.uTex,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(TA,tex);gl.texParameteri(TA,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.viewport(0,0,Z,Z);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
 for(let i=0;i<LAY;i++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,A,0,i);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,B,0,i);gl.uniform1f(pT.u.uL,i);gl.drawArrays(gl.TRIANGLES,0,3)}
 gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,null,0,0);gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);gl.bindVertexArray(null);gl.deleteVertexArray(vao);gl.deleteProgram(pT.p);
 const an=gl.getExtension('EXT_texture_filter_anisotropic');gl.activeTexture(gl.TEXTURE9);gl.bindTexture(TA,null);gl.activeTexture(gl.TEXTURE0);gl.deleteTexture(tex);tex=A;
 for(const[u,K,t]of[[0,TA,A],[7,TA,B]]){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(K,t);gl.generateMipmap(K);gl.texParameteri(K,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(K,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(an)gl.texParameterf(K,an.TEXTURE_MAX_ANISOTROPY_EXT,u===7?2:4);}}

/* the ground of a whole place, one large map: how dark, what glows, where the pits are */
const FLOORS=[`vec2 q=(v-.5)*55.;float r=length(q),a=atan(q.y,q.x),c=1.,ru=0.,cr=0.,pz=0.;
  float ring=step(abs(r-7.35),.05)+step(abs(r-6.35),.05)+step(abs(r-2.05),.045)+step(abs(r-1.75),.03)+step(abs(r-10.4),.04)+step(abs(r-10.65),.03)+step(abs(r-17.2),.05)+step(abs(r-24.2),.05);
  float id=floor((a+3.14159)/6.28318*44.);vec2 g=vec2(fract((a+3.14159)/6.28318*44.)*7.,(r-6.42)/.86*8.);float gl=0.;
  if(g.y>1.&&g.y<7.&&g.x>1.5&&g.x<5.5){vec2 c2=floor(g);gl=step(.46,h2(c2+id*7.3))*step(.16,h2(vec2(id,3.)));gl=max(gl,step(abs(c2.x-3.),.1)*step(.35,h2(vec2(id,9.))));}
  float tri=9.;if(r<1.8)for(int i=0;i<4;i++){float an=float(i)*.7854+.39;tri=min(tri,abs(abs(dot(q,vec2(cos(an),sin(an))))-1.32)+step(1.75,r)*9.);}
  float sp=abs(fract((a+3.14159)/6.28318*8.)-.5)*r*.785;float m=clamp(ring+gl+step(tri,.035)+step(sp,.028)*(step(2.05,r)*step(r,6.35)+step(10.65,r)*step(r,17.2)*step(.25,vn(q*.8))),0.,1.);
  if(m>.5){c*=.30;ru=.55+.45*vn(q*3.);}
  if(r>9.){float ck=abs(vn(q*.62+20.)-.5),hot=smoothstep(9.,25.,r);if(ck<.016*hot){c*=.25;cr=hot;}else if(ck<.045*hot)c*=.62;}
  for(int i=0;i<4;i++)if(distance(q,uPit[i].xy)<uPit[i].z+1.95)pz=1.;
  c*=.62+.55*vn(q*.55+4.);c*=mix(1.,.54,smoothstep(.62,.72,vn(q*.8+11.))*.75);
  for(int i=0;i<64;i++){float d=distance(q,uCo[i].xy)-uCo[i].z*.8;if(d<1.6)c*=1.-.42*exp(-max(d,0.)*3.2);}
  o=vec4(c/1.25,ru,cr,pz);`,`vec2 q=(v-.5)*70.;float ed=-99.,tr=-99.;LAND_ float r=length(q-vec2(GCX_)),c=1.,mo=0.,fu=0.,pz=0.;float n1=vn(q*.42+4.),n2=vn(q*1.7+9.),n3=vn(q*5.3);
  c*=.46+.62*n1+.30*n2;c*=mix(.55,1.30,smoothstep(-2.5,6.,ed));/* the trail is trodden mud */c*=1.+.30*smoothstep(-.6,1.6,tr-n2*1.6)*(1.-smoothstep(1.,5.,ed-tr));/* roots creep under the leaves */
  for(int k=0;k<3;k++){float s=.34+.27*float(k),w=abs(vn(q*s+vec2(vn(q*1.1)*.9,float(k)*17.))-.5);c*=1.+.34*smoothstep(.016,.006,w)-.44*smoothstep(.030,.016,w)*step(.012,w);}
  mo=smoothstep(.50,.70,vn(q*.55+21.)*.7+n2*.3);c*=mix(1.,.86+.3*n3,mo);
  /* a ring of small lights grows where the dead were buried in a circle */
  vec2 q0=q-vec2(GCX_);float a=atan(q0.y,q0.x);for(int k=0;k<2;k++){float R=k==0?6.35:2.05,N_=k==0?58.:22.,id=floor((a+3.14159)/6.28318*N_),aa=(id+.5)/N_*6.28318-3.14159+(h2(vec2(id,2.))-.5)*.06,rr=R+(h2(vec2(id,5.))-.5)*.34;float d=distance(q0,vec2(cos(aa),sin(aa))*rr);if(h2(vec2(id,8.))>.22)fu=max(fu,smoothstep(.075,.03,d)+.30*smoothstep(.42,.0,d));}
  {vec2 g=floor(q*1.6);float h=h2(g+3.);vec2 o2=(vec2(h2(g+11.),h2(g+17.))-.5)*.5;float d=distance(q,(g+.5+o2)/1.6);if(h>.90&&r>8.&&ed>-3.)fu=max(fu,(smoothstep(.055,.02,d)+.28*smoothstep(.30,.0,d))*step(.45,vn(q*.20+40.)));}
  for(int i=0;i<4;i++)if(distance(q,uPit[i].xy)<uPit[i].z+1.95)pz=1.;
  for(int i=0;i<120;i++){if(uCo[i].z<=0.)continue;float d=distance(q,uCo[i].xy)-uCo[i].z*.9;if(d<2.4)c*=1.-.52*exp(-max(d,0.)*1.9);}
  o=vec4(clamp(c/1.25,0.,1.),mo,min(fu,1.),pz);`];
function ground(k){const T2=gl.TEXTURE_2D,FZ=2048,NC=120,t=gl.createTexture(),fb=gl.createFramebuffer(),vao=gl.createVertexArray();gl.activeTexture(gl.TEXTURE8);gl.bindTexture(T2,t);gl.texStorage2D(T2,12,gl.RGBA8,FZ,FZ);
 const p=prog(`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,LIB+`in vec2 v;uniform vec4 uPit[4];uniform vec3 uCo[120];out vec4 o;void main(){`+FLOORS[k].replace('LAND_',()=>LANDG()).replaceAll('GCX_',()=>GCX())+'}');
 gl.bindVertexArray(vao);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.STENCIL_TEST);gl.disable(gl.CULL_FACE);gl.useProgram(p.p);const pt=new Float32Array(16).fill(999),co=new Float32Array(360);PITS.forEach((q,i)=>pt.set([q[0],q[1],q[2],0],i*4));cols.slice(0,120).forEach((c,i)=>co.set([c[0],c[1],c[2]],i*3));gl.uniform4fv(p.u.uPit,pt);gl.uniform3fv(p.u.uCo,co);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,T2,t,0);gl.viewport(0,0,FZ,FZ);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);gl.bindVertexArray(null);gl.deleteVertexArray(vao);gl.deleteProgram(p.p);
 gl.generateMipmap(T2);gl.texParameteri(T2,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(T2,gl.TEXTURE_MAG_FILTER,gl.LINEAR);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(T2,an.TEXTURE_MAX_ANISOTROPY_EXT,4);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(T2,q,gl.CLAMP_TO_EDGE);return t}
