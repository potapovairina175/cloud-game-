/* ---------- what never moves is counted once ----------
   At the start every stone gets its grain and relief written into ready pictures, and the whole floor - runes, cracks, stains,
   the dark at the foot of columns - into one large map. After that a point of the arena is a few looks into pictures. */
{const VQ=`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,vao=gl.createVertexArray(),fb=gl.createFramebuffer(),T2=gl.TEXTURE_2D,TA=gl.TEXTURE_2D_ARRAY,Z=256,FZ=2048,mip=n=>Math.floor(Math.log2(n))+1;
 gl.bindVertexArray(vao);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.STENCIL_TEST);
 const mk=(unit,arr,n)=>{const t=gl.createTexture(),K=arr?TA:T2;gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(K,t);arr?gl.texStorage3D(K,mip(n),gl.RGBA8,n,n,LAY):gl.texStorage2D(K,mip(n),gl.RGBA8,n,n);return t};
 // the stones: colour with grain, and relief
 const A=mk(9,1,Z),B=mk(7,1,Z),pT=prog(VQ,LIB+`in vec2 v;uniform sampler2DArray uTex;uniform float uL;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){vec3 t=vec3(v,uL);vec4 s=textureLod(uTex,t,0.);float e=1./128.,hx=(textureLod(uTex,t+vec3(e,0,0),0.).a-s.a)*2.,hy=(textureLod(uTex,t+vec3(0,e,0),0.).a-s.a)*2.,a=vn(v*61.),d=vn(v*143.+7.);vec3 c=s.rgb;
 bool lit=(abs(uL-6.)<.1||abs(uL-8.)<.1||abs(uL-12.)<.1)&&s.r>.44;if(!lit)c*=.74+.30*a+.22*d;o0=vec4(c*.75,s.a<.02?0.:1.);o1=vec4(vec2(-hx*1.7+(a-.5)*.16,-hy*1.7+(d-.5)*.16)*.25+.5,0.,1.);}`);
 gl.useProgram(pT.p);gl.uniform1i(pT.u.uTex,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(TA,tex);gl.texParameteri(TA,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.viewport(0,0,Z,Z);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
 for(let i=0;i<LAY;i++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,A,0,i);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,B,0,i);gl.uniform1f(pT.u.uL,i);gl.drawArrays(gl.TRIANGLES,0,3)}
 gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,null,0,0);gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
 // the floor
 const F=mk(8,0,FZ),NC=cols.length,pF=prog(VQ,LIB+`in vec2 v;uniform vec4 uPit[4];uniform vec3 uCo[${NC}];out vec4 o;void main(){vec2 q=(v-.5)*55.;float r=length(q),a=atan(q.y,q.x),c=1.,ru=0.,cr=0.,pz=0.;
  float ring=step(abs(r-7.35),.05)+step(abs(r-6.35),.05)+step(abs(r-2.05),.045)+step(abs(r-1.75),.03)+step(abs(r-10.4),.04)+step(abs(r-10.65),.03)+step(abs(r-17.2),.05)+step(abs(r-24.2),.05);
  float id=floor((a+3.14159)/6.28318*44.);vec2 g=vec2(fract((a+3.14159)/6.28318*44.)*7.,(r-6.42)/.86*8.);float gl=0.;
  if(g.y>1.&&g.y<7.&&g.x>1.5&&g.x<5.5){vec2 c2=floor(g);gl=step(.46,h2(c2+id*7.3))*step(.16,h2(vec2(id,3.)));gl=max(gl,step(abs(c2.x-3.),.1)*step(.35,h2(vec2(id,9.))));}
  float tri=9.;if(r<1.8)for(int i=0;i<4;i++){float an=float(i)*.7854+.39;tri=min(tri,abs(abs(dot(q,vec2(cos(an),sin(an))))-1.32)+step(1.75,r)*9.);}
  float sp=abs(fract((a+3.14159)/6.28318*8.)-.5)*r*.785;float m=clamp(ring+gl+step(tri,.035)+step(sp,.028)*(step(2.05,r)*step(r,6.35)+step(10.65,r)*step(r,17.2)*step(.25,vn(q*.8))),0.,1.);
  if(m>.5){c*=.30;ru=.55+.45*vn(q*3.);}
  if(r>9.){float ck=abs(vn(q*.62+20.)-.5),hot=smoothstep(9.,25.,r);if(ck<.016*hot){c*=.25;cr=hot;}else if(ck<.045*hot)c*=.62;}
  for(int i=0;i<4;i++)if(distance(q,uPit[i].xy)<uPit[i].z+1.95)pz=1.;
  c*=.62+.55*vn(q*.55+4.);c*=mix(1.,.54,smoothstep(.62,.72,vn(q*.8+11.))*.75);
  for(int i=0;i<${NC};i++){float d=distance(q,uCo[i].xy)-uCo[i].z*.8;if(d<1.6)c*=1.-.42*exp(-max(d,0.)*3.2);}
  o=vec4(c/1.25,ru,cr,pz);}`);
 gl.useProgram(pF.p);const pt4=new Float32Array(16);PITS.forEach((p,i)=>pt4.set([p[0],p[1],p[2],0],i*4));gl.uniform4fv(pF.u.uPit,pt4);gl.uniform3fv(pF.u.uCo,cols.flatMap(c=>[c[0],c[1],c[2]]));gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,T2,F,0);gl.viewport(0,0,FZ,FZ);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);gl.bindVertexArray(null);gl.deleteVertexArray(vao);gl.deleteProgram(pT.p);gl.deleteProgram(pF.p);
 const an=gl.getExtension('EXT_texture_filter_anisotropic');gl.activeTexture(gl.TEXTURE9);gl.bindTexture(TA,null);gl.activeTexture(gl.TEXTURE0);gl.deleteTexture(tex);tex=A;
 for(const[u,K,t]of[[0,TA,A],[7,TA,B],[8,T2,F]]){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(K,t);gl.generateMipmap(K);gl.texParameteri(K,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(K,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(an)gl.texParameterf(K,an.TEXTURE_MAX_ANISOTROPY_EXT,u===7?2:4);if(K===T2)for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(K,p,gl.CLAMP_TO_EDGE)}}
