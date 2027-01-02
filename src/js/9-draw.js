/* ---------- drawing ---------- */
/* the same for glades and trails: feel the way back step by step */
function wayBack(x,z){const l=Math.hypot(fw[0],fw[2]);if(l<.01)return 99;let t=0;for(let i=0;i<14&&t<9;i++){const d=rimOf(LANDS,x-fw[0]*t,z-fw[2]*t)+(ct?1.2:2.1);if(d<.03)break;t+=d/l}return Math.max(1.6,t)}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function camera(){const menu=mode==='menu',p=cam.pitch+(menu?-.22:0)+(cam.zk<.95&&!menu?-.10*(1-cam.zk)*3:0),cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(p),sp=Math.sin(p);fw=[sy*cp,-sp,cy*cp];rt=[-cy,0,sy];up=[sy*sp,cp,cy*sp];
 let d=(menu?dist*(W>H?.52:.67):dist)*cam.zk;const sh=menu?0:(W>H?.42:.12),k=shake*shake*(PHONE?.055:.10),T_=performance.now()/1000,wb=(a,b)=>k*(Math.sin(T_*a)*.65+Math.sin(T_*b+1.3)*.35),tx=cam.x+rt[0]*sh+wb(47,83)+cam.sx,ty=(menu?(W>H?1.22:.95):W>H?1.62:1.55)+wb(53,91)+cam.sy,tz=cam.z+rt[2]*sh+wb(43,79)+cam.sz;
 {/* how far the eye may stand before it leaves the arena, found exactly; it draws near quickly and steps back slowly */const A=fw[0]*fw[0]+fw[2]*fw[2],B=tx*fw[0]+tz*fw[2],C=tx*tx+tz*tz-(tm?25*25:27.6*27.6),D=B*B-A*C,m=land?wayBack(tx,tz):D>0&&A>1e-4?Math.max(1.6,(B+Math.sqrt(D))/A):99,t=performance.now()/1000,h=Math.min(.05,Math.max(0,t-(cam.dt_||t)));cam.dt_=t;if(cam.d>90||menu||story&&story.cut||window.TEST&&!window.SMOOTH)cam.d=Math.min(d,m);else{const g=Math.min(d,m);cam.d+=(g-cam.d)*(1-Math.exp(-h*(g<cam.d?14:4)));if(cam.d>m+.25)cam.d=m+.25}d=cam.d}eye=[tx-fw[0]*d,Math.max(.35,ty-fw[1]*d),tz-fw[2]*d];
 const f=1/Math.tan((fov+punch*.07)/2),as=W/H,n=.1,fa=190,A=(fa+n)/(n-fa),B=2*fa*n/(n-fa),b=[-fw[0],-fw[1],-fw[2]],ex=-dot(rt,eye),ey=-dot(up,eye),ez=-dot(b,eye);
 for(let i=0;i<3;i++){VP[i*4]=rt[i]*f/as;VP[i*4+1]=up[i]*f;VP[i*4+2]=b[i]*A;VP[i*4+3]=-b[i]}VP[12]=ex*f/as;VP[13]=ey*f;VP[14]=ez*A+B;VP[15]=-ez;/* in the menu he steps aside for the words */if(menu){const ox=W>H?.40:0,oy=W>H?0:.10;for(let i=0;i<4;i++){VP[i*4]+=ox*VP[i*4+3];VP[i*4+1]+=oy*VP[i*4+3]}}return f}
const BAKE=.98,LP=new Float32Array(NL*3),LC=new Float32Array(NL*4);let near5=[];
/* the light of ten braziers, four pits and the altar does not move: it is gathered once into a volume 112 x 112 x 8,
   lower half how much, upper half from where */
function gather(L){const N=112,D=new Uint8Array(N*N*16*4);
 for(let k=0;k<8;k++)for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)/N*72-36,z=(j+.5)/N*72-36,y=k+.5;let r=0,g=0,b=0,dx=0,dy=0,dz=0,w=0;if(i&&j&&i<N-1&&j<N-1)for(const l of L){const a=l[0]-x,c=l[1]-y,e=l[2]-z,q=Math.hypot(a,c,e);if(q>=l[6])continue;let v=1-q/l[6];v*=v*BAKE;r+=l[3]*v;g+=l[4]*v;b+=l[5]*v;const lm=Math.max(l[3],l[4]),m=lm*v/(q+.15);dx+=a*m;dy+=c*m;dz+=e*m;w+=lm*v}
  const o=((k*N+j)*N+i)*4,o2=(((k+8)*N+j)*N+i)*4,u=v=>Math.min(255,Math.sqrt(v/9)*255+.5);D[o]=u(r);D[o+1]=u(g);D[o+2]=u(b);w=w||1;D[o2]=127.5+dx/w*127;D[o2+1]=127.5+dy/w*127;D[o2+2]=127.5+dz/w*127}
 const t=gl.createTexture(),T=gl.TEXTURE_3D;gl.activeTexture(gl.TEXTURE6);gl.bindTexture(T,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage3D(T,0,gl.RGBA8,N,N,16,0,gl.RGBA,gl.UNSIGNED_BYTE,D);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(T,p,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(T,p,gl.CLAMP_TO_EDGE);return t}
function setL(){near5.length=0;for(const f of fires)if(Math.hypot(f[0]-cam.x,f[2]-cam.z)<15)near5.push(f);
 LP.set([P.x-fw[0]*1.6-rt[0]*1.1,2.7,P.z-fw[2]*1.6-rt[2]*1.1],0);LC.set([.62,.56,.62,7],0);
 const ob=shots.find(w=>w.k==='orb'),F=[Math.sin(P.yaw),Math.cos(P.yaw)],g=P.cut?1:P.st==='spin'||P.wrath>0?1:P.glow*.6;if(ob&&!P.cut){LP.set([ob.x,ob.y,ob.z],3);LC.set(ob.own?[2.4,.9,.3,5]:[1.0,1.35,1.5,5],4)}else if(MAW){/* no fire in it: a dead cold light hangs over it */LP.set([P.x-fw[0]*1.4,3.4,P.z-fw[2]*1.4],3);LC.set([.62,.66,1.05,7],4)}else if(g>.35){LP.set([P.x+F[0]*1.2,1.2,P.z+F[1]*1.2],3);LC.set([2.4*g,.6*g,.2*g,5],4)}else{const v=1+.16*Math.sin(time*13)+.1*Math.sin(time*29);LP.set([P.x+F[0]*.25,2.35,P.z+F[1]*.25],3);LC.set([.85*v,.16*v,.04*v,3.2],4)}
 if(moon){LP.set([cam.x+4,9,cam.z+6],6);LC.set([1.6,.18,.12,22],8)}else LC.set([0,0,0,0],8)}
/* the sun looks at the whole place once and remembers what it saw */
const SUNM=new Float32Array(16),sunBox=(M,q)=>{const d=[-.4336,.6829,-.5879],x=nrm(crs([0,1,0],d)),y=crs(d,x),D=q*1.5;for(let i=0;i<3;i++){M[i*4]=x[i]/q;M[i*4+1]=y[i]/q;M[i*4+2]=-d[i]/D}M[15]=1;return M},sunF=gl.createFramebuffer(),sunTex=n=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,n,n);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t},sun0=sunTex(4);
sunBox(SUNM,42);
let pSun=null;function sunMap(v,cnt,M){pSun=pSun||prog('#version 300 es\nprecision highp float;uniform mat4 uVP;in vec3 a0;in vec3 a2;out vec3 t;void main(){t=a2;gl_Position=uVP*vec4(a0,1);}',`#version 300 es
precision highp float;in vec3 t;void main(){}`);const n=2048,t=sunTex(n);gl.bindFramebuffer(gl.FRAMEBUFFER,sunF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.viewport(0,0,n,n);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(pSun.p);gl.uniformMatrix4fv(pSun.u.uVP,false,M);gl.bindVertexArray(v);gl.drawArrays(gl.TRIANGLES,0,cnt);gl.bindVertexArray(null);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return t}
const U_=(p,f)=>{gl.useProgram(p.p);f&&f(p.u);return p.u};
// These uniforms belong to the linked program, including its city variant.
function use(p){
 if(ct)p=twin(p);
 gl.useProgram(p.p);
 const u=p.u;
 if(!p.fixedUnits){
  if(u.uBT)gl.uniform1i(u.uBT,4);
  if(u.uSM)gl.uniform1i(u.uSM,2);
  if(u.uKc)gl.uniform1i(u.uKc,13);
  if(u.uKn)gl.uniform1i(u.uKn,14);
  if(u.uFb)gl.uniform1i(u.uFb,12);
  p.fixedUnits=true;
 }
 if(u.uVP)gl.uniformMatrix4fv(u.uVP,false,VP);
 if(u.uLP)gl.uniform3fv(u.uLP,LP);
 if(u.uLC)gl.uniform4fv(u.uLC,LC);
 if(u.uEye)gl.uniform3fv(u.uEye,eye);
 if(u.uT)gl.uniform1f(u.uT,time);
 if(u.uSn&&p.sn!==SNS)gl.uniform1f(u.uSn,p.sn=SNS);
 if(u.uSh&&p.sharp!==sharp)gl.uniform1f(u.uSh,p.sharp=sharp);
 if(u.uBi&&p.wood!==wd)gl.uniform1f(u.uBi,p.wood=wd);
 if(u.uBw&&p.bw!==BW)gl.uniform1f(u.uBw,p.bw=BW);
 if(p.cityMode!==ct){
  if(u.uHs)gl.uniform1f(u.uHs,ct?44:36);
  if(u.uKey)gl.uniform1f(u.uKey,ct?.62:1);
  p.cityMode=ct;
 }
 if(u.uSs)gl.uniformMatrix4fv(u.uSs,false,SUNM);
 if(u.uAm)gl.uniform3fv(u.uAm,AIR);
 if(u.uHz&&p.hz!==HZ)gl.uniform1f(u.uHz,p.hz=HZ);
 if(u.uSe)gl.uniform4f(u.uSe,SEAL[0],SEAL[1],SEAL[2],tm);
 if(u.uFl)gl.uniform1f(u.uFl,1+.07*Math.sin(time*11)+.05*Math.sin(time*23+1));
 if(u.uNr){
  const nr=window.CLOSE||story&&story.cut?.01:2.7;
  if(p.nr!==nr)gl.uniform1f(u.uNr,p.nr=nr);
 }
 if(u.uR3){
  gl.uniform3fv(u.uR3,rt);gl.uniform3fv(u.uU3,up);
  gl.uniform3f(u.uBk,-fw[0],-fw[1],-fw[2]);gl.uniformMatrix4fv(u.uLM,false,LM);
 }
 return u;
}
// one clean picture: many samples are gathered at a modest size, then enlarged with care
let sharp=1,rs=1,vw=1,vh=1,/* the sheets the world is painted on are cut to what is really painted, not to the whole screen: a phone must carry every byte of them to and fro sixty times a second */TW=1,TH=1;
let fbM,fbR,texR,rbC,rbD,bW=1,bH=1;const blT=[],blF=[];
/* light above white: the same thirty-two bits, only told another way */let hdr_=0;const HDR=()=>{if(!hdr_){hdr_=gl.RGBA8;if(gl.getExtension('EXT_color_buffer_float')&&!window.NOHDR){const s=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.R11F_G11F_B10F,gl.SAMPLES);if(s&&s[0]>=2)hdr_=gl.R11F_G11F_B10F}}return hdr_};
const maxSamples=gl.getParameter(gl.MAX_SAMPLES);
/* two ways to smooth an edge: 0 the chip takes several samples, 1 one sample and then a look along every edge */let AAM=0,texF=null;const fbF=gl.createFramebuffer();
let targetKey='';
function target(){
 TW=Math.min(W,Math.ceil(W*RS()));TH=Math.min(H,Math.ceil(H*RS()));
 const S=AAM?0:Math.min(QG().aa,maxSamples);
 // The bloom levels depend on output size, even if the scene size didn't move.
 const key=[W,H,TW,TH,S,AAM,HDR()].join(',');
 if(targetKey===key)return;
 targetKey=key;
 for(const r of[rbC,rbD])r&&gl.deleteRenderbuffer(r);texR&&gl.deleteTexture(texR);fbM=fbM||gl.createFramebuffer();fbR=fbR||gl.createFramebuffer();rbC=gl.createRenderbuffer();rbD=gl.createRenderbuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbM);gl.bindRenderbuffer(gl.RENDERBUFFER,rbC);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,S,HDR(),TW,TH);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,rbC);gl.bindRenderbuffer(gl.RENDERBUFFER,rbD);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,S,gl.DEPTH24_STENCIL8,TW,TH);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_STENCIL_ATTACHMENT,gl.RENDERBUFFER,rbD);
 texR=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texR);gl.texStorage2D(gl.TEXTURE_2D,1,HDR(),TW,TH);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,fbR);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texR,0);
 texF&&gl.deleteTexture(texF);texF=null;if(AAM){gl.bindFramebuffer(gl.FRAMEBUFFER,fbM);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texR,0);if(AAM===1){texF=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texF);gl.texStorage2D(gl.TEXTURE_2D,1,HDR(),TW,TH);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,fbF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texF,0)}}
 for(let i=0;i<2;i++){bW=W>>2+i;bH=H>>2+i;blT[i]&&gl.deleteTexture(blT[i]);blT[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,blT[i]);gl.texStorage2D(gl.TEXTURE_2D,1,HDR(),bW,bH);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);blF[i]=blF[i]||gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,blF[i]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,blT[i],0)}gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
const mBuf=new Float32Array(NB*12),wBuf=new Float32Array(36),PARJ=[-1,0,0,2,2,2,2,2,6,7,8,9,0,0,12,13,14,15],JB={waist:2,neck:3,aL:6,aR:7,lL:12,lR:13};
/* bones in the shape the skin expects: how far each has moved from the resting body */
function pack(o){const K=BD[o.ty],M=o.M,S=o.S||(o.S=new Float32Array(NB*12)),w=o.W||(o.W=new Float32Array(36));for(let b=0;b<NB;b++){const j=b*12,g=K.bind[b];if(o.hid[b]||K.open&&(b===10&&o.fist||b===20&&!o.fist)){S.fill(0,j,j+12);w[b]=8;continue}const z_=b===18&&o.hero?WPN(o):1;for(let r=0;r<3;r++){const a=M[j+r]*z_,c=M[j+3+r]*z_,d=M[j+6+r]*z_;S[j+r]=a*g[0]+c*g[3]+d*g[6];S[j+3+r]=a*g[1]+c*g[4]+d*g[7];S[j+6+r]=a*g[2]+c*g[5]+d*g[8];S[j+9+r]=M[j+9+r]-S[j+r]*g[9]-S[j+3+r]*g[10]-S[j+6+r]*g[11]}w[b]=Math.min(1.4,o.wet?o.wet[b]:0)}
 for(let b=1;b<18;b++)if(o.hid[PARJ[b]]&&w[b]<8)w[b]+=8;if(o.cut)for(const c in o.cut)if(w[JB[c]]<8)w[JB[c]]+=8;if(o.lost&&!o.rag&&w[6]<8)w[6]+=8}
let SMN=0,smT=null;const smF=gl.createFramebuffer(),LM=new Float32Array(16);function shadowSize(n){if(n===SMN)return;SMN=n;if(smT)gl.deleteTexture(smT);smT=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,smT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SMN,SMN);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smT,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}shadowSize(QG().sm);
/* every visible body gets one row of a table: its bones, wounds and looks. Bodies of one kind are then drawn all at once */
const RW=112,RH=256,rowB=new Float32Array(RW*RH*4),rowT=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,rowT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,RW,RH);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
let kinds=[],BCULL=gl.FRONT;
/* soft spots under those whose shadow nobody will study */
let blN=0;const blB=new Float32Array(160*6*5),vBl=mkVao(blB,[3,2],5,gl.DYNAMIC_DRAW),pBl=prog(VH+'in vec3 a0;in vec2 a1;out vec2 t;flat out float g;void main(){t=a1;gl_Position=uVP*vec4(a0.x+a1.x*a0.z,.03,a0.y+a1.y*a0.z,1);/* a small one is the dark under the soles, a large one stands for the whole shadow */g=a0.z<0.?.46:.38*smoothstep(13.,18.,gl_Position.w);}',`#version 300 es
precision mediump float;in vec2 t;flat in float g;out vec4 o;void main(){float d=dot(t,t);if(d>1.)discard;o=vec4(0,0,0,g*(1.-d));}`);
const shadowCorners=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
function blot_(o,s=0){if(blN>158)return;const q=s?[0,0]:shadowDir(o),r=(o.sc||1)*(s?-.40:.62);let j=blN++*30;for(const[a,b]of shadowCorners){blB[j++]=o.x+q[0]*.35;blB[j++]=o.z+q[1]*.35;blB[j++]=r;blB[j++]=a;blB[j++]=b}}
// Bucket storage belongs to the renderer. Reset membership every frame and
// keep the current encounter order for stable sorts with equal distances.
const uNr_=2.7,actorBuckets=new Map(),groups=[],nearDist=[],visibleActors=[],restActors=[];
const byDistance=(a,b)=>a.ed-b.ed,byGroup=(a,b)=>a[0].ed-b[0].ed,ascending=(a,b)=>a-b;
function table(list){
 const show=mode==='menu'||story&&story.cut,needCut=!show&&load>=1;
 nearDist.length=groups.length=0;
 for(const o of list){let d=Math.hypot(o.x-eye[0],(o.y||1)-eye[1],o.z-eye[2]);if(o.gh)d=98;else if(o.hero)d=0;else if(o.rest)d*=show?1.45:o.old||PHONE?3:2.1;if(!o.hero&&!o.gh)d/=Math.max(1,(o.sc||1)*.85);/* in flight and at first rest the middle shape is enough; only the hand of the lord holds one close */if(o.rag&&!o.hero&&!o.held&&!o.pin&&!show&&PHONE&&d<9.8&&!godly(o.ty))d=o.rest&&!o.old&&d<6?d:9.8;if(o.rest&&o.old&&!show)d=d>(o.old>1?12.5:16)?Math.max(d,20.5):Math.max(d,9.8);o.ed=d;const w=o.gh||o.spl||(o.dis||0)!==0||d<uNr_+(o.sc||1)*1.6+1?0:1,K=o.ty+(w?'|':'')+(o.rest?'_':'');o.wh_=w;let l=actorBuckets.get(K);
  if(!l){l=[];actorBuckets.set(K,l)}
  if(!l.length)groups.push(l);
  l.push(o);
  if(needCut&&!o.gh&&!o.rest)nearDist.push(d);
 }
 /* the key light draws exact shadows of the five who are nearest; the others get a soft spot */
 const cutS=nearDist.length>6?nearDist.sort(ascending)[6]:99;
 blN=0;
 let r=0;
 kinds.length=0;
 const n1=show?99:load>1?Math.min(5,QG().d1):QG().d1;
 const n2=show?17:[17,PHONE?9.5:13.5,8.6,7.6][load],n3=[30,20,17,14][load];
 const soft=show?19:19,hard=show?19:[11.5,10.5,9.5,8.7][load];
 for(const l of groups)if(l.length>1)l.sort(byDistance);
 groups.sort(byGroup);
 for(const l of groups){
  const ty=l[0].ty,k={ty,w:l[0].wh_,r,n:0,a:0,b:0,c:0,s:0,h:0,f:0};
  for(const o of l){if(r>=RH-1)break;const j=r*RW*4;rowB.set(o.S,j);if(o.dp)for(let b=0;b<NB;b++)if(o.S[b*12]||o.S[b*12+1]||o.S[b*12+2])rowB[j+b*12+10]-=o.dp;rowB.set(o.W,j+396);look_(o,j+432);o.row=r++;k.n++;if(o.spl)k.sp=1;if(o.gh){k.f++;continue}/* on a small screen the finest shape differs from the next by less than a dot: the carving is in the skin */if(o.ed<n1&&(show||!PHONE||godly(ty))&&k.a<(godly(ty)?show?4:0:show?9:7))k.a++;else if(o.ed<n2)k.b++;else if(godly(ty)||show||o.ed<n3)k.c++;if(o.ed<(o.rest&&!show?8:soft))k.s++;if(!o.rest&&!o.rag&&(o.dis||0)<.3&&(o.y||0)<.2&&floorY(o.x,o.z)>-1){blot_(o,1);if(o.ed>13&&!o.hero)blot_(o)}if(o.ed<hard&&(show||o.ed<cutS))k.h++}kinds.push(k);l.length=0}
 for(const q of INKY)for(let i=0;i<3&&blN<150;i++)blot_({x:q.x-SDAY[0]*.35,z:q.z-SDAY[1]*.35,sc:q.r*(1.7-i*.22)});
 if(MAW&&P.st!=='die'){const R=mawR(P);for(let i=0;i<4&&blN<150;i++)blot_({x:P.x,z:P.z,sc:R*(3.0-i*.45)})}
 MAGIC.row=r;look_(MAGIC,r*RW*4+432);r++;gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,rowT);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,RW,r,gl.RGBA,gl.FLOAT,rowB)}
/* on a phone the god stands a hundred and fifty points high: his light shape is the same to the eye and three times cheaper */
const godL_=()=>window.GLOD?GLOD===2:load>0&&PHONE&&mode!=='menu'&&!(story&&story.cut)&&cam.zk>.62;
const some=(u,k,l,r,n)=>{if(n<=0)return;const P=DU&&DU.B.ty===k.ty?DU.B:DU?DU.A:window_P();const D_=BD[k.ty].lod,sk_=(BD[k.ty].sk||0).tx,L=D_[sk_&&godly(k.ty)?l<2&&godL_()?2:l:l<2&&godly(k.ty)&&godL_()?2:mode==='menu'&&(PHONE||window.LITE)?Math.min(2,l+1):l]||(l===9&&D_.sh?D_.sh:D_[2]);gl.uniform1i(u.uI0,r);
 if(k.lastUniforms!==u){
  k.lastUniforms=u;
  if(u.uHb)gl.uniform1f(u.uHb,k.ty==='h'?1:0);if(sk_&&u.uKc)for(let i=0;i<2;i++){gl.activeTexture(gl.TEXTURE13+i);gl.bindTexture(gl.TEXTURE_2D,sk_[i]);}if(u.uJw)gl.uniform1f(u.uJw,k.ty==='h'?P.jw||0:shady(k.ty)?-(P.jw||0)-.0001:0);if(u.uDv)gl.uniform2f(u.uDv,k.ty==='h'?P.dvf||0:0,k.ty==='h'?P.dvb||0:0);if(u.uFg&&shady(k.ty)){const q=P.fg||[.3,.4];gl.uniform3f(u.uFg,q[0],q[1],time%500)}if(u.uGp)gl.uniform1f(u.uGp,shady(k.ty)?cl((P.jw||0)/.45,0,1)+gorge(P):0);if(u.uMb)gl.uniform1f(u.uMb,shady(k.ty)?Math.max(P.mb||0,P.st==='eat'&&P.el>.5?1.05:0):k.ty==='h'?Math.min(1,Math.max(P.mb||0,P.st==='eat'?(P.el||0)*1.1:0)):0);
 }
 gl.bindVertexArray(L.v);gl.drawElementsInstanced(gl.TRIANGLES,L.n,L.t,0,n)};
/* the key light looks at the fight and remembers what stands in front of what */
function shadowMap(near){const show=mode==='menu'||story&&story.cut;const d=nrm([-rt[0]*.62+up[0]*.66-fw[0]*.42,-rt[1]*.62+up[1]*.66-fw[1]*.42,-rt[2]*.62+up[2]*.66-fw[2]*.42]),x=nrm(crs([0,1,0],d)),y=crs(d,x),q=mode==='menu'?1.9:4.2,o=P.rag||P,c=[o.x+fw[0]*(near?0:1.2),1.1,o.z+fw[2]*(near?0:1.2)],D=9;for(let i=0;i<3;i++){LM[i*4]=x[i]/q;LM[i*4+1]=y[i]/q;LM[i*4+2]=-d[i]/D;LM[i*4+3]=0}LM[12]=-dt3(x,c)/q;LM[13]=-dt3(y,c)/q;LM[14]=dt3(d,c)/D;LM[15]=1;
 gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.viewport(0,0,SMN,SMN);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);use(pDepth);gl.uniformMatrix4fv(pDepth.u.uVP,false,LM);for(const k of kinds)if(show||godly(k.ty))some(pDepth.u,k,show?1:9,k.r,k.h);
 if(clN){gl.useProgram(pDepthC.p);gl.uniformMatrix4fv(pDepthC.u.uVP,false,LM);if(show){gl.bindVertexArray(vC.v);gl.drawElements(gl.TRIANGLES,clL,gl.UNSIGNED_SHORT,0)}else softDraw(shA)}}
function softDraw(n){if(n){gl.bindVertexArray(vC.vs);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_SHORT,0)}if(clN>clB&&clB>=0){gl.bindVertexArray(vC.v);gl.drawElements(gl.TRIANGLES,clN-clB,gl.UNSIGNED_SHORT,clB*2)}}
/* one cold light in the sky throws every shadow the same way, wherever one walks */
/* shorter than the stones' own: the light comes from the whole sky */const SDIR=[.27,-.54],SDAY=[.444,.602];function shadowDir(){return ct?SDAY:SDIR}
/* what burns inside him answers to the blood he has gathered, beat by beat */
const window_P=()=>P,godFire=P=>{const b=Math.pow(Math.max(0,Math.sin(time*(2.6+P.rg*.03))),6);return .34+(P.ab||0)*.45+P.rg*.0085+b*(.16+P.rg*.003)+(P.wrath>0?.5:0)+(P.ty==='h'?(P.egS||0)*(.25+.5*(P.egP||0)/(P.egN||20))+(P.ire||0)*.55+(ireL()>1?.12*Math.sin(time*13):0):0)};
/* black pools the god of shadows goes through */
let INKY=[];
function look_(o,j){const F=(a,b,c,d)=>{rowB[j]=a;rowB[j+1]=b;rowB[j+2]=c;rowB[j+3]=d};let t=o.ti||LT1;
 if(o.shd)F(.006,.006,.010,o.shd);else if(o.gh)F(.62,.03,.03,.86);else if(o.fl>.3&&shady(o.ty))F(.60,.68,.90,.24);else if(o.fl>.3)F(o.hero?1:.92,o.hero?.28:.86,o.hero?.18:.78,.24);else if(o.wdB)F(.66,.82,1,(o.wdF>time?.42:.12)+.05*Math.sin(time*6+o.x));else if(o.halo)F(.80,.90,1,.17+.07*Math.sin(time*5+o.x));else if(o.ward)F(1,.82,.40,o.ty==='inq'?.05+.03*Math.sin(time*5):.16+.08*Math.sin(time*6));else if(o.st==='atk'&&!o.hero&&AT[o.an].unp||o.st==='rush')F(1,.66,.10,(.20+.16*Math.sin(time*26))*(o.ty==='giant'?.4:1));else if(o.hero&&o.glow>0)shady(o.ty)?F(.35,.42,.62,o.glow*.08):F(1,.12,.05,o.glow*.06);else F(0,0,0,0);
 if(o.ecl>0)t=[t[0]*(1-.10*o.ecl),t[1]*(1-.08*o.ecl),t[2]];rowB[j+4]=t[0];rowB[j+5]=t[1];rowB[j+6]=t[2];rowB[j+7]=o.hero&&!o.gh?godFire(o.rag?P:o):o.boss?(ELVISH.includes(o.ty)?4:3)+Math.min(.9,.15+.35*deep(o)):o.el?2:1;const q=o.rest&&o.sdr?o.sdr:o.sdr=shadowDir(o);rowB[j+8]=o.spl?o.spl+Math.min(.98,Math.max(0,o.dis||0)):o.dis||0;rowB[j+9]=q[0];rowB[j+10]=q[1];rowB[j+11]=((o.y||0)>-.2&&!floorY(o.x,o.z)?0:1)+(SNS>.02&&o.st&&!o.rag&&!o.gh&&!o.hero&&!o.gone&&o.st!=='hless'&&(o.dis||0)<.5&&E.includes(o)?2:0)+(o.rag&&ROBED.has(o.ty)?4:0);/* where he stands and how tall: his shadow fades from here */const S=o.S;if(S){rowB[j+12]=-(S[3]+S[9]);rowB[j+13]=S[5]+S[11];rowB[j+14]=1/Math.max(S[4]+S[10],.75)}}
/* how keen the nose is now: only in the hour of horror */
let SNS=0
const LT1=[1.27,1.24,1.28];
// Two streams, both Float32. Keep UV, fraying, material and tint resident.
// Only position, normal, wetness and actor row have to move with the pose.
const shB=new Uint16Array(12000),shH=[],shE=[],shCut=(n,k)=>{const L=[0];for(let i=1;i<=k;i++){const a=Math.round((n-1)*i/k);if(a>L[L.length-1])L.push(a)}return L},shNet=(to,b,X,Y,kx,ky)=>{const A=shCut(X,kx),B=shCut(Y,ky);for(let j=0;j<B.length-1;j++)for(let i=0;i<A.length-1;i++){const p=b+B[j]*X+A[i],q=b+B[j]*X+A[i+1],r=b+B[j+1]*X+A[i],s=b+B[j+1]*X+A[i+1];to.push(p,q,r,q,s,r)}};let shN=0,shA=0;
const CV=36000,CS=8,MS=7,cvB=new Float32Array(CV*CS),cmB=new Float32Array(CV*MS),
 ciB=new Uint16Array(CV*6),mkC_=()=>{
 const v=gl.createVertexArray(),i=gl.createBuffer();
 gl.bindVertexArray(v);
 function stream(stride,attributes){
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
  gl.bufferData(gl.ARRAY_BUFFER,CV*stride*4,gl.DYNAMIC_DRAW);
  let o=0;
  for(const [k,n] of attributes){
   gl.enableVertexAttribArray(k);
   gl.vertexAttribPointer(k,n,gl.FLOAT,false,stride*4,o);
   o+=n*4;
  }
  return b;
 }
 const b=stream(CS,[[0,3],[1,3],[5,1],[4,1]]),m=stream(MS,[[2,4],[3,3]]);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ciB.byteLength,gl.DYNAMIC_DRAW);
 /* the same points, but only every few of them: cloth as its own shadow sees it */
 const vs=gl.createVertexArray(),is=gl.createBuffer();gl.bindVertexArray(vs);gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[k,n,o]of[[0,3,0],[1,3,12],[5,1,24],[4,1,28]]){gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,n,gl.FLOAT,false,CS*4,o)}gl.bindBuffer(gl.ARRAY_BUFFER,m);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.FLOAT,false,MS*4,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,is);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,shB.byteLength,gl.DYNAMIC_DRAW);
 gl.bindVertexArray(null);
 return{v,b,m,i,vs,is,layout:[],materials:[]}
},/* three in turn: what the chip is still drawing from is never written to, else the driver copies it whole */VCS=[mkC_(),mkC_(),mkC_()];let vC=VCS[0],vci=0;
const AXK=[1.7,.55];const MAGIC={cl:null,dis:0,ti:[1.5,1.2,1.2],x:0,z:0};
const crm=(a,b,c,d,t)=>{const t2=t*t,t3=t2*t;return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t2+(3*b-a-3*c+d)*t3)},cfP=new Float32Array(40*40*3);
/* the simulated net is coarse; it is drawn as a smooth sheet with folds that deepen towards the hem */
/* Catmull-Rom in two sweeps, first along the threads, then across; the weights never change */
const cfN=new Float32Array(60*60*3),cfR=new Float32Array(40*40*3),WG_=[1,2,3].map(k=>Array.from({length:k},(_,i)=>{const t=i/k,a=t*t,b=a*t;return[.5*(-t+2*a-b),.5*(2-5*a+3*b),.5*(t+4*a-3*b),.5*(b-a)]}));
function silk(Q,nc,nr,kx,ky,X,Y){const A=WG_[kx-1],B=WG_[ky-1],R=cfR,O=cfP;
 for(let j=0;j<nr;j++){const r=j*nc*3;let o=j*X*3;for(let i=0;i<nc;i++){const b=r+i*3,a=i?b-3:b,c=i<nc-1?b+3:b,d=i<nc-2?b+6:c,n=i<nc-1?kx:1;R[o]=Q[b];R[o+1]=Q[b+1];R[o+2]=Q[b+2];o+=3;for(let k=1;k<n;k++){const w=A[k],p=w[0],q=w[1],s=w[2],t=w[3];R[o]=Q[a]*p+Q[b]*q+Q[c]*s+Q[d]*t;R[o+1]=Q[a+1]*p+Q[b+1]*q+Q[c+1]*s+Q[d+1]*t;R[o+2]=Q[a+2]*p+Q[b+2]*q+Q[c+2]*s+Q[d+2]*t;o+=3}}}
 const S=X*3;if(ky===1){O.set(R.subarray(0,S*nr));return}
 for(let j=0;j<nr;j++){const b=j*S,a=j?b-S:b,c=j<nr-1?b+S:b,d=j<nr-2?c+S:c,n=j<nr-1?ky:1;let o=j*ky*S;for(let i=0;i<S;i++)O[o+i]=R[b+i];for(let k=1;k<n;k++){o+=S;const w=B[k],p=w[0],q=w[1],s=w[2],t=w[3];for(let i=0;i<S;i++)O[o+i]=R[a+i]*p+R[b+i]*q+R[c+i]*s+R[d+i]*t}}}
const FLD={};function folds(X,Y){const k=X*64+Y;let T=FLD[k];if(!T){T=FLD[k]=new Float32Array(X*Y);for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const u=i/(X-1),t=j/(Y-1);T[j*X+i]=(.012+.040*t)*(Math.sin(u*25+Math.sin(t*3+1)*.9)*.7+Math.sin(u*13.7+2-t*1.6)*.5)}}return T}
// Only topology determines indices. Each rotating VAO has its own resident prefix.
// A negative width denotes a closed tube. Keep every layer in draw order.
let clothSlot,clothFirst,clothLayout;
function clothGrid(base,start,width,height,closed=false){
 const cols=closed?width:width-1,end=start+6*cols*(height-1);
 const w=closed?-width:width,i=clothSlot;
 clothSlot+=2;
 if(clothFirst<0&&clothLayout[i]===w&&clothLayout[i+1]===height)return end;
 if(clothFirst<0)clothFirst=start;
 clothLayout[i]=w;clothLayout[i+1]=height;
 for(let j=0;j<height-1;j++){
  const row=base+j*width;
  for(let x=0;x<cols;x++){
   const a=row+x,b=x+1===width?row:a+1;
   ciB[start++]=a;ciB[start++]=b;ciB[start++]=a+width;
   ciB[start++]=b;ciB[start++]=b+width;ciB[start++]=a+width;
  }
 }
 return end;
}
// The shape of a lock depends on the grid, not the pose.
const lockWaves=new Map();
function hairWave(X,Y){
 const key=X*65536+Y;
 let wave=lockWaves.get(key);
 if(wave)return wave;
 wave=new Float64Array(3*X*Y);
 const iu=1/(X-1),iv=1/(Y-1);
 for(let ly=0;ly<3;ly++)for(let j=0;j<Y;j++){
  const tv=j*iv;
  for(let i=0;i<X;i++)wave[ly*X*Y+j*X+i]=(ly-1)*(.009+.026*tv)+(.004+.015*tv)*Math.sin(i*iu*(27+ly*8)+ly*2.1+tv*2.6);
 }
 lockWaves.set(key,wave);
 return wave;
}
// Only skip an identical prefix of the resident material stream. Identical
// grid dimensions alone aren't enough (different races, costumes and layers).
let matLayout,matSlot,matFirst;
function clothMaterial(base,c,X,Y,hh){
 const {hair,rag,col}=c.d,hf=hair?2:1,layers=hh?3:1;
 const i=matSlot++,m=matLayout[i]||(matLayout[i]={});
 if(matFirst<0&&m.x===X&&m.y===Y&&m.layers===layers&&m.hf===hf&&m.rag===rag&&
    m.r===col[0]&&m.g===col[1]&&m.b===col[2])return;
 if(matFirst<0)matFirst=base;
 m.x=X;m.y=Y;m.layers=layers;m.hf=hf;m.rag=rag;
 m.r=col[0];m.g=col[1];m.b=col[2];
 let q=base*MS;
 const iu=1/(X-1),iv=1/(Y-1);
 for(let ly=0;ly<layers;ly++){
  const rg=rag+ly*.05,dk=hh?.52+.24*ly:1;
  for(let y=0;y<Y;y++)for(let x=0;x<X;x++){
   cmB[q++]=x*iu;cmB[q++]=y*iv;cmB[q++]=rg;cmB[q++]=hf;
   cmB[q++]=m.r*dk;cmB[q++]=m.g*dk;cmB[q++]=m.b*dk;
  }
 }
}
const tubeCircle=Array.from({length:8},(_,k)=>{
 const a=k/8*TAU;return {a,cs:Math.cos(a),sn:Math.sin(a)}
});
let shF=false,clN=0,clL=0,clA=0,clB=0;function fillCloth(list){
 const next=(vci+1)%VCS.length;
 matLayout=VCS[next].materials;matSlot=0;matFirst=-1;
 clothLayout=VCS[next].layout;clothSlot=0;clothFirst=-1;
 let v=0,n=0;clL=0;clA=clB=-1;shH.length=shE.length=0;for(const o of list){if(o.hero||o.ty==='h'||godly(o.ty))clA=-1;else if(clA<0)clA=n;if(o.gh||o.row===undefined)continue;if(!o.rest)clL=-1;else if(clL===-1)clL=n;const cut_=mode==='menu'||story&&story.cut,near=o.hero?cut_?3:2:Math.hypot(o.x-eye[0],o.z-eye[2])<(cut_?9:o.rest?o.old?0:4.5:6.2)?2:1;for(const c of o.cl||[]){if(!c.on)continue;const{nc,nr,rag,hair,bone}=c.d,Q=c.p;if(o.rest&&o.old>1&&!hair&&bone!==2&&!cut_)continue;/* a cloak that nobody has moved while he was out of sight waits one step before it is seen */if(!o.rag&&!o.hero&&!hair){const bp=bpos(o.M,bone),m=(nc>>1)*3;if((Q[m]-bp[0])**2+(Q[m+1]-bp[1])**2+(Q[m+2]-bp[2])**2>(.8*o.sc)**2){c.vb=null;c.on=0;continue}}/* cloth torn away from its owner is dropped, never stretched across the arena */if(o.rag){/* a rag that nobody watched stayed where its owner had been: it goes */const bp=bpos(o.M,bone),X_=Q[(nc>>1)*3]-bp[0],Y_=Q[(nc>>1)*3+1]-bp[1],Z_=Q[(nc>>1)*3+2]-bp[2];if(X_*X_+Y_*Y_+Z_*Z_>(.62*o.sc)**2){c.on=0;c.vb=null;continue}const z=c.d.L*o.sc*2,m=nc>>1,a=m*3;let bad=0;for(let j=nr-1;j>0;j-=nr>>1){const b=(j*nc+m)*3,x=Q[b]-Q[a],y=Q[b+1]-Q[a+1],w=Q[b+2]-Q[a+2];if(x*x+y*y+w*w>z*z)bad=1}if(bad){c.on=0;c.vb=null;continue}}const kx=near,ky=near>1?2:1,X=(nc-1)*kx+1,Y=(nr-1)*ky+1;if(v+X*Y*3>CV-1600)break;const b0=v,hh=hair&&godly(o.ty),mem=(o.rest||o.ckip)&&!hh&&c.vb&&c.vk===near;if(mem){cvB.set(c.vb,v*CS);if(o.dp)for(let q=v*CS+1,e=v*CS+c.vb.length;q<e;q+=CS)cvB[q]-=o.dp;const A=o.acc,V=c.vo,dx=A?A[0]-V[0]:0,dy=A?A[1]-V[1]:0,dz=A?A[2]-V[2]:0;for(let i=0;i<X*Y;i++,v++){const j=v*CS;cvB[j]+=dx;cvB[j+1]+=dy;cvB[j+2]+=dz;cvB[j+7]=o.row}}else{c.vb=null;const w=Math.min(1.2,(o.wet?o.wet[hair?3:bone===2?2:0]:0)*(o.ty==='h'?.42:.8)),p=near>1?cfP:Q;
  if(near>1){silk(Q,nc,nr,kx,ky,X,Y);
   if(!hair&&nc>5){const a=0,b=(X-1)*3,r=(Y>>1)*X*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[r]-p[a],vy=p[r+1]-p[a+1],vz=p[r+2]-p[a+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const FT=folds(X,Y),radial=godly(o.ty);for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const k=o.sc*FT[j*X+i],q=(j*X+i)*3;if(radial){const ax=p[q]-o.M[9],az=p[q+2]-o.M[11],m=k*1.15/(Math.hypot(ax,az)||1);p[q]+=ax*m;p[q+2]+=az*m}else{p[q]+=nx*k;p[q+1]+=ny*k;p[q+2]+=nz*k}}}}
  const row=o.row,X3=X*3,osc=o.sc,waveGrid=hh?hairWave(X,Y):null;for(let ly=0;ly<(hh?3:1);ly++){for(let j=0;j<Y;j++){const r0=j*X3,t0=j?r0-X3:r0,d0=j<Y-1?r0+X3:r0;for(let i=0;i<X;i++){const i3=i*3,a=r0+i3,q=v*CS;let nx,ny,nz;/* three sheets of hair lie on one another: they share one surface */if(ly){nx=cfN[a];ny=cfN[a+1];nz=cfN[a+2]}else{const l=i?a-3:a,r=i<X-1?a+3:a,t=t0+i3,d=d0+i3,ux=p[r]-p[l],uy=p[r+1]-p[l+1],uz=p[r+2]-p[l+2],vx=p[d]-p[t],vy=p[d+1]-p[t+1],vz=p[d+2]-p[t+2];nx=uy*vz-uz*vy;ny=uz*vx-ux*vz;nz=ux*vy-uy*vx;if(hh){cfN[a]=nx;cfN[a+1]=ny;cfN[a+2]=nz}}let x=p[a],y=p[a+1],z=p[a+2];if(hh){const f=osc*waveGrid[ly*X*Y+j*X+i]/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);x+=nx*f;y+=ny*f;z+=nz*f}cvB[q]=x;cvB[q+1]=y;cvB[q+2]=z;cvB[q+3]=nx;cvB[q+4]=ny;cvB[q+5]=nz;cvB[q+6]=w;cvB[q+7]=row;v++}}}if(!hh&&!o.hero&&(o.rest||o.chx!==undefined)){const n_=(v-b0)*CS;if(c.vm&&c.vm.length===n_)c.vb=c.vm;else c.vb=c.vm=new Float32Array(n_);c.vb.set(cvB.subarray(b0*CS,v*CS));c.vk=near;const A=o.acc,V=c.vo||(c.vo=[0,0,0]);V[0]=A?A[0]:0;V[1]=A?A[1]:0;V[2]=A?A[2]:0}}
  /* the lord's cloak and hair, the cloaks of others; the strips at their belts throw none */if(!o.rest&&!o.gh){if(o.hero)shNet(shH,b0+(hh?X*Y:0),X,Y,3,5);else if(bone===2&&!hair)shNet(shE,b0,X,Y,2,3)}
  clothMaterial(b0,c,X,Y,hh);
  for(let ly=0;ly<(hh?3:1);ly++)n=clothGrid(b0+ly*X*Y,n,X,Y)}}
 clB=n;if(clA<0)clA=n;
 // Spikes and moving tubes after this point carry animated colours and UV.
 const matStart=matFirst<0?v:matFirst;
 // spears and shards of hardened blood share the same buffer
 const spike=(b,t,r0,tw,wet,wd)=>{if(v+24>CV)return;const y=nrm(sub(t,b)),x=nrm(crs(y,[.31,.2,.93])),z=crs(x,y),m=add(mx3(b,t,.52),mul(x,len(sub(t,b))*.07*Math.sin(tw)));for(let i=0;i<4;i++){const c=i<1?b:i<2?mx3(b,m,.55):i<3?m:t,q=[1,.86,.52,.02][i]*r0;for(let k=0;k<6;k++){const a=k/6*TAU+i*.5+tw,cs=Math.cos(a),sn=Math.sin(a),e=q*(k&1?1:.72),j=(v+i*6+k)*CS,uv=(v+i*6+k)*MS;cvB[j+7]=MAGIC.row;for(let g=0;g<3;g++){cvB[j+g]=c[g]+(x[g]*cs+z[g]*sn)*e;cvB[j+3+g]=x[g]*cs+z[g]*sn+y[g]*.25}cmB[uv+0]=.5+.3*cs;cmB[uv+1]=i/3*.5;cmB[uv+2]=0;cmB[uv+3]=2;if(wd===2){cmB[uv+4]=[.012,.018,.026,.06][i];cmB[uv+5]=[.012,.018,.026,.062][i];cmB[uv+6]=[.018,.026,.036,.078][i]}else if(wd){cmB[uv+4]=[.05,.085,.12,.20][i];cmB[uv+5]=[.036,.062,.088,.15][i];cmB[uv+6]=[.026,.044,.062,.10][i]}else{cmB[uv+4]=[.045,.085,.13,.30][i];cmB[uv+5]=.004+.010*(i>2);cmB[uv+6]=.007+.010*(i>2)}cvB[j+6]=wet}}n=clothGrid(v,n,6,4,true);v+=24};
 for(const p of spears)if(p.t>0){const h=p.h*(p.t<.09?p.t/.09:p.t>1.2?Math.max(0,1-(p.t-1.2)/.38):1);if(h>.02)spike([-p.x,-.05,p.z],[-(p.x+p.lx*h),h,p.z+p.lz*h],.105,p.s,0,shady(P.ty)&&!p.wood?2:p.wood)}
 // the tentacle: one thick arm of living blood, two thin ones round it, a grip that coils about the prey
 const tube=(A,N,R0,seed,wd)=>{const K=8,ink=!wd&&shady(P.ty);if(v+N*K>CV)return;let px=[.3,.9,.2],previous=A(0),current=previous;
 const b0=v;
 for(let i=0;i<N;i++){
  const c=current,a=previous,b=i+1<N?A((i+1)/(N-1)):c;
  previous=c;current=b;
  const y=nrm(sub(b,a)),x=nrm(crs(y,crs(px,y))),z=crs(x,y),r=R0(i/(N-1));px=x;for(let k=0;k<K;k++){const {a:g,cs,sn}=tubeCircle[k],e=r*(wd===3?1+.17*Math.cos(g*3+i*.16+seed)+.07*Math.cos(g*2-i*.3):1+.16*Math.sin(g*3+i*.8+seed)),uv=v*MS,j=v++*CS,d=.55+.45*Math.sin(i*.9+seed+k*.8);for(let m=0;m<3;m++){cvB[j+m]=c[m]+(x[m]*cs+z[m]*sn)*e;cvB[j+3+m]=x[m]*cs+z[m]*sn}cmB[uv+0]=.2+k/K*.5;cmB[uv+1]=(i%9)*.05;cmB[uv+2]=0;cmB[uv+3]=2;if(ink){cmB[uv+4]=cmB[uv+5]=.022+.020*d;cmB[uv+6]=.028+.026*d}else{cmB[uv+4]=wd?.030+.050*d:.036+.050*d;cmB[uv+5]=wd?.022+.036*d:.0018+.0018*d;cmB[uv+6]=wd?.016+.025*d:.0025+.0022*d}if(wd===3){const q=.45+.55*Math.cos(g*3+i*.16+seed);cmB[uv+4]=.012+.016*q;cmB[uv+5]=.011+.014*q;cmB[uv+6]=.015+.018*q;cmB[uv+3]=3;cmB[uv+1]=i*.11+seed;const tw=-.55*Math.sin(g*3+i*.16+seed)*-1;for(let m=0;m<3;m++)cvB[j+3+m]+=(-x[m]*sn+z[m]*cs)*tw}if(wd===4){/* the same black hide as his arm */const q=.72+.42*Math.cos(g*3+i*.16+seed);cmB[uv+4]=.072*q;cmB[uv+5]=.068*q;cmB[uv+6]=.090*q;cmB[uv+2]=.3;cmB[uv+3]=3;cmB[uv+1]=i*.11+seed}cvB[j+6]=0;cvB[j+7]=MAGIC.row}}
  n=clothGrid(b0,n,K,N,true)};
 const GS_=DU?[DU.A,DU.B]:[P],P0_=P;for(P of GS_){{const c=P.chn;if(c&&P.st!=='die'&&(c.on||c.ph)){const h=handL(),got=c.ph===1?c.got.filter(e=>!e.gone):[],ends=got.length?got.map(e=>[e.x,(e.hy||0)+1.15*(e.sc||1),e.z,e]):[[c.x,c.y,c.z,null]];
  if(shady(P.ty))ends.length=0;for(const e of ends){const D=[e[0]-h[0],e[1]-h[1],e[2]-h[2]],L=Math.hypot(...D)||.01,u=nrm([D[2],0,-D[0]]),N=Math.max(10,Math.min(44,L*7|0)),pull=c.ph===1,am=(pull?.10:.26)*Math.min(1,L/2),
   mid=t=>{const w=Math.sin(t*Math.PI)*am,a=Math.sin(t*8.5-time*17)*w,b=Math.cos(t*6.5-time*13)*w*.7+Math.sin(t*Math.PI)*(pull?-.05:.16);return[-(h[0]+D[0]*t+u[0]*a),h[1]+D[1]*t+b,h[2]+D[2]*t+u[2]*a]},
   thin=(t,q)=>{const p=mid(t),g=t*L*4.2+q*Math.PI+time*7,r=(.115-.05*t)*Math.sin(Math.PI*Math.min(1,t*3+.1)*.5);return[p[0]-u[0]*Math.cos(g)*r,p[1]+Math.sin(g)*r,p[2]+u[2]*Math.cos(g)*r]};
   tube(mid,N,t=>(.088-.045*t)*(1+.24*Math.sin(t*L*5-time*20))*(e[3]?1:Math.min(1,(1-t)*5+.05)),1);tube(t=>thin(t,0),N,t=>.024*(1-t*.5),2);tube(t=>thin(t,1),N,t=>.019*(1-t*.5),5);
   if(e[3]){const s=e[3].sc||1;for(let q=0;q<2;q++)tube(t=>{const g=t*TAU*1.6+q*2.6+Math.atan2(-D[0],-D[2]),r=(.27+.03*Math.sin(time*9+q))*s;return[-(e[0]+Math.sin(g)*r),e[1]+(q?-.30:.22)*t*s+Math.sin(g*2+time*5)*.03,e[2]+Math.cos(g)*r*.85]},20,t=>.044*(1-t*.92),q*3)}
   else for(let q=0;q<4;q++)tube(t=>{const g=q*1.57+time*6,r=.16*Math.sin(t*2.6),b=mid(.90);return[b[0]-D[0]/L*.42*t-u[0]*Math.cos(g)*r,b[1]+D[1]/L*.42*t+Math.sin(g)*r,b[2]+D[2]/L*.42*t+u[2]*Math.cos(g)*r]},9,t=>.034*(1-t)+.002,q)}}}
 if(shady(P.ty)&&P.st!=='die'){if(!MAW)armsDraw(tube)}}P=P0_;
 clN=n;if(clL<1)clL=n;if(v){vC=VCS[vci=next];clothLayout.length=clothSlot;matLayout.length=matSlot}
 {const L=shH.concat(shE);shA=shH.length;shN=Math.min(L.length,shB.length);for(let i=0;i<shN;i++)shB[i]=L[i];if(shN){gl.bindVertexArray(vC.vs);gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,shB,0,shN)}}
 gl.bindVertexArray(vC.v);
 if(v){
  gl.bindBuffer(gl.ARRAY_BUFFER,vC.b);
  gl.bufferSubData(gl.ARRAY_BUFFER,0,cvB,0,v*CS);
  if(v>matStart){
   gl.bindBuffer(gl.ARRAY_BUFFER,vC.m);
   gl.bufferSubData(gl.ARRAY_BUFFER,4*matStart*MS,cmB,matStart*MS,(v-matStart)*MS);
  }
  if(clothFirst>=0&&n>clothFirst)
   gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,2*clothFirst,ciB,clothFirst,n-clothFirst);
 }
}
/* signs above heads speak the same language as the buttons */
const SIGN={ans:['##...##','.##.##.','..###..','..###..','.##.##.','##...##']};
function sign(pt,e,k,c,c2){const S=SIGN[k],w=S[0].length,y0=(TY[e.ty]||TY.b).h*(e.sc>1.3?1.25:1.12)+.22,u=.078;for(let j=0;j<S.length;j++)for(let i=0;i<w;i++){const q=S[j][i];if(q==='.')continue;const x=(i-(w-1)/2)*u,y=y0+(S.length-1-j)*u;pt(e.x+rt[0]*x-fw[0]*.2,(e.y||0)*0+(e.hy||0)+y,e.z+rt[2]*x-fw[2]*.2,u*1.12,q==='#'?c:c2)}}
function marks(pt){campMarks(pt);giftMarks(pt);nuisMarks(pt);
 // the wound itself, drawn for an instant along the way of the steel
 for(const c of cuts){const k=1-c.t/.15,l=Math.hypot(c.a,c.b,c.c)||1;const w=c.l*(.55+.45*Math.min(1,c.t/.04)),X=c.a/l*w,Y=c.b/l*w,Z=c.c/l*w,o=[c.x-fw[0]*.45,c.y-fw[1]*.45,c.z-fw[2]*.45];pt(o[0]+X,o[1]+Y,o[2]+Z,  .045*k+.008,[1,.20,.10],X*2,Y*2,Z*2);pt(o[0]+X*.62,o[1]+Y*.62,o[2]+Z*.62,.075*k+.008,[1,.93,.86],X*1.24,Y*1.24,Z*1.24)}
 for(const w of waves_){const n=Math.min(150,26+w.r*13|0),q=w.own?.10:.16;for(let i=0;i<n;i++){const a=i/n*TAU+w.r*.2,x=w.x+Math.sin(a)*w.r,z=w.z+Math.cos(a)*w.r;if(rim(x,z)<-.6)continue;pt(x,.10+.22*Math.abs(Math.sin(i*2.3)),z,q,w.own?i%3?[1,.16,.06]:[1,.62,.25]:i%3?[1,.66,.10]:[1,.95,.75])}}}
/* the living behind the marked stone, each point once */
function senseDraw(){gl.stencilFunc(gl.EQUAL,2,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.ZERO);gl.depthFunc(gl.GREATER);gl.depthMask(false);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.CULL_FACE);gl.cullFace(BCULL);const u=use(pSense);gl.uniform1f(u.uSr,lordB()?1:0);for(const k of kinds)if(!godly(k.ty))some(u,k,2,k.r,k.n-k.f);
 gl.cullFace(gl.BACK);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);gl.depthFunc(gl.LESS);gl.stencilOp(gl.KEEP,gl.KEEP,gl.KEEP);gl.clear(gl.STENCIL_BUFFER_BIT);gl.disable(gl.STENCIL_TEST)}
const pitData=new Float32Array(16);
function inView(o,f){
 const x=o.x-eye[0],z=o.z-eye[2],d=x*fw[0]+z*fw[2],s=Math.abs(x*rt[0]+z*rt[2]);
 return d>(o.ty==='j'?-3:-1)&&s<(d+1)*W/H/f+(o.ty==='j'?4.5:1.6)&&d<46;
}
function addVisible(o){
 if(o.dis<.98)(o.rest?restActors:visibleActors).push(o);
}
function draw(){SNS=MAW&&!DU&&P.st!=='die'?cl(P.ecl||0,0,1):lordB()&&mode==='play'?.8*(P.egS||0):0;const mq=mode==='menu'&&(PHONE||window.LITE)?.84:1;vw=Math.min(TW,Math.round(W*rs*mq));vh=Math.min(TH,Math.round(H*rs*mq));flushBlood();if(ct&&bio>=4)treadUp();const f=camera();setL();
 const pp=visibleActors;
 pp.length=restActors.length=0;
 if(!P.gone&&!(MAW&&P.ecl>.75))addVisible(P);
 if(DU&&!DU.B.gone)addVisible(DU.B);
 for(const e of E){
  const v=inView(e,f)&&!(e.st==='rise'&&e.rt<0);
  e.ld=v?0:1;if(v)addVisible(e);
 }
 for(const e of risen)if(inView(e,f))addVisible(e);
 for(const g of rags)if(inView(g,f)){g.ld=0;addVisible(g)}else g.ld=1;
 for(const o of restActors)pp.push(o);
 for(const o of pp)if(!o.rest||!o.pk){pack(o);o.pk=o.rest?1:0}
 const solidCount=pp.length;
 for(const g of ghosts){
  const q=g.by||P;g.gh=1;g.x=q.x;g.z=q.z;g.hero=1;g.ty=q.ty;
  if(!g.S)pack(g);
  if(Math.hypot(-g.M[9]-g.x,g.M[11]-g.z)>1.05)pp.push(g);
 }
 table(pp);
 pp.length=solidCount;fillCloth(pp);pp.length=restActors.length=0;
 /* a map one frame old falls on a runner in the wrong place and he blinks: it is made anew every time */shadowMap();
 // Unit 4 already holds the bone table. Shadow textures stay bound throughout the scene.
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,smT);
 gl.activeTexture(gl.TEXTURE10);gl.bindTexture(gl.TEXTURE_2D,W3.sun||sun0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbM);gl.viewport(0,0,vw,vh);gl.clearStencil(0);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.disable(gl.BLEND);
 gl.enable(gl.DEPTH_TEST);let u,pl_=null;const lite_=load>0&&!window.CLOSE&&!window.NOLITE&&mode!=='menu'&&!(story&&story.cut);
 /* the inside of armour is never seen: only outer faces are drawn */gl.enable(gl.CULL_FACE);gl.cullFace(BCULL);
 for(const k of kinds){const m=k.n-k.f,sol_=k.w&&!window.CLOSE&&!(story&&story.cut),pb=godly(k.ty)?(BD[k.ty].sk||0).tx?pMap():pBody:clad(k.ty)?sol_?pFoeN():pFoeM():sol_?pFoeS:pFoe;if(pb!==pl_)u=use(pl_=pb);k.sp?gl.disable(gl.CULL_FACE):gl.enable(gl.CULL_FACE);const far_=lite_&&!godly(k.ty)&&clad(k.ty);k.lt=far_?m-k.a-k.b:0;some(u,k,0,k.r,k.a);some(u,k,1,k.r+k.a,k.b);if(!k.lt){some(u,k,2,k.r+k.a+k.b,k.c);some(u,k,3,k.r+k.a+k.b+k.c,m-k.a-k.b-k.c)}some(u,k,1,k.r+m,k.f)}
 /* those who are far off or have lain for a while are painted by a simpler hand */if(lite_)for(const w of[1,0])for(const k of kinds)if(k.lt&&k.w===w){const pb=w?pFarN():pFarM();if(pb!==pl_)u=use(pl_=pb);k.lastUniforms=null;k.sp?gl.disable(gl.CULL_FACE):gl.enable(gl.CULL_FACE);some(u,k,2,k.r+k.a+k.b,k.c);some(u,k,3,k.r+k.a+k.b+k.c,k.lt-k.c)}gl.cullFace(gl.BACK);gl.disable(gl.CULL_FACE);
 if(clN)for(const[p,a,b]of[[pCloth,0,clA],[pClothF,clA,clB],[pCloth,clB,clN]])if(b>a){u=use(p);gl.bindVertexArray(vC.v);gl.drawElements(gl.TRIANGLES,b-a,gl.UNSIGNED_SHORT,a*2)}
 const pl=P.rag||P;/* the floor and the far rocks never fade, so the chip may skip whatever is hidden there; the rest may turn transparent before him; gates and leaves have two sides */
 if(SNS>.02){/* where stone is seen, it leaves a mark */gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.ALWAYS,2,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE)}
 if(ct)cityDraw(pl,f);else{
 pitData.fill(999);
 for(let i=0;i<PITS.length;i++){const p=PITS[i],j=i*4;pitData[j]=p[0];pitData[j+1]=p[1];pitData[j+2]=p[2];pitData[j+3]=0}
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,bTex);
 for(const PW of[pWorldS,pWorld]){gl.enable(gl.CULL_FACE);u=use(PW);
 if(!PW.worldUnits){gl.uniform1i(u.uTex,0);gl.uniform1i(u.uBl,3);gl.uniform1i(u.uNm,7);gl.uniform1i(u.uFm,8);PW.worldUnits=true}
 gl.uniform3f(u.uPl,pl.x,1.3,pl.z);gl.uniform1f(u.uGt,gateK);gl.uniform4f(u.uSk,sk.x,sk.z,sk.t,sk.r||2.8);
gl.uniform4fv(u.uPit,pitData);gl.bindVertexArray(W3.v.v);const heap=(k,a,n)=>gl.drawArrays(gl.TRIANGLES,a,n);if(PW===pWorldS)heap(0,0,W3.n1);else{heap(1,W3.n1,W3.n2-W3.n1);gl.disable(gl.CULL_FACE);heap(2,W3.n2,W3.n-W3.n2);relics(u);if(wd)things(u,o=>{const x=o.x-eye[0],z=o.z-eye[2],d=x*fw[0]+z*fw[2];return d>-9&&Math.abs(x*rt[0]+z*rt[2])<(Math.max(0,d)+2)*W/H/f+9&&d<60})}}
 gl.disable(gl.CULL_FACE);u=use(pSky);gl.uniform3fv(u.uR,rt);gl.uniform3fv(u.uU,up);gl.uniform3fv(u.uF,fw);gl.uniform2f(u.uK,W/H/f,1/f);gl.bindVertexArray(vS.v);gl.drawArrays(gl.TRIANGLES,0,3);}
 if(SNS>.02)senseDraw();
 // one soft layer of shadow
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);if(blN){gl.disable(gl.STENCIL_TEST);use(pBl);gl.bindVertexArray(vBl.v);gl.bindBuffer(gl.ARRAY_BUFFER,vBl.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,blB,0,blN*30);gl.drawArrays(gl.TRIANGLES,0,blN*6);gl.enable(gl.STENCIL_TEST)}u=use(pLay);for(const k of kinds)some(u,k,mode==='menu'||story&&story.cut?2:9,k.r,k.s);if(clN){u=use(pLayC);if(mode==='menu'||story&&story.cut){gl.bindVertexArray(vC.v);gl.drawElements(gl.TRIANGLES,clL,gl.UNSIGNED_SHORT,0)}else softDraw(shN)}gl.disable(gl.STENCIL_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);const dark_=f=>{if(shady(P.ty))f();else if(DU&&shady(DU.B.ty)){const q=P;P=DU.B;f();P=q}};dark_(gorDraw);dark_(tenDraw);signs();gl.depthMask(true);gl.disable(gl.BLEND);mawDraw();thrDraw();dark_(smokeDraw);
 if(bio===4)passAir(f);else if(bio===6)rainAir();
 u=use(pFire);gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,fbT);gl.uniform3fv(u.uR,rt);gl.uniform3f(u.uU,0,1,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.bindVertexArray(vQ.v);gl.uniform1f(u.uHl,0);(pools_.length||LANES.length?fires.concat(poolFires()):fires).forEach((q,i)=>{const x=q[0]-eye[0],z=q[2]-eye[2];if(ct&&Math.abs(x*rt[0]+z*rt[2])>(Math.max(0,x*fw[0]+z*fw[2])+4)*W/H/f+4)return;const k=(wd?flameK(i):q[3]||1)*(bio?cl((x*fw[0]+z*fw[2]-1.6)/2,0,1):1);if(k<=.02||x*fw[0]+z*fw[2]<-1)return;gl.uniform3f(u.uO,q[0],q[1],q[2]);gl.uniform2f(u.uZ,1.0*k,1.45*k);gl.uniform1f(u.uP,i*3.7);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)});
 gl.depthMask(true);gl.disable(gl.BLEND);
 // the head burns: two sheets of fire, one behind the skull and one rising from its crown
 for(const P of DU?[DU.A,DU.B]:[window_P()])if(P.st!=='die'&&!P.gone&&!shady(P.ty)){const h=bpt(P.M,3,0,-.09,-.03),k=P.wrath>0?1.50+.10*Math.sin(time*9):.74+Math.min(100,Math.max(P.rg,0))*.0062+.05*Math.sin(time*5),lx=-(P.sX||0)*.075,lz=-(P.sZ||0)*.075;gl.uniform1f(u.uHl,1);gl.uniform3f(u.uU,lx,1,lz);for(const[a,w,t,b]of[[.10,.46,.80,.03],[.13,.36,.62,-.07]]){const p=[-h[0]-fw[0]*b,h[1]+a,h[2]-fw[2]*b];gl.uniform3fv(u.uO,p);gl.uniform2f(u.uZ,w*(.55+.45*k),t*k);gl.uniform1f(u.uP,51+a*90);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}
 let n=0;const pt=(x,y,z,q,c,vx=0,vy=0,vz=0,a=1)=>{if(n<PM){const j=n++*PS;pBuf[j+8]=vx;pBuf[j+9]=vy;pBuf[j+10]=vz;pBuf[j]=x;pBuf[j+1]=y;pBuf[j+2]=z;pBuf[j+3]=q;pBuf[j+4]=c[0];pBuf[j+5]=c[1];pBuf[j+6]=c[2];pBuf[j+7]=a}};
 for(const g of glints){const k=Math.sin(g.t*Math.PI)*g.q,c=g.red?[1,.66,.10]:[.86,.95,1];pt(g.x,g.y,g.z,.16*k,[1,1,.92]);for(let i=1;i<8;i++){const q=i*.075*k*(g.red?1.5:1),z=.085*(1-i/8)*k;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])pt(g.x+(rt[0]*a+up[0]*b)*q-fw[0]*.3,g.y+(rt[1]*a+up[1]*b)*q-fw[1]*.3,g.z+(rt[2]*a+up[2]*b)*q-fw[2]*.3,z,c)}}
 for(const g of rings)if(g.t<.40)for(let i=0;i<34;i++){const a=i/34*TAU,q=(.25+g.t*1.7)*(g.big?2.4:1),c=Math.cos(a)*q,v=Math.sin(a)*q,c_=c-Math.cos(a+TAU/34)*q,v_=v-Math.sin(a+TAU/34)*q;pt(g.x+rt[0]*c+up[0]*v,g.y+rt[1]*c+up[1]*v,g.z+rt[2]*c+up[2]*v,.024*(1-g.t*2.4),[.60,.50,.32],rt[0]*c_+up[0]*v_,rt[1]*c_+up[1]*v_,rt[2]*c_+up[2]*v_)}
 for(const e of E){if(e.ld)continue;if(e.ward)for(let i=0;i<14;i++){const t=time*2.2+i*.45,h=.3+((i*.37+time*.3)%1)*1.6;pt(e.x+Math.sin(t)*.55,h,e.z+Math.cos(t)*.55,.045,GOLDC[i&1])}}
 marks(pt);
 for(const w of shots){const l=Math.hypot(w.vx,w.vz),a=w.vx/l,b=w.vz/l;if(w.k==='orb'){const c=w.own?[[1,1,.8],[1,.6,.2],[.85,.15,.05]]:[[.95,1,1],[.42,.54,.58],[.13,.17,.19]],j=1+.12*Math.sin(time*30);pt(w.x,w.y,w.z,.13,c[0]);pt(w.x,w.y,w.z,.25*j,c[1]);pt(w.x,w.y,w.z,.37*j,c[2]);for(let i=0;i<6;i++){const t=time*7+i*1.05;pt(w.x+Math.sin(t)*.34,w.y+Math.cos(t*1.3)*.3,w.z+Math.cos(t)*.34,.05,c[1])}}
  else if(w.k==='wave'){for(let i=-13;i<=13;i++){const t=i/13,q=Math.cos(t*1.35);for(let h=0;h<3;h++)pt(w.x-b*t*1.45+a*q*.7,.35+h*.33+rnd(.05),w.z+a*t*1.45+b*q*.7,.12*q+.03,[[1,.45,.30],[.85,.06,.05],[.50,.02,.03]][h])}}
  else if(w.k!=='hook')for(let i=0;i<22;i++){const q=i*.075,hd=i<11;pt(w.x-a*q,w.y,w.z-b*q,hd?(i<2?.05:.03):.045*(1-(i-11)/11),i<2?[1,1,.95]:hd?[.80,.62,.36]:[.75*(1-(i-11)/14),.85*(1-(i-11)/14),.95*(1-(i-11)/14)])}}
 // blood drips from the tentacle
 const GD_=DU?[DU.A,DU.B]:[P],PD_=P;for(P of GD_){const c=P.chn;if(c&&P.st!=='die'&&(c.on||c.ph)){const h=handL(),g=c.ph===1&&c.got.find(e=>!e.gone),e=g?[g.x,(g.hy||0)+1.15,g.z]:[c.x,c.y,c.z];for(let i=0;i<9;i++){const t=(i+.5)/9,f=(time*1.9+i*.37)%1;pt(mix(h[0],e[0],t),mix(h[1],e[1],t)-.10-f*f*1.1,mix(h[2],e[2],t),.030*(1-f*.4),shady(P.ty)?[.03,.03,.045]:[.36,.012,.014],0,-.05-.10*f,0,2)}}}P=PD_;
 for(const p of parts){if(n>=PM-2)break;const k=p.m?1:Math.min(1,p.l*3),z=p.s*(.4+.6*k);if(p.b===2){const u=p.t/p.T,q=p.s*(.55+.60*Math.sqrt(u));pt(p.x,p.y,p.z,q,p.c,p.vx*p.k,p.vy*p.k,p.vz*p.k,4+p.sd%50+Math.min(.98,u*u))}else if(p.b)pt(p.x,p.y,p.z,z*.32,p.c,p.vx*.030,p.vy*.030,p.vz*.030,2);else if(p.m)pt(p.x,p.y,p.z,z*.9,p.c,p.vx*.008,p.vy*.008,p.vz*.008,2);else{const rd=p.c[0]>.08&&p.c[0]>6*p.c[1],k=rd?.030:p.c[2]<.05&&p.c[0]<.05?.006:.022;pt(p.x,p.y,p.z,rd?z*.36:z,p.c,p.vx*k,p.vy*k,p.vz*k)}}
 if(n){u=use(pPt);gl.uniform3f(u.uPx3,vw/2,vh/2,f/2);gl.bindVertexArray(vP.v);gl.bindBuffer(gl.ARRAY_BUFFER,vP.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,pBuf,0,n*PS);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}
 // the trail follows the true path of the steel
 const tr0_=trail;for(P of GD_){if(P!==PD_)trail=P.tr_||[];const pl=P.rag||P;if(trail.length>1){let j=0,cnt=0;const S=trail.slice(-12),px=pl.x,pz=pl.z,put=(a,b,t)=>{sBuf.set([a[0],a[1],a[2],t,0,b[0],b[1],b[2],t,1],j);j+=10;cnt++};for(let i=0;i<S.length-1;i++){const A=S[i].l,B=S[i+1].l,ax=S[i].ax;if(ax&&(S[i+1].t-S[i].t>.001||S[i].t-S[i+1].t>.06))continue;for(let q=0;q<4;q++){const k=q/4,arc=o=>{const a0=Math.atan2(A[o]-px,A[o+2]-pz),a1=Math.atan2(B[o]-px,B[o+2]-pz),r0=Math.hypot(A[o]-px,A[o+2]-pz),r1=Math.hypot(B[o]-px,B[o+2]-pz),a=a0+angd(a0,a1)*k,r=mix(r0,r1,k);if(ax&&(r0<.7||r1<.7||Math.abs(angd(a0,a1))>1.1))return[mix(A[o],B[o],k),Math.max(.04,mix(A[o+1],B[o+1],k)),mix(A[o+2],B[o+2],k)];return[px+Math.sin(a)*r,Math.max(.04,mix(A[o+1],B[o+1],k)),pz+Math.cos(a)*r]},b=arc(0),t=arc(3);ax?put(b,t,mix(S[i].t,S[i+1].t,k)/S[i].T):put([mix(b[0],t[0],.25),mix(b[1],t[1],.25),mix(b[2],t[2],.25)],t,mix(S[i].t,S[i+1].t,k)/.13)}}
  const ax=S[S.length-1].ax;u=use(ax?pAxe:pSw);const hv=P.st==='spin'||P.st==='maul'||P.wrath>0||P.reachT>0,rk=(P.st==='spin'||P.st==='maul'?1.35:.70)+.12*P.rhy;ax?gl.uniform4f(u.uCo,S[S.length-1].r,AXK[0],AXK[1],0):gl.uniform3f(u.uCo,(hv?1:.80)*rk*1.1,(hv?.05:.20-.03*P.rhy)*rk,.035*rk);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,ax?gl.ONE_MINUS_SRC_ALPHA:gl.ONE);gl.depthMask(false);gl.bindVertexArray(vSw.v);gl.bindBuffer(gl.ARRAY_BUFFER,vSw.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,sBuf,0,j);gl.drawArrays(gl.TRIANGLE_STRIP,0,cnt*2);gl.depthMask(true);gl.disable(gl.BLEND)}}P=PD_;trail=tr0_;
 handsDraw();
 deepKeep();/* the depth has done its work: it never leaves the chip */gl.invalidateFramebuffer&&gl.invalidateFramebuffer(gl.FRAMEBUFFER,[gl.DEPTH_STENCIL_ATTACHMENT]);if(!AAM){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fbM);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fbR);gl.blitFramebuffer(0,0,vw,vh,0,0,vw,vh,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fbM);gl.invalidateFramebuffer&&gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_STENCIL_ATTACHMENT])}gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(vS.v);if(texF){const p=pEdge();gl.bindFramebuffer(gl.FRAMEBUFFER,fbF);gl.viewport(0,0,vw,vh);gl.useProgram(p.p);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texR);gl.uniform1i(p.u.uC,1);gl.uniform4f(p.u.uK,1/TW,1/TH,vw/TW,vh/TH);gl.drawArrays(gl.TRIANGLES,0,3)}deepDraw(f);gl.useProgram(pBloom.p);gl.uniform1i(pBloom.u.uC,1);gl.uniform2f(pBloom.u.uRs,vw/TW,vh/TH);gl.activeTexture(gl.TEXTURE1);gl.viewport(0,0,W>>2,H>>2);const pass=(src,dst,x,y,z)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst);gl.bindTexture(gl.TEXTURE_2D,src);gl.uniform4f(pBloom.u.uK,x,y,z,0);gl.drawArrays(gl.TRIANGLES,0,3)};pass(texR,blF[0],1/TW,1/TH,1);gl.viewport(0,0,bW,bH);pass(blT[0],blF[1],1/(W>>2),1/(H>>2),0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);
 u=use(pPost);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,blT[1]);gl.uniform1i(u.uB2,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texF||texR);gl.uniform1i(u.uC,1);gl.uniform2f(u.uRs,vw/TW,vh/TH);gl.uniform2f(u.uPxl,1/TW,1/TH);{const q=P&&P.wrath>0?shady(P.ty)?VG.shade:VG.wrath:moon?VG.moon:ct&&!tm&&bio!==6?VG.day:VG.night;gl.uniform4f(u.uVg,q[0],q[1],q[2],q[3]);gl.uniform1f(u.uVs,q[4])}gl.uniform4f(u.uK,Math.min(1,flash+Math.max(0,punch)*.6),mode==='play'?low*.55:mode==='dead'?.6:0,OPT.lum*(1+.05*(P&&P.ecl||0)),rs>.995?0:2);smear(u);deepLook(u);gl.bindVertexArray(vS.v);gl.drawArrays(gl.TRIANGLES,0,3);hud()}
/* ---------- the smear of speed ----------
   The edges run past when he dashes or strikes with his whole weight; the steel leaves a blur while it flies and is sharp the moment it bites. The middle, the foes and the golden signs are never touched */
let smK=0,smX=0,smZ=0,smL=null,smS=0;const onScr=(x,y,z)=>{const w=x*VP[3]+y*VP[7]+z*VP[11]+VP[15];return w<.2?null:[(x*VP[0]+y*VP[4]+z*VP[8]+VP[12])/w*.5+.5,(x*VP[1]+y*VP[5]+z*VP[9]+VP[13])/w*.5+.5]};
function smear(u){const on=OPT.blr&&mode==='play'&&!paused&&!(story&&story.cut),dt=cl(time-smS,0,.05);smS=time;let k=0,X=0,Z=0,c=[.5,.45];const o=P;
 if(on){const q=onScr(o.x,1.1,o.z);if(q)c=[cl(q[0],.3,.7),cl(q[1],.3,.7)];if(o.st==='dash'){k=Math.sin(Math.PI*Math.min(1,o.el/.26));const s=Math.sin(o.dy),r=Math.cos(o.dy);X=(s*rt[0]+r*rt[2])*k;Z=(s*fw[0]+r*fw[2])*k*.35}else if(o.st==='pounce')k=.75*Math.sin(Math.PI*Math.min(1,o.pcT/o.pT_));k=Math.max(k,Math.min(1,Math.max(0,punch-.42)*1.7))}
 /* it comes at once and goes softly */smK=k>smK?smK+(k-smK)*.6:Math.max(k,smK-dt*5.5);smX+=(X-smX)*.5;smZ+=(Z-smZ)*.5;const e=on?smK:0;gl.uniform4f(u.uMe,c[0],c[1],e,.045);
 let w=0,L=null;if(on&&!o.gone&&!MAW&&(o.st==='atk'||o.st==='spin'||o.st==='maul'||o.st==='exec')){const b=bladeLine(o),h=onScr(b[0],b[1],b[2]),t=onScr(b[3],b[4],b[5]);if(h&&t){L=[...h,...t];if(smL&&dt>.001){let x=t[0]-smL[2],y=t[1]-smL[3];const l=Math.hypot(x*W/H,y)||1,m=Math.min(l*.95,.13)/l;w=shady(o.ty)?.085:.050;gl.uniform4f(u.uMh,t[0],t[1],smX,smZ);gl.uniform4f(u.uMv,h[0],h[1],x*m,y*m)}}}
 if(!w)gl.uniform4f(u.uMh,0,0,smX,smZ);if(dt>.001||!L)smL=L;gl.uniform1f(u.uMw,w)}
/* the dark at the edge of the picture: colour, how thick, where it begins */const VG={night:[.024,.008,.031,.72,.48],moon:[.235,.008,.024,.72,.40],shade:[.022,.026,.085,.66,.46],wrath:[.431,.016,.024,.46,.46],day:[.039,.020,.031,.55,.58]};let hS='';const css=(i,p,v)=>{const k=i+p;if(css[k]!==v){css[k]=v;p.startsWith('--')?$(i).style.setProperty(p,v):$(i).style[p]=v}};
function hud(){const canFeast=atHand();css('hpf','width',(P.hp/P.mx*100).toFixed(1)+'%');{const k=lordB()?P.hp<P.mx?P.hpz||0:0:P.st==='eat'&&P.hp<P.mx?P.el:0;css('hpr','width',k?(Math.min(P.mx,P.hp+Math.min(1,k)*(P.vic&&P.vic.big_?BIGM:1))/P.mx*100).toFixed(1)+'%':'0%')}css('hp','--n',P.mx);css('rgf','width',(P.wcd>0?(1-P.wcd/(REST_*(P.furyk>1?1.6:1)*(lordB()?1.4:1)))*100:P.rg).toFixed(1)+'%');css('rgf','background',P.wcd>0?'#6d6a68':shady(P.ty)?P.wrath>0?'#dfe4ff':'#7f8be0':P.wrath>0?'#ff5a2a':'#d8241a');css('ans','--k',lordB()?(P.dvt>0?P.dvt/DVT:(P.bch||0)/BCN).toFixed(2):P.st==='eat'?P.el.toFixed(2):P.vic?(P.vt/HOLDT).toFixed(2):Math.min(1,canFeast?1:P.hg/P.hgn).toFixed(2));css('par','--k',(P.wh/WHEEL).toFixed(2));css('dsh','--k',(P.ch<mchNow()?Math.min(1,P.cr/1.1):1).toFixed(2));const BB=boss&&!boss.gone,an=lordB()?P.dvt>0?2:P.bch>=BCN?3:0:MAW&&!DU?0:P.vic?2:P.hg>=P.hgn||canFeast?3:P.scd<=0?1:0,rd=P.wh>=WHEEL?1:0;const s=[BB?1:0,P.ch,mchNow(),an,rd].join();if(s!==hS){hS=s;$('bb').className=BB?'on':'';$('ans').dataset.r=an;$('par').dataset.r=rd;$('pips').innerHTML='<i></i>'.repeat(mchNow());[...$('pips').children].forEach((e,i)=>e.className=i<P.ch?'on':'')}
 if(BB)css('bbf','width',(bossBar()*100).toFixed(1)+'%');else BAR_.n='';css('fl','opacity',Math.max(flash*.45,low*.22*(.6+.4*Math.sin(time*7.8))).toFixed(2));css('lens','opacity',(Math.max(0,Math.min(1,lensT*1.6))*.85).toFixed(2));css('lens','display',lensT>0?'':'none');css('fl','display',flash>.004||low>.004?'':'none')}
function resize(){const w=innerWidth||320,h=innerHeight||480,dp=devicePixelRatio||1,X=Math.round(w*dp),Y=Math.round(h*dp),wide=w>h;const k=Math.max(1,wide?Y/QG().out:X/QG().wo);W=Math.round(X/k);H=Math.round(Y/k);fov=wide?.88:1.14;dist=7.0;cv.style.imageRendering='auto';if(cv.width!==W)cv.width=W;if(cv.height!==H)cv.height=H;rs=RS();smooth();const L=$('lens');if(L.width!==(W>>1))L.width=W>>1;if(L.height!==(H>>1))L.height=H>>1;L.style.imageRendering='auto';target()}
/* stone and blood on the floor are filtered in the clean picture and stay square in the pixel one */
function smooth(){const A=gl.TEXTURE_2D_ARRAY,T=gl.TEXTURE_2D;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(A,tex);gl.texParameteri(A,gl.TEXTURE_MIN_FILTER,sharp?gl.LINEAR_MIPMAP_LINEAR:gl.NEAREST_MIPMAP_LINEAR);gl.texParameteri(A,gl.TEXTURE_MAG_FILTER,sharp?gl.LINEAR:gl.NEAREST);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(A,x.TEXTURE_MAX_ANISOTROPY_EXT,sharp?4:1);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(T,bTex);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(T,p,sharp?gl.LINEAR:gl.NEAREST)}
addEventListener('resize',resize);resize();
