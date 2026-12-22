/* ---------- state, blood and sparks ---------- */
let W=320,H=180,fov=.9,dist=4.4,time=0,mode='menu',hitstop=0,slow=0,shake=0,flash=0,kills=0,wave=0,nextWave=0,best=0,gfx=1,punch=0,low=0;
try{best=+localStorage.getItem('godArena')||0}catch(e){}
const cam={yaw:0,pitch:.30,x:0,z:0,free:0,zk:1,zt:1,side:0,kx:0,ky:0,kz:0};
let P,E=[],parts=[],trail=[],sk={x:0,z:0,t:1,r:2.8},ghosts=[],pools=[],souls=[],tele=[],VP=new Float32Array(16),eye=[0,0,0],fw=[0,0,1],rt=[1,0,0],up=[0,1,0];
const BN=1536,BW=56,BT=96,BG=BN/BT,bMap=new Uint8Array(BN*BN),bTex=gl.createTexture(),bDirty=new Set;
gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,bTex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,BN,BN,0,gl.RED,gl.UNSIGNED_BYTE,bMap);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
function blot(x,z,rad,v,sx=1,sz=0,st=1){const k=BN/BW,cx=(x+BW/2)*k,cy=(z+BW/2)*k,R=Math.max(.8,rad*k),L=R*st,ph=rnd(TAU),e=Math.ceil(L*1.35);for(let j=-e;j<=e;j++)for(let i=-e;i<=e;i++){const X=cx+i|0,Y=cy+j|0;if(X<0||Y<0||X>=BN||Y>=BN)continue;const a=(i*sx+j*sz)/L,b=(j*sx-i*sz)/R,d2=a*a+b*b;if(d2>2.2)continue;const d=Math.sqrt(d2);if(d<.55){const q=Y*BN+X,n=v*(1-.45*d);if(bMap[q]<n+n*.1)bMap[q]=Math.min(255,Math.max(bMap[q],n)+n*.10);continue}if(d>1.4)continue;const t=Math.atan2(b,a),w=1+.22*Math.sin(t*3+ph)+.16*Math.sin(t*7+ph*2.3)+(R>4?.08*Math.sin(t*13+ph):0);if(d<w){const q=Y*BN+X,n=v*(1-.45*d/w);bMap[q]=Math.min(255,Math.max(bMap[q],n)+n*.10)}}
 for(let j=Math.max(0,cy-e)/BT|0;j<=Math.min(BN-1,cy+e)/BT;j++)for(let i=Math.max(0,cx-e)/BT|0;i<=Math.min(BN-1,cx+e)/BT;i++)bDirty.add(j*BG+i)}
const bloodAt=(x,z)=>{const k=BN/BW,X=(x+BW/2)*k|0,Y=(z+BW/2)*k|0;return X<0||Y<0||X>=BN||Y>=BN?0:bMap[Y*BN+X]};
function flushBlood(){if(!bDirty.size)return;gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,bTex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);if(bDirty.size>120)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,BN,BN,gl.RED,gl.UNSIGNED_BYTE,bMap);else{gl.pixelStorei(gl.UNPACK_ROW_LENGTH,BN);for(const t of bDirty){const i=t%BG,j=t/BG|0;gl.texSubImage2D(gl.TEXTURE_2D,0,i*BT,j*BT,BT,BT,gl.RED,gl.UNSIGNED_BYTE,bMap,j*BT*BN+i*BT)}gl.pixelStorei(gl.UNPACK_ROW_LENGTH,0)}bDirty.clear()}
function splash(x,z,dx,dz,n,far){for(let i=0;i<n;i++){const a=Math.atan2(dx,dz)+rnd(.75,-.75)*Math.random(),d=Math.pow(Math.random(),1.5)*far+.15,s=Math.sin(a),c=Math.cos(a);blot(x+s*d,z+c*d,rnd(.11,.025),rnd(230,120),s,c,1+rnd(2.8,.3))}}
/* one long stroke of blood along the path of the blade */
function streak(x,z,dx,dz,l){for(let i=0;i<9;i++){const t=i/8,q=rnd(.10,-.10)*(1+t);blot(x+dx*l*t+dz*q,z+dz*l*t-dx*q,.13*(1-t*.75),235-90*t,dx,dz,1.6+t*1.6)}}
const room=(n=0)=>parts.length<(PM-700)*gfx-n;
const spray=(n,x,y,z,dx,dz,sp,sd=.8,vy=0)=>{const b=Math.atan2(dx,dz);n*=gfx;for(let i=0;i<n&&room();i++){const a=b+rnd(sd,-sd)*Math.random(),v=rnd(sp,sp*.15);parts.push({x,y:y+rnd(.14,-.14),z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:vy+rnd(sp*.62,-.6),c:BLD[Math.random()*3|0],s:rnd(.062,.022),l:2.2,g:11,b:1})}};
const chunks=(n,x,y,z,dx,dz,sp)=>{for(let i=0;i<n&&room();i++){const a=Math.atan2(dx,dz)+rnd(1.4,-1.4),v=rnd(sp,sp*.3);parts.push({x,y,z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(5,1.5),c:MEAT[Math.random()*3|0],s:rnd(.11,.05),l:rnd(9,5),g:13,m:1})}};
const burst=(n,x,y,z,sp,c,s,life,g=9)=>{for(let i=0;i<n&&room();i++){const a=rnd(TAU),v=rnd(sp,sp*.25);parts.push({x,y,z,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(sp*.95,sp*.1),c:c[Math.random()*c.length|0],s:rnd(s,s*.5)*.72,l:life*rnd(1.2,.6),g})}};
const BONEC=[[.80,.72,.58],[.55,.05,.05],[.62,.64,.66],[.66,.50,.24]],SPK=[[1,.9,.6],[1,.6,.2],[.9,.3,.08]],BLD=[[.34,.010,.016],[.21,.006,.010],[.46,.022,.022]],MEAT=[[.42,.05,.05],[.58,.16,.12],[.72,.62,.50]],DST=[[.36,.36,.38],[.24,.24,.26]],TEAL=[[.95,.97,.80],[.60,.85,1]],TEAL2=[[1,.22,.08],[.7,.05,.04],[1,.6,.2]],ORB=[[.62,.74,.78],[.34,.42,.46]],GOLDC=[[1,.86,.45],[1,.97,.80]];
/* blood of the slain flies to the god and closes his wounds */
function feed(x,y,z,heal,n){for(let i=0;i<n;i++)souls.push({x,y,z,vx:rnd(5,-5),vy:rnd(6,1.5),vz:rnd(5,-5),t:-rnd(.35,.1),h:heal/n,tr:[]})}
function updSouls(dt){for(const s of souls){s.t+=dt;const tx=P.x-s.x,ty=1.45-s.y+(P.hy||0),tz=P.z-s.z,d=Math.hypot(tx,ty,tz)||1;if(s.t>0){const k=Math.min(1,s.t*2.4),v=9+s.t*22;s.vx+=(tx/d*v-s.vx)*k*dt*11;s.vy+=(ty/d*v-s.vy)*k*dt*11;s.vz+=(tz/d*v-s.vz)*k*dt*11}else s.vy-=6*dt;s.x+=s.vx*dt;s.y=Math.max(.1,s.y+s.vy*dt);s.z+=s.vz*dt;s.tr.unshift([s.x,s.y,s.z]);if(s.tr.length>7)s.tr.pop();if(d<.5&&s.t>0){s.dead=1;if(P.st!=='die'){P.hp=Math.min(P.mx,P.hp+s.h);P.glow=1;SFX.sip()}}}souls=souls.filter(s=>!s.dead&&s.t<4)}
/* falling bodies meet the world */
let ragT=0;
function ragHit(g,i,v){const a=i*3,x=-g.p[a],z=g.p[a+2],big=i===0||i===4;if(i>22){if(v>3)SFX.tink();return}if(v>3.2){blot(x,z,big?.20:.10,215);if(v>5||big)splash(x,z,x-g.x,z-g.z,big?5:2,.8);if(big||i===9)SFX.thud(big)}if(big&&!g.pool){g.pool=1;pools.push({x,z,t:0,m:(g.ty==='r'?.95:.52)*(Object.keys(g.cut).length?1.25:.8)});if(g.ty==='r')shake=Math.max(shake,.5)}}
function ragWall(p,a,r){let x=-p[a],z=p[a+2];const y=p[a+1],R=Math.hypot(x,z);if(R>25.95-r&&R<27.2&&y>-.2&&y<1.3&&!inGap(x,z)){const k=(25.95-r)/R;x*=k;z*=k}if(y<4)for(const c of cols){const dx=x-c[0],dz=z-c[1],m=c[2]*.8+r,l2=dx*dx+dz*dz;if(l2<m*m&&l2>0){const l=Math.sqrt(l2);x=c[0]+dx/l*m;z=c[1]+dz/l*m}}p[a]=-x;p[a+2]=z}
const spikeAt=(x,z,k=.55)=>SPIKES.find(s=>{const dx=x-s.x,dz=z-s.z;return Math.abs(dx*s.ux+dz*s.uz)<s.L+.25&&Math.abs(dx*s.nx+dz*s.nz)<k});
function skewer(g,s){const X=g.x,Z=g.z,t=cl((X-s.x)*s.ux+(Z-s.z)*s.uz,-s.L,s.L),px=s.x+s.ux*t+s.nx*rnd(.2,-.2),pz=s.z+s.uz*t+s.nz*rnd(.2,-.2),i=g.on[4]?4:0,y=.92*(g.sc>1.3?1.2:1);g.pin=[[i,()=>[-px,y,pz]]];g.skew=1;g.rest=0;g.still=0;g.drip=5;for(const b of[0,1,2])g.wet[b]=1.2;spray(50,px,1,pz,rnd(1,-1),rnd(1,-1),5,3.1);chunks(4,px,1,pz,0,1,3);splash(px,pz,0,1,8,1.4);pools.push({x:px,z:pz,t:0,m:.8});SFX.gore();SFX.pierce();shake=Math.max(shake,.4)}
function fireDeath(x,z,n=60){burst(n,x,.2,z,4.5,SPK,.09,1.1,3);burst(24,x,.4,z,2,DST,.12,1.4,-1);SFX.sizzle();shake=Math.max(shake,.3)}
let RA=1;
function updRags(dt){ragT+=dt;let n=0;while(ragT>=1/60&&n<4){ragT-=1/60;n++;for(const g of rags)if(!g.rest)ragStep(g)}if(n===4)ragT=0;RA=ragT*60;
 for(const g of rags){g.age+=dt;if(!g.rest){ragPose(g);if(g.y<-3.5){g.gone=1;fireDeath(g.x,g.z,g.on[0]?60:20);continue}
   if(!g.pin&&!g.held&&g.on[4]&&g.age<2.5&&g.y<1.8&&(g.mv||0)>.035){const s=spikeAt(g.x,g.z);if(s){skewer(g,s);if(!g.hero){feed(g.x,1,g.z,6*P.heal,5);if(g.age<1.5)msg('На кол',.7)}}}
   if(g.pin&&g.skew&&g.age>5){g.rest=1}
   // smears where a wet body slides
   if(g.y<.45&&(g.mv||0)>.02&&Math.random()<.5){const l=Math.hypot(g.p[0]-g.q[0],g.p[2]-g.q[2])||1,u=-(g.p[0]-g.q[0])/l,w=(g.p[2]-g.q[2])/l;blot(g.x+rnd(.1,-.1),g.z+rnd(.1,-.1),rnd(.13,.05),170,u,w,2.2)}
   if((g.mv||0)>.07&&Math.random()<dt*34&&room())parts.push({x:g.x,y:g.y,z:g.z,vx:rnd(.9,-.9),vz:rnd(.9,-.9),vy:rnd(1.2,-.4),c:BLD[Math.random()*3|0],s:rnd(.05,.022),l:2,g:11,b:1})}
  if(g.drip>0){g.drip-=dt;for(const c in g.cut)for(const q of CAP[c]){if(!g.rel[21+q])continue;jet(g,21+q,Math.min(1,g.drip/1.6),g.age,dt)}}
  const lim=g.hero?1e9:g.on[0]&&g.on[4]?26:18;if(g.rest&&g.age>lim)g.dis=(g.age-lim)/2}
 rags=rags.filter(g=>!g.gone&&g.dis<1);if(rags.length>46){let k=rags.length-46;for(const g of rags)if(k>0&&g.rest&&!g.hero){g.age=Math.max(g.age,27);k--}}}
/* a jet from an open vessel; caps point along the bone */
const JD={21:1,22:-1,23:1,24:-1,25:-1,26:1,27:-1,28:1,29:1,30:1,31:-1,32:1};
function jet(o,b,k,t,dt){const n=dt*60*gfx*k*(b===21?3.2:1.7),M=o.M,j=b*12,s=o.sc,sd=b===25||b===29?0:1,e=JD[b],q=b===25?-1:1,ux=sd?M[j+3]/s*e:M[j]/s*q,uy=sd?M[j+4]/s*e:M[j+1]/s*q,uz=sd?M[j+5]/s*e:M[j+2]/s*q,pu=.45+.55*Math.sin(t*15);const L={21:.25,22:-.14,23:.13,24:-.16}[b]||0,c=sd?bpt(M,b,0,L,0):bpt(M,b,b===25?-.17:b===29?.17:0,.13,0);for(let i=0;i<4;i++)if(Math.random()<n/4*pu&&room())parts.push({x:-c[0],y:c[1],z:c[2],vx:-ux*rnd(4.2,2.2)*pu*k+rnd(.7,-.7),vy:uy*rnd(4.4,2.2)*pu*k+rnd(.7,-.2),vz:uz*rnd(4.2,2.2)*pu*k+rnd(.7,-.7),c:BLD[i%3],s:rnd(.062,.026),l:2,g:11,b:1})}
function updPools(dt){for(const p of pools){p.t+=dt;p.n=(p.n||0)-dt;if(p.n<=0){p.n=.13;const k=1-Math.exp(-p.t*1.3);if(!floorY(p.x,p.z))blot(p.x+rnd(.06,-.06)*k,p.z+rnd(.06,-.06)*k,p.m*k*rnd(1,.8),200)}}pools=pools.filter(p=>p.t<2.6)}
function updParts(dt){for(const p of parts){p.l-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
  if(p.b&&p.y<.03){p.l=0;if(Math.random()<.42&&!floorY(p.x,p.z)){const v=Math.hypot(p.vx,p.vz)||1;blot(p.x,p.z,p.s*rnd(1.8,.8),rnd(230,130),p.vx/v,p.vz/v,1+Math.min(2.6,v*.4))}}
  else if(p.m&&p.y<.04){if(floorY(p.x,p.z)){p.l=0;continue}if(p.vy<-1.5)blot(p.x,p.z,.07,220);p.y=.04;p.vy*=-.32;p.vx*=.5;p.vz*=.5;if(Math.abs(p.vy)<.6){p.vy=0;p.g=0;p.vx=p.vz=0;p.m=2}}
  else if(p.y<.03&&p.g>0){p.y=.03;p.vy*=-.35;p.vx*=.6;p.vz*=.6}}
 parts=parts.filter(p=>p.l>0);
 for(const f of near5)if(Math.random()<dt*8)parts.push({x:f[0]+rnd(.3,-.3),y:f[1]+.5,z:f[2]+rnd(.3,-.3),vx:rnd(.5,-.5),vz:rnd(.5,-.5),vy:rnd(1.8,.8),c:SPK[Math.random()*3|0],s:.03,l:rnd(1.6,.6),g:-.3});
 for(const f of PITS)if(Math.random()<dt*9&&room()){const a=rnd(TAU),r=rnd(f[2]*.8);parts.push({x:f[0]+Math.sin(a)*r,y:.05,z:f[1]+Math.cos(a)*r,vx:rnd(.4,-.4),vz:rnd(.4,-.4),vy:rnd(2.6,1),c:SPK[Math.random()*3|0],s:rnd(.06,.025),l:rnd(1.3,.5),g:.6})}
 if(Math.random()<dt*14&&room(200)){const a=rnd(TAU),r=rnd(18,3);parts.push({x:P.x+Math.sin(a)*r,y:rnd(1,-1),z:P.z+Math.cos(a)*r,vx:rnd(.4,-.4),vz:rnd(.4,-.4),vy:rnd(1.1,.4),c:SPK[1+(Math.random()*2|0)],s:.026,l:4,g:-.05})}}
// blood on the glass
const lens=$('lens'),lx2=lens.getContext('2d');let lensT=0;function lensHit(n){lensT=1;for(let i=0;i<n;i++){const a=rnd(TAU),x=lens.width*(.5+.5*Math.cos(a)*rnd(1.05,.7)),y=lens.height*(.5+.5*Math.sin(a)*rnd(1.05,.7)),q=rnd(9,2)|0;lx2.fillStyle=['#5c0408','#7a070b','#3d0206'][i%3];for(let k=0;k<7;k++){const w=Math.max(1,q*rnd(1,.3)|0);lx2.fillRect(x+rnd(q,-q)|0,y+rnd(q,-q)|0,w,w)}lx2.fillRect(x|0,y|0,1+(q>5),q*rnd(4,1)|0)}}
