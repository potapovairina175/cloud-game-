/* ---------- the craft ----------
   What makes a place real and costs nothing while one fights, because it is done once, when the place is raised:
   how much sky every corner sees (skyVol), walls laid stone by stone (mason), a floor whose every ridge already carries its light. */
/* the sky from every corner: the place is looked at from many sides of the sky, and a coarse block of air remembers how many of them reach it */
const SKYN=28,SKB=[96,20,96];let pSkv=null;
function*skyVol(v,cnt){pSkv=pSkv||prog(`#version 300 es
out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;v=q*.5+.5;gl_Position=vec4(q,0,1);}`,`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec2 v;uniform sampler2DShadow uS;uniform mat4 uM;uniform float uY,uW;out vec4 o;void main(){vec4 q=uM*vec4(v.x*72.-36.,uY,v.y*72.-36.,1.);q.xyz=q.xyz*.5+.5;q.z-=.004;o=vec4(uW*texture(uS,q.xyz));}`);
 const T3=gl.TEXTURE_3D,t=gl.createTexture(),fb=gl.createFramebuffer(),va=gl.createVertexArray(),n=768,sh=sunTex(n);gl.activeTexture(gl.TEXTURE6);gl.bindTexture(T3,t);gl.texStorage3D(T3,1,gl.R8,SKB[0],SKB[2],SKB[1]);for(const q of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(T3,q,gl.LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(T3,q,gl.CLAMP_TO_EDGE);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.clearColor(0,0,0,0);gl.disable(gl.SCISSOR_TEST);for(let y=0;y<SKB[1];y++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,t,0,y);gl.clear(gl.COLOR_BUFFER_BIT)}
 const M=new Float32Array(16);for(let i=0;i<SKYN;i++){const e=Math.sqrt((i+.5)/SKYN),a=i*2.39996,up_=Math.max(.13,Math.sqrt(1-e*e)),r=Math.sqrt(1-up_*up_),d=[Math.sin(a)*r,up_,Math.cos(a)*r];{const q=50,x=nrm(crs([0,1,0],d)),y=crs(d,x),D=q*1.5;M.fill(0);for(let j=0;j<3;j++){M[j*4]=x[j]/q;M[j*4+1]=y[j]/q;M[j*4+2]=-d[j]/D}M[15]=1}
  gl.bindFramebuffer(gl.FRAMEBUFFER,sunF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,sh,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.viewport(0,0,n,n);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(pSun.p);gl.uniformMatrix4fv(pSun.u.uVP,false,M);gl.bindVertexArray(v);gl.drawArrays(gl.TRIANGLES,0,cnt);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SKB[0],SKB[2]);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(pSkv.p);gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,sh);gl.uniform1i(pSkv.u.uS,10);gl.uniformMatrix4fv(pSkv.u.uM,false,M);gl.uniform1f(pSkv.u.uW,1/SKYN);gl.bindVertexArray(va);for(let y=0;y<SKB[1];y++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,t,0,y);gl.uniform1f(pSkv.u.uY,y-.5);gl.drawArrays(gl.TRIANGLES,0,3)}
  gl.disable(gl.BLEND);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,null);if(i%4===3)yield}
 gl.deleteTexture(sh);gl.deleteFramebuffer(fb);gl.deleteVertexArray(va);return t}
/* light where every corner knows how much sky it sees */
const SKYL=`uniform highp sampler3D uAo;float sky_(vec3 p,vec3 n){if(dot(p.xz,p.xz)>1225.)return .84;vec3 q=p+n*.62;float a=texture(uAo,vec3(q.xz/72.+.5,(q.y+1.)/20.)).r;return mix(clamp(a*1.32,0.,1.),1.,smoothstep(14.,19.,p.y));}
vec3 litS(vec3 p,vec3 N,vec3 n){float a=sky_(p,n);a=a*(.48+.52*a);vec3 s=(mix(uAm[0],uAm[1],.5+.5*N.y)+vec3(.030,.030,.034))*a;gSh=0.;float nl=dot(N,SUN);if(nl>0.){gSh=sunlit(p,n);s+=uAm[2]*nl*gSh;}for(int i=0;i<2;i++){vec3 d=uLP[i]-p;float l=dot(d,d),w=uLC[i].w;if(l<w*w){l=sqrt(l);float k=1.-l/w;s+=uLC[i].rgb*k*k*(max(dot(N,d/l),0.)*.9+.1)*.55;}}return max(s,vec3(.018));}
/* whatever goes down is lost in the mist */vec3 mistS(vec3 c,vec3 p){if(p.y>-.45)return c;float m=smoothstep(-1.2,-11.,p.y+(vn(p.xz*.09+uT*.02)-.5)*4.5);return mix(c,mix(uAm[3],uAm[4],.12),m);}
`;
/* a wall laid stone by stone. F: the frame (along, up, out), top(u): how high it still stands there; hole(u,y): where there is none. Every stone sits a little differently, and its joints are real */
function mason(cr,F,u0,u1,y0,top,o={}){const H=o.h||.66,Wd=o.w||1.25,dep=o.dep||.15,l=o.l||28,dirAt=m=>{const O=F(m,0,0);return(a,b,c)=>{const p=F(m+a*.02,b*.02,c*.02);return nrm([p[0]-O[0],p[1]-O[1],p[2]-O[2]])}};let y=y0,row=0;const Y1=o.max;
 while(y<Y1){const h=H*cr(.86,1.14);let u=u0-(row&1?cr(.3,.6)*Wd:0);row++;
  while(u<u1){const w=Wd*cr(.45,1.45),a=Math.max(u,u0),b=Math.min(u+w,u1),m=(a+b)/2;u+=w;if(b-a<.16)continue;const dir=dirAt(m),t=top(m);if(y+h*.55>t||o.hole&&o.hole(m,y+h/2,(b-a)/2))continue;
   const d=cr(-.035,.035)+(o.batter?o.batter(y):0)+(sr()<.06?-.07:0),g=.010,e=cr(.018,.040),D=o.at||0,rnd_=()=>cr(-.016,.016),A=[[a+g+e,y+g+e],[b-g-e,y+g+e],[b-g-e,y+h-g-e],[a+g+e,y+h-g-e]].map(([p,q])=>[p+rnd_(),q+rnd_()]),B=[[a+g*.3,y+g*.3],[b-g*.3,y+g*.3],[b-g*.3,y+h-g*.3],[a+g*.3,y+h-g*.3]],
    P_=A.map(([p,q])=>F(p,q,D+d)),Q=B.map(([p,q])=>F(p,q,D+d-dep)),s=cr(0,9),r=cr(0,9),n=nrm(dir(cr(-.10,.10),cr(-.10,.10),1)),U=A.map(([p,q])=>[(p-a)*1.0+s,(q-y)*1.0+r]);
   quad(P_[0],P_[1],P_[2],P_[3],n,U,l);const N=[[0,-.8,.6],[.8,0,.6],[0,.9,.45],[-.8,0,.6]];for(let i=0;i<4;i++){/* the edges nobody can see from below are not laid */if(y>12||i===2&&y>3.4&&y+h*1.55<t||i===0&&y<1.2)continue;const j=(i+1)%4;quad(P_[i],P_[j],Q[j],Q[i],nrm(dir(...N[i])),[U[i],U[j],[U[j][0]+.2,U[j][1]+.2],[U[i][0]+.2,U[i][1]+.2]],l)}
   /* nothing stands on it any more: its upper side and the rubble behind show */if(o.thick&&y+h*1.55>top(m)){const k=o.thick/2;for(let i=0;i<2;i++){const z=D-dep*.2-(i+.5)*k,q=cr(-.22,.16),f=(p,v)=>F(p,y+h+q,v);quad(f(a,z+k/2),f(b,z+k/2),f(b,z-k/2),f(a,z-k/2),[0,1,0],[[a+s,0],[b+s,0],[b+s,k],[a+s,k]],l);if(q>-.05){quad(F(a,y,z+k/2),F(b,y,z+k/2),f(b,z+k/2),f(a,z+k/2),n,[[a+s,0],[b+s,0],[b+s,h],[a+s,h]],l)}}}}
  y+=h}}
/* the ragged height of a ruin: whole stones fall, never slices */
const ragged=(s,lo,hi,mid=.5,wide=.4,st=.66)=>(u,L)=>{const t=u/L+.5,k=Math.min(1,Math.abs(t-mid)/wide),h=lo+(hi-lo)*k*k*(3-2*k)+(nz2(u*.55+s,s)-.5)*2.6;return Math.max(.4,Math.round(h/st)*st)};
