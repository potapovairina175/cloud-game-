/* ---------- the host ----------
   Two ranks. The first fights and is drawn in full; the second presses from behind, waits its turn and costs little:
   coarse body, soft shadow, limbs and cloak that move twenty times a second. A place that falls empty is taken at once.
   Strength grows by masters, not by numbers. Each of them has one answer:
   cmd  the commander: while he lives the others strike faster. His death stuns them all.
   wall three shields in line: the wheel, a thrown body, a cut from behind, or one of them torn out by the tentacle.
   exe  the headsman: every blow is red, only distance helps, and he stands open after a miss.
   nun  the priestess: raises the fallen until she is reached. */
const FRONT=10,ROLE={1:'cmd',2:'exe',3:'wall',4:'nun'},RCOST={1:6,2:7,3:5,4:4};
const HINT={cmd:'Командир! Убей первым',exe:'Палач! Уходи рывком',wall:'Стена! Бей круговым',nun:'Жрица воскрешает!'};
let cmdr=null,hostT=0,cheer=0;
const roled=r=>E.some(e=>e.role===r&&!e.gone);
function placeRole(t,dl){const r=ROLE[t];let e;
 if(!(known['n_'+r]>1)){known['n_'+r]=(known['n_'+r]||0)+1;try{localStorage.setItem('godKnows4',JSON.stringify(known))}catch(x){}setTimeout(()=>mode==='play'&&msg(HINT[r],2.6),900)}
 if(r==='wall'){const W={m:[],hp:3,cd:rnd(2.2,1.4),yaw:0,x:0,z:0,sw:-1};for(let i=0;i<3;i++){e=placeE('g',{dl:dl+i*.02,at:W.g&&{x:W.g.x+Math.cos(W.g.a)*(i-1)*.9,z:W.g.z-Math.sin(W.g.a)*(i-1)*.9}});if(!i){W.g={a:Math.atan2(e.x,e.z),x:e.x,z:e.z};e.x-=Math.cos(W.g.a)*.9;e.z+=Math.sin(W.g.a)*.9;e.px=e.x;e.pz=e.z}e.wall=W;e.wi=i;e.ti=[1.30,1.16,.86];W.m.push(e)}W.x=W.g.x;W.z=W.g.z;W.yaw=toYaw(W,P);return}
 e=placeE({cmd:'w',exe:'k',nun:'m'}[r],{dl});e.role=r;
 if(r==='cmd'){e.sc*=.93;e.pm=e.pm0=5+(wave>14?2:0);e.ti=[1.55,1.28,.80];e.rg0=4.4;e.cd=3}
 else if(r==='exe'){e.sc*=1.24;e.pm=7+(wave>14?3:0);e.ti=[.62,.40,.40];e.spd*=.80}
 else{e.ti=[.86,1.34,1.02];e.nt=rnd(3.2,2.2);e.rv=0}}
/* which token may enter now: one commander, one priestess, few headsmen and walls at a time */
const mayCome=t=>{if(!(t>='1'&&t<='4'))return 1;const r=ROLE[t];if(r==='wall')return E.filter(e=>e.wall).length<4;return r==='exe'?E.filter(e=>e.role===r).length<(wave>15?2:1):!roled(r)};
function host(dt){cheer=Math.max(0,cheer-dt*.5);if((hostT-=dt)>0)return;hostT=.2;cmdr=E.find(e=>e.role==='cmd'&&e.st!=='rise'&&!e.gone)||null;if(story){for(const e of E)e.rear=0;return}
 const L=[];let n=FRONT;for(const e of E){if(e.gone)continue;if(!e.wall&&!e.role&&!e.boss&&'bgsf'.includes(e.ty)&&(e.st==='move'||e.st==='rise'))L.push(e);else{e.rear=0;n--}}
 n=Math.max(4,n);for(const e of L)e.hd=dst(e,P)+(e.rear?.9:0);L.sort((a,b)=>a.hd-b.hd);L.forEach((e,i)=>{const r=i>=n&&e.hd>4.6?1:0;if(!r&&e.rear)e.cd=Math.min(e.cd,rnd(.7,.2));e.rear=r})}
/* the second rank: a restless ring behind the fight */
function rearStep(e,d,ty){const want=8.3+(e.slot%1.9);let mv=1.3,a=ty+e.side*1.5;if(d>want+.5){mv=e.spd*(d>12?1.25:.85);a=ty+(d<11?e.side*.4:0)}else if(d<want-.9){mv=e.spd*.7;a=ty+Math.PI-e.side*.5}return{mv,a,f:mv>e.spd*.8&&d>want?a:ty}}
/* everything drawn of a body stands in the world: between two thoughts it is simply carried along */
function carry_(e,dx,dz){const M=e.M;for(let b=0;b<NB;b++){M[b*12+9]-=dx;M[b*12+11]+=dz}for(const c of e.cl||[])if(c.on){const p=c.p,q=c.q;for(let i=0;i<p.length;i+=3){p[i]-=dx;p[i+2]+=dz;if(q){q[i]-=dx;q[i+2]+=dz}}}}
/* ---------- the wall ---------- */
function breakWall(W,ux=0,uz=0){if(W.broken)return;W.broken=1;SFX.slam();SFX.clang();shake=Math.max(shake,.7);quake(W.x,W.z,1.6);for(const m of W.m){m.wall=null;if(m.gone||!E.includes(m)||m===P.vic)continue;const x=ux||m.x-P.x,z=uz||m.z-P.z,l=Math.hypot(x,z)||1;if(m.st==='rise')continue;tearShield(m,x/l,z/l);stagger(m,1.7,x/l,z/l,4.5)}}
/* returns 1 when the shields have taken the blow */
function wallTakes(e,ux,uz,o){const W=e.wall;if(o.hard||P.wrath>0||o.src==='spin'||o.src==='boom'||o.src==='wave'||P.brk||Math.abs(angd(W.yaw,Math.atan2(-ux,-uz)))>1.35){breakWall(W,ux,uz);return 0}
 if(W.sw!==P.seq){W.sw=P.seq;SFX.clang();burst(26,e.x-ux*.4,1.25,e.z-uz*.4,5.5,SPK,.05,.4,5);glint(e.x-ux*.5,1.35,e.z-uz*.5,0,1);shake=Math.max(shake,.45);for(const m of W.m){m.kx+=ux*1.5;m.kz+=uz*1.5;jolt(m,ux,uz,.8,0)}P.kx-=ux*1.6;P.kz-=uz*1.6;W.cd=Math.max(W.cd,.5);if(--W.hp<=0){breakWall(W,ux,uz)}}return 1}
function wallStep(e,dt,ok,d){const W=e.wall;if(W.m.some(m=>m.gone||!E.includes(m)||m===P.vic||!['move','atk','rise'].includes(m.st))){breakWall(W);return null}
 if(W.t!==time){W.t=time;W.cd-=dt;const D=dst(W,P),ty=toYaw(W,P);W.yaw+=cl(angd(W.yaw,ty),-dt*1.5,dt*1.5);const busy=W.m.some(m=>m.st!=='move'),v=busy?0:D>8?4.2:D>2.7?2.5:D<1.9?-1.6:0;W.x+=Math.sin(W.yaw)*v*dt;W.z+=Math.cos(W.yaw)*v*dt;const q={x:W.x,z:W.z};collide(q,.9);W.x=q.x;W.z=q.z;
  if(!busy&&W.cd<=0&&D<3.5&&P.st!=='die'&&P.st!=='exec'&&Math.abs(angd(W.yaw,ty))<.6&&seen(e)){const w=turnFor(AT.g1.w*pace());if(w){for(const m of W.m){m.yaw=W.yaw;begin(m,'g1',w)}W.cd=rnd(2.8,2);return{x:1}}}}
 const k=(e.wi-1)*.80,tx=W.x+Math.cos(W.yaw)*k,tz=W.z-Math.sin(W.yaw)*k,l=Math.hypot(tx-e.x,tz-e.z);if(l>3.4){W.x=mix(W.x,e.x,.04);W.z=mix(W.z,e.z,.04)}return{mv:Math.min(5.6,l*6),a:Math.atan2(tx-e.x,tz-e.z),f:l>1.4?Math.atan2(tx-e.x,tz-e.z):W.yaw}}
/* ---------- the priestess ---------- */
function nunStep(e,dt,d,ty){if(e.chn){const c=e.chn;c.t+=dt;c.g=c.g.filter(g=>rags.includes(g)&&!g.gone&&!g.held&&!g.pin);e.act='atkm';e.at=Math.min(.60,c.t/1.9*.60);if(!c.g.length){e.chn=null;e.act=null;e.nt=1.5;return{mv:0,a:ty,f:ty}}
  for(const g of c.g)if(Math.random()<dt*34)burst(1,g.x+rnd(.4,-.4),rnd(.5,.05),g.z+rnd(.4,-.4),.4,TEAL,.05,.8,-1.6);
  if(c.t>1.9){for(const g of c.g){g.gone=1;const n=placeE('b',{at:{x:g.x,z:g.z}});n.ti=[.66,.92,.74];n.risen=1;burst(24,g.x,.4,g.z,2.4,TEAL,.06,.7,-1);spray(16,g.x,.3,g.z,0,1,3,3.1)}SFX.rise();SFX.ward();e.rv++;e.chn=null;e.act=null;e.nt=rnd(5,4)}return{mv:0,a:ty,f:c.g[0]?Math.atan2(c.g[0].x-e.x,c.g[0].z-e.z):ty}}
 if((e.nt-=dt)<=0&&e.rv<4&&seen(e)){const g=rags.filter(g=>g.dead&&!g.hero&&!g.gone&&!g.held&&!g.pin&&!g.dis&&g.age>.8&&g.y>-1&&!TY[g.ty].big&&Math.hypot(g.x-e.x,g.z-e.z)<11&&Math.hypot(g.x-P.x,g.z-P.z)>1.6).sort((a,b)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(b.x-e.x,b.z-e.z)).slice(0,2);if(g.length&&E.length<CROWD+3){e.chn={t:0,g};SFX.ward();return{mv:0,a:ty,f:ty}}e.nt=.6}
 let mv=1.4,a=ty+e.side*1.5,f=ty;if(d<6.8){mv=e.spd*1.15;a=ty+Math.PI+e.side*.6;f=a;if(Math.hypot(e.x,e.z)>22.6){a=Math.atan2(-e.x,-e.z)+e.side*.9;f=a}}else if(d>9.6){mv=e.spd;a=ty}if(Math.random()<dt*.35)e.side*=-1;return{mv,a,f}}
/* he who falls takes the courage of the rest with him */
function dread(e,r,t){rings.push({x:e.x,y:1.4,z:e.z,t:0,big:1});quake(e.x,e.z,2.4);for(const v of foes())if(v!==e&&!v.boss&&!TY[v.ty].big&&dst(v,e)<r){const x=v.x-e.x,z=v.z-e.z,l=Math.hypot(x,z)||1;stagger(v,t*rnd(1.15,.85),x/l,z/l,2.2)}}
function bereft(e){if(e.role==='cmd'){cmdr=null;SFX.laugh();dread(e,60,1.9)}else if(P.awe&&(e.role||TY[e.ty].big))dread(e,8,1.5)}
/* signs of the masters: a golden circle over the commander and threads to those he drives, green threads from the priestess to the dead */
function hostMarks(pt){for(const e of E){if(e.ld||e.st==='rise'||e.gone)continue;if(e.role==='cmd'){const y=2.42*e.sc/1.2;for(let i=0;i<16;i++){const a=i/16*TAU+time*1.3,x=Math.sin(a)*.34,z=Math.cos(a)*.34;pt(e.x+x,y,e.z+z,.036,[1,.74,.26],z*.13,0,-x*.13,1)}
   const n=E.filter(q=>q!==e&&!q.rear&&!q.role&&!q.boss&&!q.ld&&q.st!=='rise'&&q.st!=='stag').slice(0,5);for(const q of n){const l=dst(e,q);if(l>11)continue;for(let i=0;i<5;i++){const t=(i/5+time*.55)%1,y2=mix(1.9,1.75,t)+Math.sin(t*Math.PI)*.5;pt(mix(e.x,q.x,t),y2,mix(e.z,q.z,t),.022,[1,.62,.18],(q.x-e.x)/l*.16,0,(q.z-e.z)/l*.16,1)}}}
  else if(e.chn)for(const g of e.chn.g)for(let i=0;i<12;i++){const t=(i/12+time*.8)%1,x=mix(g.x,e.x,t),z=mix(g.z,e.z,t),s=Math.sin(t*9+time*5)*.14;pt(x+s,mix(.25,1.7,t)+Math.sin(t*Math.PI)*.7,z-s,.030,[.35,1,.62],(e.x-g.x)*.02,.03,(e.z-g.z)*.02,1)}}}
/* ---------- the army beyond the edge: one flat figure each, all of them in a single stroke ---------- */
const nAR=ARMY.length/7,vAR=mkVao(new Float32Array(ARMY),[3,3,1],7),
pArmy=prog(VH+`in vec3 a0;in vec3 a1;in float a2;uniform vec3 uR;uniform float uT,uCh;out vec2 v;out vec3 p;flat out float s;flat out float up;void main(){s=a2;v=vec2(a1.x*.78,a1.y*2.95);up=uCh*(.12+.34*abs(sin(uT*5.5+s*3.)))*step(.25,fract(s*7.7));float k=.93+.14*fract(s*3.3);p=a0+uR*(v.x+sin(uT*.7+s*20.)*.03*v.y)*k+vec3(0,v.y*k+up*.15,0);gl_Position=uVP*vec4(p,1);}`,
LIB+`in vec2 v;in vec3 p;flat in float s;flat in float up;out vec4 o;
void main(){float x=v.x,y=v.y,b=bay(gl_FragCoord.xy),r1=fract(s*5.1),r2=fract(s*11.3);vec3 c=vec3(0);float a=0.;
 float bw=mix(.31,.17,clamp(y/1.2,0.,1.))+.02*sin(x*40.+s*9.);if(y<1.35&&abs(x)<bw){a=1.;c=mix(vec3(.055,.050,.062),vec3(.12,.035,.030),step(.6,r1))*(.7+.5*sin(x*28.+s));}
 vec2 q=vec2(x/.29,(y-1.36)/.15);if(dot(q,q)<1.){a=1.;c=vec3(.20,.20,.22)*(1.2-.7*abs(x)/.29+.5*q.y);}
 q=vec2(x/.115,(y-1.64)/.15);if(dot(q,q)<1.){a=1.;c=y<1.63&&abs(x)<.075?vec3(.02):vec3(.27,.265,.28)*(1.25+q.x*.5);}
 if(y>1.70&&y<2.10&&abs(x)<.085*(2.10-y)/.40){a=1.;c=r2>.7?vec3(.42,.32,.12):vec3(.24,.24,.26);}
 float sx=.41+.02*sin(s*30.),y2=y-up;if(abs(x-sx)<.020&&y2>.15&&y2<2.36){a=1.;c=vec3(.10,.075,.055);}
 float tip=y2-2.32;if(tip>0.&&tip<.34&&abs(x-sx)<.050*(1.-abs(tip-.10)/.24)){a=1.;c=vec3(.62,.60,.60);}
 if(r2>.32){q=vec2((x+.20)/.235,(y-.98)/.37);float d=dot(q,q);if(d<1.){a=1.;c=d>.80?vec3(.40,.30,.12):vec3(.15,.155,.175)*(1.25+q.y*.5-q.x*.3);if(d<.05)c=vec3(.40,.30,.12);}}
 if(a<.5)discard;c*=1.15;c+=c*vec3(3.2,.85,.32)*exp(-max(y,0.)*1.5)*.85;c+=vec3(.05,.012,.006)*exp(-y*1.2);o=vec4(fin(fogc(c,p),b),1);}`);
function army(){const u=use(pArmy);gl.uniform3fv(u.uR,[-rt[0]*-1,rt[1],rt[2]]);gl.uniform1f(u.uCh,Math.min(1,cheer));gl.bindVertexArray(vAR.v);gl.drawArrays(gl.TRIANGLES,0,nAR)}
