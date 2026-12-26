/* ---------- those who come late ----------
   Each asks for one thing that was not asked before, and all of it is done with a blow and a dash.
   κ keeper: hangs above the floor behind the strongest of them; while her thread holds, no steel takes him. Cut her down.
   μ thrower: her moon of steel flies past the god and hangs behind him; a golden line, and she flies along it herself.
     Met with a blow the moon goes home, into her; met with a blow in flight, she dies.
   β drummer: three beats. On the third all who stand near him strike as one. Who dashes on the third leaves them reeling;
     who cuts him down breaks the rhythm. */
const LATEK='κμβ';
Object.assign(KD,{κ:{...EL,sc:1.05,gs:0,cloth:[[.150,.185,.300],[.120,.150,.255],[.74,.76,.80]]},μ:{...EL,sc:1.03,gs:0,cloth:[[.050,.070,.150],[.042,.060,.130],[.040,.036,.046]]},
 β:{...EL,sc:1.03,gs:0,cloth:[[.165,.080,.035],[.140,.068,.030]]}});
Object.assign(IDLE,{κ:pose('gr=.30,1.30,.26;bd=.06,.98,.10;lh=-.36,1.16,.30;bl=-.2,.9,.3',IDLE.m),
 μ:pose(HU+'pel=0,.85,0;py=.42;cy=.46;cp=.10;gr=.40,1.00,.04;bd=.34,.30,-.60;lh=-.26,1.16,.34;bl=-.2,.6,.6;fl=-.16,.085,.24;fr=.18,.085,-.20;yr=.8'),
 β:pose(HU+'pel=0,.86,-.02;py=.04;cy=0;cp=.05;gr=.31,1.34,.24;bd=-.52,.30,.62;lh=-.31,1.34,.24;bl=.52,.30,.62;fl=-.17,.085,.10;fr=.18,.085,-.12;yl=-.25;yr=.35')});
TR.klink=track('κ',TR.bless.src.map(([t,s])=>[t,s.replace(/pel=[^;]*/g,'pel=0,1.08,0')]),0);TR.korb=track('κ',TR.atkm.src,0);
TR.mthrow=track('μ',[[0,''],[.34,'cy=1.02;py=.62;cp=.04;gr=.50,1.10,-.30;bd=.42,.16,-.86;lh=-.20,1.24,.46;pel=0,.82,-.08'],[.62,'cy=1.16;py=.70;cp=.02;gr=.46,1.16,-.40;bd=.30,.20,-.92;lh=-.16,1.26,.48;pel=0,.81,-.10'],[.74,'cy=-.62;py=-.30;cp=.24;gr=.06,1.26,.70;bd=-.30,.12,.95;lh=-.40,1.00,-.06;pel=0,.80,.16;fr=.17,.085,.46;tR=.4;fl=-.15,.12,-.22;tl=.5'],[1.02,'cy=-.70;py=-.32;cp=.22;gr=-.04,1.22,.66;bd=-.40,.12,.90;lh=-.40,.98,-.06;pel=0,.80,.16;fr=.17,.085,.46;fl=-.15,.12,-.22;tl=.5'],[1.45,'']],0);
TR.drum=track('β',[[0,''],[.36,'gr=.38,1.66,.08;bd=-.10,.92,-.10;cy=.22;cp=-.02;pel=0,.87,-.03'],[.527,'gr=.27,1.24,.30;bd=-.78,-.36,.22;cy=-.12;cp=.14;pel=0,.83,0'],[.68,'lh=-.36,1.52,.14;bl=.2,.8,.1;cy=-.10'],[.88,'lh=-.38,1.66,.08;bl=.10,.92,-.10;cy=-.22;cp=-.02;pel=0,.87,-.03'],[1.059,'lh=-.27,1.24,.30;bl=.78,-.36,.22;cy=.12;cp=.14;pel=0,.83,0'],[1.25,'gr=.36,1.52,.14;bd=-.2,.8,.1;lh=-.34,1.44,.18;bl=.3,.6,.2'],[1.60,'gr=.42,1.80,-.02;bd=.10,.95,-.30;lh=-.42,1.80,-.02;bl=-.10,.95,-.30;cp=-.14;hp=-.22;pel=0,.88,-.05'],[1.80,'gr=.27,1.24,.30;bd=-.78,-.36,.22;lh=-.27,1.24,.30;bl=.78,-.36,.22;cp=.26;hp=.10;pel=0,.79,.03'],[2.02,'gr=.27,1.24,.30;bd=-.78,-.36,.22;lh=-.27,1.24,.30;bl=.78,-.36,.22;cp=.24;pel=0,.80,.03'],[2.40,'']],0);
TR.bbeat=track('β',TR.vmace.src.map(([t,s])=>[t,s.replace(/bl=[^;]*;?/g,'').replace(/lh=[^;]*;?/g,'')]),0);
TR.mfly=track('μ',[[0,''],[.30,'cp=.30;cy=-.5;py=-.3;gr=.46,1.10,-.30;bd=.3,.3,-.8;lh=-.12,1.24,.52;pel=0,.70,-.10;fl=-.14,.085,.30;fr=.18,.10,-.36;tR=.5'],[.52,'cp=.34;cy=-.5;py=-.3;gr=.46,1.10,-.34;bd=.3,.3,-.8;lh=-.10,1.26,.54;pel=0,.66,-.14;fl=-.14,.085,.30;fr=.18,.10,-.40;tR=.5'],[.62,'cp=.72;cy=.2;py=.1;hp=-.5;gr=.10,1.34,.62;bd=.0,.2,.95;lh=-.34,1.00,-.24;pel=0,.86,.10;fl=-.10,.34,-.42;tl=.9;fr=.12,.26,-.56;tR=.9'],[1.0,'cp=.66;cy=-.2;py=-.1;hp=-.45;gr=.06,1.30,.66;bd=.0,.2,.95;lh=-.36,1.00,-.22;pel=0,.84,.10;fl=-.10,.30,-.40;tl=.9;fr=.12,.22,-.52;tR=.9'],[1.4,'']],0);
Object.assign(TY,{κ:{sp:3.4,rad:.31,cost:3,h:2.0},μ:{sp:3.9,rad:.31,cost:3,h:1.85},β:{sp:3.6,rad:.36,cost:3,h:1.95}});
Object.assign(REST,{κ:[2.2,1.4],μ:[2.4,1.5],β:[5.4,4.2]});
Object.assign(AT,{k1_:{tr:'klink',hit:.98,end:1.3,w:.85,rng:16,x:1,far:1},k2_:{tr:'korb',hit:.70,end:1.15,w:1.0,rng:12,x:1,far:1},mu1:{tr:'mthrow',hit:.72,end:1.4,w:1.05,rng:13,x:1,far:1},
 mu2:{tr:'mfly',hit:1.0,end:1.35,w:.9,rng:20,x:1,far:1},be1:{tr:'drum',hit:1.8,end:2.35,w:1.8,rng:16,x:1,far:1},be2:{tr:'bbeat',hit:.495,end:1.0,w:1.0,rng:3.6,reach:2.2,arc:1.0}});
Object.assign(PICK,{κ:()=>'k2_',μ:()=>'mu1',β:()=>'be2'});Object.assign(FANS,{mu1:[1,0]});
let discs=[],drill_=null;
/* what no hand can catch: those on whom the thread lies */
const slick=e=>e.wdB&&!e.wdB.gone;
/* ---------- a blow at them, before it is counted. Says 1 when it did nothing else ---------- */
function lateHit(e,ux,uz,o){
 if(e.wdB){if(e.wdB.gone||!E.includes(e.wdB))e.wdB=null;else if(P.wrath<=0){if(!(e.wdS>time)){e.wdS=time+.16;SFX.clang();ring('zglass',.35,1.2)}burst(18,e.x-ux*.35,1.35*e.sc,e.z-uz*.35,4,PALE,.06,.5,2);e.wdF=e.wdB.wdF=time+.5;e.kx+=ux*1.5;e.kz+=uz*1.5;return 1}}
 return 0}
/* ---------- the drum ---------- */
const beat_=(k,e)=>{hitN('tai',k===3?-5:0,ac?ac.currentTime+.004:0,k===3?.95:.62,0);if(k===3)hitN('war',-7,ac?ac.currentTime+.006:0,.7,0)};
/* who will strike with him: the nearest to the god of those who can reach him in time */
const file_=e=>foes().filter(v=>v!==e&&!v.boss&&!v.ld&&!v.dm&&v.st==='move'&&!(v.mad>0)&&'cvidokgbfsjk'.includes(v.ty)&&dst(v,e)<11&&dst(v,P)<12.5).sort((a,b)=>dst(a,P)-dst(b,P)).slice(0,wave<18?3:wave<25?4:5);
function drumOn(e){const L=file_(e);begin(e,'be1',AT.be1.w*Math.max(.86,pace()));const T=time+e.w,a0=Math.atan2(L[0].x-P.x,L[0].z-P.z);drill_={e,T,L,k:0};
 /* they take their places round him */L.map(v=>[v,angd(a0,Math.atan2(v.x-P.x,v.z-P.z))]).sort((a,b)=>a[1]-b[1]).forEach(([v],i)=>{v.dm=e;v.dmT=T;v.dmA=a0+(i-(L.length-1)/2)*Math.min(1.05,4.6/L.length)});lastT=Math.max(lastT,T);lastA=Math.max(lastA,T-.4);grp=9}
/* the way of one who hears the drum: to his place, and there the arm goes up */
const SOLO={c:'c1',v:'v1',i:'i1',d:'d1',o:'o1',k:'k1',g:'g1',b:'b1',f:'f1',s:'b1',j:'j1'};
function drilled(e,dt,d,ty){const D=drill_;if(!D||D.e!==e.dm||time>e.dmT+.1){e.dm=null;return 0}const left=e.dmT-time,n=SOLO[e.ty]&&d<2.3&&e.ty==='c'?'c3':SOLO[e.ty];
 if(left<=.74){if(d<7.5&&AT[n]){begin(e,n,left);e.solo=1}else e.dm=null;return[0,ty,ty]}
 const r=Math.max(2.5,(AT[n]||AT.b1).reach-.1),x=P.x+Math.sin(e.dmA)*r,z=P.z+Math.cos(e.dmA)*r,q=Math.hypot(x-e.x,z-e.z);return q>.35?[Math.min(7.4,q*4.5),Math.atan2(x-e.x,z-e.z),ty]:[0,ty,ty]}
/* the rhythm is broken: by his death, or by a dash on the third beat */
function offBeat(D,t){for(const v of D.L)if(v.dm===D.e||v.solo){v.dm=null;v.solo=0;if(!v.gone&&(v.st==='atk'||v.st==='move')){const x=v.x-P.x,z=v.z-P.z,l=Math.hypot(x,z)||1;if(TY[v.ty].big){calm(v,1.2);v.pt+=1}else stagger(v,t,x/l,z/l,3.4)}}}
function drumTick(){const D=drill_;if(!D)return;const e=D.e,on=!e.gone&&alive(e)&&e.st==='atk'&&e.an==='be1';if(time<D.T-.02&&!on){drill_=null;if(D.L.some(v=>!v.gone)){SFX.dull&&SFX.dull();ring('dull',1,.6);offBeat(D,.75)}return}
 const k=on?Math.min(3,Math.floor(e.wt/e.w*3+.004)):D.k;if(k>D.k){D.k=k;beat_(k,e);shake=Math.max(shake,k===3?.5:.14);rings.push({x:e.x,y:1.15,z:e.z,t:0,big:k===3});const h=[e.x+Math.sin(e.yaw)*.4,1.2,e.z+Math.cos(e.yaw)*.4];burst(k===3?26:10,h[0],h[1],h[2],k===3?4:2.2,GOLDC,.05,.45,-1);for(const v of D.L)if(!v.gone&&v.dm===e||v.solo){v.fl=Math.max(v.fl,k===3?.0:.45);if(k<3)burst(5,v.x,1.7*v.sc,v.z,1.2,GOLDC,.045,.35,-.6)}
  if(k===3){drill_=null;if(P.st==='dash'){offBeat(D,1.35);SFX.parry();shake=Math.max(shake,.6);rings.push({x:P.x,y:1.1,z:P.z,t:0,big:1});if(!P.pd){P.pd=1;P.ch=Math.min(mchNow(),P.ch+1);slipped(e)}}else later(.14,()=>{for(const v of D.L)v.dm=null})}}}
const lateWord=()=>{};
/* ---------- the moon of steel ---------- */
function throwDisc(e){const[x,z]=ahead(.24),a=e.yaw+cl(angd(e.yaw,Math.atan2(x-e.x,z-e.z)),-.30,.30),d=dst(e,P);e.hid[18]=1;const q={e,x:e.x+Math.sin(a)*.8,z:e.z+Math.cos(a)*.8,a,ph:0,t:0,l:0,L:Math.min(14.5,Math.max(7,d+3.4)),v:15,hp:0,s:Math.random()<.5?1:-1,x0:e.x,z0:e.z};discs.push(q);e.dsc=q;ring('swing',1,.72);ring('shing',.8,.8)}
/* a blow in time sends the moon home */
function turned(q){const B=P.st==='atk'&&BLOW[P.bw_],l=Math.hypot(q.x-P.x,q.z-P.z);if(l>1.75)return 0;if(P.st==='spin')return 1;return B&&P.at>B.win[0]-(shady(P.ty)?.24:.12)&&P.at<B.win[1]+.06&&(B.all||Math.abs(angd(P.ay??P.yaw,Math.atan2(q.x-P.x,q.z-P.z)))<1.35)}
function homeward(q){const e=q.e;q.ph=3;q.t=0;q.hp=1;q.a=Math.atan2(e.x-q.x,e.z-q.z);q.v=25;SFX.clang();SFX.parry();glint(q.x,1.2,q.z,0,1);burst(26,q.x,1.2,q.z,6,SPK,.05,.5,5);shake=Math.max(shake,.6);hitstop=Math.max(hitstop,.06);hsC=0;rings.push({x:q.x,y:1.2,z:q.z,t:0})}
const backIn=(e,cd)=>{e.hid[18]=0;e.dsc=null;e.cd=Math.max(e.cd,cd);ring('clang',.45,1.2)};
function discsTick(dt){for(const q of discs){q.t+=dt;const e=q.e,up=!e.gone&&alive(e);q.sp=(q.sp||0)+dt*24;
  if(q.ph!==3&&up&&P.st!=='die'&&!q.hit&&turned(q)&&q.ph!==2)homeward(q);
  if(q.ph===0){q.v=mix(16,5,ssf(q.l/q.L));if(q.l>=q.L||rim(q.x,q.z)<.4||cols.some(c=>Math.hypot(c[0]-q.x,c[1]-q.z)<c[2]+.4)){q.ph=1;q.t=0;q.v=0;glint(q.x,1.2,q.z,0,1);ring('shing',.55,1.1);if(!up||e.st!=='move'){q.end=1;burst(16,q.x,1.1,q.z,4,SPK,.05,.5,6);SFX.clang();if(up)backIn(e,2.4);continue}
    /* it hangs; she crouches; the line between them is the way she will fly */const l=Math.hypot(q.x-e.x,q.z-e.z);q.W=Math.max(.50,.62*pace());q.fx=e.x;q.fz=e.z;q.a=Math.atan2(q.x-e.x,q.z-e.z);q.fl=Math.max(1,l-.4);q.T=q.fl/21;begin(e,'mu2',q.W+q.T);lastA=time}}
  else if(q.ph===1||q.ph===2){if(!up||e.st!=='atk'||e.an!=='mu2'){q.end=1;burst(16,q.x,1.1,q.z,4,SPK,.05,.5,6);SFX.clang();if(up){e.fly=0;e.mfl=0;backIn(e,2.2)}continue}
    e.yaw=q.a;if(q.ph===1){if(q.t>=q.W){q.ph=2;q.t=0;e.mfl=1;e.fly=1;ring('dash',1,.9);ring('swing',1,.8);burst(14,e.x,.2,e.z,2.6,DST,.07,.5,4)}}
    else{const k=Math.min(1,q.t/q.T),x=mix(q.fx,q.x,k*.97),z=mix(q.fz,q.z,k*.97);e.x=x;e.z=z;e.mvx=e.mvz=e.kx=e.kz=0;e.hy=.22*Math.sin(k*Math.PI);if(room(260))parts.push({x:x+rnd(.3,-.3),y:rnd(1.7,.5),z:z+rnd(.3,-.3),vx:0,vz:0,vy:0,c:GOLDC[Math.random()*GOLDC.length|0],s:.05,l:.32,g:0});
      if(!q.hf&&!q.hit&&P.st!=='die'&&Math.hypot(P.x-x,P.z-z)<1.05){q.hf=1;const r=strike(e,{});if(e.gone||e.st!=='atk'){continue}q.hit2=r===1}
      if(k>=1){q.end=1;e.mfl=0;e.fly=0;e.hy=0;backIn(e,rnd(3.2,2.4));SFX.thud(1);continue}}}
  else{if(up)q.a+=cl(angd(q.a,Math.atan2(e.x-q.x,e.z-q.z)),-dt*14,dt*14);if(up&&Math.hypot(e.x-q.x,e.z-q.z)<.9){q.end=1;const s=Math.sin(q.a),c=Math.cos(q.a);e.dsc=null;hitFoe(e,s,c,{src:'boom',hard:1,n:3,kb:6});SFX.clang();burst(20,q.x,1.2,q.z,5,SPK,.05,.5,6);if(!e.gone&&alive(e)){backIn(e,2.6)}continue}if(q.t>1.6){q.end=1;SFX.clang();if(up)backIn(e,2);continue}}
  const s=Math.sin(q.a)*q.v*dt,c=Math.cos(q.a)*q.v*dt;if(q.ph===0||q.ph===3){q.x+=s;q.z+=c;q.l+=q.v*dt;if(room(300)&&Math.random()<dt*46)parts.push({x:q.x+rnd(.3,-.3),y:1.15,z:q.z+rnd(.3,-.3),vx:0,vz:0,vy:rnd(.3,-.3),c:PALE[Math.random()*3|0],s:.045,l:.38,g:0})}
  if(!q.hp&&q.ph===0&&P.st!=='die'&&(P.hy||0)<.9&&Math.hypot(P.x-q.x,P.z-q.z)<.78){q.hp=1;q.hit=strike({x:q.x-s,z:q.z-c,ty:'b',src:{ty:'μ'}},{unp:1})===1}
}
 discs=discs.filter(q=>!q.end)}
/* ---------- what they do ---------- */
const lightless=e=>foes().filter(v=>v!==e&&!v.boss&&!'κμβ'.includes(v.ty)&&!(v.wdB&&!v.wdB.gone)&&v.st!=='kneel'&&dst(v,e)<13).sort((a,b)=>(TY[b.ty].big?6:0)+(b.el?3:0)-(TY[a.ty].big?6:0)-(a.el?3:0)+(dst(a,P)-dst(b,P))*.4);
function special5(e){const n=e.an;if(n==='k1_'){const v=lightless(e)[0];if(v){v.wdB=e;e.wdA=v;e.wdF=time+.6;SFX.ward();burst(24,v.x,1.3,v.z,1.8,PALE,.07,.7,-1);rings.push({x:v.x,y:1.2,z:v.z,t:.2})}return 1}if(n==='k2_'){shoot(e,'orb');return 1}if(n==='mu1'){throwDisc(e);return 1}if(n==='mu2'||n==='be1')return 1;return 0}
Object.assign(WAYS,{
 κ(e,dt,d,ty,ok){const v=e.wdA&&!e.wdA.gone&&E.includes(e.wdA)&&e.wdA.wdB===e?e.wdA:(e.wdA=null);
  if(ok&&!v&&lightless(e).length){begin(e,'k1_',AT.k1_.w*pace());return[0,ty,ty]}
  if(ok&&!v&&d>3&&d<12&&time-lastA>.8&&!blind(e)){lastA=time;begin(e,'k2_',AT.k2_.w*pace());return[0,ty,ty]}
  /* she keeps behind him, and never far: she must be reached, not hunted */
  if(v){const l=dst(v,P)||1,k=l<3.5?4.4:3.2,x=v.x+(v.x-P.x)/l*k,z=v.z+(v.z-P.z)/l*k,q=Math.hypot(x-e.x,z-e.z);if(rim(x,z)>1.4)return q>.5?[Math.min(e.spd*1.15,q*3),Math.atan2(x-e.x,z-e.z),ty]:[0,ty,ty]}
  if(d<5.5)return[e.spd,rim(e.x,e.z)<2.2?hub(e)+e.side*.9:ty+Math.PI+e.side*.6,ty];if(d>9)return[e.spd,ty,ty];return[1.2,ty+e.side*1.5,ty]},
 μ(e,dt,d,ty,ok){if(e.dsc&&!discs.includes(e.dsc)){e.dsc=null;e.hid[18]=0}if(e.dsc)return[0,ty,ty];
  const h=slip_(e,d,ty);if(h)return h;if(ok&&d>3.2&&d<11.5&&time-lastA>.5&&!blind(e)){lastA=time;begin(e,'mu1',AT.mu1.w*pace());return[0,ty,ty]}
  if(d<6)return[e.spd*1.05,rim(e.x,e.z)<2.2?hub(e)+e.side*.9:ty+Math.PI+e.side*.6,d<4?ty+Math.PI:ty];if(d>9.5)return[e.spd,ty,ty];if(Math.random()<dt*.4)e.side*=-1;return[1.7,ty+e.side*1.5,ty]},
 β(e,dt,d,ty,ok){const L=foes().filter(v=>v!==e&&v.ty!=='β');if(ok&&!drill_&&d<14&&!blind(e)&&P.st!=='exec'&&!P.leash&&!P.vic&&!discs.length&&file_(e).length){drumOn(e);return[0,ty,ty]}
  /* alone he has nobody to beat for, and beats with his own hands */if(!L.length)return 0;
  /* he walks behind the backs of the others */if(d<5.2)return[e.spd*1.1,rim(e.x,e.z)<2.2?hub(e)+e.side*.9:ty+Math.PI+e.side*.5,ty];if(d>8.4)return[e.spd*1.2,ty,ty];if(Math.random()<dt*.3)e.side*=-1;return[1.3,ty+e.side*1.5,ty];}});
function lateTick(dt){drumTick();discsTick(dt);for(const e of E){if(e.wdB&&(e.wdB.gone||!E.includes(e.wdB))){/* the thread is cut: he staggers, bare */e.wdB=null;burst(18,e.x,1.4,e.z,3,PALE,.06,.6,2);rings.push({x:e.x,y:1.2,z:e.z,t:.1});ring('zglass',.5,.9);if(!TY[e.ty].big&&e.st==='move')stagger(e,.7,0,0,0)}}}
const clearLate=()=>{discs=[];drill_=null};
/* ---------- how they look ---------- */
function lateForge(){/* the moon */
 const rg=(R,r,m)=>{const L=[];for(let i=0;i<=22;i++){const a=i/22*TAU;L.push([Math.sin(a)*R,0,Math.cos(a)*R])}tube(L,L.map(()=>r),5,m)};rg(.42,.026,24);rg(.36,.016,24);rg(.13,.018,24);for(let i=0;i<9;i++){const a=i*.698,f=(r,b)=>[Math.sin(a+b)*r,0,Math.cos(a+b)*r];tube([f(.41,0),f(.48,.08),f(.53,.22),f(.53,.40)],[.030,.026,.016,.003],4,24);if(i%3===0)tube([f(.13,0),f(.24,.25),f(.36,.1)],[.018,.014,.012],4,24)}MESH.disc=pile()}
function lateDraw(D){let n=0; for(const q of discs){n=1;D(MESH.disc,q.x,1.16+.05*Math.sin(q.t*9),q.z,q.sp*(q.ph===1?.7:1)*q.s,q.a+1.57,.16*q.s,1.06)}return n}
/* the way she will fly: from her, through the god, to the moon */
function lateSigns(D){for(const q of discs)if(q.ph===1){const l=Math.hypot(q.x-q.fx,q.z-q.fz)||1;D(q.fx,q.fz,(q.x-q.fx)/l,(q.z-q.fz)/l,1,.46,l,q.t/q.W,Math.min(1,q.t*9))}}
function lateMarks(pt){for(const v of E){const e=v.wdB;if(!e||e.gone||v.ld&&e.ld)continue;const h=bpt(e.M,18,0,.38,0),F=v.wdF>time,x1=v.x,y1=1.30*v.sc,z1=v.z;for(let i=0;i<52;i++){const u=i/51,s=Math.sin(u*Math.PI),w=Math.sin(u*9+time*4)*.05*s,b=.5+.5*Math.sin(u*20-time*9);pt(mix(-h[0],x1,u)+w,mix(h[1],y1,u)+.30*s,mix(h[2],z1,u)-w,(F?.050:.026)+.014*b,F||b>.8?[1,1,.97]:[.55,.74,1])}
  /* a ring of small moons goes round him */for(let i=0;i<9;i++){const a=time*1.9+i*.698;pt(v.x+Math.sin(a)*.62*v.sc,.95*v.sc+.28*Math.sin(a*2+time),v.z+Math.cos(a)*.62*v.sc,.050,[.72,.86,1])}}
 for(const q of discs)if(q.ph===1||q.ph===2){const e=q.e,h=bpt(e.M,2,0,0,0),n=34,g=q.ph===1?Math.min(1,q.t/.16):1;for(let i=0;i<n;i++){const u=i/(n-1);if(u>g)break;const b=.5+.5*Math.sin(u*26-time*22);pt(mix(-h[0],q.x,u),mix(h[1],1.17,u),mix(h[2],q.z,u),.030+.022*b,b>.6?[1,.93,.62]:[1,.70,.22])}}
 for(const q of discs)for(let i=0;i<30;i++){const a=q.sp*-1.3+i*.2094;const A=a+.2094;/* a hoop of thin steel, ten teeth on it */pt(q.x+Math.sin(a)*.46,1.17,q.z+Math.cos(a)*.46,.017,[.62,.70,.82],(Math.sin(a)-Math.sin(A))*.46,0,(Math.cos(a)-Math.cos(A))*.46);if(!(i%3))pt(q.x+Math.sin(A)*.60,1.17,q.z+Math.cos(A)*.60,.013,[.95,.97,1],Math.sin(A)*.60-Math.sin(a)*.46,0,Math.cos(A)*.60-Math.cos(a)*.46)}}
/* ---------- when they come ---------- */
/* the temple: the keeper from the thirteenth, the thrower from the seventeenth; more of them the farther */
const lateElves=()=>{const L=[];if(wave===13)L.push('κ');if(wave>13)for(let i=0;i<1+((wave-14)/6|0);i++)L.push('κ');if(wave===17)L.push('μ');if(wave>17)for(let i=0;i<1+((wave-18)/5|0);i++)L.push('μ');return L};
const lateMen=()=>{const L=[],n=wave<13?0:wave<18?1:wave<25?2:3;for(let i=0;i<n;i++)L.push('β');return L};
/* one drum at a time, and none while the priest leaves the god a single dash */
const lateFits=t=>{const n=E.filter(e=>e.ty===t&&!e.gone).length;return t==='β'?n<1&&!E.some(e=>e.ty==='e'&&!e.gone):n<(wave<23?1:2)};
