/* ---------- how the lord of horror eats ----------
   His head stays as it is; only the jaw comes out of its joint. The cheeks part as far as the ears, and what is inside is seen: black gums, thin long teeth in two rows, a throat that swallows.
   It is there only while he eats, and costs nothing at any other time */
let pGor=null,pGot=null,vGor=null,vGot=null;
const GORV=FET+`uniform int uRow;uniform vec4 uG;/* how far the jaw hangs, how much of it is shown, time, blood */
float zf(float x){return .121-24.*x*x;}
vec3 jaw(vec3 q,float A){float c=cos(A),d=sin(A);vec2 z=q.yz-vec2(1.6480,.0400);q.yz=vec2(z.x*c-z.y*d,z.x*d+z.y*c)+vec2(1.6480,.0400);return q;}
/* the edge of the mouth: the upper half stays, the lower goes with the jaw */
vec3 rim(float a){float c=cos(a),x=c*.0510*uG.y;vec3 q=vec3(x,1.6010+4.5*x*x+(sin(a)>0.?.0045:-.0055)*(1.-c*c),zf(x));if(sin(a)<=0.)q=jaw(q,uG.x*(1.-pow(abs(c),7.)));return q;}
vec3 mid(){return (rim(1.5708)+rim(-1.5708))*.5;}
vec3 fwd(){vec3 d=rim(1.5708)-rim(-1.5708);return normalize(cross(vec3(1.,0.,0.),d));}
vec3 out_(float a,vec3 f){vec3 r=rim(a)-mid();r-=f*dot(r,f);return normalize(r+vec3(cos(a)*.004,0.,0.));}
vec4 put(vec3 q){vec3 p=bone(3,uRow)*vec4(q,1.);p.x=-p.x;return vec4(p,1.);}`;
function gorMake(){if(pGor)return;
 pGor=prog(VH+GORV+`in vec2 a0;/* round the mouth; 0..1 the lip, 1..2 the throat */out vec3 p;out vec3 n;out vec2 g;
 vec3 sf(float a,float b){vec3 f=fwd(),P=rim(a),r=out_(a,f);float R=.0062*(1.+.22*sin(a*13.)+.12*sin(a*29.));if(b<=1.){float t=mix(-.9,2.7,b);return P+(r*cos(t)+f*sin(t))*R;}
  float k=b-1.;vec3 E=P+(r*cos(2.7)+f*sin(2.7))*R,T=vec3(cos(a)*.013,1.600+.011*sin(a),.004),C=mix(E,T,.45)+r*.016;float u=1.-k;vec3 q=E*u*u+C*2.*u*k+T*k*k;return q-r*.0045*sin(k*19.-uG.z*15.)*sin(k*3.14159);}
 void main(){float a=a0.x,b=a0.y;vec4 P=put(sf(a,b));p=P.xyz;float bb=clamp(b,.02,1.97);if(abs(bb-1.)<.02)bb=1.03;vec3 u=put(sf(a+.05,bb)).xyz-put(sf(a-.05,bb)).xyz,v=put(sf(a,bb+.015)).xyz-put(sf(a,bb-.015)).xyz;n=cross(u,v);g=a0;gl_Position=uVP*P;}`,
 LIB+`in vec3 p;in vec3 n;in vec2 g;uniform vec4 uG;out vec4 o;void main(){vec3 V=normalize(uEye-p),N=normalize(n);if(dot(N,V)<0.)N=-N;float k=clamp(g.y-1.,0.,1.),r0=vn(vec2(cos(g.x)*9.+g.y*3.,sin(g.x)*9.-g.y*7.)),r1=vn(vec2(g.x*17.,g.y*11.)),ve=abs(vn(vec2(g.x*11.+r0*2.,g.y*5.))-.5);
  vec3 c=mix(vec3(.010,.009,.013),mix(vec3(.105,.020,.024),vec3(.040,.007,.011),r0),smoothstep(.55,1.05,g.y+.2*(r1-.5)));c*=1.-.55*smoothstep(.05,.01,ve);c=mix(c,vec3(.0016,.0003,.0005),smoothstep(.22,.92,k));c*=.45+.75*(.5+.5*sin(k*19.-uG.z*15.))*step(.01,k)+.55*step(k,.01);c=mix(c,vec3(.050,.0016,.0024),uG.w*smoothstep(.62,.35,r0));
  vec3 L=lights(p,N,.22),H=normalize(normalize(vec3(-.35,.62,.70))+V),H2=normalize(normalize(vec3(.62,.50,-.45))+V);float w=1.-smoothstep(.2,.8,k);o=vec4(fin(c*L*2.3+(vec3(.34,.32,.36)*pow(max(dot(N,H),0.),46.)+vec3(.20,.16,.24)*pow(max(dot(N,H2),0.),60.))*w*(.4+.9*r1),.5),1.);}`);
 pGot=prog(VH+GORV+`in vec3 a0;in vec3 a1;/* where on the edge, row, chance */out vec3 p;out vec3 n;out vec2 t;void main(){float a=a1.x,rw=a1.y,h=a1.z,sn=abs(sin(a)),ca=abs(cos(a));vec3 f=fwd(),r=out_(a,f),P=rim(a)-r*(.003+.012*rw)-f*(.001+.015*rw),tg=normalize(cross(r,f));float gap=length(rim(a)-rim(-a)),dog=exp(-pow((ca-.40)*8.,2.))*(1.-rw),H=min((.013+.012*h+.021*dog)*(.45+.55*sn)*(1.-.35*rw),gap*.62+.004),W=(.0023+.0013*dog)*(1.-.3*rw);
  vec3 ax=normalize(-r*(1.-.15*rw)-f*(.10+.35*rw)+f*.16*(1.-rw)+tg*.34*(h-.5)),sx=normalize(cross(ax,f)),sy=cross(ax,sx);float u=a0.y;vec3 q=P+ax*(u*1.12-.12)*H-f*H*.26*u*u,d=sx*a0.x+sy*a0.z;float th=W*(1.-u)*(1.+.8*u);vec4 Q=put(q+d*th);p=Q.xyz;n=put(q+d*(th+.01)+ax*.002).xyz-put(q).xyz;t=vec2(u,h);gl_Position=uVP*Q;}`,
 LIB+`in vec3 p;in vec3 n;in vec2 t;uniform vec4 uG;out vec4 o;void main(){vec3 N=normalize(n),V=normalize(uEye-p);float s=vn(vec2(t.y*91.+N.x*2.,t.x*7.));vec3 c=mix(vec3(.10,.050,.030),vec3(.60,.56,.47),smoothstep(.05,.65,t.x+.35*(s-.5)))*(.70+.45*t.y);c=mix(c,vec3(.085,.0030,.0042),max(uG.w*smoothstep(1.05,.30,t.x+.5*s)*.9,smoothstep(.16,.02,t.x)*.8));vec3 L=lights(p,N,.24);float l=dot(L,vec3(.35,.45,.20));L=mix(vec3(l),L,.4);L*=.75/(.75+l*.5);o=vec4(fin(c*L*2.2+vec3(.60)*pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),44.)*.6,.5),1.);}`);
 {const A=[],I=[],U=40,B=[0,.2,.4,.6,.8,1,1.08,1.18,1.3,1.42,1.55,1.7,1.85,2],V=B.length;for(let j=0;j<V;j++)for(let i=0;i<=U;i++)A.push(i/U*TAU+.0001,B[j]);for(let j=0;j<V-1;j++)for(let i=0;i<U;i++){const a=j*(U+1)+i,b=a+U+1;I.push(a,b,a+1,a+1,b,b+1)}vGor=mkVao(new Float32Array(A),[2],2);gl.bindVertexArray(vGor.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);gl.bindVertexArray(null);vGor.n=I.length}
 {const K=5,V=3,A=[],I=[];for(let j=0;j<V;j++)for(let k=0;k<K;k++){const p=(i,q)=>{const a=i/K*TAU;return[Math.sin(a),q/V,Math.cos(a)]},a=p(k,j),b=p(k+1,j),c=p(k,j+1),d=p(k+1,j+1);A.push(...a,...b,...c);if(j<V-1)A.push(...b,...d,...c)}
  for(const s of[1,-1])for(const[w,m,e]of[[0,17,.24],[1,11,.42]])for(let i=0;i<m;i++)I.push(s*(e+(i+(s>0?.3:.7))/m*(Math.PI-2*e)+rnd(.04,-.04)),w,Math.random());
  vGot=mkVao(new Float32Array(A),[3],3);vGot.n=A.length/3;gl.bindVertexArray(vGot.v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(I),gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,12,0);gl.vertexAttribDivisor(1,1);gl.bindVertexArray(null);vGot.k=I.length/3}}
/* how much of it is open now: 0 nothing at all */
const gorge=o=>shady(o.ty)&&o.gor||0;
function gorDraw(){const o=P,g=gorge(o);if(g<.06||o.row===undefined||o.gone)return;gorMake();gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.depthMask(true);for(const[q,v]of[[pGor,vGor],[pGot,vGot]]){const u=use(q);gl.uniform1i(u.uRow,o.row);gl.uniform4f(u.uG,o.jw||0,.42+.58*g,time%1000,o.bt?1:.25);gl.bindVertexArray(v.v);v===vGor?gl.drawElements(gl.TRIANGLES,v.n,gl.UNSIGNED_SHORT,0):gl.drawArraysInstanced(gl.TRIANGLES,0,v.n,v.k)}gl.bindVertexArray(null);gl.enable(gl.BLEND);gl.depthMask(false)}
