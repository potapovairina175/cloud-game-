/* ---------- what the iron touches ----------
   One law. The blow, its step, its pace and its arc are as they were. But a common man dies only when the iron, or the wake it has just left, goes through him.
   Whoever stood in the arc and was not reached is alive, and shows it: he starts back, covers himself, some fall over. So nothing round the lord is ever answered with nothing */
{const q=BLOW;q.hook_.tw=.60}
const TOUCH={wide:.16,up:.30,slam:.43},TCH={hit:0,spare:0,knock:0,jab:0};
/* the iron as the eye sees it, a hand's breadth longer for the wake */
function ironNow(o){const L=bladeLine(o),k=1.10*(shady(o.ty)?1.06:1);return[L[0],L[1],L[2],L[0]+(L[3]-L[0])*k,L[1]+(L[4]-L[1])*k,L[2]+(L[5]-L[2])*k]}
const gapSeg_=(L,e,h)=>{let m=9;for(let i=0;i<=8;i++){const t=i/8,y=L[1]+(L[4]-L[1])*t,q=Math.hypot(L[0]+(L[3]-L[0])*t-e.x,L[2]+(L[5]-L[2])*t-e.z)+Math.max(0,y-h);if(q<m)m=q}return m};
/* how near it came to him within the last blink */
function ironGap(o,e){const H=o.ih||[],h=(TY[e.ty].h||1.8)+.25;let m=9;for(let j=0;j<H.length;j++){const a=H[j],b=H[j+1];if(!b){m=Math.min(m,gapSeg_(a,e,h));break}for(let q=0;q<4;q++){const k=q/4;m=Math.min(m,gapSeg_(a.map((v,i)=>v+(b[i]-v)*k),e,h))}}return m-.30*(e.sc||1)}
const mortal_=(o,e)=>o===P&&!DU&&!TY[e.ty].big&&!e.boss&&!e.hero&&!(o.wrath>0)&&e.st!=='sky'&&!e.fly;
/* the arc has chosen him. Now it is only a question of whether the iron comes */
function meet_(e,ux,uz,w){const o=P;if(!mortal_(o,e)){carve(e,ux,uz);return 1}const D=o.due_||(o.due_=[]);if(D.some(q=>q.e===e&&q.h===o.hit))return 0;D.push({e,ux,uz,h:o.hit,t:0,w,n:o.bw_});return 0}
function touchTick(o,dt){const H=o.ih||(o.ih=[]);if(o.st==='atk'){H.push(ironNow(o));if(H.length>5)H.shift()}else H.length=0;
 /* a blow with a single line follows its man while it is being raised: he is no post and steps aside */if(o.st==='atk'&&!DU&&!(o.wrath>0)){const B=BLOW[o.bw_];if(B&&upright_(o.bw_,B)&&!B.thr&&o.at<B.win[0]){let b=null,m=.75;for(const e of foes()){const d=dst(e,o)-TY[e.ty].rad;if(d>3.0)continue;const q=Math.abs(angd(o.ay,toYaw(o,e)))+d*.10;if(q<m){m=q;b=e}}if(b)o.ay+=cl(angd(o.ay,toYaw(o,b)),-3.2*dt,3.2*dt)}}
 {const q=o.jb;if(q&&q.e&&q.t>=.036){const e=q.e;q.e=null;if(!e.gone&&alive(e))jabKill(e)}}
 const D=o.due_;if(!D||!D.length)return;for(const q of D){const e=q.e;if(q.h.has(e)||e.gone||!alive(e)||o.st==='die'||o.st==='hurt'){q.x=1;continue}q.t+=dt;const up=upright_(q.n,BLOW[q.n]);
  if(ironGap(o,e)<(BLOW[q.n].slam?TOUCH.slam:up?TOUCH.up:TOUCH.wide)){const h=o.hit;o.hit=q.h;TCH.hit++;carve(e,q.ux,q.uz);if(q.w){o.drag=Math.min(o.drag,.018);if(o.nh>1)hitstop=Math.min(hitstop,.02)}o.hit=h;q.x=1}
  else if(q.t>(up?.05:.085)||o.st!=='atk'||o.hit!==q.h){q.x=1;q.h.add(e);spared(e)}}
 o.due_=D.filter(q=>!q.x)}
/* the wind of it went past his face */
function spared(e){if(e.st==='stag'&&e.ht>.25)return;TCH.spare++;P.sc_=P.hit;const x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z)||1,ux=x/l,uz=z/l,back=Math.abs(angd(P.ay??P.yaw,Math.atan2(x,z)))>1.7,near=l<1.7;
 shrink(e,rnd(.50,.36),ux,uz,back||near?3.2:1.5,Math.random()<.5?2:1);if(e.st==='stag'&&Math.random()<.24){e.ht=.62;trip(e,ux,uz)}scare(e,.16);if(OPT.cry&&Math.random()<.18)ring('fear',.7,rnd(1.12,.95),.03,e)}
/* he was first. His steel is struck aside, he stands open, and the blade that is already on its way finds him so */
function knock_(e,dx,dz,l){TCH.knock++;P.sc_=P.hit;const hx=P.x+dx*Math.min(1.5,l*.55),hz=P.z+dz*Math.min(1.5,l*.55);SFX.clang();burst(20,hx,1.35,hz,4.6,SPK,.045,.42,6);stagger(e,.52,dx,dz,.5);trip(e,dx,dz);e.im[1]+=2.2;e.cd=Math.max(e.cd,.5);hitstop=Math.max(hitstop,.03);shake=Math.max(shake,.26);cam.kx+=dx*.06;cam.kz+=dz*.06}
/* as far as the spike really goes */
const SPIKE_R=2.05;
function answer_(e){const x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z)||1,dx=x/l,dz=z/l,B=BLOW[P.bw_],soon=P.at<B.win[0]+.015;if(!mortal_(P,e)){SFX.clang();carve(e,dx,dz);return}
 if(ironGap(P,e)<TOUCH.wide&&!soon){SFX.clang();carve(e,dx,dz);return}
 if(shady(P.ty)&&soon&&l<SPIKE_R){TCH.jab++;P.hit.add(e);P.nh++;P.jb={t:0,a:Math.atan2(dx,dz),w:0,e};e.act=null;e.wt=0;return}
 if(shady(P.ty)&&soon&&!P.jb)P.jb={t:0,a:Math.atan2(dx,dz),w:0};knock_(e,dx,dz,l)}
