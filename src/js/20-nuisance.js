/* ---------- those who spoil a god's life ----------
   Each breaks one habit and has one clear answer.
   l hunter: he rolls away from the first blow and throws a hook. It tears the god off his feet and brings him under the blade: dash in time, or strike first.
   i pikeman: sets the pike against a dash. Come from the side, knock the pike away or throw a body.
   e priest: rare. While his thread of light holds, the god has nothing but his steel and one dash: no hand, no meal, no wheel, no wrath. Killed, he leaves the god hungry at once.
   d knight of the great sword: a wide blow that nothing interrupts.
   o knight of the wall: covers the shooters with a door of oak. Go round him, or break it with the wheel or a body. */
Object.assign(KD,{l:{...EL,sc:1.04,gs:0,cloth:[[.105,.098,.060],[.090,.080,.050]]},i:{...EL,sc:1.03,gs:.52,cloth:[[.30,.20,.06],[.20,.035,.03]]},e:{...EL,sc:1.04,gs:.34,cloth:[[.115,.085,.135],[.105,.080,.125],[.120,.075,.130]]},
 d:{...EL,sc:1.17,gs:.17,cloth:[[.060,.055,.075],[.055,.050,.070],[.075,.065,.095]]},o:{...EL,sc:1.14,gs:0,cloth:[[.40,.37,.30],[.37,.34,.28],[.36,.33,.27]]}});
Object.assign(IDLE,{l:pose(HU+'pel=0,.85,0;py=.35;cy=.40;cp=.20;gr=.36,.92,.18;bd=.25,.30,.92;lh=-.24,1.02,.34;bl=-.1,.4,.9;fl=-.17,.085,.22;fr=.18,.085,-.20;yr=.7'),
 i:pose(HU+'lw=1;py=-.55;cy=-1.0;cp=.10;hy=.34;gr=-.10,1.10,.32;bd=.05,.62,.78;lh=0,1,0;fl=-.14,.085,-.18;fr=.15,.085,.22;yl=-.75;yr=.05'),
 e:pose(HU+'pel=0,.90,0;cp=.03;gr=.36,1.14,.22;bd=.02,1,.04;lh=-.22,1.22,.34;bl=0,1,.3'),
 d:pose(HU+'lw=1;py=.38;cy=.42;cp=.10;gr=.26,1.02,.22;bd=.30,.80,-.52;lh=0,.8,.3;fl=-.18,.085,.22;fr=.20,.085,-.22;yr=.75'),
 o:pose(HU+'pel=0,.835,-.02;py=.24;cy=.22;cp=.14;fl=-.14,.085,.24;fr=.18,.085,-.20;yr=.8;gr=.44,1.06,.04;bd=.18,.86,.46;lh=-.10,1.10,.46;bl=0,.02,1')});
/* the pike set against the runner: butt to the ground, point at his chest */
const BRACE=pose('lw=1;pel=0,.70,-.10;pp=.10;py=-.60;cy=-.85;cp=.26;hp=-.10;hy=.5;gr=.10,.98,.34;bd=0,.16,.99;fl=-.15,.085,.30;fr=.20,.085,-.34;yl=-.5;yr=.5',IDLE.i);
{const LG='pel=0,.79,.20;fr=.17,.085,.56;tl=.55;fl=-.15,.13,-.22;';
TR.lwhirl=track('l',[[0,''],[.14,'cy=.55;py=.3;cp=-.04;gr=.36,1.62,-.10;bd=-.4,.5,-.8;lh=-.34,1.16,.40;pel=0,.87,-.05'],[.24,'cy=.50;py=.3;cp=-.06;gr=.30,1.74,.02;bd=.85,.35,.4;lh=-.34,1.18,.40;pel=0,.88,-.05'],[.34,'cy=.55;py=.3;cp=-.05;gr=.36,1.70,-.10;bd=-.75,.4,-.5;lh=-.34,1.18,.40;pel=0,.88,-.06'],[.45,'cy=.75;py=.4;cp=-.08;gr=.44,1.60,-.24;bd=.3,.5,-.8;lh=-.36,1.20,.40;pel=0,.87,-.10'],[.53,LG+'cy=-.75;py=-.4;cp=.30;gr=.04,1.32,.70;bd=0,.12,1;lh=-.40,1.0,-.10'],[.90,LG+'cy=-.70;py=-.4;cp=.26;gr=.05,1.28,.66;bd=0,.12,1;lh=-.16,1.12,.42'],[1.3,'']],0);
TR.lrip=track('l',TR.vmace.src.map(([t,k])=>[t,k?k.replace(/lh=[^;]*;?/g,'lh=-.34,1.08,.22;').replace(/bl=[^;]*;?/g,''):k]),0);
TR.ithrust=track('i',TR.cthrust.src,0);TR.ishove=track('i',TR.cbutt.src,0);
TR.ejudge=track('e',[[0,''],[.35,'cp=-.14;hp=-.25;gr=.30,1.56,.20;bd=.02,1,-.05;lh=-.42,1.60,.16;pel=0,.92,-.03'],[.80,'cp=-.20;hp=-.35;gr=.28,1.66,.16;bd=.02,1,-.08;lh=-.44,1.72,.10;pel=0,.93,-.04'],[.92,'cp=.34;hp=.1;gr=.22,1.02,.42;bd=.02,1,.12;lh=-.16,1.05,.60;pel=0,.80,.06'],[1.15,'cp=.32;hp=.1;gr=.22,1.02,.42;bd=.02,1,.12;lh=-.16,1.05,.60;pel=0,.80,.06'],[1.5,'']],0);
for(const[a,b]of[['dslash','slash'],['dback','back'],['dsmash','smash']])TR[a]=rebase(TR[b],'d','');for(const k of['dslash','dback','dsmash'])TR[k]=track('d',TR[k].src.map(([t,s])=>[t,s&&!s.includes('lw=')?'lw=1;'+s:s]),0);
TR.omace=track('o',TR.vmace.src,0);TR.obash=track('o',TR.vbash.src,0)}
Object.assign(TY,{l:{sp:4.2,rad:.33,cost:2,h:1.85},i:{sp:3.7,rad:.33,cost:1.6,h:1.9},e:{sp:3.3,rad:.32,cost:2.6,h:2},d:{sp:3.8,rad:.48,cost:6,h:2.2,big:1,pm:6},o:{sp:4.0,rad:.50,cost:6,h:2.2,big:1,pm:6}});
Object.assign(REST,{l:[1.6,.9],i:[1.5,.8],e:[3.0,2.0],d:[1.2,.6],o:[1.5,.8]});
Object.assign(AT,{l1:{tr:'lwhirl',hit:.52,end:1.2,w:1.10,rng:11,x:1,far:1},l2:{tr:'lrip',hit:.495,end:.95,w:.90,rng:3.6,reach:2.3,arc:1.0},
 i1:{tr:'ithrust',hit:.435,end:.90,w:.98,rng:6.0,reach:4.6,arc:.27,min:2.0},i2:{tr:'ishove',hit:.395,end:.82,w:.82,rng:2.4,reach:2.2,arc:1.0},
 e1:{tr:'ejudge',hit:.90,end:1.45,w:1.25,rng:14,x:1,far:1},
 d1:{tr:'dslash',hit:.375,end:.55,w:1.02,rng:5.0,reach:3.9,arc:1.6,nx:'d2',nxp:.75},d2:{tr:'dback',hit:.25,end:.85,w:.70,rng:4,reach:3.9,arc:1.6},d3:{tr:'dsmash',hit:.41,end:.95,w:1.05,rng:4.2,unp:1,r:2.5,o:2.6,open:1},
 o1:{tr:'omace',hit:.495,end:1.0,w:.95,rng:4.0,reach:2.8,arc:1.0},o2:{tr:'obash',hit:.455,end:.95,w:.90,rng:5.8,reach:2.5,arc:.85,lun:14}});
Object.assign(PICK,{l:()=>'l2',i:(e,d)=>d<2.3?'i2':'i1',e:()=>'e1',d:()=>Math.random()<.35?'d3':'d1',o:(e,d)=>!e.noSh&&d>3&&Math.random()<.55?'o2':'o1'});
Object.assign(FANS,{l1:[1,0]});
Object.assign(NEWS,{l:'Ловчий! Зацепил крюком, уходи рывком',i:'Копейщик! На копьё не рвись, зайди сбоку',e:'Жрец! Пока держит нить, только удар и один рывок. Убей его',d:'Рыцарь с большим мечом! Его удар не прервать',o:'Рыцарь со щитом! Зайди сзади, бей после его удара или разруби щит'});
/* ---------- the chain ---------- */
const inFront=(e,w)=>Math.abs(angd(e.yaw,Math.atan2(P.x-e.x,P.z-e.z)))<w;
/* he throws where the god will be when the chain is out, a little short of it: whoever only walks is caught, whoever turns or dashes is not */
function aimHook(e){let x=P.x,z=P.z;for(let i=0;i<3;i++)[x,z]=ahead(Math.min(.52,Math.max(0,Math.hypot(x-e.x,z-e.z)-.8)/HKV+e.hkL)*.92);return Math.atan2(x-e.x,z-e.z)}
const HKV=23;function castHook(e){e.hkL=0;const a=e.yaw+cl(angd(e.yaw,aimHook(e)),-.10,.10);e.yaw=a;const q={k:'hook',x:e.x+Math.sin(a)*.8,y:1.35,z:e.z+Math.cos(a)*.8,vx:Math.sin(a)*HKV,vz:Math.cos(a)*HKV,l:.52,src:e};shots.push(q);e.hk=q;SFX.chain();SFX.swing(1)}
const LEAP_=.46;
function leash(e){if(P.leash||e.gone||!alive(e))return;if(P.st!=='eat')burstVic();dropChain();const a=toYaw(P,e);P.leash={e,t:0,v:Math.max(13,(dst(e,P)-1.9)/.46)};P.kx=P.kz=0;/* the blade is already raised while he flies; the others look on */begin(e,'l2',LEAP_+.46);lastT=Math.max(lastT,time+LEAP_+.60);lastA=Math.max(lastA,time+.5);SFX.pierce();SFX.chain();SFX.hurt&&0;shake=Math.max(shake,.7);punch=-.4;spray(26,P.x,1.2,P.z,Math.sin(a),Math.cos(a),4);}
function unleash(cut){const q=P.leash;if(!q)return;P.leash=null;const e=q.e;e.lcd=time+4;if(cut){SFX.clang();SFX.tear();burst(26,mix(P.x,e.x,.3),1.2,mix(P.z,e.z,.3),5,SPK,.05,.5,7);shake=Math.max(shake,.4);if(!e.gone&&alive(e)){const a=toYaw(P,e);stagger(e,1.4,Math.sin(a),Math.cos(a),4)}}}
/* only the wheel and the dash part the links: an ordinary swing does not */
const sever=(a,all)=>{if(P.leash&&all)unleash(1)};
/* ---------- the roll: head over heels, once in a life ---------- */
const BALL=pose('pel=0,.62,.04;pp=.35;cp=.95;hp=.55;py=0;cy=0;gr=.30,.62,.34;bd=.5,.3,.8;lh=-.24,.60,.36;bl=-.2,.4,.9;fl=-.13,.20,.10;fr=.14,.20,-.04',IDLE.l);
function tumble_(e,ux,uz){const w=s=>{const x=ux*.42-uz*s,z=uz*.42+ux*s,l=Math.hypot(x,z);return[x/l,z/l]},room_=v=>rim(e.x+v[0]*4.2,e.z+v[1]*4.2)-(cols.some(c=>Math.hypot(e.x+v[0]*2.5-c[0],e.z+v[1]*2.5-c[1])<c[2]+1)?5:0),a=w(1),b=w(-1),v=room_(a)>room_(b)?a:b;
 calm(e,0);e.hkN=1;e.st='roll';e.still=BALL;e.stillN=7;e.tbT=e.tbD=.50;e.tbx=v[0];e.tbz=v[1];e.kx=e.kz=0;SFX.swing(0);SFX.effort();burst(12,e.x,.1,e.z,2.4,DST,.08,.5,4)}
/* the whole of him turns round his middle. The bones keep x mirrored */
function somersault(e){const u=1-e.tbT/e.tbD,f=u*TAU,c=Math.cos(f),s=Math.sin(f),X=-e.tbx,Z=e.tbz,h=.62*e.sc,M=e.M,ox=-e.x,oz=e.z;for(let b=0;b<NB;b++)for(let k=0;k<12;k+=3){const j=b*12+k,t=k===9;let x=M[j]-(t?ox:0),y=M[j+1]-(t?h:0),z=M[j+2]-(t?oz:0);const a=x*X+z*Z,d=a*c+y*s-a;y=y*c-a*s;x+=X*d;z+=Z*d;M[j]=x+(t?ox:0);M[j+1]=y+(t?h-.10*Math.sin(u*Math.PI):0);M[j+2]=z+(t?oz:0)}}
/* food and hunger answer with nothing: the thread is seen, and it hums */
const choke_=()=>{SFX.dull();P.thF=time+.5};
/* ---------- how they move. Returns how fast, where to, where he looks; nothing means: like everybody else ---------- */
/* whoever carries a shield stands between the god and those who shoot */
const cover=(e,d,ty,who)=>{if(e.noSh||d<3.6||!ct)return 0;let b=null,m=11;for(const q of E)if(alive(q)&&who.includes(q.ty)&&!E.some(v=>v!==e&&v.cov===q&&!v.gone)){const l=dst(q,e);if(l<m){m=l;b=q}}e.cov=b;if(!b)return 0;const l=dst(b,P)||1,k=Math.min(l*.45,2),x=b.x+(P.x-b.x)/l*k,z=b.z+(P.z-b.z)/l*k,q=Math.hypot(x-e.x,z-e.z);return q>.5?[Math.min(e.spd*1.3,q*4),Math.atan2(x-e.x,z-e.z),ty]:[0,ty,ty]};
const WAYS={
 f(e,dt,d,ty){if(!e.cnt||time<e.cnt)return 0;e.cnt=0;if(d<4.6){lastT=Math.max(lastT,time+.66);begin(e,'f1',.66);return[0,ty,ty]}return 0},
 g(e,dt,d,ty){return cover(e,d,ty,'am')},
 v(e,dt,d,ty){return cover(e,d,ty,'xz')},
 /* the shadow never comes from the front: he walks round to the back and runs from there */
 s(e,dt,d,ty,ok){if(!ct||d<2.6||d>13||P.st==='dash')return 0;const b=angd(P.yaw,Math.atan2(e.x-P.x,e.z-P.z));if(Math.abs(b)>1.75){if(d<5)return[e.spd*.9,ty+Math.PI,ty];return ok?0:[1.6,ty+e.side*1.5,ty]}if(e.shy===undefined)e.shy=time;if(time-e.shy>6)return 0;const s=b>0?1:-1,t=P.yaw+b+s*.5,x=P.x+Math.sin(t)*7,z=P.z+Math.cos(t)*7;return[e.spd*1.35,Math.atan2(x-e.x,z-e.z),ty]},
 /* the banner is held behind the backs of others */
 u(e,dt,d,ty,ok){if(d<3.4||E.filter(q=>!q.gone&&q!==e).length<3)return 0;if(d<6.5)return[e.spd,ty+Math.PI+e.side*.5,ty];if(d>9)return 0;return[1.5,ty+e.side*1.5,ty]},
 l(e,dt,d,ty,ok){if(P.leash&&P.leash.e===e)return d<2.4?0:[0,ty,ty];if(e.hk&&e.hk.l>0)return[0,ty,ty];if(ok&&d<2.9)return 0;
  if(ok&&d>(e.hkN===1?2.6:3.6)&&d<10.5&&!P.leash&&!P.mute&&!shots.some(w=>w.k==='hook')&&!(e.lcd>time)&&time-lastA>.5&&!blind(e)&&!E.some(q=>q!==e&&q.an==='l1'&&q.st==='atk')){lastA=time;begin(e,'l1',AT.l1.w*pace()*(e.hkN===1?.82:1));if(e.hkN)e.hkN=2;return[0,ty,ty]}
  if(d<4.6&&!P.leash)return[e.spd*1.05,ty+Math.PI+e.side*.7,ty];if(d>9)return 0;return[1.9,ty+e.side*1.5,ty]},
 i(e,dt,d,ty,ok){if(d>7.5||e.brc>time){e.br=0;return 0}if(!e.br){e.br=1;SFX.guard&&0}e.still=BRACE;/* he turns slower than the god runs */e.yaw+=cl(angd(e.yaw,ty),-1.35*dt,1.35*dt);
  if(ok&&d<4.9&&Math.abs(angd(e.yaw,ty))<.3||ok&&d<2.1){const n=PICK.i(e,d),w=turnFor(AT[n].w*pace());if(w){e.br=0;begin(e,n,w);return[0,ty,ty]}}
  return[d>4.4?1.5:d<3?1.2:0,d<3?ty+Math.PI:ty,e.yaw]},
 e(e,dt,d,ty,ok){if(ok&&d<14&&time-lastA>.6){lastA=time;begin(e,'e1',AT.e1.w*pace());const q={x:P.x+(P.mvx||0)*.35,z:P.z+(P.mvz||0)*.35,r:2.1,t:0,T:e.w,e};tele.push(q);e.tgl=q;/* the second falls where he will have run */{const[x,z]=ahead(1.5),o={x,z};collide(o,.5);if(Math.hypot(o.x-q.x,o.z-q.z)>1.2)sink(o.x,o.z,1.9,e.w+.45,'light',e,.1)}SFX.ward();return[0,ty,ty]}
  if(d<6.5)return[e.spd*1.1,ty+Math.PI+e.side*.6,d<4.5?ty+Math.PI:ty];if(d>9.5)return[e.spd,ty,ty];if(Math.random()<dt*.4)e.side*=-1;return[1.4,ty+e.side*1.5,ty]},
 o(e,dt,d,ty,ok){if(e.noSh)return 0;/* the one he covers: whoever shoots and stands nearest */let b=null,m=15;for(const q of E)if(alive(q)&&'axzem'.includes(q.ty)){const l=dst(q,e);if(l<m){m=l;b=q}}const turn=()=>{e.yaw+=cl(angd(e.yaw,ty),-2.1*dt,2.1*dt)};
  if(b&&d>3.4){const l=dst(b,P)||1,k=Math.min(l*.5,2.2),x=b.x+(P.x-b.x)/l*k,z=b.z+(P.z-b.z)/l*k,q=Math.hypot(x-e.x,z-e.z);turn();if(!(ok&&d<5.6))return q>.5?[Math.min(e.spd*1.35,q*4),Math.atan2(x-e.x,z-e.z),e.yaw]:[0,ty,e.yaw]}
  turn();if(ok&&inFront(e,.8)){const n=PICK.o(e,d),A=AT[n];if(d<=A.rng){const w=turnFor(A.w*pace());if(w){begin(e,n,w);return[0,ty,ty]}}}return d>3?[e.spd*.9,ty,e.yaw]:[.8,ty+e.side*1.5,e.yaw]}};
/* the light falls where he pointed */
function judge(e){const q=e.tgl;if(!q)return;q.dead=1;e.tgl=null;SFX.slam();SFX.ward();shake=Math.max(shake,.4);rings.push({x:q.x,y:1,z:q.z,t:0,big:1});for(let i=0;i<34;i++){const a=rnd(TAU),r=rnd(q.r);if(room())parts.push({x:q.x+Math.sin(a)*r,y:rnd(2.4,.1),z:q.z+Math.cos(a)*r,vx:0,vz:0,vy:rnd(3.4,1),c:GOLDC[i&1],s:.07,l:.6,g:-2})}if(Math.hypot(P.x-q.x,P.z-q.z)<q.r)strike(e,{unp:1})}
/* ---------- fire that stays: the way is shut for a while ---------- */
let pools_=[];
/* where he will be, if he goes on turning as he turns now */
function ahead(T){const v=Math.hypot(P.mvx||0,P.mvz||0);if(v<1)return[P.x,P.z];let a=Math.atan2(P.mvx,P.mvz),x=P.x,z=P.z;const w=cl(P.tw||0,-2.5,2.5);for(let i=0;i<8;i++){a+=w*T/8;x+=Math.sin(a)*v*T/8;z+=Math.cos(a)*v*T/8}return[x,z]}
const poolFires=()=>{const L=laneFires();for(const b of pools_){const k=Math.min(1,b.t*4,(b.T-b.t)*2);for(let i=0;i<6;i++){const a=i*2.4+b.x,r=b.r*(i?.35+.12*i:0);L.push([b.x+Math.sin(a)*r*.95,.05,b.z+Math.cos(a)*r*.95,(.55+.13*(i%3))*k])}}return L};
function nuisTick(dt){{const v=Math.hypot(P.mvx||0,P.mvz||0);if(v>2){const a=Math.atan2(P.mvx,P.mvz),d=angd(P.ta??a,a)/Math.max(dt,.001);P.tw=(P.tw||0)+(cl(d,-4,4)-(P.tw||0))*Math.min(1,dt*5);P.ta=a}else P.tw=0}
 const q=P.leash;if(q){q.t+=dt;const e=q.e,d=e.gone?99:dst(e,P);if(e.gone||!alive(e)||e.st==='stag'||e.st==='kneel'||P.st==='die')unleash(0);else if(P.st==='spin'||P.wrath>0)unleash(1);else if(q.t>.75||d<2.1)unleash(0);else{/* off his feet and through all of them */const a=toYaw(P,e),v=Math.min(q.v*Math.min(1,q.t*9+.2),(d-1.9)/dt);P.x+=(Math.sin(a)*v-P.mvx)*dt;P.z+=(Math.cos(a)*v-P.mvz)*dt;P.mvx*=.5;P.mvz*=.5;collide(P,.45);if(Math.random()<dt*50)burst(2,P.x,.08,P.z,1.8,DST,.08,.5,3);if(Math.random()<dt*30)spray(3,P.x,1.2,P.z,-Math.sin(a),-Math.cos(a),2);e.yaw+=angd(e.yaw,toYaw(e,P))*Math.min(1,dt*8)}}
 let m=0;for(const e of E){if(e.tbT>0){e.tbT-=dt;const v=8.6*Math.min(1,e.tbT*5+.25);e.mvx=e.tbx*v;e.mvz=e.tbz*v;e.yaw+=angd(e.yaw,Math.atan2(e.tbx,e.tbz))*Math.min(1,dt*16);if(e.tbT<=0||e.st!=='roll'){e.tbT=0;e.mvx=e.mvz=0;if(e.st==='roll')calm(e,.12)}}
  if(e.ty==='e'){/* he reaches for the god with a thread; once it holds, only his death, a blow or distance breaks it */const D=dst(e,P),t0=e.thT||0;if(!alive(e)||e.st==='stag'||D>(t0>1?15:12)||P.st==='die'||!t0&&(P.leash||P.wrath>0||!seen(e)))e.thT=0;else{e.thT=t0+dt;if(!t0)SFX.ward();if(e.thT>1.1&&!m)m=1}}
  if(e.br&&(e.st!=='move'||!alive(e)))e.br=0;
  /* whoever dashes onto the point finds it */if(e.br&&(P.st==='dash'&&P.el<.24||P.st==='bound'&&!P.bdn)&&!P.pk_){const s=Math.sin(e.yaw),c=Math.cos(e.yaw),x=P.x-e.x,z=P.z-e.z,t=x*s+z*c;if(t>.5&&t<3.7&&Math.abs(x*c-z*s)<.55&&Math.cos(angd(e.yaw,P.dy))<-.62){P.pk_=1;P.inv=0;SFX.pierce();strike({x:e.x,z:e.z,ty:'b',src:{ty:'i'}},{unp:1,pike:1});e.br=0;e.brc=time+1.8;stagger(e,1.1,-s,-c,3)}}}
 if(P.st!=='dash'&&P.st!=='bound')P.pk_=0;if(m!==P.mute){P.mute=m;if(m){P.ch=Math.min(1,P.ch);/* what he held or was reaching for falls out of his hand */if(P.vic&&P.st!=='eat'&&!P.vic.big_)burstVic();if(P.chn&&!P.zip)dropChain();SFX.pierce();SFX.ward();shake=Math.max(shake,.35);P.thF=time+.6}else if(P.st!=='die')P.ch=Math.min(P.mch,P.ch+1);document.body.classList.toggle('mute',!!m)}
 for(const b of pools_){b.t+=dt;if(Math.random()<dt*46&&room(250)){const a=rnd(TAU),r=b.r*Math.sqrt(Math.random());parts.push({x:b.x+Math.sin(a)*r,y:.08,z:b.z+Math.cos(a)*r,vx:0,vz:0,vy:rnd(2.2,.8),c:SPK[Math.random()*3|0],s:rnd(.13,.06),l:rnd(.6,.3),g:-1})}
  const in_=P.st!=='die'&&(P.hy||0)<.5&&Math.hypot(P.x-b.x,P.z-b.z)<b.r-.15;b.h=in_?(b.h||0)+dt:0;if(b.h>.32&&P.inv<=0){b.h=0;strike({x:b.x+.01,z:b.z,ty:'b',src:{ty:'z'}},{unp:1})}}pools_=pools_.filter(b=>b.t<b.T)}
/* the chain, and the thread of light that chokes him */
function nuisMarks(pt){kingdomMarks(pt);lateMarks(pt);witsMarks(pt);const link=(x0,y0,z0,x1,y1,z1,sag)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(4,Math.min(60,l*5.5|0));for(let i=0;i<=n;i++){const u=i/n,s=Math.sin(u*Math.PI);pt(mix(x0,x1,u),mix(y0,y1,u)-sag*s,mix(z0,z1,u),i&1?.050:.072,i&1?[.16,.15,.15]:[.42,.40,.39])}};
 for(const w of shots)if(w.k==='hook'&&w.src&&!w.src.gone){const h=bpos(w.src.M,11);link(-h[0],h[1],h[2],w.x,w.y,w.z,.10);const v=Math.hypot(w.vx,w.vz),a=w.vx/v,b=w.vz/v;for(let i=0;i<9;i++){const t=(i/8-.5)*2;pt(w.x-b*t*.26-a*Math.abs(t)*.22+a*.12,w.y,w.z+a*t*.26-b*Math.abs(t)*.22+b*.12,.058,[.66,.64,.62])}}
 const q=P.leash;if(q&&!q.e.gone){const h=bpos(q.e.M,11),c=bpos(P.M,2);link(-h[0],h[1],h[2],-c[0],c[1],c[2],.05+.05*Math.sin(time*30))}
 for(const e of E)if(e.ty==='e'&&e.thT>0&&alive(e)&&P.st!=='die'&&!MAW){const h=bpt(e.M,18,0,.80,0),c=bpos(P.M,2),on=e.thT>1.1,F=P.thF>time,g=Math.min(1,e.thT/1.1),n=on?64:26;for(let i=0;i<n;i++){const u=on?(i/n+time*.35)%1:i/n*g,s=Math.sin(u*Math.PI),w=Math.sin(u*14+time*5)*.10*s;pt(mix(-h[0],-c[0],u)+w,mix(h[1],c[1],u)+.25*s,mix(h[2],c[2],u)+w,.034+.03*s+(F?.022:0),i%3&&!F?[1,.72,.24]:[1,.95,.78])}}}
/* ---------- who may stand on the field at the same time ---------- */
const KNIGHTS='kdo',PESTS='lie';
const fits=t=>{if(t==='|'||t<'a')return 1;if(LATEK.includes(t))return lateFits(t);if(t==='e'&&E.some(e=>e.ty==='β'&&!e.gone))return 0;const n=k=>E.filter(e=>e.ty===k&&!e.gone).length;if(KNIGHTS.includes(t))return n('k')+n('d')+n('o')<(wave<8?1:wave<12?2:wave<24?3:4);if(t==='z')return n('z')<(wave<8?1:2);if(t==='p')return n('p')<(wave<12?1:2);if(PESTS.includes(t)){const h=[...PESTS].filter(k=>k!==t&&n(k));return h.length<2&&n(t)<(t==='i'?3:t==='l'&&wave>11?2:1)}return 1};
const clearNuis=()=>{clearMasters();clearKingdom();clearWits();clearLate();pools_=[];if(P)P.leash=null;document.body.classList.remove('mute')};
