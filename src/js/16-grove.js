/* ---------- the forest under the hand ----------
   Everything here is started by the sword or by a thrown body, and works against a crowd:
   a tree with green sap falls where it was struck, a mushroom stuns all who stand near, the fire of a skull runs over the ground.
   All of it grows back. */
const FELL=8.6,BACK=[26,20,22];
let cur=0,road=null,wispT=0;
const glade=g=>{cur=g;road=null;land=[GLADE[g]];GATES.length=0;GATES.push(...WAYS_IN.filter(w=>w.g===g));cols.length=0;cols.push(...SIDE[g])};
/* a new night: everything stands again, the way leads from the edge of the wood */
function dawn(){for(const t of THINGS.trees)t.st=t.th=t.w=t.hit=t.t=0,t.up=1;for(const c of THINGS.caps)c.k=1,c.t=0;for(const l of LAMPG)l.t=9;for(const b of THINGS.bars)b.k=1;glade(0)}
/* where the next wave is met: two waves in a place, then deeper. Every fifth wave stands before the Tree */
const STAGE=[0,0,1,1,2,2,0,1,1,2],stageOf=w=>STAGE[(w-1)%10];
/* returns 1 when he stands where he should; until then the roots have parted and small fires show the way */
function onward(dt){const to=stageOf(wave+1);if(cur===to)return 1;const nx=(cur+1)%3;if(!road){land=[GLADE[cur],TRAIL[cur],GLADE[nx]];cols.length=0;cols.push(...new Set([...SIDE[cur],...SIDE[nx]]));road={x:P.x,z:P.z,t:0,i:cur};SFX.slam();ring('groan',.9);shake=Math.max(shake,.4);msg('Корни расступились',2);for(const b of THINGS.bars)if(b.i===cur)burst(30,b.x,.4,b.z,4,WDC,.10,.9,6)}
 road.t+=dt;if(road.t>9&&road.t-dt<=9)msg('Иди за огнями',2);const T=TRAIL[cur],a=T[3]-T[0],b=T[4]-T[1],l=Math.hypot(a,b),s=((P.x-T[0])*a+(P.z-T[1])*b)/l,on=x=>[T[0]+a/l*cl(x,0,l),T[1]+b/l*cl(x,0,l)],off=Math.hypot(P.x-on(s)[0],P.z-on(s)[1]);[road.x,road.z]=on(s+(off>2.4?1.5:6));
 wispT-=dt;if(wispT<=0){wispT=.030;const q=Math.random(),[x,z]=on(s+1.5+q*13),y=.35+.9*Math.abs(Math.sin(q*9+time*1.7));if(room(200))parts.push({x:x+rnd(.5,-.5),y,z:z+rnd(.5,-.5),vx:a/l*1.6,vz:b/l*1.6,vy:rnd(.5,.1),c:WSP[Math.random()*3|0],s:rnd(.17,.08),l:rnd(1.6,.8),g:-.1})}
 const N=GLADE[nx];if(N[2]-Math.hypot(P.x-N[0],P.z-N[1])>3.2){glade(nx);SFX.slam();ring('groan',.8);shake=Math.max(shake,.45);return cur===to?1:0}return 0}
/* a blow has met something that is not a foe. a: where it points, null for all around */
function chop(a,R,arc,pw){let n=0;const near=(o,r)=>{const d=Math.hypot(o.x-P.x,o.z-P.z);return d<R+r&&(a==null||d<1||Math.abs(angd(a,Math.atan2(o.x-P.x,o.z-P.z)))<arc)};
 for(const t of THINGS.trees)if(!t.st&&near(t,.35)){n=1;notch(t,a??Math.atan2(t.x-P.x,t.z-P.z),pw)}for(const c of THINGS.caps)if(c.k>=1&&near(c,.45)){n=1;puff(c)}
 fires.forEach((f,i)=>{if(!LAMPG[i].off&&near({x:f[0],z:f[2]},.30)){n=1;spill(i,a??Math.atan2(f[0]-P.x,f[2]-P.z))}});if(n){P.nh++;hitstop=Math.max(hitstop,.035);shake=Math.max(shake,.4)}}
/* a body, or a bull, runs into it */
function bump(x,z,r,a){let n=0;for(const t of THINGS.trees)if(!t.st&&Math.hypot(t.x-x,t.z-z)<r+.5){n=1;notch(t,a,2)}for(const c of THINGS.caps)if(c.k>=1&&Math.hypot(c.x-x,c.z-z)<r+.4){n=1;puff(c)}return n}
function notch(t,a,pw){t.hit+=pw;t.a=a;const x=Math.sin(a),z=Math.cos(a);SFX.thud(1);SFX.bones();ring('log',1.3,.5);burst(16,t.x-x*.4,1.2,t.z-z*.4,4,WDC,.09,.7,9);burst(20,t.x-x*.4,1.2,t.z-z*.4,3.4,WSP,.06,.7,7);if(t.hit>=2){t.st=1;t.w=.55;t.th=.02;ring('groan',1.1,1.25)}else t.sh=1}
function puff(c){c.k=0;c.t=0;SFX.pop();burst(46,c.x,.9,c.z,5,SPR,.10,.9,-.5);burst(14,c.x,.6,c.z,3,WDC,.08,.6,8);rings.push({x:c.x,y:.9,z:c.z,t:0,big:1});shake=Math.max(shake,.3);for(const v of foes())if(!TY[v.ty].big&&Math.hypot(v.x-c.x,v.z-c.z)<4.3){const x=v.x-c.x,z=v.z-c.z,l=Math.hypot(x,z)||1;v.mad=0;stagger(v,rnd(2.7,2.1),x/l,z/l,2.4)}}
function spill(i,a){const f=fires[i];LAMPG[i].off=1;LAMPG[i].t=0;SFX.sizzle();ring('dash',1,.7);burst(40,f[0],1.4,f[2],4,WSP,.10,.8,2);for(let r=0;r<7;r++)for(let k=-1;k<=1;k++){if(!r&&k)continue;const d=.9+r*.95,b=a+k*.30/(1+r*.08),x=f[0]+Math.sin(b)*d,z=f[2]+Math.cos(b)*d;if(rim(x,z)>.2)burn.push({x,z,t:-r*.055,n:0,w:1,T:2.7-r*.08})}if(burn.length>60)burn.splice(0,burn.length-60)}
/* the trunk comes down */
function crash(t){const x=Math.sin(t.a),z=Math.cos(t.a);SFX.slam();SFX.slam();ring('frame',1.4,.7);SFX.bones();shake=1;punch=.6;for(let i=1;i<9;i++){burst(7,t.x+x*i,.2,t.z+z*i,3.4,DST,.12,.8,5);burst(3,t.x+x*i,.4,t.z+z*i,3,WDC,.10,.8,8)}quake(t.x+x*5,t.z+z*5,3);
 for(const e of foes()){const dx=e.x-t.x,dz=e.z-t.z,f=dx*x+dz*z,s=dx*z-dz*x,r=TY[e.ty].rad;if(f<.2||f>FELL+.6)continue;if(Math.abs(s)<.95+r){if(TY[e.ty].big){if(e.boss)hitFoe(e,x,z,{n:6});else if(e.st!=='kneel')kneel(e)}else hitFoe(e,x,z,{src:'boom',hard:1,kb:3})}else if(Math.abs(s)<2.3+r)stagger(e,1.3,z*Math.sign(s),-x*Math.sign(s),4)}
 for(const c of THINGS.caps){const dx=c.x-t.x,dz=c.z-t.z,f=dx*x+dz*z;if(c.k>=1&&f>0&&f<FELL&&Math.abs(dx*z-dz*x)<1.5)puff(c)}}
const flameK=i=>{const l=LAMPG[i];return l?l.off?0:Math.min(1,.15+l.t*.5):1};
function groveTick(dt){const inG=(o,r)=>Math.hypot(o.x-P.x,o.z-P.z)<r;
 for(const t of THINGS.trees){t.t+=dt;if(t.sh>0)t.sh=Math.max(0,t.sh-dt*2.2);if(t.st===1){t.w+=dt*(5.6*Math.sin(t.th)+.5);t.th+=t.w*dt;if(t.th>=1.50){t.th=1.50;t.st=2;t.t=0;crash(t)}}
  else if(t.st===2){if(t.t>1.1){t.up=1-Math.min(1,(t.t-1.1)/1.5);if(t.up<=0){t.st=3;t.t=0;t.th=0}}}
  else if(t.st===3){if(t.t>BACK[0]&&!inG(t,2.2)){t.st=4;t.t=0;SFX.thud(1)}}else if(t.st===4){t.up=ssf(t.t/2.6);if(Math.random()<dt*20&&inG(t,18))burst(1,t.x+rnd(.5,-.5),.3,t.z+rnd(.5,-.5),1.5,WDC,.08,.5,6);if(t.t>2.6){t.st=0;t.up=1;t.hit=0}}
  else if(!t.st&&t.g===cur&&inG(t,3.4)&&foes().filter(e=>dst(e,t)<7).length>1&&!t.hs)t.hs=hint_('tree','Руби дерево: раздавит толпу')||1}
 for(const c of THINGS.caps){if(c.k<1){c.t+=dt;if(c.t>BACK[1])c.k=Math.min(1,c.k+dt*.5)}else{for(const e of E)if((e.kx*e.kx+e.kz*e.kz>13)&&Math.hypot(e.x-c.x,e.z-c.z)<.95){puff(c);break}if(c.g===cur&&!c.hs&&inG(c,3)&&foes().filter(e=>dst(e,c)<5).length>1)c.hs=hint_('cap','Ударь гриб: оглушит толпу')||1}}
 LAMPG.forEach((l,i)=>{l.t+=dt;if(l.off&&l.t>BACK[2]){l.off=0;l.t=0;SFX.sizzle()}const f=fires[i];if(!l.off&&!l.hs&&Math.hypot(f[0]-P.x,f[2]-P.z)<2.8&&foes().some(e=>dst(e,P)<6))l.hs=hint_('lamp','Ударь череп: огонь пойдёт на врагов')||1});
 for(const b of THINGS.bars){const open=road&&road.i===b.i?0:1;b.k+=(open-b.k)*(1-Math.exp(-dt*2.6))}}
/* set and draw everything that moves */
const MD=new Float32Array(16);
function pose_(u,x,y,z,yaw,a,th,s){const c=Math.cos(yaw),n=Math.sin(yaw),kx=Math.cos(a),kz=-Math.sin(a),C=Math.cos(th),S=Math.sin(th),v=1-C,R=[C+kx*kx*v,kz*S,kx*kz*v,-kz*S,C,kx*S,kx*kz*v,-kx*S,C+kz*kz*v],m=(q,o)=>{MD[o]=(R[0]*q[0]+R[3]*q[1]+R[6]*q[2])*s;MD[o+1]=(R[1]*q[0]+R[4]*q[1]+R[7]*q[2])*s;MD[o+2]=(R[2]*q[0]+R[5]*q[1]+R[8]*q[2])*s};m([c,0,-n],0);m([0,1,0],4);m([n,0,c],8);MD[12]=x;MD[13]=y;MD[14]=z;MD[15]=1;gl.uniformMatrix4fv(u.uMd,false,MD)}
function things(u,vis){const D=(m,n)=>gl.drawArrays(gl.TRIANGLES,0,m.n);let W=THINGS.tree;gl.bindVertexArray(W.v.v);for(const t of THINGS.trees)if(t.st!==3&&vis(t)){const w=t.sh?Math.sin(t.sh*22)*.035*t.sh:0;t.st===4?pose_(u,t.x,.40-8.8*(1-t.up),t.z,t.yaw,0,0,1):t.st===2?pose_(u,t.x,.40-1.6*(1-t.up),t.z,t.yaw,t.a,t.th,1):pose_(u,t.x,.40,t.z,t.yaw,t.a,t.th+w,1);D(W)}
 W=THINGS.cap;gl.bindVertexArray(W.v.v);for(const c of THINGS.caps)if(c.k>.02&&vis(c)){pose_(u,c.x,0,c.z,c.yaw,0,0,c.k*(1+.03*Math.sin(time*2.1+c.x)));D(W)}
 W=THINGS.bar;gl.bindVertexArray(W.v.v);for(const b of THINGS.bars)if(b.k>.03&&vis(b)){pose_(u,b.x,-4.2*(1-b.k),b.z,b.a,0,0,1);D(W)}gl.uniformMatrix4fv(u.uMd,false,ONE4)}
