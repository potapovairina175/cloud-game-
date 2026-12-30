/* ---------- wits ----------
   Everybody thinks as his trade bids him. The shot leads, the murderer waits until he is not looked at, the knight waits out the blade and steps in after it.
   Nothing here is quicker than an eye: every blow still has its raised arm and its sign. */
/* he is busy with somebody else */
const busy_=()=>P.st==='eat'||P.st==='exec'||P.st==='cast'||P.st==='yank'||P.st==='carry'||P.st==='hurt'||P.st==='skewer';
/* where he stands, counted from the face of the god: 0 before him, PI behind */
const sideOf=e=>angd(P.yaw,Math.atan2(e.x-P.x,e.z-P.z));
const swings=e=>(P.st==='atk'||P.st==='spin')&&(P.st==='spin'||Math.abs(sideOf(e))<1.05);
/* a shot is laid where he will be. The first waves shoot at the man, the later ones before him */
function aimShot(e){if(EZ())return toYaw(e,P);const left=Math.max(0,e.w-e.wt),k=clever()&&e.wis?TAC.run>.45?.92:.22:cl(.25+wave*.035,.25,.75),[x,z]=ahead((left+dst(e,P)/(e.an==='xb'?21:13))*k);/* on the hard way two do not shoot at one spot: while the first arrow flies, the second is laid where he would step aside */if(clever()&&e.wis){if(e.crsT!==e.seq){e.crsT=e.seq;e.crs=shots.some(w=>!w.own&&w.src!==e)&&time-TAC.dsh<3&&Math.random()<.5?(Math.random()<.5?-1:1):0}if(e.crs){const a=toYaw(e,P),q=(P.mvx||0)*Math.cos(a)-(P.mvz||0)*Math.sin(a),s=Math.abs(q)>1?Math.sign(q):e.crs;return Math.atan2(P.x+Math.cos(a)*s*1.5-e.x,P.z-Math.sin(a)*s*1.5-e.z)}}return Math.atan2(x-e.x,z-e.z)}
/* ---------- those who shoot ----------
   After every shot he takes another place: apart from the other shooters, in front of the eye, behind somebody's back if there is one */
const ARCH_='axm';
function perch(e){const a0=Math.atan2(e.x-P.x,e.z-P.z),R=e.ty==='x'?9.6:e.ty==='m'?8.8:8.2,O=E.filter(q=>q!==e&&!q.gone&&ARCH_.includes(q.ty)).map(q=>q.sp_??Math.atan2(q.x-P.x,q.z-P.z));let b=a0,m=-9;
 for(let i=-3;i<=3;i++){const a=a0+i*.46,x=P.x+Math.sin(a)*R,z=P.z+Math.cos(a)*R;let s=.9;for(const q of O)s=Math.min(s,Math.abs(angd(a,q)));s-=Math.abs(i)*.07;s+=Math.abs(angd(cam.yaw,a))<.95?.5:-.4;if(rim(x,z)<2)s-=5;s+=rnd(.15);if(s>m){m=s;b=a}}e.sp_=b;e.spR=R;e.spT=time+rnd(5,3)}
const marksman=(e,dt,d,ty,ok)=>{if(EZ())return slip_(e,d,ty);if(ct&&d<16&&blind(e))return 0;const h=slip_(e,d,ty);if(h){e.spT=0;return h}
 if(e.cd>(e.cdp||0)+.6)e.spT=0;e.cdp=e.cd;if(ok&&d>3&&d<16)return 0;if(d<5)return 0;
 if(wave>3){const b=hideBack(e,d,ty);if(b&&b[0]>.2&&e.cd>.4)return b}
 if(!(e.spT>time))perch(e);const x=P.x+Math.sin(e.sp_)*e.spR,z=P.z+Math.cos(e.sp_)*e.spR,q=Math.hypot(x-e.x,z-e.z);return q>1.1?[Math.min(e.spd*1.15,q*2.5),Math.atan2(x-e.x,z-e.z),ty]:[.9,ty+e.side*1.5,ty]};
WAYS.a=WAYS.x=WAYS.m=marksman;
/* ---------- the murderer ----------
   Under the eyes of the god he keeps behind other men's backs. When the god is busy, or has turned away, he comes; when it is done, he is gone again */
{const s0=WAYS.s;WAYS.s=(e,dt,d,ty,ok)=>{if(EZ())return s0?s0(e,dt,d,ty,ok):0;const b=sideOf(e),B=Math.abs(b),free=busy_()||P.st==='atk'&&B>.9||B>1.9;
  if(e.shy===undefined)e.shy=time;
  if(e.cd>1.3&&d<4&&time>(e.hop_||0)){e.hop_=time+3;e.shy=time;const a=ty+Math.PI+e.side*.7,s=Math.sin(a),c=Math.cos(a);if(rim(e.x+s*3.4,e.z+c*3.4)>1){e.kx=s*18;e.kz=c*18;SFX.swing(0);return[0,ty,ty]}}
  if(ok&&(free||time-e.shy>5.5))return d<2.8||d>5?0:[e.spd,ty+Math.PI,ty];
  if(d>13||d<2.2)return 0;
  if(B<1.1&&d<9&&time-e.shy<4.5){const h=hideBack(e,d,ty);if(h)return h}
  const s=b>0?1:-1,t=P.yaw+b+s*.55*(B<2.3?1:0),R=d<8.5?6.4:8,x=P.x+Math.sin(t)*R,z=P.z+Math.cos(t)*R,q=Math.hypot(x-e.x,z-e.z);return q>.5?[Math.min(e.spd*1.45,q*3),Math.atan2(x-e.x,z-e.z),ty]:[.8,ty+e.side*1.5,ty]}}
/* ---------- the rank and file ----------
   they do not run after him, they run to where he goes; and those who have no turn walk round to his back */
/* on the easy way they are only a crowd: every man keeps where the others are, and so they stand in a heap before the blade */
const herd=(e,dt,d,ty,ok)=>{if((e.thk=(e.thk||rnd(.4))-dt)<=0){e.thk=rnd(.7,.4);let x=0,z=0,n=0;for(const v of E)if(v!==e&&alive(v)&&!TY[v.ty].big&&!ARCH_.includes(v.ty)){const q=dst(v,P)||1;x+=(v.x-P.x)/q;z+=(v.z-P.z)/q;n++}e.hrd=n>1&&Math.hypot(x,z)>.4?angd(Math.atan2(x,z),Math.atan2(e.x-P.x,e.z-P.z)):0;if(e.hrd)e.side=e.hrd>0?1:-1}
 return d>3.4&&Math.abs(e.hrd||0)>.35&&!(e.fan>0)&&!(ok&&d<4)?[e.spd,ty+e.side*Math.min(.85,Math.abs(e.hrd)*.6),ty]:0};
const cunning=(e,dt,d,ty,ok)=>{if(EZ())return herd(e,dt,d,ty,ok);if((e.thk=(e.thk||rnd(.5))-dt)<=0){e.thk=rnd(.9,.5);const b=sideOf(e);if(d<7&&Math.abs(b)<2.2&&Math.random()<Math.min(.75,.30+wave*.02))e.side=b>0?-1:1}
 if(d>6.5&&!(e.fan>0)&&!e.mad&&wave>1){const[x,z]=ahead(Math.min(.9,d*.07));return[e.spd*1.38,Math.atan2(x-e.x,z-e.z),ty]}return 0};
WAYS.b=(e,dt,d,ty,ok)=>cunning(e,dt,d,ty,ok);
/* the halberd is long: it keeps its distance */
WAYS.c=(e,dt,d,ty,ok)=>!EZ()&&!ok&&d<2.3&&P.st!=='eat'?[e.spd*.95,ty+Math.PI-e.side*.4,ty]:cunning(e,dt,d,ty,ok);
for(const k of'gvf'){const w0=WAYS[k];WAYS[k]=(e,dt,d,ty,ok)=>w0(e,dt,d,ty,ok)||(e.st==='move'?cunning(e,dt,d,ty,ok):0)}
/* the sergeant does not let him eat in peace */
{const v0=PICK.v,o0=PICK.o;PICK.v=(e,d)=>!EZ()&&!e.noSh&&d>2.2&&busy_()?'v2':v0(e,d);PICK.o=(e,d)=>!EZ()&&!e.noSh&&d>2.2&&busy_()?'o2':o0(e,d)}
/* ---------- the knights ----------
   He sees the blade and waits it out a step farther than it reaches, then comes in while the god brings it back. The heavy blow he keeps for one who stands still */
const heavyWay=(cut,big,far)=>(e,dt,d,ty,ok)=>{if(EZ())return herd(e,dt,d,ty,ok);
 if(ok){const v=Math.hypot(P.mvx||0,P.mvz||0),bz=busy_();
  if(!bz&&swings(e)&&d>2.3&&d<5&&(e.wtk||0)<.55){e.wtk=(e.wtk||0)+dt;return d<3.9?[e.spd*.9,ty+Math.PI-e.side*.5,ty]:[1.2,ty+e.side*1.45,ty]}
  const n=bz||v<1&&P.st!=='dash'&&Math.random()<.4?big:Math.random()<.12?big:cut,A=AT[n];
  if(d<(n===cut?far:A.rng)){const w=turnFor(A.w*pace()*(e.sore>time?.88:1));if(w){e.wtk=0;begin(e,n,w);return[0,ty,ty]}}}
 else e.wtk=Math.max(0,(e.wtk||0)-dt*.5);
 return cunning(e,dt,d,ty,ok)};
WAYS.k=heavyWay('k1','k3',5.3);WAYS.d=heavyWay('d1','d3',5.6);AT.k1.lun=14;AT.d1.lun=13;
REST.k=[.8,.25];REST.d=[.85,.35];REST.o=[1.1,.5];Object.assign(REST,{lord:[.42,.14],druid:[.65,.25],w:[.5,.18],inq:[.45,.18],king:[.45,.16],queen:[1.05,.55],giant:[.75,.4]});
/* ---------- armour that gives way ----------
   Half of the way down the plates burst: he reels, and what was hidden is bare. One such moment before he falls on his knees */
const IRON=[[.62,.62,.66],[.34,.34,.38],[.80,.78,.74]];
function giveWay(e,ux,uz){const b=e.boss?1:0,at=e.st==='atk'&&!e.dn;/* he who has begun his blow stands firm; and once the arm is coming down nothing holds it */if(!at){e.kx+=ux*(b?1.0:2.3);e.kz+=uz*(b?1.0:2.3)}burst(7,e.x-ux*.3,1.35*e.sc,e.z-uz*.3,3.6,IRON,.05,.6,8);
 if(e.brk===e.ph||e.pt<e.pm*.5||e.pt>=e.pm||e.fly||at&&(b||e.wt>e.w*.60))return;e.brk=e.ph;if(e.tgl){e.tgl.dead=1;e.tgl=null}e.act=null;e.st='stag';e.wary=0;e.still=stunP(e);e.stillN=3;e.ht=b?.65:.9;e.cd=.05;e.sore=time+7;e.kx=ux*(b?2.6:5);e.kz=uz*(b?2.6:5);reel(e,ux,uz);jolt(e,ux,uz,1.8,rnd(1,-1));SFX.split();SFX.plate();SFX.beast();burst(34,e.x,1.4*e.sc,e.z,5.4,IRON,.10,1.0,9);burst(12,e.x,1.4*e.sc,e.z,4,SPK,.05,.5,6);spray(80,e.x,1.4*e.sc,e.z,ux,uz,6,1,1);chunks(4,e.x,1.3*e.sc,e.z,ux,uz,4);for(const i of[1,2,3])e.wet[i]=Math.min(1.3,e.wet[i]+.5);shake=Math.max(shake,.6);hitstop=Math.max(hitstop,.06);hsC=0;rings.push({x:e.x,y:1.3*e.sc,z:e.z,t:.2})}
/* ---------- what runs along the floor ----------
   one sign for fire, for broken stone and for roots: a lane is shown, then it runs down the lane. A step aside is enough */
let LANES=[],BLADES=[],LASH=[];
const lane=(e,a,L,k,T,w=.72,dl=0)=>LANES.push({e,x:e.x+Math.sin(a)*.8,z:e.z+Math.cos(a)*.8,s:Math.sin(a),c:Math.cos(a),a,L:Math.max(3,Math.min(L,reach_(e.x,e.z,Math.sin(a),Math.cos(a),L))),k,T,w,t:-dl,r:0});
function lanesTick(dt){for(const q of LANES){q.t+=dt;if(q.t<q.T)continue;if(!q.on){q.on=1;if(q.k==='fire')SFX.sizzle();else SFX.slam();shake=Math.max(shake,.35)}const r0=q.r;q.r=Math.min(q.L,q.r+dt*(q.k==='fire'?19:22));
  for(let r=r0;r<q.r;r+=.5){const x=q.x+q.s*r,z=q.z+q.c*r;if(!room(260))break;if(q.k==='fire')burst(2,x+rnd(.4,-.4),.1,z+rnd(.4,-.4),1.4,SPK,.11,.55,-3);else{burst(3,x+rnd(.4,-.4),.1,z+rnd(.4,-.4),3.2,DST,.11,.7,8);if(q.k==='root')burst(1,x,.2,z,2,GREEN_,.08,.6,3)}}
  if(q.r>r0){const X=P.x-q.x,Z=P.z-q.z,f=X*q.s+Z*q.c,l=Math.abs(X*q.c-Z*q.s);if(!q.h&&f>r0-.7&&f<q.r+.35&&l<q.w+.15&&(P.hy||0)<.9){q.h=1;strike({x:q.x,z:q.z,ty:'b'},{unp:1,big:1})}
   for(const v of foes()){if(TY[v.ty].big)continue;const A=v.x-q.x,B=v.z-q.z,g=A*q.s+B*q.c;if(g>r0-.3&&g<q.r+.3&&Math.abs(A*q.c-B*q.s)<q.w)hitFoe(v,q.s,q.c,{src:'boom',hard:1,kb:5})}
   if(q.r>=q.L){q.ed=q.t;if(q.k==='root'&&!q.e.gone)plant(q.x+q.s*q.L,q.z+q.c*q.L)}}
  if(q.ed&&q.t>q.ed+.55)q.end=1}LANES=LANES.filter(q=>!q.end)}
const laneFires=()=>{const L=[];for(const q of LANES)if(q.on&&q.k==='fire')for(let r=q.r;r>Math.max(0,q.r-5);r-=1.05)L.push([q.x+q.s*r,.05,q.z+q.c*r,(q.ed?Math.max(0,1-(q.t-q.ed)/.55):1)*(.75-(q.r-r)*.09)]);return L.slice(0,16)};
/* ---------- the swords of the king of the elves ----------
   They fall from above and stay in the floor. When he calls, each flies back to him in a straight line. A sword struck down flies nowhere */
function planted(q){if(BLADES.length<8)BLADES.push({x:q.x,z:q.z,t:0,a:rnd(TAU),e:q.by})}
const cutBlade=(a,R,arc)=>{for(const q of BLADES){if(q.fl)continue;const x=q.x-P.x,z=q.z-P.z,d=Math.hypot(x,z)-.35;if(d<R&&(a===null||d<.5||Math.abs(angd(a,Math.atan2(x,z)))<arc)){q.end=1;SFX.clang();ring('zglass',.5,1.1);burst(26,q.x,1,q.z,4.5,PALE,.06,.6,6);shake=Math.max(shake,.3)}}BLADES=BLADES.filter(q=>!q.end)};
function bladesTick(dt){for(const q of BLADES){q.t+=dt;const e=q.e;if(!e||e.gone){q.end=1;burst(14,q.x,1,q.z,3,PALE,.05,.5,5);continue}if(!q.fl)continue;const d=Math.hypot(e.x-q.x,e.z-q.z);if(d<.9||(q.ft+=dt)>1.6){q.end=1;burst(10,q.x,1.3,q.z,3,PALE,.05,.4,0);continue}const v=Math.min(d,dt*24),a=Math.atan2(e.x-q.x,e.z-q.z),s=Math.sin(a),c=Math.cos(a);q.fa=a;
  {const X=P.x-q.x,Z=P.z-q.z,f=X*s+Z*c;if(!q.h&&f>-.3&&f<v+.4&&Math.abs(X*c-Z*s)<.62){q.h=1;strike({x:q.x,z:q.z,ty:'b'},{unp:1,big:1})}}for(const w of foes()){if(TY[w.ty].big)continue;const X=w.x-q.x,Z=w.z-q.z,f=X*s+Z*c;if(f>-.2&&f<v+.2&&Math.abs(X*c-Z*s)<.5)hitFoe(w,s,c,{src:'thrust',hard:1,kb:4})}
  q.x+=s*v;q.z+=c*v;if(room(280))parts.push({x:q.x,y:1.15,z:q.z,vx:0,vz:0,vy:0,c:PALE[Math.random()*3|0],s:.06,l:.3,g:0})}BLADES=BLADES.filter(q=>!q.end)}
/* ---------- the roots of the druid ----------
   each is an arm of his: it lashes at whoever is near, it dies of one blow, and he feels it */
function rootCut(q){const e=E.find(v=>v.ty==='druid'&&!v.gone);if(!e||e.st==='kneel')return;for(let i=0;i<14;i++){const u=i/14;if(room())parts.push({x:mix(q.x,e.x,u),y:1.2,z:mix(q.z,e.z,u),vx:0,vz:0,vy:rnd(1,-.4),c:GREEN_[i%3],s:.07,l:.5,g:2})}const x=e.x-q.x,z=e.z-q.z,l=Math.hypot(x,z)||1;e.pt+=1.5;e.fl=1;spray(50,e.x,1.5,e.z,x/l,z/l,5,1.4);SFX.beast();jolt(e,x/l,z/l,1.2,rnd(1,-1));if(e.pt>=e.pm)kneel(e);else giveWay(e,x/l,z/l)}
let lashT=0;
function lashTick(dt){const e=roots.length&&E.find(v=>v.ty==='druid'&&!v.gone);if(e&&time>lashT&&P.st!=='die'&&e.st!=='kneel'&&P.st!=='exec'){const q=roots.filter(q=>q.t>.9&&!q.lsh).map(q=>[q,Math.hypot(q.x-P.x,q.z-P.z)]).filter(v=>v[1]<5.4).sort((a,b)=>a[1]-b[1])[0];if(q){lashT=time+2.3-.35*deep(e);const x=P.x+(P.mvx||0)*.22,z=P.z+(P.mvz||0)*.22,o={q:q[0],x,z,t:0,T:.88};o.tl={x,z,r:1.35,t:0,T:o.T};tele.push(o.tl);LASH.push(o);q[0].lsh=o;SFX.swing(1)}}
 for(const o of LASH){o.t+=dt;if(o.q.end||!roots.includes(o.q)){o.tl.dead=1;o.end=1;continue}if(o.t>=o.T&&!o.dn){o.dn=1;o.tl.dead=1;SFX.slam();burst(18,o.x,.2,o.z,4,DST,.11,.7,8);shake=Math.max(shake,.35);if(Math.hypot(P.x-o.x,P.z-o.z)<1.4)strike({x:o.q.x,z:o.q.z,ty:'b'},{unp:1,big:1});for(const v of foes())if(!TY[v.ty].big&&Math.hypot(v.x-o.x,v.z-o.z)<1.2)hitFoe(v,0,1,{src:'boom',hard:1})}if(o.t>o.T+.5){o.end=1;o.q.lsh=null}}LASH=LASH.filter(o=>!o.end)}
/* how far a root leans, and where to */
function lean_(q){const o=q.lsh;if(!o)return[q.a*2,.02*Math.sin(time*2+q.a)];const a=Math.atan2(o.x-q.x,o.z-q.z),u=o.t/o.T,k=u<.75?-.42*ssf(u/.75):u<1?mix(-.42,1.18,ssf((u-.75)/.25)):mix(1.18,0,ssf(cl((o.t-o.T-.1)/.4,0,1)));return[a,k]}
/* ---------- the masters ---------- */
T_('wcall','w',[[0,''],[.28,'lw=0;cy=-.25;py=-.1;cp=.06;gr=.50,1.02,-.12;bd=.62,-.20,-.76;lh=-.44,1.40,.38;bl=-.2,.8,.5;pel=0,.86,-.04'],[.84,'lw=0;cy=-.40;py=-.2;cp=-.16;hp=-.25;gr=.56,1.00,-.22;bd=.70,-.24,-.67;lh=-.46,1.92,.16;bl=-.1,1,.1;pel=0,.93,-.06'],[.98,'lw=0;cy=.30;py=.1;cp=.26;gr=.54,1.0,-.10;bd=.70,-.10,-.70;lh=-.16,1.16,.56;bl=.3,.1,.9;pel=0,.80,.05'],[1.22,'lw=0;cy=.34;py=.1;cp=.24;gr=.54,1.0,-.08;bd=.70,-.10,-.70;lh=-.18,1.14,.54;bl=.3,.1,.9;pel=0,.81,.04'],[1.5,'']]);
T_('iback','inq',[[0,'cy=1.02;py=.60;cp=.18;hy=-.5;pel=.05,.81,.10;gr=.54,1.12,.08;bd=.90,-.10,-.42;lh=-.30,1.18,.40;fr=.18,.085,.50;fl=-.16,.10,-.22'],[.16,'cy=1.18;py=.70;cp=.02;hy=-.6;pel=.05,.86,-.02;gr=.50,1.44,-.10;bd=.66,.50,-.56;lh=-.22,1.24,.42;fr=.18,.085,.30;fl=-.16,.09,-.16'],[.27,'cy=-.08;py=-.05;cp=.28;pel=-.01,.79,.18;gr=.10,1.16,.66;bd=.02,.02,1;lh=-.42,1.10,.12;fl=-.17,.085,.50;fr=.18,.13,-.28;tR=.65'],[.34,'cy=-.88;py=-.46;cp=.30;pel=-.05,.77,.18;gr=-.30,1.02,.42;bd=-.92,-.10,.34;lh=-.50,1.06,-.06;fl=-.17,.085,.50;fr=.18,.13,-.28;tR=.65'],[.52,'cy=-1.02;py=-.54;cp=.26;hy=.4;pel=-.05,.79,.16;gr=-.36,1.06,.18;bd=-.86,-.04,-.48;lh=-.50,1.08,-.08;fl=-.17,.085,.50;fr=.18,.13,-.28;tR=.6'],[.92,'']]);
Object.assign(AT,{w9:{tr:'wcall',hit:.98,end:1.4,w:1.12,rng:40,x:1},w7b:{tr:'wback',hit:.25,end:.72,w:.78,rng:40,x:1},iql:{tr:'ibrand',hit:.74,end:1.2,w:.80,rng:40,x:1},iq2:{tr:'iback',hit:.27,end:.86,w:.62,rng:4,reach:3.3,arc:1.3},kg5:{...AT.kg3,rng:12}});
Object.assign(AT.iq1,{nx:'iq2',nxp:.75,lun:14,reach:3.3});
function T_(n,b,K){TR[n]=track(b,K,0)}
function special6(e){const n=e.an;
 if(n==='w7b'){/* a handful of swords: one where he stands, the rest round about, and all of them in sight */SFX.orb();SFX.ward();const k=3+deep(e),s0=e.side;for(let i=0;i<k;i++){const a=cam.yaw+(i&1?1:-1)*s0*(i>2?.55:1.25)*(i?1:0),R=i?rnd(4.6,3.2):0,o={x:P.x+Math.sin(a)*R,z:P.z+Math.cos(a)*R};collide(o,.5);sink(o.x,o.z,1.25,.95,'blade',e,i*.13)}return 1}
 if(n==='w9'){SFX.shing&&SFX.shing();ring('shing',.8,.7);SFX.swing(1);for(const q of BLADES)if(q.e===e){q.fl=1;q.ft=0}return 1}
 if(n==='iql'){/* fire runs from under his staff */const k=deep(e)>1?5:3,w=.36;for(let i=0;i<k;i++)lane(e,e.yaw+(i-(k-1)/2)*w,15,'fire',.55);if(deep(e))for(let i=0;i<k-1;i++)lane(e,e.yaw+(i-(k-2)/2)*w,15,'fire',.62,.72,.55);SFX.ward();return 1}
 if(n==='dr1'){SFX.beast();const k=deep(e)?3:1,a0=toYaw(e,P),d=dst(e,P);for(let i=0;i<k;i++)lane(e,a0+(i-(k-1)/2)*.40,d+1.7,'root',.62,.72,i*.08);return 1}
 return 0}
/* the old king of men splits the floor: the crack runs on from the place of the blow */
function cracks_(e){const k=deep(e)>0||e.rage?3:1;for(let i=0;i<k;i++)lane(e,e.yaw+(i-(k-1)/2)*.44,12,'stone',.34,.72)}
/* after a long parley steel gives way: the third blow breaks the guard of the warlord */
function worn(e,ux,uz){e.gk=time-(e.gkT||0)<4?(e.gk||0)+1:1;e.gkT=time;if(e.gk<3)return 0;e.gk=0;SFX.clang();SFX.split();burst(30,e.x-ux*.5,1.4,e.z-uz*.5,5,SPK,.06,.6,6);e.act=null;e.st='stag';e.wary=0;e.still=stunP(e);e.stillN=3;e.ht=1.8;e.kx=ux*5;e.kz=uz*5;reel(e,ux,uz);e.pt=Math.min(e.pm-.5,e.pt+1);shake=Math.max(shake,.6);hitstop=.06;hsC=0;return 1}
/* a duelist: he strikes, he throws his swords into the floor behind the god, and he calls them back */
PICK.w=(e,d)=>deep(e)>1&&d>3&&Math.random()<.3&&e.la!=='w6'?'w6':d>4?'w5':Math.random()<.25?'w4':'w1';
{const w0=WAYS.w;WAYS.w=(e,dt,d,ty,ok)=>{if(e.boss&&ok){const n=BLADES.filter(q=>q.e===e&&!q.fl).length;if(e.bdT===undefined)e.bdT=time+2.5;
  if(n>=2&&e.la!=='w9'&&e.la!=='w7b'||n>=3&&d>4){e.bdT=time+6.5-deep(e);go_(e,'w9');return[0,ty,ty]}
  if(!n&&time>e.bdT){go_(e,'w7b');return[0,ty,ty]}}e.lgT=1e9;return w0(e,dt,d,ty,ok)}}
/* the judge: he strikes twice, sends fire along the floor, and lays a sentence on the god. The sentence falls where the god stands. Whoever stands beside him then, answers with him */
WAYS.inq=(e,dt,d,ty,ok)=>{if(ok){if(e.brT===undefined)e.brT=time+2.5;if(!brand&&time>e.brT){e.brT=time+9.5-deep(e);go_(e,'iqb');return[0,ty,ty]}if(d<4.4){go_(e,'iq1');return[0,ty,ty]}
  if(!LANES.length){if(deep(e)&&!brand&&e.la!=='iqc'&&Math.random()<.3){go_(e,'iqc');return[0,ty,ty]}if(e.la!=='iql'||Math.random()<.4){go_(e,'iql');return[0,ty,ty]}}}
 return d>3.3?[e.spd*(d>7?1.3:brand?1.15:1),ty,ty]:[1.3,ty+e.side*1.4,ty]};
{const k0=WAYS.king;WAYS.king=(e,dt,d,ty,ok)=>{if(ok&&d>5&&d<12&&e.la!=='kg5'&&!LANES.length&&Math.random()<.55){go_(e,'kg5');return[0,ty,ty]}return k0(e,dt,d,ty,ok)}}
/* the druid runs from the blade and lets his roots fight. With every breath lost he goes under the ground and calls the beasts */
WAYS.druid=(e,dt,d,ty,ok)=>{if(deep(e)>(e.wv||0)){e.wv=deep(e);SFX.beast();queue.push(...(BD.n?'nnn':'bbj'));let q=null;for(let i=0;i<24&&!q;i++){const a=rnd(TAU),x=P.x+Math.sin(a)*8.5,z=P.z+Math.cos(a)*8.5;if(rim(x,z)>2.5&&!cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+1))q=[x,z]}if(q){for(const[x,z]of[[e.x,e.z],q]){burst(34,x,.8,z,3.4,GREEN_,.09,.8,2);burst(24,x,.2,z,4,DST,.13,.8,7)}SFX.thud(1);e.x=e.px=q[0];e.z=e.pz=q[1];e.cl&&e.cl.forEach(c=>c.on=0);e.cd=.6;return[0,ty,ty]}}
 if(ok&&d<20){if(deep(e)>0&&d<16&&time>(e.hgT||0)){e.hgT=time+11;go_(e,'dr4');return[0,ty,ty]}go_(e,roots.length<3+deep(e)&&e.la!=='dr1'&&!LANES.length?'dr1':'dr2');return[0,ty,ty]}
 if(d<6)return[e.spd*(d<3.4?1.15:1.0),rim(e.x,e.z)<2.4?hub(e)+e.side*.9:ty+Math.PI+e.side*.6,ty];if(d>11)return[e.spd,ty,ty];if(Math.random()<dt*.3)e.side*=-1;return[1.4,ty+e.side*1.5,ty]};
/* ---------- every frame ---------- */
function witsTick(dt){ranks_(dt);hardTick(dt);if(LANES.length)lanesTick(dt);if(BLADES.length)bladesTick(dt);if(roots.length||LASH.length)lashTick(dt)}
const clearWits=()=>{LANES=[];BLADES=[];LASH=[];lashT=0};
function witsForge(){/* a sword of light, point down */const g=(L,R,n,m)=>tube(L,R,n,m);g([[0,-.18,0],[0,.10,0],[0,.55,0],[0,1.10,0]],[.006,.040,.052,.044],4,24);g([[-.20,1.13,0],[-.09,1.10,0],[0,1.12,0],[.09,1.10,0],[.20,1.13,0]],[.008,.024,.032,.024,.008],5,24);g([[0,1.10,0],[0,1.40,0],[0,1.46,0]],[.020,.018,.030],5,24);MESH.sword=pile()}
function witsDraw(D){let n=0;for(const q of BLADES){n=1;if(q.fl)D(MESH.sword,q.x-Math.sin(q.fa||0)*.6,1.15,q.z-Math.cos(q.fa||0)*.6,0,(q.fa||0)+Math.PI,1.57,1.15);else{const up=sword_(q);D(MESH.sword,q.x,up,q.z,q.a,q.a,.10+(up>.02?.05*Math.sin(time*40):0),1.15)}}
 for(const q of sinks)if(q.m==='blade'&&q.t>q.T-.26){n=1;D(MESH.sword,q.x,(q.T-q.t)*34,q.z,q.x,0,0,1.15)}
 for(const q of LANES)if(q.on&&q.k==='root')for(let r=.8,i=0;r<q.r;r+=1.1,i++){n=1;const k=Math.min(1,(q.r-r)*.5)*(q.ed?Math.max(0,1-(q.t-q.ed)/.55):1);D(MESH.root,q.x+q.s*r,-.9*(1-k)-.1,q.z+q.c*r,i*2.1,q.a,.5,.42)}return n}
/* called, they shiver and rise out of the floor */
const sword_=q=>{const e=q.e;return e.st==='atk'&&e.an==='w9'&&!e.dn?.55*ssf(cl(e.wt/e.w,0,1)):0};
/* the blade shines by itself */
function witsMarks(pt){for(const q of BLADES){if(q.fl)continue;const up=sword_(q),c=q.e.st==='atk'&&q.e.an==='w9'?1:.6,ex=eye[0]-q.x,ez=eye[2]-q.z,el=Math.hypot(ex,ez)||1,ox=ex/el*.11,oz=ez/el*.11;for(let i=0;i<22;i++){const u=i/21,b=.5+.5*Math.sin(u*7-time*7);pt(q.x+ox,up+.06+u*1.15,q.z+oz,(.050+.030*b)*c+.012,b>.6?[1,1,.97]:[.70,.86,1])}for(let i=0;i<5;i++)pt(q.x+(i-2)*.10*Math.cos(q.a),up+1.27,q.z-(i-2)*.10*Math.sin(q.a),.03,[.8,.9,1])}}
function witsSigns(D){for(const q of LANES)if(q.t>0&&!q.ed)D(q.x,q.z,q.s,q.c,1,q.w,q.L,q.t/q.T,Math.min(1,q.t*8));
 for(const q of BLADES){const e=q.e;if(q.fl||e.st!=='atk'||e.an!=='w9'||e.dn)continue;const x=e.x-q.x,z=e.z-q.z,l=Math.hypot(x,z)||1;D(q.x,q.z,x/l,z/l,1,.44,l,e.wt/e.w,Math.min(1,e.wt*6))}}
