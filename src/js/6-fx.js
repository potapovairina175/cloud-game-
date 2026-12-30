/* ---------- state, blood and sparks ---------- */
/* quality changes the picture only, never the fight. dead: bodies left lying, dry: seconds until blood dries, fx: spray, rs: sharpness,
   load: what far bodies give up, sm: size of the shadow map, aa: smooth edges, px: width of the clean picture, d1: how near a body gets its finest shape */
/* out: how many lines the finished picture has when the screen lies on its side (wo: how wide it is when it stands); rc: what share of them is truly painted; aa: samples on an edge; sm: the map of shadows.
   A phone and a Mac have their own three ways. On the phone every line must be paid for with heat, so the middle one paints only what the eye can tell on a screen as large as a palm */
const CROWD=16,PHONE=!matchMedia('(hover:hover) and (pointer:fine)').matches,GRAPH=PHONE?{
 low:{dead:18,dry:5,fx:.6,rc:.74,load:2,sm:512,aa:2,out:640,wo:540,d1:5.5},
 mid:{dead:40,dry:7,fx:.85,rc:.76,load:1,sm:512,aa:2,out:738,wo:620,d1:7.4},
 high:{dead:60,dry:9,fx:1,rc:.70,load:1,sm:1024,aa:4,out:918,wo:760,d1:7.4}}:{
 low:{dead:24,dry:6,fx:.7,rc:.75,load:2,sm:1024,aa:2,out:800,wo:680,d1:6},
 mid:{dead:50,dry:8,fx:.9,rc:.70,load:1,sm:1024,aa:4,out:1000,wo:800,d1:7.4},
 high:{dead:90,dry:12,fx:1,rc:.80,load:0,sm:2048,aa:4,out:1080,wo:940,d1:11}};
let gset='auto';try{const q=localStorage.getItem('godGraph');if(q in GRAPH)gset=q}catch(e){}const QG=()=>GRAPH[gset]||(PHONE?GRAPH.mid:GRAPH.high);
const RS=()=>QG().rc;
/* the fallen: how many lie in full detail, how many in the middle one, how many lie at all, and for how many seconds */
const LIE_=PHONE?[4,8,16,9]:[10,18,30,16];
let load=0,W=320,H=180,fov=.9,dist=4.4,time=0,mode='menu',hitstop=0,slow=0,shake=0,flash=0,kills=0,wave=0,nextWave=0,best=0,gfx=1,punch=0,low=0;
/* the rules: only a meal and a fallen master heal, a meal can be broken, the gifts are weaker */
/* who answered the call: 0 blood, 1 shadow */
let who=0;try{who=+localStorage.getItem('godWho')||0}catch(e){}
let hard=1;
/* hardcore: three lives, everyone a tenth quicker, shorter rests between their blows. They still strike in turn */
/* 0 as it is meant, 1 the hard way, 2 the easy one */let hc=0;try{hc=[0,1,2].includes(+localStorage.getItem('godHc'))?+localStorage.getItem('godHc'):0}catch(e){}const HC=()=>hc===1&&!DU&&!story&&!SB,EZ=()=>hc===2&&!DU&&!story&&!SB;
const H_=()=>hard&&!story&&!SB,bestKey=()=>(!bio&&!hard?'godArena':'godBest'+bio+(hard?'h':''))+(who?'s':'')+['','x','z'][hc],readBest=()=>{best=0;try{best=+localStorage.getItem(bestKey())||0}catch(e){}};
const cam={yaw:0,pitch:.38,x:0,z:0,free:0,zk:1,zt:1,side:0,kx:0,ky:0,kz:0,sx:0,sy:0,sz:0,ax:0,az:0,w:0,push:0,d:99};
/* bio: which place it is. W3: its stones */
/* 0 the temple, 1 the fortress, 2 the pass */const PLK=[0,2,4,6];
let bio=0,wd=0,ct=0,tm=0,W3=null;
/* the air of the two places. The blood red belongs to the calling at the very beginning */
let HZ=0;const AIRS={siege:[.155,.155,.143,.395,.428,.470,1.28,1.02,.72,.172,.186,.200,.51,.45,.375],pass:[.200,.215,.245,.320,.362,.425,.52,.495,.445,.292,.325,.372,.500,.505,.500],fort:[.225,.210,.195,.440,.480,.550,1.72,1.30,.86,.200,.210,.228,.58,.48,.38],moon:[.115,.125,.165,.20,.245,.345,.80,.94,1.22,.085,.110,.160,.23,.29,.38],blood:[.135,.075,.085,.265,.125,.135,1.30,.46,.36,.130,.052,.055,.40,.13,.10]},AIR=new Float32Array(AIRS.fort),SEAL=[0,0,0];let redK=0;
function airs(dt){if(!tm){AIR.set(bio===6?AIRS.siege:bio===4?AIRS.pass:AIRS.fort);if(bio===6){const b=boltL();if(b>0){const L=[.10,.12,.16,.52,.62,.80,0,0,0,.13,.155,.20,.10,.13,.18];for(let i=0;i<15;i++)AIR[i]+=L[i]*b}}return}/* the temple keeps its moonlight to the last wave; only the calling itself is red */const t=story?story.red||0:0;redK=dt?redK+(t-redK)*(1-Math.exp(-dt*(story?1.6:.5))):t;for(let i=0;i<15;i++)AIR[i]=mix(AIRS.moon[i],AIRS.blood[i],redK);
 const w=story&&story.k==='call'?story.seal||0:0,p=.75+.25*Math.sin(time*1.3);if(w){for(let i=0;i<3;i++)SEAL[i]=mix([1.5,1.75,2.1][i],[2.6,.10,.05][i],story.red||0)*w}else{SEAL[0]=.62*p;SEAL[1]=.035*p;SEAL[2]=.018*p}}
/* wd: the forest, ct: the city, grows as one goes deeper */
let CT=null;const WSP=[[.30,.85,.55],[.18,.55,.38],[.55,1,.72]];
/* the battle put together by hand, while it lasts */let SB=null;let DU=null;/* the duel, while it lasts */let P,E=[],parts=[],trail=[],sk={x:0,z:0,t:1,r:2.8},ghosts=[],pools=[],tele=[],VP=new Float32Array(16),eye=[0,0,0],fw=[0,0,1],rt=[1,0,0],up=[0,1,0];
let BW=56;const BN=1536,BT=96,BG=BN/BT,bMap=new Uint8Array(BN*BN),bTex=gl.createTexture(),bDirty=new Set;
gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,bTex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,BN,BN,0,gl.RED,gl.UNSIGNED_BYTE,bMap);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
function blot(x,z,rad,v,sx=1,sz=0,st=1){const k=BN/BW,cx=(x+BW/2)*k,cy=(z+BW/2)*k,R=Math.max(.8,rad*k),L=R*st,ph=rnd(TAU),cp=Math.cos(ph),sp=Math.sin(ph),e=Math.ceil(L*1.35);for(let j=-e;j<=e;j++)for(let i=-e;i<=e;i++){const X=cx+i|0,Y=cy+j|0;if(X<0||Y<0||X>=BN||Y>=BN)continue;const a=(i*sx+j*sz)/L,b=(j*sx-i*sz)/R,d2=a*a+b*b;if(d2>2.2)continue;const d=Math.sqrt(d2);if(d<.55){const q=Y*BN+X,n=v*(1-.45*d);if(bMap[q]<n+n*.1)bMap[q]=Math.min(255,Math.max(bMap[q],n)+n*.10);continue}if(d>1.4)continue;const c1=a/d,s1=b/d,c3=c1*(4*c1*c1-3),s3=s1*(3-4*s1*s1),c6=c3*c3-s3*s3,s6=2*s3*c3,w=1+.22*(s3*cp+c3*sp)+.17*((s6*c1+c6*s1)*cp-(c6*c1-s6*s1)*sp);if(d<w){const q=Y*BN+X,n=v*(1-.45*d/w);bMap[q]=Math.min(255,Math.max(bMap[q],n)+n*.10)}}
 for(let j=Math.max(0,cy-e)/BT|0;j<=Math.min(BN-1,cy+e)/BT;j++)for(let i=Math.max(0,cx-e)/BT|0;i<=Math.min(BN-1,cx+e)/BT;i++){const t=j*BG+i;bDirty.add(t);if(!bWet.has(t))bWet.set(t,time)}}
const bloodAt=(x,z)=>{const k=BN/BW,X=(x+BW/2)*k|0,Y=(z+BW/2)*k|0;return X<0||Y<0||X>=BN||Y>=BN?0:bMap[Y*BN+X]};
/* blood dries all the time, one slab a frame, and only where there is any */
const bWet=new Map;let dryT=0,upT=0;function flushBlood(){if(time-dryT>.12){dryT=time;let c=4;for(const[t,t0]of bWet){if(time-t0<.7||!c--)break;bWet.delete(t);const k=Math.exp((t0-time)/(QG().dry*(bio===4?7:bio===6?2.2:1))),i=t%BG*BT,j=(t/BG|0)*BT;let any=0;for(let y=j;y<j+BT;y++){let q=y*BN+i;for(let x=0;x<BT;x++,q++){const v=bMap[q];if(v){const w=v*k|0;bMap[q]=w<16?0:w;any|=w>15}}}bDirty.add(t);if(any)bWet.set(t,time)}}/* the floor goes to the picture ten times a second in one go, not every frame */if(!bDirty.size||time-upT<.095&&time>=upT)return;upT=time;gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,bTex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);if(bDirty.size>240)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,BN,BN,gl.RED,gl.UNSIGNED_BYTE,bMap);else{gl.pixelStorei(gl.UNPACK_ROW_LENGTH,BN);let left=24;for(const t of bDirty){if(!left--)break;bDirty.delete(t);const i=t%BG,j=t/BG|0;gl.texSubImage2D(gl.TEXTURE_2D,0,i*BT,j*BT,BT,BT,gl.RED,gl.UNSIGNED_BYTE,bMap,j*BT*BN+i*BT)}gl.pixelStorei(gl.UNPACK_ROW_LENGTH,0);return}bDirty.clear()}
function splash(x,z,dx,dz,n,far){n*=.72;for(let i=0;i<n;i++){const a=Math.atan2(dx,dz)+rnd(.75,-.75)*Math.random(),d=Math.pow(Math.random(),1.5)*far+.15,s=Math.sin(a),c=Math.cos(a);blot(x+s*d,z+c*d,rnd(.11,.025),rnd(230,120),s,c,1+rnd(2.8,.3))}}
/* one long stroke of blood along the path of the blade */
function streak(x,z,dx,dz,l){for(let i=0;i<9;i++){const t=i/8,q=rnd(.10,-.10)*(1+t);blot(x+dx*l*t+dz*q,z+dz*l*t-dx*q,.13*(1-t*.75),235-90*t,dx,dz,1.6+t*1.6)}}
const room=(n=0)=>parts.length<1300*gfx-n;
/* blood is thrown in a few heavy sheets that tear in the air, with a handful of drops round them; the sheets follow the steel */
const gout=(x,y,z,a,v,vy,s)=>{if(room())parts.push({x,y,z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy,c:BLD[0],s,l:9,t:0,T:rnd(.80,.50),g:10,b:2,k:rnd(.17,.10),sd:1+Math.random()*60|0})};
const spray=(n,x,y,z,dx,dz,sp,sd=.8,vy=0)=>{const b=Math.atan2(dx,dz),big=n>14?Math.min(7,1+n/30|0):0;if(big){const k=Math.max(1,Math.round(big*(.5+.5*gfx))),S=Math.min(1.25,.72+n/330);for(let i=0;i<k;i++){const t=k>1?i/(k-1)*2-1:0,a=b+(sd>2.5?i/k*TAU+rnd(.6):t*sd*.62+rnd(.16,-.16)),v=sp*rnd(.82,.36);gout(x+Math.sin(a)*.10,y+rnd(.14,-.10),z+Math.cos(a)*.10,a,v,vy+rnd(sp*.46,sp*.06),rnd(.27,.13)*S)}n=n*.26+3}n*=gfx;for(let i=0;i<n&&room();i++){const a=b+rnd(sd,-sd)*Math.random(),v=rnd(sp*1.05,sp*.2);parts.push({x,y:y+rnd(.14,-.14),z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:vy+rnd(sp*.62,-.6),c:BLD[Math.random()*3|0],s:rnd(.052,.017)*(Math.random()<.2?1.5:1),l:2.2,g:11,b:1})}};
const chunks=(n,x,y,z,dx,dz,sp)=>{for(let i=0;i<n&&room();i++){const a=Math.atan2(dx,dz)+rnd(1.4,-1.4),v=rnd(sp,sp*.3);parts.push({x,y,z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(5,1.5),c:MEAT[Math.random()*3|0],s:rnd(.11,.05),l:rnd(9,5),g:13,m:1})}};
const burst=(n,x,y,z,sp,c,s,life,g=9)=>{for(let i=0;i<n&&room();i++){const a=rnd(TAU),v=rnd(sp,sp*.25);parts.push({x,y,z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(sp*.95,sp*.1),c:c[Math.random()*c.length|0],s:rnd(s,s*.5)*.72,l:life*rnd(1.2,.6),g})}};
const BONEC=[[.80,.72,.58],[.55,.05,.05],[.62,.64,.66],[.66,.50,.24]],SPK=[[1,.9,.6],[1,.6,.2],[.9,.3,.08]],BLD=[[.26,.006,.010],[.150,.004,.007],[.36,.013,.014]],MEAT=[[.24,.020,.020],[.34,.055,.045],[.40,.30,.23]],DST=[[.36,.36,.38],[.24,.24,.26]],TEAL=[[.95,.97,.80],[.60,.85,1]],TEAL2=[[1,.22,.08],[.7,.05,.04],[1,.6,.2]],ORB=[[.62,.74,.78],[.34,.42,.46]],GOLDC=[[1,.86,.45],[1,.97,.80]];
/* falling bodies meet the world */
let ragT=0;
function ragHit(g,i,v){const a=i*3,x=-g.p[a],z=g.p[a+2],big=i===0||i===4;if(i>22){if(v>3)SFX.tink();return}if(v>3.2){blot(x,z,big?.20:.10,215);if(v>5||big)splash(x,z,x-g.x,z-g.z,big?5:2,.8);if(big||i===9)SFX.thud(big)}if(big&&!g.pool){g.pool=1;pools.push({x,z,t:0,m:(g.ty==='r'?.95:.52)*(Object.keys(g.cut).length?1.25:.8)});if(g.ty==='r')shake=Math.max(shake,.5)}}
function ragWall(p,a,r){let x=-p[a],z=p[a+2];const y=p[a+1],R=Math.hypot(x,z);if(land){if(y<3){const o={x,z};hold(o,r-.6,LANDS);x=o.x;z=o.z}}else if(R>25.95-r&&R<27.2&&y>-.2&&y<1.3&&!inGap(x,z)){const k=(25.95-r)/R;x*=k;z*=k}if(y<4)for(const c of cols){const dx=x-c[0],dz=z-c[1],m=c[2]*.8+r,l2=dx*dx+dz*dz;if(l2<m*m&&l2>0){const l=Math.sqrt(l2);x=c[0]+dx/l*m;z=c[1]+dz/l*m}}p[a]=-x;p[a+2]=z}
function fireDeath(x,z,n=60){burst(n,x,.2,z,4.5,SPK,.09,1.1,3);burst(24,x,.4,z,2,DST,.12,1.4,-1);SFX.sizzle();shake=Math.max(shake,.3)}
let RA=1;
function updRags(dt){ragT+=dt;let n=0;while(ragT>=1/60&&n<2){ragT-=1/60;n++;for(const g of rags)/* hung on the blade: he bends over it slowly, then he is torn away */if(g.frz>0&&(g.frz-=1/60,(g.fk=(g.fk||0)+1)%3))continue;else if(!g.rest){if(DU&&g.by&&g.by!==P)asGod(g.by,()=>ragStep(g));else ragStep(g)}}if(n===2)ragT=Math.min(ragT,1/60);RA=ragT*60;
 for(const g of rags){g.age+=dt;/* whoever was let go of must fall */if((g.held||g.pin)&&!g.sunk&&!DU&&g!==P.vic&&g!==P.v2&&!DROWN.some(q=>q.g===g)&&!spears.some(s=>s.g===g)){if((g.orp=(g.orp||0)+dt)>.5){g.held=0;g.pin=null;g.dead=1;g.age=g.wk=0;g.rest=g.still=0;g.orp=0}}else g.orp=0;if(!g.rest){ragPose(g);if(g.y<-3.5){g.gone=1;fireDeath(g.x,g.z,g.on[0]?60:20);continue}
   // smears where a wet body slides
   if(g.y<.45&&(g.mv||0)>.02&&Math.random()<.5){const l=Math.hypot(g.p[0]-g.q[0],g.p[2]-g.q[2])||1,u=-(g.p[0]-g.q[0])/l,w=(g.p[2]-g.q[2])/l;blot(g.x+rnd(.1,-.1),g.z+rnd(.1,-.1),rnd(.13,.05),170,u,w,2.2)}
   if((g.mv||0)>.07&&Math.random()<dt*34&&room())parts.push({x:g.x,y:g.y,z:g.z,vx:rnd(.9,-.9),vz:rnd(.9,-.9),vy:rnd(1.2,-.4),c:BLD[Math.random()*3|0],s:rnd(.05,.022),l:2,g:11,b:1})}
  if(g.drip>0){g.drip-=dt;for(const c in g.cut)for(const q of CAP[c]){if(!g.rel[21+q])continue;jet(g,21+q,Math.min(1,g.drip/1.6),g.age,dt)}}
  const lim=g.hero?1e9:LIE_[3]*((g.x-P.x)**2+(g.z-P.z)**2<9?1.6:1);if(g.rest&&g.age>lim&&!g.dp&&!g.held&&!g.pin&&!g.sunk)g.dp=.001}
 let keepR=0;for(const g of rags)if(!g.gone&&g.dis<1)rags[keepR++]=g;rags.length=keepR;/* the last few lie in all their detail, those before them are plainer, the oldest plainer still. A body grows plainer only when it lies still and is some steps away or out of sight, so nobody sees the change */
 const L=LIE_;for(let i=0;i<keepR;i++){const g=rags[i],r=keepR-1-i,big=g.hero||TY[g.ty]&&TY[g.ty].big,w=big||r<L[0]?0:r<L[1]?1:2;g.away=(g.x-eye[0])**2+(g.z-eye[2])**2;if(w>(g.old||0)&&g.rest&&(g.ld||g.away>30))g.old=w}
 /* too many: first go those whom nobody sees, then the farthest sink into the ground; whoever lies at the feet of the lord stays */
 const free=g=>g.rest&&g.age>3&&!g.hero&&!g.held&&!g.pin&&!g.sunk&&!g.dp;let lie=0;for(const g of rags)if(!g.dp&&!g.hero)lie++;
 for(const g of rags){if(lie<=L[2])break;if(g.ld&&free(g)){g.gone=1;lie--}}
 while(lie>L[2]){let b=null,m=0;for(const g of rags)if(!g.gone&&free(g)&&rags.indexOf(g)<keepR-L[1]&&g.away*(1+g.age*.12)>m){m=g.away*(1+g.age*.12);b=g}if(!b)break;b.dp=.001;lie--}
 for(const g of rags)if(g.dp){g.dp+=dt*(.10+g.dp*.9);if(g.dp>.75||g.ld)g.gone=1}}
/* a jet from an open vessel; caps point along the bone */
const JD={21:1,22:-1,23:1,24:-1,25:-1,26:1,27:-1,28:1,29:1,30:1,31:-1,32:1};
function jet(o,b,k,t,dt){const n=dt*60*gfx*k*(b===21?3.2:1.7),M=o.M,j=b*12,s=o.sc,sd=b===25||b===29?0:1,e=JD[b],q=b===25?-1:1,ux=sd?M[j+3]/s*e:M[j]/s*q,uy=sd?M[j+4]/s*e:M[j+1]/s*q,uz=sd?M[j+5]/s*e:M[j+2]/s*q,pu=.45+.55*Math.sin(t*15);const L={21:.25,22:-.14,23:.13,24:-.16}[b]||0,c=sd?bpt(M,b,0,L,0):bpt(M,b,b===25?-.17:b===29?.17:0,.13,0);if(k>.35&&Math.random()<dt*9*gfx*pu)gout(-c[0],c[1],c[2],Math.atan2(-ux,uz),2.2*pu*k,uy*2.6*pu*k+.4,rnd(.12,.07));for(let i=0;i<2;i++)if(Math.random()<n/4*pu&&room())parts.push({x:-c[0],y:c[1],z:c[2],vx:-ux*rnd(4.2,2.2)*pu*k+rnd(.7,-.7),vy:uy*rnd(4.4,2.2)*pu*k+rnd(.7,-.2),vz:uz*rnd(4.2,2.2)*pu*k+rnd(.7,-.7),c:BLD[i%3],s:rnd(.066,.030),l:2,g:11,b:1})}
function updPools(dt){for(const p of pools){p.t+=dt;p.n=(p.n||0)-dt;if(p.n<=0){p.n=.13;const k=1-Math.exp(-p.t*1.3);if(!floorY(p.x,p.z))blot(p.x+rnd(.06,-.06)*k,p.z+rnd(.06,-.06)*k,p.m*k*rnd(1,.8),200)}}pools=pools.filter(p=>p.t<2.6)}
function updParts(dt){const dr=Math.exp(-dt*1.5);for(const p of parts){p.l-=dt;if(p.b===2){p.t+=dt;p.vx*=dr;p.vz*=dr;if(p.t>p.T)p.l=0;else if(p.y<.05){p.l=0;if(!floorY(p.x,p.z)){const v=Math.hypot(p.vx,p.vz)||1,a=p.vx/v,b=p.vz/v,s=p.s;blot(p.x,p.z,s*rnd(.95,.6),rnd(245,205),a,b,1.2+Math.min(1.6,v*.28));for(let i=0;i<3;i++){const d=s*rnd(3.4,1.1)*(1+v*.10),o=rnd(.5,-.5)*d;blot(p.x+a*d-b*o,p.z+b*d+a*o,s*rnd(.26,.09),rnd(220,140),a,b,1+rnd(1.8,.2))}}continue}}p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
  if(p.b&&p.y<.03){p.l=0;if(Math.random()<.62&&!floorY(p.x,p.z)){const v=Math.hypot(p.vx,p.vz)||1;blot(p.x,p.z,p.s*rnd(1.8,.8),rnd(230,130),p.vx/v,p.vz/v,1+Math.min(2.6,v*.4))}}
  else if(p.m&&p.y<.04){if(floorY(p.x,p.z)){p.l=0;continue}if(p.vy<-1.5)blot(p.x,p.z,.07,220);p.y=.04;p.vy*=-.32;p.vx*=.5;p.vz*=.5;if(Math.abs(p.vy)<.6){p.vy=0;p.g=0;p.vx=p.vz=0;p.m=2}}
  else if(p.y<.03&&p.g>0){p.y=.03;p.vy*=-.35;p.vx*=.6;p.vz*=.6}}
 // Stable compaction keeps the particle order and the capacity of the array.
 let tail=0;for(let i=0;i<parts.length;i++)if(parts[i].l>0){if(i!==tail)parts[tail]=parts[i];tail++}
 parts.length=tail;
 for(const f of near5)if(Math.random()<dt*8)parts.push({x:f[0]+rnd(.3,-.3),y:f[1]+.5,z:f[2]+rnd(.3,-.3),vx:rnd(.5,-.5),vz:rnd(.5,-.5),vy:rnd(1.8,.8),c:(bio?WSP:SPK)[Math.random()*3|0],s:.03,l:rnd(1.6,.6),g:-.3});
 for(const f of PITS)if(Math.random()<dt*9&&room()){const a=rnd(TAU),r=rnd(f[2]*.8);parts.push({x:f[0]+Math.sin(a)*r,y:.05,z:f[1]+Math.cos(a)*r,vx:rnd(.4,-.4),vz:rnd(.4,-.4),vy:rnd(2.6,1),c:(bio?WSP:SPK)[Math.random()*3|0],s:rnd(.06,.025),l:rnd(1.3,.5),g:.6})}
 if(bio<4&&Math.random()<dt*14&&room(200)){const a=rnd(TAU),r=rnd(18,3);parts.push({x:P.x+Math.sin(a)*r,y:rnd(1,-1),z:P.z+Math.cos(a)*r,vx:rnd(.4,-.4),vz:rnd(.4,-.4),vy:rnd(1.1,.4),c:(bio?WSP:SPK)[1+(Math.random()*2|0)],s:.026,l:4,g:-.05})}}
// blood on the glass
const lens=$('lens'),lx2=lens.getContext('2d');let lensT=0;function lensHit(n){if(DU&&P!==DU.A)return;lensT=1;for(let i=0;i<n;i++){const a=rnd(TAU),x=lens.width*(.5+.5*Math.cos(a)*rnd(1.05,.7)),y=lens.height*(.5+.5*Math.sin(a)*rnd(1.05,.7)),q=rnd(9,2)|0;lx2.fillStyle=['#5c0408','#7a070b','#3d0206'][i%3];if(sharp){const S=Math.min(lens.width,lens.height)/200*q*.42;lx2.globalAlpha=.85;const dot=(X,Y,r,e=1)=>{lx2.beginPath();lx2.ellipse(X,Y,r,r*e,0,0,TAU);lx2.fill()};dot(x,y,S*rnd(1,.6),rnd(1.3,.8));for(let k=0;k<5;k++)dot(x+rnd(S,-S)*1.9,y+rnd(S,-S)*1.9,S*rnd(.45,.1));if(q>4){const l=S*rnd(6,2);lx2.fillRect(x-S*.13,y,S*.26,l);dot(x,y+l,S*.24,1.5)}lx2.globalAlpha=1;continue}for(let k=0;k<7;k++){const w=Math.max(1,q*rnd(1,.3)|0);lx2.fillRect(x+rnd(q,-q)|0,y+rnd(q,-q)|0,w,w)}lx2.fillRect(x|0,y|0,1+(q>5),q*rnd(4,1)|0)}}
