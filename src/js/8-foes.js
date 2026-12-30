/* ---------- the elves ----------
   Every blow has one shape: a slow raising of the arm, a sign, and the fall.
   hit: moment of contact inside the movement, w: seconds from the first motion to contact.
   unp: cannot be turned aside, the body burns red and only distance helps. */
const AT={
 b1:{tr:'atkb',hit:.49,end:.78,w:.74,rng:4.3,reach:2.35,arc:1.0},
 b2:{tr:'bcross',hit:.43,end:.80,w:.88,rng:5.2,reach:2.4,arc:.9},
 g1:{tr:'atkg',hit:.54,end:.95,w:.78,rng:4.2,reach:2.7,arc:.7},
 s1:{tr:'stab',hit:.37,end:.95,w:1.08,rng:3.4,reach:2.0,arc:.8},
 f1:{tr:'fslash',hit:.375,end:.72,w:1.12,rng:3.8,reach:2.35,arc:1.0,nx:'f2',nxp:.15},
 f2:{tr:'fback',hit:.25,end:.90,w:.98,rng:3,reach:2.4,arc:1.0},
 k1:{tr:'kslash',hit:.375,end:.48,w:.80,rng:4.4,reach:3.1,arc:1.2,nx:'k2'},
 k2:{tr:'kback',hit:.25,end:.42,w:.56,rng:3.4,reach:3.2,arc:1.3,nx:'k3',nxp:.6},
 k3:{tr:'ksmash',hit:.41,end:.95,w:1.0,rng:3.6,unp:1,r:2.4,o:2.1,open:1},
 r3:{tr:'howl',hit:.45,end:1.2,w:.8,rng:99,x:1},
 r1:{tr:'atkr',hit:.905,end:1.6,w:1.15,rng:3.8,unp:1,r:2.9,o:2.6,open:1},
 r4:{tr:'howl',hit:.45,end:1.3,w:.95,rng:12,x:1},
 r2:{tr:'sweep',hit:.665,end:1.15,w:.86,rng:4.8,reach:3.8,arc:1.6},
 w1:{tr:'wslash',hit:.375,end:.46,w:.68,rng:4.8,reach:3.1,arc:1.3,nx:'w2'},
 w2:{tr:'wback',hit:.25,end:.40,w:.52,rng:3.4,reach:3.2,arc:1.4,nx:'w3',nxp:.75},
 w3:{tr:'wslash',hit:.375,end:.50,w:.56,rng:3.4,reach:3.2,arc:1.3,nx:'w4',nxp:.5},
 w4:{tr:'wsmash',hit:.41,end:.95,w:.95,rng:3.6,unp:1,r:2.5,o:2.1,open:1},
 w5:{tr:'wthrust',hit:.155,end:.58,w:.74,rng:8,reach:3.0,arc:.7,lun:17},
 w6:{tr:'wleap',hit:.62,end:1.05,w:1.05,rng:12,unp:1,r:3.0,o:0,open:1,j:1},
 w7:{tr:'wback',hit:.25,end:.60,w:.62,rng:14,x:1},
 q1:{tr:'atkm',hit:.70,end:1.0,w:.95,rng:16,x:1},
 q2:{tr:'atkm',hit:.70,end:1.1,w:.80,rng:16,x:1},
 q4:{tr:'atkm',hit:.70,end:1.1,w:.95,rng:16,x:1},
 q3:{tr:'atkm',hit:.70,end:1.1,w:1.1,rng:16,x:1},
 t2:{tr:'atkr',hit:.905,end:1.6,w:1.2,rng:4.9,unp:1,r:2.7,o:2.3,open:1},
 t3:{tr:'sweep',hit:.665,end:1.2,w:1.0,rng:4.9,reach:3.4,arc:1.5},
 n1:{tr:'atkb',hit:.49,end:.85,w:.90,rng:4.6,reach:2.25,arc:1.0},
 y1:{tr:'atkm',hit:.70,end:1.2,w:1.0,rng:15,x:1,far:1},
 y2:{tr:'atkm',hit:.70,end:1.15,w:1.05,rng:13,x:1,far:1},
 b3:{tr:'bcross',hit:.43,end:1.25,w:1.05,rng:8.6,unp:1,r:1.45,o:0,j:1},
 howl:{tr:'howl',hit:.45,end:1.3,w:.6,rng:99,x:1},
 bow:{tr:'atka',hit:1.03,end:1.4,w:1.15,rng:15,x:1,far:1},
 orb:{tr:'atkm',hit:.70,end:1.15,w:1.0,rng:12,x:1,far:1}};
/* how near he comes before he strikes, and how fast he springs */const LGAP=.55,LUN=13;
const deep=e=>e.phm-e.ph;
const PICK={t:()=>Math.random()<.6?'t2':'t3',n:()=>'n1',y:e=>e.la!=='y1'&&foes().some(v=>v!==e&&v.ty!=='y'&&!(v.mad>0)&&dst(v,e)<11)?'y1':'y2',b:()=>Math.random()<.35?'b2':'b1',g:()=>'g1',s:()=>'s1',f:()=>'f1',a:()=>'bow',m:()=>'orb',p:()=>'orb',k:()=>Math.random()<.3?'k3':'k1',
 r:(e,d)=>{const x=Math.random();if(deep(e)>1&&x<.25&&e.la!=='r3')return'r3';if(deep(e)&&x<.5&&e.la!=='r4')return'r4';return d>4||x<.75?'r1':'r2'},
 w:(e,d)=>deep(e)>1&&d>3&&Math.random()<.35&&e.la!=='w6'?'w6':d>4?(deep(e)&&Math.random()<.5&&e.la!=='w7'?'w7':'w5'):Math.random()<.25?'w4':'w1',
 q:e=>{const x=Math.random();return deep(e)>1&&x<.22&&e.la!=='q3'?'q3':deep(e)&&x<.5&&e.la!=='q2'?'q2':deep(e)&&x<.75&&e.la!=='q4'?'q4':'q1'}};
const RUNV=5.6;
/* honest crowd: blows fall one after another with a gap the hand can follow, or exactly together so that one answer is enough.
   Whoever is out of the picture waits. */
let lastT=0,lastA=0,grp=0;
/* the city guard is drilled: it strikes closer together from the first */const wv_=()=>wave+(ct&&!tm?Math.min(4,wave):0),gapT=()=>Math.max((ct&&!tm?.29:.33)-late_()*.0055,1.15-wv_()*.06)*(1-.26*cl((wave-2)/8,0,1))*(HC()?.85:1),/* how far beyond the tenth wave, up to twenty */late_=()=>Math.min(20,Math.max(0,wave-10)),pace=()=>(1-Math.min(.20,Math.max(0,wave-2)*.016)-Math.max(0,late_()-3)*.0055-Math.min(5,late_())*.006)*(moon?.92:1)*(HC()?.90:1);
function seen(e){if(DU&&P!==DU.A)return true;const w=e.x*VP[3]+VP[7]+e.z*VP[11]+VP[15];return w>.5&&Math.abs(e.x*VP[0]+VP[4]+e.z*VP[8]+VP[12])<w*.97&&Math.abs((e.x*VP[1]+VP[5]+e.z*VP[9]+VP[13])/w-.12)<.90}
/* asks for a moment to strike; returns how long the arm must stay raised, or 0 */
function turnFor(w){const T=time+w;if(lastT>time+w*.85&&lastT<time+w*1.35&&grp<1.5+wv_()/3.5+(clever()?time-TAC.open<.6?2:1.4:0)){grp++;return lastT-time}if(T>lastT+(clever()?Math.max(.30,gapT()*pincer()):gapT())){lastT=T;grp=1;struck_();return w}return 0}
/* two masters never strike together, and nothing new begins while the sky is still falling */
let bossT=0;const bossFree=()=>time>bossT&&!falls.length&&!waves_.some(w=>!w.own)&&!sinks.some(q=>q.m!=='blade');
function begin(e,n,w){const A=AT[n];e.tir=(e.tir||0)+1;e.solo=0;e.la=n;if(e.boss)bossT=time+(w||A.w)+.15;act(e,A.tr,'atk');e.an=n;e.wt=0;e.tail=e.bite=0;e.w=w||A.w*pace();e.cued=e.dn=e.hitP=0;e.still=null;e.dis=0;e.draw=0;if(A.r){const F=[Math.sin(e.yaw),Math.cos(e.yaw)],u=A.j?{x:P.x,z:P.z,r:A.r,t:0,T:e.w,e,o:0}:{x:e.x+F[0]*A.o,z:e.z+F[1]*A.o,r:A.r*(e.boss?1.12:1),t:0,T:e.w,e,o:A.o};tele.push(u);e.tgl=u;if(A.j){e.j=[e.x,e.z,u.x-Math.sin(e.yaw)*1.3,u.z-Math.cos(e.yaw)*1.3];const q={x:e.j[2],z:e.j[3]};collide(q,.5);e.j[2]=q.x;e.j[3]=q.z}SFX.beast()}}
function calm(e,cd){e.st='move';e.wary=0;e.act=null;e.still=null;e.cd=cd;e.draw=0;e.fly=0;e.hy=0;if(e.tgl){e.tgl.dead=1;e.tgl=null}}
const REST={t:[2,1],n:[1,.4],y:[3.2,2.2],b:[.8,.1],g:[1.0,.3],s:[2.3,1.3],f:[2.1,1.2],a:[2.6,1.5],m:[3.2,2],p:[3.2,2],q:[1.7,1.1],k:[1.2,.5],r:[1.7,1.1],w:[1.4,.8]};
function script(e,dt,d,ty){const A=AT[e.an],F=[Math.sin(e.yaw),Math.cos(e.yaw)];e.wt+=dt;const u=e.wt/e.w,left=e.w-e.wt;
 if(u<1){e.at=A.hit*(TY[e.ty].big&&!A.x&&!A.j?/* the great ones raise the iron, hold it, and then it falls at once */u<.52?u/.52*.68:u<.79?.68+(u-.52)/.27*.075:.755+(u-.79)/.21*.245:u<.66?u/.66*.58:.58+(u-.66)/.34*.42);if(e.an==='l1'&&u>.40){/* the hand follows him to the very throw */if(u<.93){e.hkL=left;e.yaw+=angd(e.yaw,aimHook(e))*Math.min(1,dt*11)}}else if(u<(A.r?.60:.80))e.yaw+=angd(e.yaw,e.an==='bow'||e.an==='xb'?aimShot(e):ty)*Math.min(1,dt*(TY[e.ty].big?8:14));
  if(!A.x&&!A.r&&u>.62&&d>(A.reach-LGAP)){const v=Math.min(A.lun||LUN,(d-A.reach+LGAP)/Math.max(left,.03));e.x+=F[0]*v*dt;e.z+=F[1]*v*dt}
  if(A.j){if(u>.30){const k=(u-.30)/.70;e.hy=Math.sin(k*Math.PI)*2.8;e.fly=1;e.x=mix(e.j[0],e.j[2],k);e.z=mix(e.j[1],e.j[3],k)}}else if(A.r&&e.tgl&&u<.62){const o_=e.ty==='giant'?cl(d,1.8,4.9):A.o;e.tgl.x=e.x+F[0]*o_;e.tgl.z=e.z+F[1]*o_}if(e.an==='bow')e.draw=u>.2?1:0;
  if(!e.cued&&left<=SEE&&!A.x){e.cued=1;const h=bpt(e.M,18,0,.5,0);glint(-h[0],h[1],h[2],A.unp?1:0,A.unp?0:1);if(!A.unp&&d<A.reach+1)SFX.tick(1)}return}
 if(!e.dn){e.dn=1;e.at=A.hit;e.draw=0;e.hy=0;e.fly=0;if(!A.far)SFX.swing(TY[e.ty].big);
  if(A.x)special(e);else if(A.r){const q=e.tgl;if(q){q.dead=1;e.tgl=null;SFX.slam();shake=Math.max(shake,.7);quake(q.x,q.z,q.r+.3);if(wd&&e.ty==='k')waves_.push({x:q.x,z:q.z,r:1,v:6,R:6.5});if(Math.hypot(P.x-q.x,P.z-q.z)<q.r+.1)e.hitP=strike(e,{unp:1})===1;}}
  else if(d<A.reach+(e.boss?.15:0)&&d>(A.min||0)&&Math.abs(angd(e.yaw,ty))<A.arc){const r=strike(e);e.hitP=r===1;if(r===1)e.bite=.075;if(e.st!=='atk')return}}
 /* iron that has met flesh stops in it for a moment, then goes on */if(e.bite>0){e.bite-=dt;e.at+=dt*.22}else e.at+=dt*(TY[e.ty].big?1.28:1.15);if(e.at<A.end)return;
 if(e.tail){if(e.at<e.tail)return;const r=REST[e.ty],q=e.boss?1-Math.min(.25,wave*.008):1-Math.min(.45,wave*.03);e.x2=0;const c=Math.max(e.rst||0,rnd(r[0],r[1])*q)-(e.tail-A.end)/1.15;e.tail=0;calm(e,Math.max(.12,c));e.rst=0;if(e.boss)bossT=Math.max(bossT,time+.2);return}
 if(A.open&&!e.hitP){/* the great blow missed: he is off balance */e.pt+=2;if(e.pt>=e.pm)kneel(e);else lurch(e);return}
 if(!e.hitP&&!A.x&&!A.r&&!A.nx&&d<A.reach+3&&rang(e))return;
 if(A.nx&&!e.solo&&Math.random()<(e.el&&TY[e.ty].big?1:A.nxp??1)&&d<(e.an[0]==='w'&&e.an.length>2?9:4.4)&&P.st!=='die'&&P.st!=='exec'){const N=AT[A.nx],w=N.w*pace();lastT=Math.max(lastT,time+w);grp=9;begin(e,A.nx,w);return}
 if(twin2(e))return;/* a blow is always carried to its end: the weapon flies past, and he brings it back */{const K=!A.x&&TR[A.tr]&&TR[A.tr].src,L=K&&K[K.length-1][0]-.13;if(L>A.end+.06){e.tail=L;return}}e.x2=0;const r=REST[e.ty],q=e.boss?1-Math.min(.25,wave*.008):1-Math.min(.45,wave*.03);calm(e,Math.max(e.rst||0,rnd(r[0],r[1])*q));e.rst=0;if(e.boss)bossT=Math.max(bossT,time+.35)}
/* what falls from above, and what runs along the ground */
let waves_=[],falls=[];
function rain(n,r,gap,spread){for(let i=0;i<n;i++)falls.push({t:-i*gap,T:1.0,r,s:spread})}
function updPerils(dt){for(const w of falls){const t0=w.t;w.t+=dt;if(t0<0&&w.t>=0){const a=rnd(TAU),d=rnd(w.s);w.x=P.x+(P.mvx||0)*.35+Math.sin(a)*d;w.z=P.z+(P.mvz||0)*.35+Math.cos(a)*d;w.q={x:w.x,z:w.z,r:w.r,t:0,T:w.T};tele.push(w.q)}if(t0<w.T&&w.t>=w.T){SFX.slam();quake(w.x,w.z,w.r+.2);burst(24,w.x,.3,w.z,5,SPK,.07,.5,6);shake=Math.max(shake,.5);if(Math.hypot(P.x-w.x,P.z-w.z)<w.r+.1)strike({x:w.x+.01,z:w.z,ty:'b'},{unp:1,big:1});for(const q of foes())if(!TY[q.ty].big&&Math.hypot(q.x-w.x,q.z-w.z)<w.r)hitFoe(q,rnd(1,-1),rnd(1,-1),{src:'boom',hard:1})}}falls=falls.filter(w=>w.t<w.T);
 for(const w of waves_){w.r+=w.v*dt;const d=Math.hypot(P.x-w.x,P.z-w.z);if(!w.own&&!w.hit&&Math.abs(d-w.r)<.40&&P.st!=='die'){const r=strike({x:w.x+(d<.01?.1:0),z:w.z,ty:'b'},{unp:1,big:1});if(r===1)w.hit=1}}waves_=waves_.filter(w=>w.r<w.R)}
function fan(e,n,sp,v,off=0){const a=e.yaw+off;for(let i=0;i<n;i++){const b=a+(n>1?(i/(n-1)-.5)*sp:0);shots.push({k:'arrow',x:e.x+Math.sin(b)*.9,y:1.4,z:e.z+Math.cos(b)*.9,vx:Math.sin(b)*v,vz:Math.cos(b)*v,l:2.2,src:e})}SFX.bow();SFX.spear()}
function special(e){if(special6(e)||special5(e)||special4(e)||special3(e));else if(e.an==='xb'){quarrel(e);/* the best of them shoot twice */if(e.el)later(.36,()=>{if(!e.gone&&alive(e))quarrel(e)})}else if(e.an==='z1')toss(e);else if(e.an==='l1')castHook(e);else if(AT[e.an].tr[0]==='g'||'inq king queen'.includes(e.ty)&&e.an!=='howl')special2(e);else if(e.an==='e1')judge(e);else if(e.an==='bow')(e.el&&later(.34,()=>{if(!e.gone&&alive(e))shoot(e)})),wd?fan(e,3,.42,11):shoot(e);else if(e.an==='y1')frenzy(e);else if(e.an==='orb'||e.an==='y2')shoot(e,'orb');
 else if(e.an==='w7')fan(e,5+deep(e)*2,1.6,10,e.fa||0)
 else if(e.an==='q1'){for(let i=0;i<2+deep(e);i++)shoot(e,'orb',(i-(1+deep(e))/2)*.7)}
 else if(e.an==='q4')fan(e,14,TAU*13/14,7)
 else if(e.an==='q2'){rain(4+deep(e),1.6,.55,1.1);SFX.orb()}
 else if(e.an==='q3'){SFX.ward();for(let i=0;i<4;i++)queue.unshift('s')}
 else if(e.an==='r3'){SFX.roar();SFX.beast();shake=Math.max(shake,.9);rain(5,1.8,.55,1.2);e.rst=2.6}
 else if(e.an==='r4'){SFX.roar();SFX.slam();shake=Math.max(shake,.9);quake(e.x,e.z,3);waves_.push({x:e.x,z:e.z,r:1,v:6.5,R:13})}
 else{SFX.roar();SFX.beast();shake=Math.max(shake,.6);rings.push({x:e.x,y:2,z:e.z,t:0,big:1})}}
/* death by the arena */
function doom(e){const v=Math.hypot(e.kx,e.kz),R=Math.hypot(e.x,e.z),T=TY[e.ty];if(deep_&&!T.big&&deep_(e.x,e.z)){const g=slay(e,'none',e.kx/(v||1),e.kz/(v||1),v*.6);g.dead=1;envKill(e,'В бездну');return}if(v<3.6||T.big)return;
 const p=pitAt(e.x,e.z,.15);if(p){const g=slay(e,'none',e.kx/v,e.kz/v,v*.55);for(let i=0;i<RN;i++)g.on[i]&&ragPush(g,i,(p[0]-e.x)*-1*1.4,1.5,(p[1]-e.z)*1.4);envKill(e,'В лаву');return}
 if(!land&&R>25.6&&inGap(e.x,e.z)){const g=slay(e,'none',e.x/R,e.z/R,6);g.dead=1;envKill(e,'В бездну');return}
 
 for(const c of cols)if(Math.hypot(e.x-c[0],e.z-c[1])<c[2]+T.rad+.06&&v>5.4&&!(e.wl>0)){e.wl=.5;const x=(e.x-c[0]),z=(e.z-c[1]),l=Math.hypot(x,z)||1;SFX.thud(1);shake=Math.max(shake,.3);e.kx=x/l*2;e.kz=z/l*2;hitFoe(e,-x/l,-z/l,{how:'none',kb:1,hard:1,src:'boom'});return}}
function envKill(e,s){SFX.die(e,'all');kills++;tally();$('kl').textContent=kills;starve();P.wh=Math.min(WHEEL,P.wh+P.whk);if(e.boss){e.boss=0;bereaved(e)}}
/* the hour of horror: nobody fights the thing that crawls on hands. They freeze, drop what they were at, and run, looking back; some fall */
const aghast=e=>MAW&&!DU&&!e.boss&&P.wrath>.25&&P.st!=='die';
function bolt_(e,dt,d,ty){if(!e.pnc||e.pncM!==MAW){e.pncM=MAW;e.pnc=1;e.pnT=rnd(.60,.22)+Math.min(.5,d*.035);e.pnA=rnd(.5,-.5);e.pnV=rnd(1.12,.92);e.pnF=rnd(2.4,.7)}
 if((e.pnT-=dt)>0){/* he cannot believe it yet, and backs away */return[d<5?1.6:.4,ty+Math.PI,ty]}
 const big=TY[e.ty].big;e.pnF-=dt;if(!big&&e.pnF<=0){e.pnF=rnd(3.0,1.4);if(d<8&&Math.random()<.55){const a=e.yaw;stagger(e,rnd(.75,.45),Math.sin(a),Math.cos(a),3.2);trip(e,Math.sin(a),Math.cos(a),1);SFX.thud(.6);return[0,a,a]}}
 let a=ty+Math.PI+e.pnA*(d>4?1:.4);const r=rim(e.x,e.z);if(r<2.6){/* the wall: along it, to the side that is farther from the mouth */const h=hub(e),s=angd(h,ty)>0?-1:1;a=h+s*mix(1.15,1.5,cl(r/2.6,0,1))}
 e.lookY=Math.sin(time*2.3+e.slot*1.7)>.45?ty:null;const v=(big?3.4:Math.min(5.6,Math.max(4.9,e.spd*1.3)))*e.pnV*(d>12?.4:1);return[v,a,a]}
/* and running does not help: the thing draws everything in. He runs with all his strength, the stones slide back under his feet, and he comes nearer.
   The drag is hidden from his body, so the legs keep the pace of the run while the ground is taken from him */
const HOLE=10;
function drawIn(e,dt){const M=MAW,on=M&&!DU&&P.wrath>0&&P.st!=='die'&&e.st!=='rise'&&e.st!=='hless'&&!e.fly;let g=0;
 if(on){const X=e.x-P.x,Z=e.z-P.z,d=Math.hypot(X,Z)||.01,R=mawR(P),big=TY[e.ty].big;g=cl(1-(d-R)/(HOLE-R),0,1)*ssf(cl((M.t-.30)/.55,0,1));if(g>0&&d>R*.55){const x=X/d,z=Z/d,own=e.boss?0:Math.max(0,(e.mvx*x+e.mvz*z)),v=(e.boss?1.1*g:own*Math.min(1,g*5)+(big?.7+1.9*g*g:1.4+4.2*g*g)*Math.min(1,g*5))*dt,s=(big?.35:.9)*g*dt,ux=-x*v-z*s,uz=-z*v+x*s;
  e.x+=ux;e.z+=uz;e.px+=ux;e.pz+=uz;if(e.lx0!=null){e.lx0=e.x+9;e.stk=0}if(e.ft)for(const f of e.ft){f.x-=ux*.9;f.z+=uz*.9;if(f.fx!=null){f.fx-=ux*.9;f.fz+=uz*.9}}
  if(!e.boss&&g>.3&&e.st==='move'&&Math.random()<dt*7*g&&room(300))burst(2,e.x,.06,e.z,1.2,DST,.06,.4,2)}}
 e.hole=(e.hole||0)+((e.boss||e.st!=='move'?0:Math.min(1,g*1.5))-(e.hole||0))*Math.min(1,dt*7)}
function updE(e,dt){const T=TY[e.ty],R=T.big;drawIn(e,dt);e.fl=Math.max(0,e.fl-dt*7);e.wl=(e.wl||0)-dt;e.x+=(e.kx+e.mvx)*dt;e.z+=(e.kz+e.mvz)*dt;const fr=Math.exp(-dt*(e.st==='stag'?4.6:7));e.kx*=fr;e.kz*=fr;let mv=0,a=0;
 const d=dst(e,P)||.01,ty=toYaw(e,P);e.lookY=e.st==='stag'&&!e.wary||e.st==='kneel'||e.st==='hless'?null:ty;
 if(aghast(e)){if((e.st==='atk'&&!(R&&e.dn)||e.st==='run'||e.st==='rush')&&!e.fly)calm(e,rnd(1.8,.8))}else if(e.pnc){e.pnc=0;e.cd=Math.max(e.cd,rnd(1.9,.7))}
 switch(e.st){
 case'rise':{const t0=e.rt;e.rt+=dt;if(e.lpt){/* over the wall or through the hole in it */const L=e.lpt,k=cl(e.rt/L[5],0,1);e.mvx=e.mvz=0;e.yaw=Math.atan2(L[2]-L[0],L[3]-L[1]);e.dis=e.rt<0?1:0;e.x=mix(L[0],L[2],k);e.z=mix(L[1],L[3],k);if(L[6]){/* up the rope hand over hand, over the lip on his belly, then up on his feet */const u=ss(.60,.98,k),g=Math.min(1,k/.60),b=g*4,q=(Math.floor(b)+ss(.25,.9,b%1))/4;e.x=mix(L[0],L[2],u);e.z=mix(L[1],L[3],u);e.clm=1-ss(.72,1,k);e.clh=Math.sin(b*Math.PI);e.hy=mix(L[6],-1.02,q)*(1-ss(.60,.80,k))}else e.hy=L[4]>4?L[4]*(1-k*k):L[4]*Math.sin(k*Math.PI);e.hy=L[6]?e.hy:L[4]>4?L[4]*(1-k*k):L[4]*Math.sin(k*Math.PI);e.fly=1;if(k>=1){e.lpt=null;e.hy=0;e.fly=0;SFX.thud(1);burst(10,e.x,.1,e.z,2.2,DST,.07,.5,5);calm(e,rnd(.8,.2))}return}if(t0<0&&e.rt>=0)R?SFX.beast():SFX.rise();if(e.rt>0){e.dis=cl(1-e.rt/.35,0,1);if((!ct||ELVES.includes(e.ty))&&Math.random()<.5)burst(1,e.x+rnd(.4,-.4),rnd(1.7,.1),e.z+rnd(.4,-.4),.5,TEAL,.04,.7,-1.2);mv=e.spd;a=hub(e);e.yaw=a;if(e.rt>.55){e.dis=0;if(e.boss)begin(e,'howl');else calm(e,rnd(.7,.1))}}break}
 case'hless':{e.ht+=dt;jet(e,21,Math.max(0,1.15-e.ht*.7),e.ht,dt);e.yaw+=dt*.5;if(e.ht>.30&&!e.w1){e.w1=1;tearLoose(e)}if(e.ht>rnd(.9,.6)){e.gone=1;const g=mkRag(e,Math.sin(e.yaw)*.8*e.side,-.2,Math.cos(e.yaw)*.8*e.side,{drip:2.2});g.cut.neck=1;g.hid[3]=1;g.hid[21]=0;for(const i of[9,10])g.on[i]=0;g.c=g.c.filter(c=>g.on[c[0]]&&g.on[c[1]]);g.dead=1}return}
 case'stag':if((e.ht-=dt)<=0)calm(e,rnd(.6,.2));else if(e.wary)waryStep(e,dt,ty);break;
 case'kneel':e.ht-=dt;if(Math.random()<dt*14&&room())parts.push({x:e.x+rnd(.2,-.2),y:1.5,z:e.z+rnd(.2,-.2),vx:rnd(.6,-.6),vz:rnd(.6,-.6),vy:rnd(1,.2),c:BLD[0],s:.06,l:2,g:11,b:1});if(e.ht<.55&&e.stillN===2){e.stillN=9;e.still=wary(e.ty,2)}if(e.ht<=0){/* he gets up, but what was taken stays taken: two more blows bring him down again */e.pt=e.pm-2;calm(e,.2)}break;
 case'atk':script(e,dt,d,ty);if(e.gone)return;break;
 case'run':{e.ht+=dt;const v=RUNV;/* horns down: what stands in the way stops him */if(e.ty==='n'&&e.ht>.2&&cols.some(c=>Math.hypot(e.x-c[0],e.z-c[1])<c[2]+T.rad+.10)){SFX.thud(1);shake=Math.max(shake,.25);burst(10,e.x,1.3,e.z,2.4,DST,.07,.5,6);calm(e,rnd(3,2));stagger(e,1.7,-Math.sin(e.yaw),-Math.cos(e.yaw),2.5);break}if(!e.ps1)e.yaw+=cl(angd(e.yaw,ty),-dt*(e.cued?.7:2.2),dt*(e.cued?.7:2.2));e.mvx=Math.sin(e.yaw)*v;e.mvz=Math.cos(e.yaw)*v;const left=(d-1.8)/v;if(!e.cued&&left<=.60&&!e.ps1){e.cued=1;const h=bpt(e.M,18,0,.5,0);glint(-h[0],h[1],h[2],0,1);}if(!e.ps1&&d<1.8){e.ps1=1;SFX.swing(0);strike(e);if(e.st!=='run')return}else if(!e.ps1&&d<4&&Math.abs(angd(e.yaw,ty))>1.3)e.ps1=1;if(Math.random()<.4)burst(1,e.x,.08,e.z,1,DST,.05,.4,2);if(e.ht>1.9||e.ps1&&d>5||rim(e.x,e.z)<1){e.mvx*=.4;e.mvz*=.4;/* the leap that found nobody costs him his balance */if(e.ps1&&e.ty==='s'){calm(e,rnd(4.5,3.2));stagger(e,1.0,0,0,0);trip(e,Math.sin(e.yaw),Math.cos(e.yaw),1)}else calm(e,rnd(4.2,3.0))}break}
 case'rush':{e.ht+=dt;/* the bull: first he backs away on his feet, then he stands and tears the floor with his foot */if(e.ty==='giant'){if(e.ht<-.35)e.act=null;else if(e.ht<.75&&e.act!=='gpaw')act(e,'gpaw');else if(e.act)e.at+=dt}if(e.ht<.75){e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*6);/* he backs off to have room */if(e.ty==='giant'&&e.ht<-.35){e.mvx=-Math.sin(e.yaw)*8.5;e.mvz=-Math.cos(e.yaw)*8.5;if(Math.random()<dt*30)burst(3,e.x,.1,e.z,2,DST,.10,.5,3)}else if(e.ty==='giant'){e.mvx*=.8;e.mvz*=.8}if(e.ht>.1&&!e.g1){e.g1=1;const h=bpos(e.M,3);glint(-h[0],h[1],h[2],1);SFX.beast()}}else{const G_=e.ty==='giant',da=Math.abs(angd(e.yaw,ty));
   /* he runs after his prey itself. Only over the last three steps he can turn no more; if he flew past, he skids round and comes again, three times at the most */if(G_){/* a hill of flesh does not stop where it wants: once he has aimed he flies on straight, past his prey and into whatever stands behind */if(d<4.3&&da<1.25&&!(e.lk>0)&&!e.pas)e.lk=.62;if(e.lk>0)e.lk-=dt;const past=da>1.25&&!(e.lk>0);if(past&&!e.pas&&d<7){e.pas=1;e.ps=(e.ps||0)+1;e.rh=0;SFX.beast();burst(14,e.x,.1,e.z,3,DST,.14,.8,5)}if(!past)e.pas=0;e.vr=(e.vr||7)+((da>.7&&!(e.lk>0)?6.5:13.8+deep(e))-(e.vr||7))*(1-Math.exp(-dt*(da>.7&&!(e.lk>0)?5:2.6)));if(da>.7&&Math.random()<dt*30)burst(3,e.x,.1,e.z,2,DST,.12,.6,4)}
   const v=G_?e.vr:12;if(e.ty==='giant'&&e.act)e.act=null;e.mvx=Math.sin(e.yaw)*v;e.mvz=Math.cos(e.yaw)*v;e.yaw+=G_?(e.lk>0||d<4.3&&da<1.25?0:cl(angd(e.yaw,ty),-dt*(da>.7?3.0:2.3),dt*(da>.7?3.0:2.3))):cl(angd(e.yaw,ty),-dt*.7,dt*.7);if(e.ty==='giant')bossT=Math.max(bossT,time+.4);if(!e.rh&&d<T.rad+.95){e.rh=1;/* he runs until he meets something: stone, the edge, or the lord himself */if(strike(e,{unp:1})===1&&e.ty==='giant'){e.g1=e.rh=e.runs=0;e.mvx*=.25;e.mvz*=.25;e.act=null;SFX.slam();shake=1;calm(e,.45);break}}for(const q of foes())if(q!==e&&!TY[q.ty].big&&dst(q,e)<1.4)hitFoe(q,Math.sin(e.yaw),Math.cos(e.yaw),{src:'boom',hard:1,kb:8});
    const h=collide(e,T.rad)||wd&&e.ty==='t'&&THINGS.trees.some(q=>!q.st&&Math.hypot(q.x-e.x,q.z-e.z)<1.75&&Math.abs(angd(e.yaw,toYaw(e,q)))<1.2);/* only a real run breaks him on the stone; while he gathers speed he slides past it */if(h&&e.ty==='giant'){if(e.ht>1.2&&e.vr>9){crashed(e);return}e.vr=Math.max(5,e.vr-dt*8)}else if(h){e.mvx=e.mvz=0;SFX.slam();shake=.9;quake(e.x,e.z,2);burst(40,e.x,1.4,e.z,5,DST,.12,.9,8);e.g1=e.rh=0;if(wd)bump(e.x+Math.sin(e.yaw)*.5,e.z+Math.cos(e.yaw)*.5,1.5,e.yaw);e.pt+=e.ty==='t'?9:6;if(e.pt>=e.pm)kneel(e);else{e.st='stag';e.act=null;e.still=stunP(e);e.stillN=3;e.ht=1.8}return}if(e.ty==='giant'&&rim(e.x,e.z)<T.rad+.2&&e.ht>1.45&&e.vr>10){crashed(e,1);return}if(e.ht>(e.ty==='giant'?5.6:1.75)||e.ty==='giant'&&(e.ps||0)>=3||e.ty!=='giant'&&rim(e.x,e.z)<T.rad+.2){e.g1=e.rh=0;e.mvx*=.3;e.mvz*=.3;if(e.ty==='giant'?--e.runs>0:deep(e)>1&&(e.rn=(e.rn||0)+1)%2){e.ht=e.ty==='giant'?-.05:.1;e.g1=0;if(e.ty==='giant')act(e,'gpaw')}else{e.st='stag';e.act=null;e.still=stunP(e);e.stillN=3;e.ht=e.ty==='giant'?1.9:1.2;e.kx=e.kz=0}}}break}
 case'roll':break;
 default:{if(e.cu){acolyte(e,dt,ty);if(e.gone)return;break}e.cd-=dt;let face=ty;const ok=e.cd<=0&&P.st!=='die'&&P.st!=='exec'&&seen(e)&&(!e.boss||bossFree());
  let sl_=0;const wy=aghast(e)?bolt_(e,dt,d,ty):LV()&&P.st!=='die'&&(sl_=(RL()?soul:soulL)(e,dt,d,ty,ok))?sl_:e.dm&&P.st!=='die'?drilled(e,dt,d,ty):WAYS[e.ty]&&P.st!=='die'&&P.st!=='exec'?WAYS[e.ty](e,dt,d,ty,ok):0;if(e.st!=='move')break;if(wy){mv=wy[0];a=wy[1];face=wy[2]}else if(P.st==='die')mv=0;
  else if('ampqyxz'.includes(e.ty)){if(e.ty==='q'){e.tp-=dt;if(e.tp<=0&&(d<3.6||e.pt>e.lp)){e.lp=e.pt;e.tp=rnd(4.2,3.2)-deep(e)*.3;burst(40,e.x,1.3,e.z,3,ORB,.07,.7,0);SFX.orb();for(let i=0;i<20;i++){const b=rnd(TAU),q={x:P.x+Math.sin(b)*7,z:P.z+Math.cos(b)*7};if(rim(q.x,q.z)>3.4&&!pitAt(q.x,q.z,.8)&&!cols.some(c=>Math.hypot(c[0]-q.x,c[1]-q.z)<c[2]+1)){e.x=e.px=q.x;e.z=e.pz=q.z;e.cl&&e.cl.forEach(c=>c.on=0);break}}burst(40,e.x,1.3,e.z,3,ORB,.07,.7,0);e.cd=Math.min(e.cd,.35);break}if(e.lp===undefined)e.lp=0}const lo='axz'.includes(e.ty)?6:e.ty==='q'?5:7,hi=11;if(ct&&d<16&&!e.boss&&'axmp'.includes(e.ty)&&blind(e)){/* no line of sight: he walks until he has one */mv=e.spd;a=ty}else if(ok&&d<16&&(d>3||e.boss||e.cd<-2)&&(e.boss||time-lastA>Math.max(.3,1.4-wv_()*.09))){lastA=time;begin(e,PICK[e.ty](e,d));break}
   if(mv);else if((e.fle=d<lo-1.3?1:d>lo+1.2?0:e.fle)){/* he runs, and once he runs he does not turn round at every step */mv=e.spd;a=ty+Math.PI+e.side*.6;if(rim(e.x,e.z)<2)a=hub(e)+e.side*.9;face=a}else if(d<lo){/* a little too near: he goes backwards and keeps his eyes on the god */mv=e.spd*.6;a=ty+Math.PI+e.side*.35;if(rim(e.x,e.z)<1.4)a=ty+e.side*1.5}else if(d>hi)mv=e.spd,a=ty;else{mv=1.5;a=ty+e.side*1.5}if(!e.fle&&Math.random()<dt*.35)e.side*=-1}
  else{
   if(ok&&(e.ty==='r'&&d>5.5&&Math.random()<dt||e.ty==='t'&&d>4.6&&Math.random()<dt*2.2&&!E.some(q=>q.st==='rush'))&&d<14){bossT=time+1.6;e.st='rush';e.ht=0;e.act=null;e.g1=e.rh=0;break}
   if(ok&&(e.ty==='s'||e.ty==='b'&&wave>5&&Math.random()<dt||e.ty==='n'&&Math.random()<dt*.9)&&d>5&&d<12&&!E.some(q=>q.st==='run')){const w=turnFor((d-1.6)/RUNV);if(w){e.st='run';e.ht=0;e.act=null;e.ps1=e.cued=0;e.yaw=ty;SFX.effort();break}}
   if(ok&&ct&&wave>2&&!e.boss&&!T.big&&P.st==='atk'&&d<5&&Math.abs(angd(P.yaw,Math.atan2(e.x-P.x,e.z-P.z)))<.8&&Math.random()<.8)/* nobody walks into a swinging blade: those before it wait, those at its side strike */e.cd=.22;
   else if(ok){const n=PICK[e.ty](e,d),A=AT[n];if(d<=A.rng){const w=e.boss?A.w*pace():turnFor(A.w*('sf'.includes(e.ty)?1:pace()));/* the quick ones never grow quicker */if(e.boss)lastT=Math.max(lastT,time+w);if(w){begin(e,n,w);break}}}
   // the crowd presses in; those whose turn has not come prowl just out of the blade's reach
   if(e.fan>0&&d>6.5&&P.st!=='die'){/* out of the door each runs to a side of his own, so that the god is ringed and not met by a heap */e.fan-=dt;const b=Math.atan2(e.x-P.x,e.z-P.z)+e.fb,x=P.x+Math.sin(b)*5.5,z=P.z+Math.cos(b)*5.5;mv=e.spd*(d>12?1.6:1.3);a=Math.atan2(x-e.x,z-e.z);if(rim(e.x,e.z)<1.5)a=hub(e)}else{
   const want=e.rg0+1.1;if(d>want+.35){mv=e.spd*(d>7?1.3:d>5?1:.7);a=ty+(d<5?e.side*.35:0)}else if(d<want-.6){mv=e.spd*.6;a=ty+Math.PI-e.side*.6}else{mv=1.6;a=ty+e.side*1.45}if(Math.random()<dt*.4)e.side*=-1}}
  if(e.st!=='move')break;
  // nobody waits behind a column: whoever is stopped goes around
  if(mv>1){const v=Math.hypot(e.x-(e.lx0??e.x),e.z-(e.lz0??e.z))/Math.max(dt,.001);e.stk=v<mv*.35?(e.stk||0)+dt:Math.max(0,(e.stk||0)-dt*2);if(e.stk>.45){e.stk=0;e.slp=1.1;e.side*=-1}}e.lx0=e.x;e.lz0=e.z;if(ct)a=detour(e,a);if(e.slp>0){e.slp-=dt;a+=e.side*1.45;mv=Math.max(mv,e.spd*.8)}
  const run=mv>e.spd*.85&&Math.abs(angd(a,ty))<.6;let fd=run?a:face;/* he who has turned stays turned for a while: many thoughts at once must not spin him like a top */if('axmpqyz'.includes(e.ty)){if(e.fd!=null&&Math.abs(angd(e.fd,fd))>1.2){if(time<(e.fdT||0))fd=e.fd;else{e.fdT=time+.95;e.fd=fd}}else e.fd=fd}e.yaw+=angd(e.yaw,fd)*Math.min(1,dt*(R?5:8))}}
 if(e.st==='move'&&!R&&!e.boss&&!e.cu&&!aghast(e)&&P.st!=='die'){{const q=army_(e,dt,mv,a,ty,d);if(q){mv=q[0];a=q[1];if(q.length>2&&mv>.1)e.yaw+=angd(e.yaw,q[2])*Math.min(1,dt*6)}}const w=afoot(e,dt,mv*(e.tmp||(e.tmp=rnd(1.12,.88))),a,ty,d);mv=w[0];a=w[1];if(e.frm)e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*9)}else if(e.st==='move'&&R&&e.ldr&&!e.boss&&P.st!=='die'){const q=army_(e,dt,mv,a,ty,d);if(q){mv=q[0];a=q[1]}}else if(e.st==='stag'){if(e.kx*e.kx+e.kz*e.kz>5&&!R)shoved(e)}if(e.st==='move')e.dm_=0;
 if(e.mad>0)mv*=1.35;
 if(e.st!=='rush'&&e.st!=='run'&&e.st!=='roll'){const k=1-Math.exp(-dt*8),go=e.st==='move'||e.st==='rise';e.mvx+=((go?Math.sin(a)*mv:0)-e.mvx)*k;e.mvz+=((go?Math.cos(a)*mv:0)-e.mvz)*k}
 if(e.gone)return;for(const q of E)if(q!==e&&!q.gone&&e.st!=='run'){const x=e.x-q.x,z=e.z-q.z,l=Math.hypot(x,z),m=T.rad+TY[q.ty].rad+.34;if(l<m&&l>0){const w=TY[q.ty].rad>T.rad?.7:.3;e.x+=x/l*(m-l)*w;e.z+=z/l*(m-l)*w}}
 const m=T.rad+.66;if(d<m&&!(e.st==='rush'&&e.ty==='giant')&&P.st!=='die'&&P.st!=='dash'&&!e.fly){e.x-=(P.x-e.x)/d*(m-d);e.z-=(P.z-e.z)/d*(m-d)}
 doom(e);if(!e.gone&&e.st!=='hless')collide(e,T.rad,Math.hypot(e.kx,e.kz)>(ct?1.2:4)&&!R&&e.st==='stag')}
/* fingers forget the weapon */
function tearLoose(e){const h=e.hid.slice();if(BD[e.ty].lod[0].has.has(18)&&!e.hid[18])mkRag(e,rnd(1,-1),.5,rnd(1,-1),{only:[7],noCloth:1});e.hid.set(h);e.hid[18]=1}

/* ---------- one step of the world ---------- */
let perkT=0,heartT=0,hsC=0;
/* what he can only slip away from */
function threat(){for(const t of tele)if(t.T-t.t<.5&&t.T-t.t>-.02&&Math.hypot(t.x-P.x,t.z-P.z)<t.r+.3)return t;for(const e of E)if(e.st==='rush'&&e.ht>.7&&dst(e,P)<6)return e;return null}
/* the first time something new can be done, its button is shown; the fight never waits */
const LESSON={hit:['Руби','atk','atk'],sac:['Ты голоден: притяни врага','ans','sac'],eat:['Отбеги и съешь: вернётся жизнь','ans','sac'],dash:['Золотой круг: уйди','dsh','dash'],exec:['На коленях: добей','atk','atk'],wheel:['Окружили: круговой','par','spin'],fury:['Гнев: жми удар','atk','atk']},MAC=matchMedia('(hover:hover) and (pointer:fine)').matches;
let known={},lesson='',lesT=0,thr=null;try{known=JSON.parse(localStorage.getItem('godKnows4')||'{}')}catch(e){}
function coached(k){if(DU)return;if(lesson!==k&&!(k==='hit'&&lesson==='exec'))return;known[lesson]=(known[lesson]||0)+1;try{localStorage.setItem('godKnows4',JSON.stringify(known))}catch(e){}endLesson()}
function endLesson(){lesson='';lesT=0;$('tip').className='';for(const i of['atk','dsh','par','ans'])$(i).classList.remove('now')}
function teach(k){const L=LESSON[k];lesson=k;lesT=1.8;$('tip').textContent=L[0]+(MAC?': '+label(binds[L[2]]):'');$('tip').className='on';$('msg').className='';$(L[1]).classList.add('now')}
function coach(raw){thr=P.st==='die'||P.inv>0?null:threat();/* the teaching is laid aside until a new one is written */if(!window.COACH||story||DU)return;
 const un=k=>(known[k]||0)<2;if(lesson&&lesson!=='dash'&&thr&&un('dash'))endLesson();if(lesson){if((lesT-=raw)<=0||!E.length)endLesson();else return}const n=foes(),near=r=>n.filter(e=>dst(e,P)<r).length;
 if(un('fury')&&P.wrath>0)teach('fury');else if(P.wrath>0)return;else if(un('dash')&&thr)teach('dash');else if(un('exec')&&n.some(e=>e.st==='kneel'&&dst(e,P)<4))teach('exec');else if(un('wheel')&&P.wh>=WHEEL&&near(3.3)>3)teach('wheel');else if(un('sac')&&(known.hit||0)>0&&P.hg>=P.hgn&&!P.vic&&near(9)>0)teach('sac');else if(un('eat')&&P.vic&&P.hg>=P.hgn&&P.st==='carry')teach('eat');else if(un('hit')&&near(3.4))teach('hit')}
/* the eye has weight. It never starts or stops at once: the finger gives it a push that is spent over a few frames,
   and by itself it turns slowly, only when the fight has been out of the picture for a while or on a long walk */
function steer(raw){cam.free=Math.max(0,cam.free-raw);let w=0;if(!MAC&&mode==='play'){const vis=foes().some(seen);cam.lost=vis?0:(cam.lost||0)+raw;if(!cam.free){const d=nearest(30),di=dirIn();if(!vis&&d&&cam.lost>.7)w=cl(angd(cam.yaw,toYaw(P,d))*1.8,-1.5,1.5);else if(DU&&DU.B&&DU.B.st!=='die'&&P.st!=='die'){/* the brother is never lost from sight */const a=angd(cam.yaw,toYaw(P,DU.B));if(Math.abs(a)>.30)w=cl((a-Math.sign(a)*.30)*1.7,-1.7,1.7)}else if(di!=null&&P.st==='move'){const a=angd(cam.yaw,di);if(Math.abs(a)<2.2)w=cl(a*.26,-.42,.42)}}}
 cam.w+=(w-cam.w)*(1-Math.exp(-raw*(cam.free?14:3.5)));cam.yaw+=cam.w*raw;const t=cam.push*(1-Math.exp(-raw*38));cam.push-=t;cam.yaw+=t}
/* pushes of blows are felt, not seen as a jump; near the edge the eye comes closer smoothly */
function settle(raw){if(story&&story.cut){cam.sx=cam.kx;cam.sy=cam.ky;cam.sz=cam.kz;return}const q=1-Math.exp(-raw*16);for(const k of['x','y','z'])cam['s'+k]+=(cl(cam['k'+k],-.16,.16)*(PHONE?.55:1)-cam['s'+k])*q}
/* it follows even while a blow bites and time stands still: steel may stop, the eye never does */
function follow(raw){const o=P.rag||P,s=1-Math.exp(-raw*9),q=1-Math.exp(-raw*3.2);cam.ax+=((P.mvx||0)*.10-cam.ax)*q;cam.az+=((P.mvz||0)*.10-cam.az)*q;cam.x+=(o.x+cam.ax-cam.x)*s;cam.z+=(o.z+cam.az-cam.z)*s;settle(raw)}
function update(dt){const raw=dt;if(mode==='play'){camera();coach(raw)}if(slow>0){const k=1-.74*Math.min(1,slow/.22);slow-=dt;dt*=k}time+=dt;airs(dt);mood(raw);murmur(raw);for(const g of ghosts)g.dis+=dt*2.2;ghosts=ghosts.filter(g=>g.dis<1);if(lensT>0){lensT-=dt*.55;if(lensT<=0)lx2.clearRect(0,0,lens.width,lens.height)}
 if(msgT>0&&(msgT-=raw)<=0)$('msg').className='';flash=Math.max(0,flash-raw*3);shake=Math.max(0,shake-raw*2.6);punch*=Math.exp(-raw*7);cam.zk+=(cam.zt-cam.zk)*(1-Math.exp(-raw*(cam.zt<1?6:3.4)));for(const k of['kx','ky','kz'])cam[k]*=Math.exp(-raw*9);
 if(mode==='perk'||mode==='won'){cam.yaw+=dt*.12;animate(P,dt);cloth(P,dt,0,0);updParts(dt);updRags(dt);return}
 const K=inp.keys;if(!inp.touch){inp.x=held('right')-held('left');inp.y=held('up')-held('down')}if(K.KeyZ&&!deed('KeyZ'))cam.yaw+=raw*2;if(K.KeyX&&!deed('KeyX'))cam.yaw-=raw*2;
 for(const g of glints)g.t+=dt*3.2;while(glints.length&&glints[0].t>1)glints.shift();for(const g of rings)g.t+=dt*3.6;while(rings.length&&rings[0].t>1)rings.shift();for(const t of trail)t.t+=raw;if(DU&&DU.B&&DU.B.tr_){for(const t of DU.B.tr_)t.t+=raw;while(DU.B.tr_.length&&DU.B.tr_[0].t>.13)DU.B.tr_.shift()}while(trail.length&&trail[0].t>.13)trail.shift();
 /* a blow bites for an instant; many blows at once never add up to a stutter */
 /* the world never stands still: a heavy blow only thickens time for a moment, and in a crowd not even that */FRAME_++;if(hsF>0){hsF-=raw;dt*=.04;hitstop=0}else if(hsC>0){hsC-=raw;hitstop=0}else if(hitstop>0){if(!boss&&P.st!=='exec'&&foes().length>2)hitstop=0;else{dt*=1-.55*Math.min(1,hitstop/.035);hitstop=Math.min(hitstop,.05)-raw}if(hitstop<=0)hsC=.12}
 if(mode==='menu'){cam.yaw=2.80+.42*Math.sin(time*.22);if(P.dis<0)P.dis=Math.min(0,P.dis+dt*1.9);animate(P,dt)}
 else{if(mode==='play'){tot+=dt;/* for the lord of blood the world is deaf only for a moment; then his heart alone tells how near the way back is */const eg=edgeOn();low+=((eg?.62:P.hp<=1?.75:0)-low)*Math.min(1,raw*(eg?2.6:4));if(low>.1&&(heartT-=raw)<0){heartT=eg?mix(.60,.22,Math.min(1,(P.egP||0)/(P.egN||20))):foes().length>3?.66:.82;SFX.heart()}}
  
  if(DU){if(DU.auto)duBrain(dt);godStep(dt);asGod(DU.B,()=>{if(mode==='play')duBrain(dt);godStep(dt);thrown(dt)})}else if(P.st!=='die'){updP(dt);if(P.st!=='die'){animate(P,dt);if(P.cut)cutting();else if(P.st==='atk')P.tp=null}}
  for(const e of E.slice()){if(e.gone)continue;if(DU)asGod(duPrey(e),()=>updE(e,dt));else updE(e,dt);if(e.gone)continue;e.wet.forEach((v,i)=>{e.wet[i]=Math.max(e.so*.55,v)});if(e.st==='rise'&&e.rt<0)continue;const o=e.act?null:e.still;if(e.st!=='stag'&&e.st!=='roll'&&e.st!=='kneel'&&e.st!=='hless'&&!e.cu&&!e.br)e.still=null;if((e.st==='stag'&&!e.wary||e.st==='kneel')&&o){const s=Math.sin(time*2.6+e.slot);e.im[3]+=s*dt*3;e.im[1]+=Math.cos(time*1.9+e.slot)*dt*2}/* those who are far move their limbs every second frame */if(P.st==='die'&&e.st==='move'&&!e.act&&!DU)godDead(e);else if(e.nrv)soulPose(e);if((load>0&&(e.x-cam.x)**2+(e.z-cam.z)**2>110||/* nor does anyone count the steps of him who is out of sight */e.ld===1&&!e.act&&!e.still&&e.st==='move')&&(e.odd=!e.odd)){e.owe=(e.owe||0)+dt;continue}animate(e,dt+(e.owe||0));e.owe=0;if(e.tbT>0)somersault(e)}
  updShots(dt);updSpears(dt);thrown(dt);updPerils(dt);woodTick(dt);cityTick(dt);snowTick(dt);nuisTick(dt);mastersTick(dt);giftTick(dt);campTick(dt);crowdTick(dt);for(const c of cuts)c.t+=raw;while(cuts.length&&cuts[0].t>.15)cuts.shift();updRags(dt);updPools(dt);sk.t=Math.min(1,sk.t+dt/.9);for(const t of tele)t.t+=dt;tele=tele.filter(t=>!t.dead&&t.t<t.T+.2&&!(t.e&&(t.e.gone||t.e.st!=='atk')));E=E.filter(e=>!e.gone);
  for(const b of burn){b.t+=dt;if(b.t<0)continue;if(Math.random()<dt*(b.w?15:26)&&room(200))parts.push({x:b.x+rnd(.25,-.25),y:.1,z:b.z+rnd(.25,-.25),vx:0,vz:0,vy:rnd(2.4,1),c:(b.w?WSP:SPK)[Math.random()*3|0],s:b.w?.10:.07,l:.5,g:-1});if((b.n-=dt)<=0){b.n=.3;for(const e of foes())if(Math.hypot(e.x-b.x,e.z-b.z)<.8+TY[e.ty].rad)hitFoe(e,0,1,{quiet:1,how:'none',hard:1,kb:1,src:'boom'})}}burn=burn.filter(b=>b.t<(b.T||1.7));
  if(DU){if(mode==='play')duelTick(dt)}else if(mode==='play'&&story)tale(dt);else if(mode==='play'){if(queue.length)pump();else if(!E.length){nextWave-=dt;if(nextWave<=0&&P.st!=='exec'&&SB)sbFlow();else if(nextWave<=0&&P.st!=='exec'){if(wave>best){best=wave;try{localStorage.setItem(bestKey(),best)}catch(x){}}if(wave===GOAL&&!P.won)victory();else if(giftWave()&&perkAt!==wave){perkAt=wave;perkMenu()}else{spawnWave();nextWave=.6}}}}
  steer(raw)}
 // cloth of those who are close; the rest every second frame
 cloths(dt);updParts(dt);follow(raw);if(story)lens_(raw)}
/* far cloaks move every second frame, in turns */
let fN2=0,hN=0;const half=(o,dt,x,z)=>{hN++;const d=(o.x-cam.x)**2+(o.z-cam.z)**2;/* near him every step; farther off every second; the farthest, those in the thick of the press and the dead who hardly move, every third */if(d<16&&!MAW&&!(o.rag&&(o.still||0)>4)){cloth(o,dt,x,z);return}const n=o.sunk||d>72&&!o.rag||MAW&&E.length>14||(o.still||0)>4?3:2;o.cdt=Math.min(.055,(o.cdt||0)+dt);if((hN+fN2)%n===0||!o.cl.some(c=>c.on)){clothSlow(o,o.cdt,x,z);o.cdt=0}else carry_(o)};function cloths(dt){fN2++;hN=0;const wx=Math.sin(time*.4)*.6,wz=.4;if(!P.gone)cloth(P,dt,wx,wz);if(DU&&!DU.B.gone)cloth(DU.B,dt,wx,wz);for(const e of risen)if(e.cl&&e.cl.length)half(e,dt,wx,wz);for(const e of E)if(e.cl&&e.cl.length&&(e.st!=='rise'||e.rt>=0)&&e.ld!==1)half(e,dt,wx,wz);else if(e.cl)e.cl.forEach(c=>c.on=0);for(const g of rags)if(g.cl&&(!g.rest||g.pin&&g.age<8)&&(g.ld!==1||((hN++ +fN2)&3)===0))half(g,dt,wx,wz)}
