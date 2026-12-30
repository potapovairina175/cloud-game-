/* ---------- the people of the temple ----------
   p priest: gives others a skin of light that takes one blow; when he dies, it goes out on all of them. Kill him first.
   j spear maiden: strikes from afar and springs away once. Dash after her, or pull her in.
   lord: a duel. In guard he turns every blow aside and answers; he is open while he strikes and when his last thrust finds nobody.
   druid: living roots break the floor. While they stand they feed him; cut them first.
   w the king of the elves: fights alone, then calls his guard, then burns with the last light. */
Object.assign(KD,{p:{...EL,sc:1.02,gs:.18,cloth:[[.34,.31,.24],[.32,.29,.225],[.70,.62,.44]]},j:{...EL,sc:1.02,gs:.46,cloth:[[.085,.19,.175],[.075,.17,.16],[.55,.24,.10]]},lord:{...EL,sc:1.26,gs:.48,cloth:[[.30,.29,.25],[.055,.13,.085],[.42,.05,.045]]},druid:{...EL,sc:1.22,gs:.18,cloth:[[.12,.145,.075],[.095,.120,.060],[.60,.60,.55]]}});
Object.assign(IDLE,{p:IDLE.m,druid:IDLE.m,j:pose(HU+'lw=1;py=-.55;cy=-1.0;cp=.10;hy=.34;gr=-.10,1.14,.34;bd=.02,.34,.94;lh=0,1,0;fl=-.14,.085,-.18;fr=.15,.085,.22;yl=-.75;yr=.05'),
 lord:pose(HU+'lw=1;py=-.50;cy=-.92;cp=.06;hy=.30;gr=-.06,1.14,.36;bd=.10,.46,.88;lh=0,1,0;fl=-.17,.085,-.20;fr=.19,.085,.24;yl=-.75;yr=.10')});
TR.bless=track('p',TR.bless.src,0);TR.porb=track('p',TR.atkm.src,0);TR.dcast=track('druid',TR.atkm.src,0);TR.dcall=track('druid',TR.bless.src,0);TR.jthrust=track('j',TR.cthrust.src,0);
for(const[a,b]of[['lslash','slash'],['lback','back'],['lleap','leap']])TR[a]=track('lord',rebase(TR[b],'lord','').src.map(([t,s])=>[t,s&&!s.includes('lw=')?'lw=1;'+s:s]),0);TR.lthrust=track('lord',TR.cthrust.src,0);
Object.assign(TY,{p:{sp:3.2,rad:.31,cost:2,h:1.85},j:{sp:4.7,rad:.30,cost:1.4,h:1.85},lord:{sp:4.7,rad:.46,cost:30,h:2.35,big:1,pm:12},druid:{sp:3.4,rad:.42,cost:30,h:2.3,big:1,pm:16}});TY.w.pm=14;
Object.assign(REST,{p:[2.6,1.8],j:[1.3,.6],lord:[.9,.4],druid:[1.5,.9]});Object.assign(NAMES,{lord:'Военачальник эльфов',druid:'Верховный друид',w:'Король эльфов'});
Object.assign(AT,{p1:{tr:'bless',hit:.98,end:1.35,w:1.05,rng:14,x:1,far:1},p2:{tr:'porb',hit:.70,end:1.15,w:1.0,rng:12,x:1,far:1},j1:{tr:'jthrust',hit:.435,end:.85,w:.92,rng:6.2,reach:4.5,arc:.26,min:1.3},
 lr1:{tr:'lslash',hit:.375,end:.46,w:.86,rng:5.4,reach:3.7,arc:1.4,nx:'lr2'},lr2:{tr:'lback',hit:.25,end:.42,w:.60,rng:4,reach:3.7,arc:1.4,nx:'lr3'},lr3:{tr:'lthrust',hit:.435,end:1.05,w:.82,rng:9,reach:4.3,arc:.36,lun:15,open:1},lr4:{tr:'lleap',hit:.62,end:1.05,w:1.05,rng:12,unp:1,r:2.7,o:0,open:1,j:1},lr5:{tr:'lback',hit:.25,end:.70,w:.52,rng:4,reach:3.5,arc:1.2},
 dr1:{tr:'dcall',hit:.98,end:1.4,w:1.0,rng:20,x:1},dr2:{tr:'dcast',hit:.70,end:1.1,w:.85,rng:20,x:1},dr3:{tr:'dcast',hit:.70,end:1.1,w:.95,rng:16,x:1},w8:{tr:'wback',hit:.25,end:.80,w:.80,rng:20,x:1}});
Object.assign(PICK,{p:()=>'p2',j:()=>'j1',lord:()=>'lr1',druid:()=>'dr2'});Object.assign(FANS,{dr3:[5,1.2]});
/* ---------- living roots ---------- */
let roots=[];
const unroot=q=>{const i=cols.indexOf(q.c);if(i>=0)cols.splice(i,1)};
function plant(x,z){if(roots.length>=5||Math.hypot(x,z)>24||Math.hypot(x-P.x,z-P.z)<.9||cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.9))return;const c=[x,z,.52];cols.push(c);roots.push({x,z,c,t:0,hp:1,a:rnd(TAU),s:rnd(1.15,.9)});burst(26,x,.2,z,4,DST,.13,.8,8);SFX.thud(1)}
/* any edge that reaches them cuts them. pw: how strong the blow is */
function hew(a,R,arc,pw){if(roots.length)for(const q of roots){const x=q.x-P.x,z=q.z-P.z,d=Math.hypot(x,z)-.45;if(d<R&&(a===null||d<.6||Math.abs(angd(a,Math.atan2(x,z)))<arc)){q.hp-=pw;q.hit=1;SFX.hit();spray(10,q.x,1,q.z,x,z,3,1);burst(14,q.x,1.1,q.z,3.4,GREEN_,.08,.6,6);shake=Math.max(shake,.35);if(q.hp<=0){q.end=1;unroot(q);rootCut(q);SFX.bones();burst(34,q.x,.9,q.z,5,DST,.13,.9,8);burst(20,q.x,1.4,q.z,3,GREEN_,.09,.9,-1);P.wh=Math.min(WHEEL,P.wh+1)}}}roots=roots.filter(q=>!q.end);if(BLADES.length)cutBlade(a,R,arc)}
const GREEN_=[[.30,.95,.45],[.18,.60,.28],[.55,1,.60]],PALE=[[.86,.94,1],[.62,.76,.92],[1,1,.92]];
/* ---------- what they do ---------- */
const halo_=e=>foes().filter(v=>v!==e&&v.ty!=='p'&&!v.boss&&!v.halo&&(v.hlT||0)<time&&dst(v,e)<11).sort((a,b)=>(TY[b.ty].big?1:0)-(TY[a.ty].big?1:0)||dst(a,P)-dst(b,P));
function special3(e){const n=e.an;if(n==='p1'){SFX.ward();for(const v of halo_(e).slice(0,wave>11?4:3)){v.halo=e;burst(16,v.x,1.3,v.z,1.6,PALE,.06,.6,-1);rings.push({x:v.x,y:1.1,z:v.z,t:.35})}return 1}
 if(n==='p2'){shoot(e,'orb');return 1}
 if(n==='dr1'){/* a furrow of roots runs to where he is */SFX.beast();const k=2+deep(e);for(let i=0;i<k;i++){const a=i/k*TAU+rnd(1),R=rnd(6,3.6);const o={x:P.x+Math.sin(a)*R,z:P.z+Math.cos(a)*R};collide(o,.7);sink(o.x,o.z,1.25,1.0,'root',e,i*.14)}return 1}
 if(n==='dr2'){SFX.orb();for(let i=0;i<3+deep(e);i++){const[x,z]=ahead(.75+i*.34);sink(x,z,1.75,.95,'thorn',e,i*.36)}return 1}
 if(n==='dr3'){fan(e,5,1.2,11);return 1}
 if(n==='w8'){SFX.orb();SFX.ward();for(let i=0;i<7;i++){const[x,z]=ahead(.5+i*.28);sink(x+rnd(1.4,-1.4),z+rnd(1.4,-1.4),1.6,.95,'light',e,i*.26)}return 1}return 0}
Object.assign(WAYS,{
 p(e,dt,d,ty,ok){if(e.cu)return 0;if(ok&&time-lastA>.4){if(halo_(e).length){lastA=time;begin(e,'p1',AT.p1.w*pace());return[0,ty,ty]}if(d>3&&d<12&&!blind(e)&&Math.random()<dt*1.5){lastA=time;begin(e,'p2',AT.p2.w*pace());return[0,ty,ty]}}
  if(d<7)return[e.spd*1.1,rim(e.x,e.z)<2.2?hub(e)+e.side*.9:ty+Math.PI+e.side*.6,d<4.5?ty+Math.PI:ty];if(d>11)return[e.spd,ty,ty];if(Math.random()<dt*.4)e.side*=-1;return[1.3,ty+e.side*1.5,ty]},
 j(e,dt,d,ty,ok){if(d<2.9&&d>1.9&&!(e.hop>time)&&P.st!=='dash'&&P.st!=='atk'){/* one spring back; the next only much later */e.hop=time+3.4;const s=Math.sin(ty),c=Math.cos(ty);if(rim(e.x-s*3.5,e.z-c*3.5)>.8){e.kx=-s*17;e.kz=-c*17;e.cd=Math.max(e.cd,.25);burst(8,e.x,.1,e.z,2,DST,.06,.4,4);SFX.swing(0)}return[0,ty,ty]}
  if(ok&&d<AT.j1.rng&&d>1.3){const w=turnFor(AT.j1.w*pace());if(w){begin(e,'j1',w);return[0,ty,ty]}}if(e.fan>0&&d>6.5)return 0;if(d>5.2)return[e.spd*(d>8?1.3:.9),ty,ty];if(d<3.4)return[e.spd*.7,ty+Math.PI-e.side*.5,ty];return[1.7,ty+e.side*1.5,ty]},
 lord(e,dt,d,ty,ok){if(ok){if(!e.horn&&deep(e)>0){e.horn=1;SFX.horn();queue.push('g','b','b','g');e.cd=.7;return[0,ty,ty]}if(d>5.8&&d<12&&(Math.random()<.45||deep(e)>1)){go_(e,'lr4');return[0,ty,ty]}if(d<5.4){go_(e,'lr1');return[0,ty,ty]}}
  return d>3.8?[e.spd*(d>7?1.35:1),ty,ty]:d<2.4?[e.spd*.8,ty+Math.PI,ty]:[1.7,ty+e.side*1.45,ty]},
 druid(e,dt,d,ty,ok){const n=roots.length;if(n&&e.st==='move'){e.pt=Math.max(0,e.pt-dt*.42*n)}
  /* caught up with, he sinks into the ground and comes out where a root stands far away: another reason to cut them */
  if(d<3.3&&n&&time>(e.snT||0)&&P.st!=='exec'){const q=roots.filter(q=>q.t>.6&&Math.hypot(q.x-P.x,q.z-P.z)>5.5)[0];if(q){e.snT=time+7;for(const[x,z]of[[e.x,e.z],[q.x,q.z]]){burst(34,x,.8,z,3.4,GREEN_,.09,.8,2);burst(24,x,.2,z,4,DST,.13,.8,7)}SFX.orb();SFX.thud(1);const a=Math.atan2(-q.x,-q.z);e.x=e.px=q.x+Math.sin(a)*1.4;e.z=e.pz=q.z+Math.cos(a)*1.4;e.cl&&e.cl.forEach(c=>c.on=0);e.cd=Math.max(e.cd,.5);return[0,ty,ty]}}
  if(ok&&d<20){const L=n<2+deep(e)&&e.la!=='dr1'?'dr1':d<14&&e.la==='dr2'?'dr3':'dr2';go_(e,L);return[0,ty,ty]}
  if(d<6)return[e.spd*(d<3.4?1.5:1.1),rim(e.x,e.z)<2.4?hub(e)+e.side*.9:ty+Math.PI+e.side*.6,ty];if(d>11)return[e.spd,ty,ty];if(Math.random()<dt*.3)e.side*=-1;return[1.4,ty+e.side*1.5,ty]},
 w(e,dt,d,ty,ok){if(!e.boss)return 0;if(deep(e)>0&&!e.horn){e.horn=1;SFX.horn();queue.push('k','g','g')}if(ok&&deep(e)>1&&time>(e.lgT||0)&&!sinks.length){e.lgT=time+7;go_(e,'w8');return[0,ty,ty]}return 0}});
/* the commander in guard: from the front nothing passes, and the answer is quick */
const guards=(e,ux,uz,o)=>e.ty==='lord'&&e.st==='move'&&!o.hard&&P.wrath<=0&&(o.n??1)<3&&Math.abs(angd(e.yaw,Math.atan2(-ux,-uz)))<1.15;
function riposte(e,ux,uz){if(worn(e,ux,uz))return;SFX.clang();burst(18,e.x-ux*.6,1.35,e.z-uz*.6,4,SPK,.05,.5,6);jolt(e,ux,uz,.3,0);P.kx-=ux*5;P.kz-=uz*5;hitstop=.04;if(time>(e.rpT||0)&&time>bossT-.2){e.rpT=time+1.6;e.yaw=toYaw(e,P);begin(e,'lr5',.56);lastT=Math.max(lastT,time+.56)}}
function kingdomTick(dt){witsTick(dt);for(const e of E)if(e.halo&&(e.halo.gone||!E.includes(e.halo))){e.halo=null;burst(6,e.x,1.3,e.z,1.4,PALE,.05,.5,1)}
 if(roots.length&&!E.some(e=>e.ty==='druid'&&!e.gone)){for(const q of roots){unroot(q);burst(20,q.x,.9,q.z,3,DST,.12,.8,6)}roots=[]}for(const q of roots)q.t+=dt}
const clearKingdom=()=>{for(const q of roots)unroot(q);roots=[]};
/* threads of light from the priest, threads of sap to the druid */
function kingdomMarks(pt){const th=(a,b,c0,c1,n,s)=>{for(let i=0;i<n;i++){const u=(i/n+time*.22*s+1)%1,k=Math.sin(u*Math.PI);pt(mix(a[0],b[0],u),mix(a[1],b[1],u)+.45*k,mix(a[2],b[2],u),.030+.028*k,i%3?c0:c1)}};
 for(const e of E)if(e.halo&&!e.halo.gone){const h=bpt(e.halo.M,18,0,.88,0);th([-h[0],h[1],h[2]],[e.x,1.5*e.sc,e.z],[.62,.78,.95],[1,1,.95],16,1)}
 if(roots.length){const e=E.find(e=>e.ty==='druid'&&!e.gone);if(e)for(const q of roots)if(q.t>.4)th([q.x,1.7,q.z],[e.x,1.6,e.z],[.22,.80,.36],[.65,1,.70],22,1)}}
function rootsDraw(D){for(const q of roots){const k=Math.min(1,q.t*3.2),b=1+.22*Math.max(0,1-q.t*2.4);const[l,w]=lean_(q);D(MESH.root,q.x,-.15-(1-k)*2.4,q.z,q.a,l,w,q.s*b)}}
