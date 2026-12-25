/* ---------- those who come late ----------
   Each asks for one thing that was not asked before, and all of it is done with a blow and a dash.
   κ keeper: hangs above the floor behind the strongest of them; while her thread holds, no steel takes him. Cut her down.
   μ thrower: her moon of steel flies past and comes back. On the way back it does not choose: stand so that they are between you and her.
   β bomber: runs at the god with a burning keg. Struck down, he leaves it on the floor; a second later it takes everybody near.
   τ the ram: two men and a beam. They aim, then nothing turns them: step aside, and it goes through their own. One dies, the beam falls. */
const LATEK='κμβτ';
Object.assign(KD,{κ:{...EL,sc:1.05,gs:0,cloth:[[.150,.185,.300],[.120,.150,.255],[.74,.76,.80]]},μ:{...EL,sc:1.03,gs:0,cloth:[[.050,.070,.150],[.042,.060,.130],[.040,.036,.046]]},
 β:{...EL,sc:1.03,gs:0,cloth:[[.165,.080,.035],[.140,.068,.030]]},τ:{...EL,sc:1.10,gs:0,cloth:[[.200,.120,.060],[.170,.100,.050]]}});
Object.assign(IDLE,{κ:pose('gr=.30,1.30,.26;bd=.06,.98,.10;lh=-.36,1.16,.30;bl=-.2,.9,.3',IDLE.m),
 μ:pose(HU+'pel=0,.85,0;py=.42;cy=.46;cp=.10;gr=.40,1.00,.04;bd=.34,.30,-.60;lh=-.26,1.16,.34;bl=-.2,.6,.6;fl=-.16,.085,.24;fr=.18,.085,-.20;yr=.8'),
 β:pose(HU+'pel=0,.85,.02;py=.10;cy=-.10;cp=.16;gr=.42,1.16,.20;bd=.34,.86,.24;lh=-.20,1.02,.26;bl=-.62,.16,.60;fl=-.15,.085,.18;fr=.17,.085,-.18'),
 τ:pose(HU+'pel=0,.85,0;py=.30;cy=.30;cp=.14;gr=.40,1.02,.22;bd=.24,.72,.52;lh=-.34,.96,.30;bl=-.2,.4,.8;fl=-.18,.085,.20;fr=.20,.085,-.20;yr=.7')});
TR.klink=track('κ',TR.bless.src.map(([t,s])=>[t,s.replace(/pel=[^;]*/g,'pel=0,1.08,0')]),0);TR.korb=track('κ',TR.atkm.src,0);
TR.mthrow=track('μ',[[0,''],[.34,'cy=1.02;py=.62;cp=.04;gr=.50,1.10,-.30;bd=.42,.16,-.86;lh=-.20,1.24,.46;pel=0,.82,-.08'],[.62,'cy=1.16;py=.70;cp=.02;gr=.46,1.16,-.40;bd=.30,.20,-.92;lh=-.16,1.26,.48;pel=0,.81,-.10'],[.74,'cy=-.62;py=-.30;cp=.24;gr=.06,1.26,.70;bd=-.30,.12,.95;lh=-.40,1.00,-.06;pel=0,.80,.16;fr=.17,.085,.46;tR=.4;fl=-.15,.12,-.22;tl=.5'],[1.02,'cy=-.70;py=-.32;cp=.22;gr=-.04,1.22,.66;bd=-.40,.12,.90;lh=-.40,.98,-.06;pel=0,.80,.16;fr=.17,.085,.46;fl=-.15,.12,-.22;tl=.5'],[1.45,'']],0);
TR.btorch=track('β',TR.vmace.src.map(([t,s])=>[t,s.replace(/bl=[^;]*;?/g,'')]),0);TR.taxe=track('τ',TR.vmace.src.map(([t,s])=>[t,s.replace(/bl=[^;]*;?/g,'')]),0);
Object.assign(TY,{κ:{sp:3.4,rad:.31,cost:3,h:2.0},μ:{sp:3.9,rad:.31,cost:3,h:1.85},β:{sp:5.4,rad:.33,cost:2,h:1.85},τ:{sp:3.9,rad:.40,cost:2,h:2.0}});
Object.assign(REST,{κ:[2.2,1.4],μ:[2.4,1.5],β:[1.6,.8],τ:[1.3,.6]});
Object.assign(AT,{k1_:{tr:'klink',hit:.98,end:1.3,w:.85,rng:16,x:1,far:1},k2_:{tr:'korb',hit:.70,end:1.15,w:1.0,rng:12,x:1,far:1},mu1:{tr:'mthrow',hit:.72,end:1.4,w:1.05,rng:13,x:1,far:1},
 be1:{tr:'btorch',hit:.495,end:1.0,w:.92,rng:3.6,reach:2.3,arc:1.0},ta1:{tr:'taxe',hit:.495,end:1.0,w:.90,rng:3.8,reach:2.4,arc:1.0}});
Object.assign(PICK,{κ:()=>'k2_',μ:()=>'mu1',β:()=>'be1',τ:()=>'ta1'});Object.assign(FANS,{mu1:[1,0]});
let kegs=[],discs=[],rams=[],logs=[];
/* what no hand can catch: the keg would go off in it; and those on whom the thread lies */
const slick=e=>e.ty==='β'&&e.kg||e.wdB&&!e.wdB.gone;
/* ---------- a blow at them, before it is counted. Says 1 when it did nothing else ---------- */
function lateHit(e,ux,uz,o){
 if(e.wdB){if(e.wdB.gone||!E.includes(e.wdB))e.wdB=null;else if(P.wrath<=0){if(!(e.wdS>time)){e.wdS=time+.16;SFX.clang();ring('zglass',.35,1.2)}burst(18,e.x-ux*.35,1.35*e.sc,e.z-uz*.35,4,PALE,.06,.5,2);e.wdF=e.wdB.wdF=time+.5;e.kx+=ux*1.5;e.kz+=uz*1.5;return 1}}
 if(e.ty==='τ'&&e.rm&&e.rm.ph===2&&P.wrath<=0&&o.src!=='boom'&&Math.abs(angd(e.rm.yaw,Math.atan2(-ux,-uz)))<.55&&e===e.rm.a){SFX.oak();burst(14,e.x,1.1,e.z,4,WDC,.07,.5,6);return 1}
 if(e.ty==='β'&&e.kg){e.kg=0;e.hid[19]=1;keg(e.x,e.z)}
 return 0}
/* ---------- the keg ---------- */
function keg(x,z,T=1.05){const o={x,z};collide(o,.4);const q={x:o.x,z:o.z,t:0,T,r:3.1,a:rnd(TAU),q:null};tele.push(q.q={x:q.x,z:q.z,r:q.r,t:0,T});kegs.push(q);ring('sizzle',.8);SFX.thud(1);return q}
function kegsTick(dt){for(const q of kegs){q.t+=dt;if(Math.random()<dt*70)burst(1,q.x,.75,q.z,1.7,SPK,.06,.4,-1);if(q.t>=q.T){q.end=1;q.q.dead=1;blast(q.x,q.z,q.r,1);burst(26,q.x,.8,q.z,8,WDC,.10,.9,9);/* one lights another */for(const v of kegs)if(v!==q&&!v.end&&Math.hypot(v.x-q.x,v.z-q.z)<q.r)v.t=Math.max(v.t,v.T-.16)}}kegs=kegs.filter(q=>!q.end)}
/* swallowed by the slime, it goes off somewhere deep below */
function lateWord(e){if(e.ty==='β'&&e.kg){e.kg=0;if(MAW){SFX.slam();shake=Math.max(shake,.45);spray(40,e.x,.2,e.z,0,1,2.6,3.1,2)}else keg(e.x,e.z)}}
/* ---------- the moon of steel ---------- */
function throwDisc(e){const[x,z]=ahead(.30),a=e.yaw+cl(angd(e.yaw,Math.atan2(x-e.x,z-e.z)),-.30,.30),d=dst(e,P);e.hid[18]=1;const q={e,x:e.x+Math.sin(a)*.8,z:e.z+Math.cos(a)*.8,a,ph:0,t:0,l:0,L:Math.min(14,Math.max(7,d+3.6)),v:15,hp:0,hs:new Set,s:Math.random()<.5?1:-1,x0:e.x,z0:e.z};discs.push(q);e.dsc=q;ring('swing',1,.72);ring('shing',.8,.8)}
function discsTick(dt){for(const q of discs){q.t+=dt;const e=q.e,up=!e.gone&&alive(e);q.sp=(q.sp||0)+dt*24;
  if(q.ph===0){q.v=mix(16.5,5,ssf(q.l/q.L));if(q.l>=q.L||rim(q.x,q.z)<.4||cols.some(c=>Math.hypot(c[0]-q.x,c[1]-q.z)<c[2]+.4)){q.ph=1;q.t=0;q.v=0;/* one throw wounds once */q.hp=q.hit?1:0;glint(q.x,1.2,q.z,0,1);ring('shing',.55,1.1)}}
  else if(q.ph===1){/* it hangs for a breath and turns */if(q.t>.24){q.ph=2;q.t=0;const X=up?e.x:q.x0,Z=up?e.z:q.z0;q.a=Math.atan2(X-q.x,Z-q.z);q.L=Math.hypot(X-q.x,Z-q.z)+(up?9:4);q.l=0;ring('swing',.8,.8)}}
  else{q.v=Math.min(18,q.v+dt*46);if(up){const b=Math.atan2(e.x-q.x,e.z-q.z);q.a+=cl(angd(q.a,b),-dt*5,dt*5);if(Math.hypot(e.x-q.x,e.z-q.z)<.95){q.end=1;e.hid[18]=0;e.dsc=null;e.cd=Math.max(e.cd,rnd(2.4,1.5));ring('clang',.45,1.2);continue}}if(q.l>q.L||rim(q.x,q.z)<-1){q.end=1;burst(16,q.x,1.1,q.z,4,SPK,.05,.5,6);SFX.clang();if(up){e.hid[18]=0;e.dsc=null}continue}}
  const s=Math.sin(q.a)*q.v*dt,c=Math.cos(q.a)*q.v*dt;q.x+=s;q.z+=c;q.l+=q.v*dt;if(room(300)&&q.ph!==1&&Math.random()<dt*46)parts.push({x:q.x+rnd(.3,-.3),y:1.15,z:q.z+rnd(.3,-.3),vx:0,vz:0,vy:rnd(.3,-.3),c:PALE[Math.random()*3|0],s:.045,l:.38,g:0});
  if(!q.hp&&q.ph!==1&&P.st!=='die'&&(P.hy||0)<.9&&Math.hypot(P.x-q.x,P.z-q.z)<.78){q.hp=1;q.hit=strike({x:q.x-s,z:q.z-c,ty:'b',src:{ty:'μ'}},{unp:1})===1}
  if(q.ph===2)for(const v of foes())if(v!==e&&!q.hs.has(v)&&Math.hypot(v.x-q.x,v.z-q.z)<.60+TY[v.ty].rad){q.hs.add(v);hitFoe(v,Math.sin(q.a),Math.cos(q.a),{src:'wave',hard:1,kb:4})}}
 discs=discs.filter(q=>!q.end)}
/* ---------- the ram ---------- */
const LOGX=.36,GAPX=1.85;
function pairUp(a){const s=Math.sin(a.yaw),c=Math.cos(a.yaw),b=placeE('τ',{at:{x:a.x-s*GAPX,z:a.z-c*GAPX},mate:1});b.yaw=a.yaw;b.rt=a.rt;b.fan=a.fan=0;const R={a,b,ph:0,t:0,yaw:a.yaw,cd:1.2,hs:new Set};a.rm=b.rm=R;a.hid[18]=b.hid[18]=1;a.tote=b.tote=1;rams.push(R)}
const logAt=R=>{const y=R.a.yaw,s=Math.sin(y),c=Math.cos(y),k=LOGX*R.a.sc;return[(R.a.x+R.b.x)/2-c*k,(R.a.z+R.b.z)/2+s*k,y]};
function unpair(R){R.end=1;const[x,z,y]=logAt(R);logs.push({x,z,yaw:y,t:0,y:.98,v:0});for(const e of[R.a,R.b]){e.rm=null;e.tote=0;if(!e.gone){e.hid[18]=0;if(e.st==='ram')calm(e,.6);e.cd=Math.max(e.cd,.7)}}}
function ramsTick(dt){for(const R of rams){const{a,b}=R;if(a.gone||b.gone||!E.includes(a)||!E.includes(b)||a.st==='hless'||b.st==='hless'){unpair(R);continue}if(MAW&&!DU&&P.wrath>.25&&a.pnc){unpair(R);continue}
  if(a.st==='rise'||b.st==='rise'){continue}R.t+=dt;R.cd-=dt;const s=()=>Math.sin(R.yaw),c=()=>Math.cos(R.yaw);
  if(a.st==='stag'||b.st==='stag'){if(R.ph){R.ph=0;R.cd=1.6}R.yaw=a.yaw}
  else if(R.ph===1){/* they take aim; for the last moments the line stands still */if(R.t<.62)R.yaw+=cl(angd(R.yaw,toYaw(a,P)),-dt*2.6,dt*2.6);a.st=b.st='ram';a.mvx=a.mvz=b.mvx=b.mvz=0;if(R.t>=.98){R.ph=2;R.t=0;R.l=0;R.hp=0;R.hs.clear();SFX.effort();SFX.beast()}}
  else if(R.ph===2){const v=Math.min(11.5,4+R.t*26);R.l+=v*dt;for(const e of[a,b]){e.st='ram';e.mvx=s()*v;e.mvz=c()*v}if(Math.random()<dt*40)burst(2,a.x,.08,a.z,1.6,DST,.08,.5,3);if((R.st=(R.st||0)-dt)<=0){R.st=.13;ring('step',.9,.8)}
   const X=a.x-Math.cos(R.yaw)*LOGX*.5,Z=a.z+Math.sin(R.yaw)*LOGX*.5,near=(o,w)=>{const x=o.x-X,z=o.z-Z,f=x*s()+z*c();return f>-2.4&&f<1.75&&Math.abs(x*c()-z*s())<w};
   if(!R.hp&&P.st!=='die'&&near(P,.86)){R.hp=1;strike(a,{unp:1,big:1})}
   for(const e of foes())if(e!==a&&e!==b&&!R.hs.has(e)&&near(e,.62+TY[e.ty].rad)){R.hs.add(e);const x=e.x-X,z=e.z-Z,k=x*c()-z*s()>0?1:-1;SFX.thud(1);if(TY[e.ty].big)hitFoe(e,s(),c(),{src:'boom',hard:1,n:2});else hitFoe(e,s()*.8+c()*k*.6,c()*.8-s()*k*.6,{src:'boom',hard:1,kb:8,how:'none'})}
   const h={x:a.x+s()*1.0,z:a.z+c()*1.0},x0=h.x,z0=h.z;const wall=collide(h,.35)||rim(x0,z0)<.7;
   if(wall||R.l>13){R.ph=0;R.cd=rnd(2.2,1.4);if(wall){/* the beam meets stone: both stand and cannot feel their hands */SFX.slam();SFX.oak();shake=Math.max(shake,.7);quake(x0,z0,1.6,1);burst(30,x0,1,z0,4,DST,.12,.8,7);burst(14,x0,1,z0,5,WDC,.07,.6,7);for(const e of[a,b])stagger(e,2.1,-s(),-c(),2)}else for(const e of[a,b]){calm(e,.5);e.mvx*=.4;e.mvz*=.4}}}
  else{R.yaw=a.yaw;for(const e of[a,b])if(e.st==='atk'||e.st==='run')calm(e,.5)}
  /* the second goes where the beam goes */const x=a.x-s()*GAPX,z=a.z-c()*GAPX,k=1-Math.exp(-dt*(R.ph===2?60:12));if(R.ph)a.yaw=R.yaw;b.x+=(x-b.x)*k;b.z+=(z-b.z)*k;b.yaw+=angd(b.yaw,a.yaw)*Math.min(1,dt*14)}
 rams=rams.filter(R=>!R.end);
 for(const q of logs){q.t+=dt;if(q.y>.17){q.v-=11*dt;q.y+=q.v*dt;if(q.y<=.17){q.y=.17;if(q.v<-1.2){SFX.thud(1);SFX.oak();burst(16,q.x,.1,q.z,3,DST,.10,.6,5);q.v*=-.22;q.y=.175}else q.v=0}}}logs=logs.filter(q=>q.t<7)}
/* ---------- what they do ---------- */
const lightless=e=>foes().filter(v=>v!==e&&!v.boss&&!'κμβ'.includes(v.ty)&&!v.rm&&!(v.wdB&&!v.wdB.gone)&&v.st!=='kneel'&&dst(v,e)<13).sort((a,b)=>(TY[b.ty].big?6:0)+(b.el?3:0)-(TY[a.ty].big?6:0)-(a.el?3:0)+(dst(a,P)-dst(b,P))*.4);
function special5(e){const n=e.an;if(n==='k1_'){const v=lightless(e)[0];if(v){v.wdB=e;e.wdA=v;e.wdF=time+.6;SFX.ward();burst(24,v.x,1.3,v.z,1.8,PALE,.07,.7,-1);rings.push({x:v.x,y:1.2,z:v.z,t:.2})}return 1}if(n==='k2_'){shoot(e,'orb');return 1}if(n==='mu1'){throwDisc(e);return 1}return 0}
Object.assign(WAYS,{
 κ(e,dt,d,ty,ok){const v=e.wdA&&!e.wdA.gone&&E.includes(e.wdA)&&e.wdA.wdB===e?e.wdA:(e.wdA=null);
  if(ok&&!v&&lightless(e).length){begin(e,'k1_',AT.k1_.w*pace());return[0,ty,ty]}
  if(ok&&!v&&d>3&&d<12&&time-lastA>.8&&!blind(e)){lastA=time;begin(e,'k2_',AT.k2_.w*pace());return[0,ty,ty]}
  /* she keeps behind him, and never far: she must be reached, not hunted */
  if(v){const l=dst(v,P)||1,k=l<3.5?4.4:3.2,x=v.x+(v.x-P.x)/l*k,z=v.z+(v.z-P.z)/l*k,q=Math.hypot(x-e.x,z-e.z);if(rim(x,z)>1.4)return q>.5?[Math.min(e.spd*1.15,q*3),Math.atan2(x-e.x,z-e.z),ty]:[0,ty,ty]}
  if(d<5.5)return[e.spd,rim(e.x,e.z)<2.2?hub(e)+e.side*.9:ty+Math.PI+e.side*.6,ty];if(d>9)return[e.spd,ty,ty];return[1.2,ty+e.side*1.5,ty]},
 μ(e,dt,d,ty,ok){if(e.dsc&&!discs.includes(e.dsc)){e.dsc=null;e.hid[18]=0}if(e.dsc)return[1.0,ty+e.side*1.5,ty];
  const h=slip_(e,d,ty);if(h)return h;if(ok&&d>3.2&&d<11.5&&time-lastA>.5&&!blind(e)){lastA=time;begin(e,'mu1',AT.mu1.w*pace());return[0,ty,ty]}
  if(d<6)return[e.spd*1.05,rim(e.x,e.z)<2.2?hub(e)+e.side*.9:ty+Math.PI+e.side*.6,d<4?ty+Math.PI:ty];if(d>9.5)return[e.spd,ty,ty];if(Math.random()<dt*.4)e.side*=-1;return[1.7,ty+e.side*1.5,ty]},
 β(e,dt,d,ty,ok){if(e.kg){if((e.szT=(e.szT||0)-dt)<=0){e.szT=.55;ring('sizzle',.42,1.15,0,e)}if(d<2.3&&P.st!=='exec'){e.kg=0;e.hid[19]=1;const s=Math.sin(e.yaw),c=Math.cos(e.yaw);keg(e.x+s*.7,e.z+c*.7,1.15);e.away=time+1.7;e.cd=2;return[0,ty,ty]}return[e.spd*(d<9?1.12:1),ty+(d>5?e.side*.18:0),ty]}
  if(e.away>time){const a=rim(e.x,e.z)<2.4?hub(e)+e.side*1.2:ty+Math.PI;return[e.spd*1.1,a,a]}return 0},
 τ(e,dt,d,ty,ok){const R=e.rm;if(!R)return 0;if(e===R.b)return[R.a.sp||0,R.a.yaw,R.a.yaw];
  const turn=e.yaw+cl(angd(e.yaw,ty),-1.7*dt,1.7*dt);e.yaw=turn;R.yaw=turn;
  if(R.cd<=0&&d>4&&d<12&&P.st!=='die'&&P.st!=='exec'&&Math.abs(angd(turn,ty))<.35&&!blind(e)&&seen(e)&&time>bossT){bossT=time+1.3;R.ph=1;R.t=0;SFX.effort();return[0,turn,turn]}
  if(d<5.2)return[2.0,turn+Math.PI,turn];if(d>9.5)return[e.spd,turn,turn];return[1.3,turn,turn]}});
function lateTick(dt){kegsTick(dt);discsTick(dt);ramsTick(dt);for(const e of E){if(e.wdB&&(e.wdB.gone||!E.includes(e.wdB))){/* the thread is cut: he staggers, bare */e.wdB=null;burst(18,e.x,1.4,e.z,3,PALE,.06,.6,2);rings.push({x:e.x,y:1.2,z:e.z,t:.1});ring('zglass',.5,.9);if(!TY[e.ty].big&&e.st==='move')stagger(e,.7,0,0,0)}
  if(e.ty==='β'&&e.kg&&!e.ld&&e.st!=='rise'&&Math.random()<dt*42&&room(250)){const h=bpt(e.M,19,0,.24,.30);parts.push({x:-h[0],y:h[1],z:h[2],vx:rnd(1.2,-1.2),vz:rnd(1.2,-1.2),vy:rnd(1.8,.4),c:SPK[Math.random()*3|0],s:rnd(.06,.03),l:rnd(.45,.2),g:4})}}}
const clearLate=()=>{kegs=[];discs=[];rams=[];logs=[]};
/* ---------- how they look ---------- */
function lateForge(){prism(0,0,-.25,0,.165,.208,12,23);prism(0,0,0,.25,.208,.165,12,23);for(const y of[-.21,-.075,.075,.21])prism(0,0,y-.016,y+.016,.216-Math.abs(y)*.17,.216-Math.abs(y)*.17,12,24);prism(0,0,.245,.256,.150,.150,12,23);tube([[0,.25,0],[.03,.32,.02],[.09,.37,.03]],[.014,.013,.010],5,24);MESH.keg=pile();
 /* the beam: rough oak, four bands, a blunt head of iron */
 tube([[0,0,-2.05],[.012,.01,-1],[-.01,0,0],[.01,.012,1],[0,0,1.62]],[.135,.150,.158,.160,.158],10,23);for(const z of[-1.7,-.75,.55,1.28])tube([[0,0,z-.045],[0,0,z+.045]],[.176,.176],10,24);tube([[0,0,1.52],[0,0,1.70],[0,0,1.96],[0,0,2.08]],[.185,.215,.200,.090],10,24);for(let i=0;i<5;i++){const a=i*1.257;tube([[Math.sin(a)*.19,Math.cos(a)*.19,1.78],[Math.sin(a)*.25,Math.cos(a)*.25,1.90],[Math.sin(a)*.27,Math.cos(a)*.27,2.08]],[.040,.030,.004],5,24)}for(const z of[-.95,.95])for(const e of[-1,1])tube([[e*.13,.02,z],[e*.24,-.02,z]],[.022,.022],5,24);MESH.beam=pile();
 /* the moon */
 const rg=(R,r,m)=>{const L=[];for(let i=0;i<=22;i++){const a=i/22*TAU;L.push([Math.sin(a)*R,0,Math.cos(a)*R])}tube(L,L.map(()=>r),5,m)};rg(.42,.026,24);rg(.36,.016,24);rg(.13,.018,24);for(let i=0;i<9;i++){const a=i*.698,f=(r,b)=>[Math.sin(a+b)*r,0,Math.cos(a+b)*r];tube([f(.41,0),f(.48,.08),f(.53,.22),f(.53,.40)],[.030,.026,.016,.003],4,24);if(i%3===0)tube([f(.13,0),f(.24,.25),f(.36,.1)],[.018,.014,.012],4,24)}MESH.disc=pile()}
function lateDraw(D){let n=0;for(const q of kegs){n=1;const k=q.t/q.T;D(MESH.keg,q.x,.26+.02*Math.sin(q.t*60)*k,q.z,q.a,q.a,.05*Math.sin(q.t*44)*k,1.12+.06*k*k)}
 for(const q of discs){n=1;D(MESH.disc,q.x,1.16+.05*Math.sin(q.t*9),q.z,q.sp*(q.ph===1?.7:1)*q.s,q.a+1.57,.16*q.s,1.06)}
 for(const R of rams){if(R.a.ld||R.a.st==='rise'&&R.a.rt<.3)continue;n=1;const[x,z,y]=logAt(R),d=R.a.st==='stag'?.16:0;D(MESH.beam,x,.99*R.a.sc-d+.018*Math.sin(R.a.gph*TAU*2),z,y,y+1.57,0,1)}
 for(const q of logs){n=1;D(MESH.beam,q.x,q.y-.6*cl((q.t-6)/1,0,1),q.z,q.yaw,q.yaw,Math.min(1.2,q.t*2),1)}return n}
/* the lane of the charge */
function lateSigns(D){for(const R of rams)if(R.ph===1||R.ph===2&&R.t<.18)D(R.a.x+Math.sin(R.yaw)*1.2,R.a.z+Math.cos(R.yaw)*1.2,Math.sin(R.yaw),Math.cos(R.yaw),1,.92,reach_(R.a.x,R.a.z,Math.sin(R.yaw),Math.cos(R.yaw),12.5),R.ph===1?R.t/.98:1,1);
 for(const q of discs)if(q.ph===1){const e=q.e,X=e.gone?q.x0:e.x,Z=e.gone?q.z0:e.z,l=Math.hypot(X-q.x,Z-q.z)||1;D(q.x,q.z,(X-q.x)/l,(Z-q.z)/l,1,.40,l+(e.gone?4:0),q.t/.24,Math.min(1,q.t*9))}}
function lateMarks(pt){for(const v of E){const e=v.wdB;if(!e||e.gone||v.ld&&e.ld)continue;const h=bpt(e.M,18,0,.38,0),F=v.wdF>time,x1=v.x,y1=1.30*v.sc,z1=v.z;for(let i=0;i<52;i++){const u=i/51,s=Math.sin(u*Math.PI),w=Math.sin(u*9+time*4)*.05*s,b=.5+.5*Math.sin(u*20-time*9);pt(mix(-h[0],x1,u)+w,mix(h[1],y1,u)+.30*s,mix(h[2],z1,u)-w,(F?.050:.026)+.014*b,F||b>.8?[1,1,.97]:[.55,.74,1])}
  /* a ring of small moons goes round him */for(let i=0;i<9;i++){const a=time*1.9+i*.698;pt(v.x+Math.sin(a)*.62*v.sc,.95*v.sc+.28*Math.sin(a*2+time),v.z+Math.cos(a)*.62*v.sc,.050,[.72,.86,1])}}
 for(const q of discs)for(let i=0;i<30;i++){const a=q.sp*-1.3+i*.2094,r=i%3?.46:.54;pt(q.x+Math.sin(a)*r,1.17,q.z+Math.cos(a)*r,i%3?.040:.050,i%3?[.66,.82,1]:[1,1,.96])}}
/* ---------- when they come ---------- */
/* the temple: the keeper from the thirteenth, the thrower from the seventeenth; more of them the farther */
const lateElves=()=>{const L=[];if(wave===13)L.push('κ');if(wave>13)for(let i=0;i<1+((wave-14)/6|0);i++)L.push('κ');if(wave===17)L.push('μ');if(wave>17)for(let i=0;i<1+((wave-18)/5|0);i++)L.push('μ');return L};
const lateMen=()=>{const L=[];if(wave===13)L.push('β');if(wave>13)for(let i=0;i<2+((wave-14)/4|0);i++)L.push('β');if(wave===17)L.push('τ');if(wave>17)for(let i=0;i<1+((wave-18)/5|0);i++)L.push('τ');return L};
const lateFits=t=>{const n=E.filter(e=>e.ty===t&&!e.gone).length;return t==='τ'?!rams.length&&n<2:n<(t==='β'?(wave<20?1:2):wave<23?1:2)};
