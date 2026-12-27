/* ---------- a knight on his knees is a choice ----------
   The blade ends him at once. The hand eats him: that gives two lives, but takes as long as any meal, and he is too heavy to be carried off */
const BIGM=2,BOSSM=3,ripe=e=>!e.gone&&e.st==='kneel'&&TY[e.ty].big&&!e.boss&&!e.hero&&!(e.ph>1),
 atHand=()=>{if(lordB()||P.wrath>0||P.vic||P.mute||DU)return null;const di=dirIn();
  // A kneeling foe is alive. Walk in spawn order so equal distances keep the
  // same tie break as the stable distance sort, also when the HUD asks.
  let nearest=null,best=Infinity;
  for(const e of E){
   if(!ripe(e))continue;
   const d=dst(e,P);
   if(d<best&&d-TY[e.ty].rad<2.9&&(di==null||Math.abs(angd(di,toYaw(P,e)))<1.5)){
    nearest=e;best=d;
   }
  }
  return nearest;
 };
function feast(e){dropChain();P.cut=0;P.pend=null;P.buf=0;const y=toYaw(P,e);P.yaw=y;const d=dst(e,P),w=1.15+TY[e.ty].rad*.6;if(d>w){P.x+=Math.sin(y)*(d-w);P.z+=Math.cos(y)*(d-w)}
 const v=slay(e,'none',0,0,0);if(!v||!v.on){died(e,'none',Math.sin(y),Math.cos(y),1.3,{src:'body'});return}
 v.held=1;v.by=P;v.thr=0;v.drip=1.2;v.vt=e.ty;v.big_=1;P.vic=v;P.vt=HOLDT;P.ek=0;
 const at=()=>{const h=bpos(P.M,10),f=-Math.sin(P.yaw),z=Math.cos(P.yaw),b=[h[0]+f*.12,h[1],h[2]+z*.12],k=Math.max(P.ek*.55,P.bk||0),m=bpt(P.M,3,0,-.10,.26);return[mix(b[0],m[0],k),mix(b[1],m[1],k),mix(b[2],m[2],k)]};
 v.pin=shady(P.ty)?aloft(v):[[4,()=>{const a=at();return[a[0],a[1]-.23*v.sc,a[2]]}],[9,()=>{if(v.cut.neck)return null;const a=at();return[a[0],a[1]+.11*v.sc,a[2]]}]];
 act(P,'eat','eat');P.walkAtk=1;P.bt=0;P.el=0;P.bk=0;P.mvx=P.mvz=P.kx=P.kz=0;if(shady(P.ty))SFS.soul();SFX.plate();SFX.bones();SFX.agony(e);hitstop=.05;hsC=0;shake=Math.max(shake,.6);punch=.5;spray(30,e.x,1.5,e.z,-Math.sin(y),-Math.cos(y),3,1.2,.8)}
/* two hands over the one who can be eaten: brighter when he is within reach */
let pHand=null,hTex=null,hWho=-1;
function handArt(s){const n=192,v=document.createElement('canvas');v.width=n*2;v.height=n;const c=v.getContext('2d');c.scale(n/24,n/24);c.lineCap=c.lineJoin='round';const col=s?['#0b0d1c','#e6e9f6','#8f9bea']:['#1a0506','#f1e4ca','#e0392c'];
 const one=(x,m)=>{c.save();c.translate(x,14.5);c.scale(m*.80,.80);c.rotate(.30);const path=()=>{const q=new Path2D('M-3 9.5 L-3.6 3.6 M3 9.5 L3.4 3.6 M0 9.5 L0 4 M-3.4 3.4 Q-9 .6 -8 -4.6 M-2.4 1.4 Q-5 -4.6 -3.2 -9.6 M.6 1.2 Q1.6 -5.4 1.6 -11 M3.2 2 Q6 -4 6.2 -8.6');return q},palm=new Path2D('M-4.4 5 Q-4.6 .6 -1.8 .2 L2.4 .2 Q5 1 4.4 5 L3.2 10 L-3.2 10 Z'),nail=new Path2D('M-8 -4.6 L-6.6 -7.4 M-3.2 -9.6 L-1.4 -12 M1.6 -11 L2.6 -13.6 M6.2 -8.6 L7.4 -11');
  c.strokeStyle=c.fillStyle=col[0];c.lineWidth=5.2;c.stroke(path());c.stroke(palm);c.lineWidth=4.2;c.stroke(nail);c.strokeStyle=c.fillStyle=col[1];c.lineWidth=2.6;c.stroke(path());c.fill(palm);c.strokeStyle=col[2];c.lineWidth=1.7;c.stroke(nail);c.restore()};one(13.5,1);one(34.5,-1);
 hTex=hTex||gl.createTexture();gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,hTex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)}
function handsDraw(){if(mode!=='play'||lordB()||P.wrath>0||P.vic||DU||P.st==='die')return;const L=E.filter(e=>!e.ld&&ripe(e));if(!L.length)return;
 pHand=pHand||prog(VH+`in vec2 a0;uniform vec4 uA;uniform vec3 uR;uniform vec3 uU;uniform vec2 uZ;out vec2 q;void main(){q=vec2(a0.x,1.-a0.y);vec2 k=a0*2.-1.;gl_Position=uVP*vec4(uA.xyz+uR*k.x*uZ.x+uU*k.y*uZ.y,1);}`,`#version 300 es
precision mediump float;in vec2 q;uniform sampler2D uTx;uniform float uAl;out vec4 o;void main(){o=texture(uTx,q)*uAl;}`);
 const w=shady(P.ty)?1:0;if(w!==hWho){hWho=w;handArt(w)}const u=use(pHand),near=atHand();gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,hTex);gl.uniform1i(u.uTx,12);gl.uniform3fv(u.uR,rt);gl.uniform3fv(u.uU,up);gl.bindVertexArray(vQ.v);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 for(const e of L){const n=e===near,s=(n?.40+.03*Math.sin(time*9):.30)*Math.min(1,(4-Math.min(4,e.ht))*6+.3),k=Math.min(1,e.ht*2.5);gl.uniform4f(u.uA,e.x,TY[e.ty].h*.80+.42+.05*Math.sin(time*4),e.z,0);gl.uniform2f(u.uZ,s*1.7,s*.85);gl.uniform1f(u.uAl,(n?1:.80)*k);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST)}
