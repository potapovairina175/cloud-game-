/* ---------- living men ----------
   Two depths. RL: the trial in the battle of one's own, where fear changes the fight itself. LV: every other battle, where fear is seen and heard and the fight stays what it was:
   nobody runs, nobody hurries, a man whose turn it is to strike strikes. See soulL. The trade of each man is as it was; over it lies his nature, and over all of them the crowd.
   Fear stands against courage. Fear comes from what he sees: neighbours cut down, an execution, the fall of him who commands. Courage comes from the commander, from a knight at his side, from the wound of the god.
   There is nowhere to run to, so fear is short, no more than a third are afraid at once, and those behind push those in front. Men and elves are of the same nature.
   e.nrv: k nature (man, brave, froze, lead), fr fear, m what holds him now and mt for how long, im until when he fears nothing, mate his friend */
const RL=()=>SB&&SB.b.real&&!DU,LV=()=>!DU;
let CR=null;const rlReset=()=>{CR={cmd:null,ev:'',evT:0,sh:3,nx:0,ri:0,ps:0,most:0,br:1,pr:0,tk:0,back:0,n:0,led:0,hs:4,tn:6,pt:0,qt:0}};rlReset();
function soulOf(e){const s={k:'man',fr:0,m:'',mt:0,im:0,seen:0,did:0,sup:0,hc:0,mate:null};if(TY[e.ty].big||e.ty==='v')s.k='lead';else{const r=Math.random(),L=E.filter(q=>q.nrv&&q!==e&&!q.gone);if(r<.15)s.k='brave';else if(r<.33&&L.filter(q=>q.nrv.k==='froze').length<1+L.length*.2)s.k='froze';
 const f=L.find(q=>q.nrv.k!=='lead'&&!q.nrv.mate&&dst(q,e)<9);if(f){f.nrv.mate=e;s.mate=f}}
 return s}
const grip_=(e,m,t)=>{const s=e.nrv;s.m=m;s.mt=t;s.m0=t;s.t0=0},small=e=>!TY[e.ty].big&&!e.boss,
 idle_=e=>e.st==='move'&&!e.act&&!(e.fan>4);
const nerve=(e,s)=>(s.k==='brave'?1.1:s.k==='froze'?.42:.55)+s.sup;
/* what the man does of himself. 0: his trade goes on as always */
function soul(e,dt,d,ty,ok){if(e.boss)return 0;const s=e.nrv||(e.nrv=soulOf(e));s.hc-=dt;s.fr=Math.max(0,s.fr-dt*.045);const lead=s.k==='lead';
 if(s.mt>0){s.mt-=dt;s.t0+=dt;const t=s.t0;switch(s.m){
  case'awe':return[e.spd*.22,ty,ty];
  case'froz':/* he shakes off the numbness when death is upon him, too late */return[0,ty,ty];
  case'lost':e.lookY=s.mt<.4?ty:e.yaw+Math.sin(e.clock*2.4+e.slot)*1.05;return[0,ty,e.yaw];
  case'joy':case'order':return[0,ty,ty];
  case'hes':return t<.42?[.5,ty,ty]:[2.9,ty+Math.PI,ty];
  case'last':if(s.mt<=0){e.mad=7;s.k='brave';s.im=time+99;ring('shout',1.1,1.12,0,e)}return[0,ty,ty];
  case'back':{if(d<1.9&&rim(e.x,e.z)<2||rim(e.x,e.z)<1.2){/* the wall is behind him: now he will fight */s.mt=0;s.im=time+7;e.mad=2.5;return 0}
   if(d>9.5){e.cd=Math.max(e.cd,.3);return[0,ty,ty]}
   /* those behind do not see, and push */
   if(!CR.ev&&time>CR.ps&&d<6&&t>.25){const X=Math.sin(ty),Z=Math.cos(ty);for(const q of E)if(q!==e&&alive(q)&&!q.gone){const x=e.x-q.x,z=e.z-q.z,l=Math.hypot(x,z);if(l<1.25&&x*X+z*Z>l*.7){CR.ps=time+2.6;s.mt=0;s.im=time+4;stagger(e,.45,X,Z,4.2);trip(e,X,Z);SFX.thud(.6);if(OPT.cry)ring('grunt',.8,1.05,0,e);return[0,ty,ty]}}}
   if(s.run&&t>.55){e.lookY=Math.sin(e.clock*3+e.slot)>.35?ty:null;const a=ty+Math.PI+s.run;return[e.spd*1.25,a,a]}
   return[e.spd*.85,ty+Math.PI+e.side*.25,ty]}}}
 /* he comes out sure of himself, and then he sees */
 if(!s.seen&&d<10.5&&!lead){s.seen=1;if(s.k!=='brave'||Math.random()<.4){grip_(e,'awe',rnd(1.0,.45));s.fr+=.1;return[e.spd*.22,ty,ty]}}
 if(lead)return 0;
 if(CR.n===1&&!queue.length&&CR.most>4&&!s.last&&d<8&&P.st!=='exec'){/* he is the last. He goes down on his knee; if he is let live, he gets up another man */s.last=1;grip_(e,'last',2.6);return[0,ty,ty]}
 if(s.k==='froze'&&!s.did&&d<5.4){s.did=1;s.im=time+2;grip_(e,'froz',rnd(3.2,1.9));return[0,ty,ty]}
 if(s.fr>nerve(e,s)&&time>s.im&&CR.back<1+CR.n/3){CR.back++;s.fr*=.25;s.im=time+rnd(9,6);s.run=Math.random()<.4?rnd(.5,-.5)||.1:0;grip_(e,'back',rnd(3.2,1.9));if(OPT.cry&&Math.random()<.5)ring('fear',1,rnd(1.1,.95),0,e);return[e.spd*.85,ty+Math.PI,ty]}
 if(ok&&s.k!=='brave'&&d<4&&s.hc<0&&time>s.im){s.hc=rnd(3,1.5);if(Math.random()<.16+s.fr*.45){/* he raises his arm, and dares not */grip_(e,'hes',.95);e.cd=rnd(1.2,.7);return[.5,ty,ty]}}
 if(ok||e.mad>0)return 0;
 if(s.k==='brave'){if(d>3.2&&d<9&&!(e.fan>0))return[e.spd*1.25,ty+e.side*.2,ty];return 0}
 if(d<4.7&&!busy_()){/* the world answers every step of his */const v=(P.mvx||0)*Math.sin(ty+Math.PI)+(P.mvz||0)*Math.cos(ty+Math.PI),look=Math.abs(sideOf(e));
  if(v>1.6&&look<1.0)return[Math.min(3.4,v*.75),ty+Math.PI-e.side*.3,ty];
  if(Math.abs(v)<.5&&P.st==='move'&&look<.42&&d>2.6){s.gz=.25;return[.25,ty+Math.PI,ty]}}
 return 0}
/* the same men in the common game. Only what is seen: every pause is short and falls on him whose turn it is not.
   ok: it is his turn, and nothing is taken from him but, rarely, one blow he did not dare */
const FACE='bcijfgsv';
function soulL(e,dt,d,ty,ok){if(e.boss)return 0;const s=e.nrv||(e.nrv=soulOf(e));s.hc-=dt;s.fr=Math.max(0,s.fr-dt*.05);
 if(s.mt>0){s.mt-=dt;s.t0+=dt;if(ok&&s.m!=='hes'&&s.m!=='last'){s.mt=0;return 0}switch(s.m){
  case'awe':return[e.spd*.45,ty,ty];
  case'hes':return s.t0<.38?[.5,ty,ty]:[2.6,ty+Math.PI,ty];
  case'last':if(s.mt<=0){s.k='brave';e.mad=1.6;ring('shout',1,1.12,0,e)}return[0,ty,ty];
  default:return[0,ty,ty]}}
 if(s.k==='lead')return 0;
 if(!s.seen&&d<10.5&&d>5){s.seen=1;if(!ok&&s.k!=='brave'&&Math.random()<.7){grip_(e,'awe',rnd(.65,.35));s.fr+=.15;return[e.spd*.45,ty,ty]}}
 if(CR.n===1&&!queue.length&&CR.most>6&&!s.last&&d<8&&d>2.4&&!busy_()&&P.wrath<=0){s.last=1;if(Math.random()<.4){grip_(e,'last',1.7);return[0,ty,ty]}}
 if(ok){if(s.k==='man'&&d<4&&d>2&&CR.hs<0&&s.fr>.3&&FACE.includes(e.ty)){CR.hs=rnd(9,6);grip_(e,'hes',.85);e.cd=.35;return[.5,ty,ty]}return 0}
 if(e.mad>0||e.dm||busy_())return 0;
 /* fear that has nowhere to go: he covers himself and shakes */
 if(s.fr>nerve(e,s)*.8&&time>s.im&&d>2.2&&d<8){s.fr*=.3;s.im=time+rnd(6,3.5);grip_(e,'froz',rnd(.95,.5));return[0,ty,ty]}
 /* and hatred: the bold one shakes his steel at the god and howls */
 if(s.k==='brave'&&CR.tn<0&&d>3.4&&d<8.5){CR.tn=rnd(9,5.5);grip_(e,'joy',rnd(.95,.7));if(OPT.cry)ring('shout',.75,rnd(1.2,1.04),0,e);return[0,ty,ty]}
 if(d<4.3&&FACE.includes(e.ty)&&s.k!=='brave'){const v=(P.mvx||0)*Math.sin(ty+Math.PI)+(P.mvz||0)*Math.cos(ty+Math.PI);if(v>2&&Math.abs(sideOf(e))<.8&&rim(e.x,e.z)>1.6)return[Math.min(1.9,v*.4),ty+Math.PI-e.side*.4,ty]}
 return 0}
/* what his body says while nothing of his trade moves it */
function soulPose(e){const s=e.nrv;if(!(s.mt>0)||e.st!=='move'||e.act)return;switch(s.m){
 case'froz':e.still=wary(e.ty,2);e.stillN=6;break;
 case'lost':e.still=lossP(e.ty,(e.slot|0)&1);e.stillN=10;break;
 case'joy':case'order':{const q=Math.max(0,Math.sin(time*(s.m==='joy'?11:7)+e.slot));e.still=joyP(e.ty);e.stillN=11;e.im[7]+=q*.22;break}
 case'hes':if(s.t0<.42){e.still=joyP(e.ty);e.stillN=11}else{e.still=wary(e.ty,2);e.stillN=6}break;
 case'last':e.still=s.mt>.45?kneltP(e.ty):wary(e.ty,1);e.stillN=s.mt>.45?2:5;break;
 case'back':if(e.sp<.6){e.still=wary(e.ty,2);e.stillN=6}}}
/* fast breath, a blade that trembles, shoulders drawn up. Lies over any stance; only for those who can be seen well.
   Each hides behind what he has: a shield is lifted to the eyes, a priest bows over his folded hand, a shooter fumbles with the string and looks down at it, the bold lean in and shake with rage */
function fearPose(o,p,A){const c=o.clock,k=o.slot||0,s=o.nrv;if(o.clm>.01){/* on the rope: arms above the head in turn, the body close to the rock */const m=o.clm,h=(o.clh||0)*.16,W=(i,v)=>p[i]+=(v-p[i])*m;W(1,.80);p[7]+=.34*m;p[10]-=.45*m;W(30,0);W(27,-.20);W(28,1.62+h);W(29,.40);W(21,.24);W(22,1.52-h);W(23,.36);return}
 if(o.boss||TY[o.ty].big){/* they do not fear. But a wound tells: the breath grows deep, the shoulders sink, the steel hangs lower */const w=cl(Math.max(1-(o.ph||1)/(o.phm||1),o.pm?(o.pt||0)/o.pm*.7:0),0,1)*(A?.2:1),b=Math.sin(c*(2.2+w*1.6)+k);p[4]+=.10*w;p[7]+=.018*b+w*(.30+.10*b);p[1]-=w*(.085-.02*b);p[2]-=.04*w;p[10]+=.06*w-.04*b*w;p[8]+=w*(.10+.04*Math.sin(c*.9+k));p[22]-=.15*w-.03*b*w;p[23]+=.05*w;p[25]-=.22*w;if(p[30]<.5)p[28]-=.12*w-.03*b*w;return}
 if(!s)return;const h=s.m&&s.mt>0?s.m:'',f=cl((s.k==='brave'?.10:s.k==='lead'?.12:.28)+s.fr*.6+(h==='froz'||h==='last'?.6:h==='back'||h==='hes'||h==='awe'?.4:0),0,1)*(A?.25:1);if(f<.03)return;
 const b=Math.sin(c*(5.5+f*6)+k*3),t=Math.sin(c*41+k*9)*.6+Math.sin(c*29+k*5)*.4;
 const mv=Math.hypot(o.mvx||0,o.mvz||0),lie=(W,u,mid)=>{for(let i=0;i<11;i++)p[i]+=(W[i]-p[i])*u;for(let i=21;i<30;i++)p[i]+=(W[i]-p[i])*u*mid};
 if(e_mad(o,s,h)){if(!A&&!o.still)lie(furyP(o.ty),.75,.8);const q=A?.3:1;p[7]+=b*.05*q;p[24]+=t*.07*q;p[21]+=t*.012*q;return}
 /* the whole body goes back behind what he holds; the more he fears, the smaller he is */
 if(!A&&!o.still)lie(cowerP(o.ty),cl(f*1.35-.12,0,.92),mv>2.5?.45:1);
 p[7]+=.07*f+b*.050*f;p[1]+=b*.010*f-.055*f;p[2]-=.05*f;p[21]+=t*.016*f;p[22]+=.05*f+Math.cos(c*37+k)*.016*f;p[24]+=t*.085*f;p[26]-=t*.06*f;p[28]+=.06*f+b*.02*f;p[8]+=t*.014*f;p[10]-=.03*f;
 if(A||o.still||mv>1.4)return;const u=cl(f*1.5-.2,0,1),ty=o.ty;
 if('mpe'.includes(ty)){p[30]*=1-u;const m=.5+.5*Math.sin(c*1.1+k);p[10]+=(.26+.05*b)*u;p[27]+=(.00-p[27])*u*.9;p[28]+=(1.26+.02*b-p[28])*u*.9;p[29]+=(.26-p[29])*u*.9;p[8]+=.05*Math.sin(c*1.6+k)*u*m}
 else if('ax'.includes(ty)){const m=Math.max(0,Math.sin(c*.8+k*2)-.35)*1.5*u;p[10]+=.30*m;p[9]+=.15*m;p[22]-=.10*m;p[27]+=t*.02*m;p[28]+=t*.03*m}
 else{/* over his shoulder: is anybody still there */const m=Math.max(0,Math.sin(c*.55+k*4)-.86)*7*u;p[9]+=(k>Math.PI?1:-1)*.85*Math.min(1,m);p[6]+=(k>Math.PI?1:-1)*.12*Math.min(1,m)}}
/* fear and fury of each kind, made once */
const COWER_={},FURY_={};
const cowerP=ty=>{if(COWER_[ty])return COWER_[ty];const I=IDLE[ty]||IDLE.b;let s='pel+=0,-.15,-.12;pp-=.06;cp+=.26;hp-=.10;cy+=.10;';
 if('gvu'.includes(ty))/* only his eyes are over the rim */s+='lh=-.03,1.24,.38;hp+=.16;gr=.38,.92,-.04;bd=.12,.50,.82';
 else if('cijzμ'.includes(ty))/* the shaft lies across him like a gate */s+='gr+=-.02,.10,-.16;bd=-.50,.62,.60';
 else if('mpeqκ60β'.includes(ty))s+='gr+=-.06,-.02,-.12;hp+=.14';
 else if(ty==='a')s+='gr+=-.04,-.06,-.06;lh=-.16,1.08,.30;bl=-.25,.80,.55';
 else if(ty==='x')s+='gr+=-.02,.06,-.10;cy+=.16';
 else s+='gr=.16,1.22,.26;bd=-.62,.76,.10;lh=-.14,1.06,.32'+('bs'.includes(ty)?';bl=.55,.80,.10':'');
 return COWER_[ty]=pose(s,I)};
const furyP=ty=>{if(FURY_[ty])return FURY_[ty];const I=IDLE[ty]||IDLE.b;let s='pel+=0,-.04,.08;pp+=.08;cp-=.02;hp-=.16;cy-=.14;';
 if('gvu'.includes(ty))s+='lh=-.40,1.06,.26;gr=.42,1.42,.02;bd=.10,.70,.60';
 else if('cijzμ'.includes(ty))s+='gr+=.04,.18,-.04;bd=-.12,-.10,.98';
 else if('mpeqκ60βax'.includes(ty))s+='gr+=.02,.08,.04';
 else s+='lw=0;gr=.44,1.46,.04;bd=.25,.92,-.18;lh=-.44,1.10,.30'+('bs'.includes(ty)?';bl=-.45,.20,.85':'');
 return FURY_[ty]=pose(s,I)};
const e_mad=(o,s,h)=>o.mad>0||s.k==='brave'&&!h&&s.fr<.6;
/* ---------- the crowd ---------- */
const menOf=()=>E.filter(e=>e.nrv&&small(e)&&alive(e)&&!e.gone);
/* he shouts, and they remember who they are */
function order(c){CR.sh=rnd(11,7.5);if(c.st==='move'&&!c.act){grip_(c,'order',.85);c.cd=Math.max(c.cd,.9)}ring('shout',1.15,c.ty==='v'?1:TY[c.ty].big?.86:1.08,0,c);for(const e of menOf())if(e!==c&&dst(e,c)<13){const s=e.nrv;s.fr*=.35;s.lk=.7;if(s.m==='back'||s.m==='lost'||s.m==='froz')s.mt=Math.min(s.mt,rnd(.6,.2))}}
/* the common game: breath, a whisper before the first blow, and who is the last */
function crowdL(dt){CR.hs-=dt;CR.tn-=dt;if((CR.br-=dt)<0&&P.st!=='die'){CR.br=rnd(2.3,1.3);if(OPT.cry&&crowd<20){let b=null,bd=30;for(const e of E)if(e.nrv&&small(e)&&e.st==='move'&&!e.gone){const x=e.x-P.x,z=e.z-P.z,d=(x*x+z*z)*(1+Math.random());if(d<bd){bd=d;b=e}}if(b)ring('breath',.40+Math.min(.5,b.nrv.fr),rnd(1.12,.9),0,b)}}
 if((CR.tk-=dt)>0)return;CR.tk=.35;CR.n=foes().length;if(CR.n>CR.most)CR.most=CR.n;
 if(CR.pr!==wave){CR.pr=wave;CR.most=0;CR.pt=wave%3===1?1:0}
 if(CR.pt&&CR.n>3){CR.pt=0;const e=foes().find(e=>small(e)&&dst(e,P)>6);if(e&&OPT.cry)ring('pray',.75,1,0,e)}}
function crowdTick(dt){if(mode!=='play'||!LV())return;if(!RL())return crowdL(dt);CR.sh-=dt;if(CR.evT>0&&(CR.evT-=dt)<=0)CR.ev='';for(const e of E){const s=e.nrv;if(s&&s.lk>0)s.lk-=dt}
 /* near him one hears them breathe */
 if((CR.br-=dt)<0&&P.st!=='die'){CR.br=rnd(1.5,.8);const L=menOf().filter(e=>dst(e,P)<6.5);if(L.length&&OPT.cry){const e=L[Math.random()*L.length|0];ring('breath',.5+Math.min(.6,e.nrv.fr),rnd(1.12,.9),0,e)}}
 if((CR.tk-=dt)>0)return;CR.tk=.3;const L=menOf();CR.n=foes().length;if(CR.n>CR.most)CR.most=CR.n;CR.back=L.filter(e=>e.nrv.mt>0&&e.nrv.m==='back').length;
 if(CR.pr!==SB.i&&L.length>2){CR.pr=SB.i;CR.most=0;if(OPT.cry)ring('pray',.8,1,0,L[0])}
 const K=E.filter(e=>e.nrv&&e.nrv.k==='lead'&&alive(e)&&!e.gone&&!e.boss&&e.st!=='kneel');
 if((!CR.cmd||CR.cmd.gone)&&!CR.ev&&L.length+K.length>2){const c=K.find(e=>e.ty==='v')||K[0]||L.find(e=>e.nrv.k==='brave')||(CR.led&&L.slice().sort((a,b)=>a.nrv.fr-b.nrv.fr)[0]);if(c&&c.st==='move'){const was=CR.led;CR.cmd=c;CR.led=1;if(was||dst(c,P)<12)order(c);else CR.sh=1.5}}
 const c=CR.cmd;if(c&&!c.gone&&CR.sh<0&&c.st==='move'&&!c.act&&L.length>1&&dst(c,P)>2.6&&P.st!=='die')order(c);
 for(const e of L){let u=c&&!c.gone&&c!==e&&dst(e,c)<14?.15:0;for(const k of K)if(k!==c&&dst(k,e)<6){u+=.2;break}if(L.some(q=>q!==e&&q.nrv.k==='brave'&&dst(q,e)<4))u+=.1;e.nrv.sup=u}}
/* silence: the drums step far back, nobody cries, and only breath is left */
function quiet_(t,k=.18){frT=Math.max(frT,t+.3);if(OPT.mus&&mus&&ac){const n=ac.currentTime,g=mus.gain;g.cancelScheduledValues(n);g.setTargetAtTime(MUSV*k,n,.05);g.setTargetAtTime(MUSV,n+t,.45)}CR.br=.35}
/* somebody fell: who saw it, whose friend he was, whom they followed */
function rlFell(v){if(!v.nrv||!LV())return;
 if(!RL()){let n=0;for(const e of E){const s=e.nrv;if(!s||e===v||e.gone||!small(e))continue;if(s.mate===v){s.mate=null;s.fr+=.4;s.gr=v;if(e.st==='move'&&!e.act&&!(e.fln>0)&&n++<1){e.fln=.46;e.flY=Math.atan2(v.x-e.x,v.z-e.z);if(OPT.cry&&crowd<20&&Math.random()<.4)ring('fear',.7,rnd(1.12,.95),.08,e)}}else if(dst(e,v)<4.5)s.fr+=.10}return}
 const s0=v.nrv,L=menOf().filter(e=>e!==v),far=s0.k==='brave'?6.5:5;
 for(const e of L){const s=e.nrv;if(s.mate===v){s.mate=null;if(Math.random()<.5&&idle_(e)){/* grief is stronger than fear */s.mt=0;s.im=time+6;s.fr=0;e.mad=4;e.cd=Math.min(e.cd,.2);if(OPT.cry)ring('shout',.8,1.18,.1,e)}else s.fr+=.35}else if(dst(e,v)<far)s.fr+=s0.k==='brave'?.28:.16}
 if(v===CR.cmd){CR.cmd=null;if(L.length>3&&!CR.ev){CR.ev='break';CR.evT=2.8;quiet_(.9);for(const e of L)if(idle_(e)&&dst(e,P)<14&&e.nrv.k!=='brave'){const r=Math.random(),d=dst(e,P)||1;e.nrv.im=time+5;if(r<.38){e.nrv.run=Math.random()<.5?.3:0;grip_(e,'back',rnd(2.8,1.6))}else if(r<.70)grip_(e,'lost',rnd(2.2,1.2));else if(r<.84){stagger(e,.6,(e.x-P.x)/d,(e.z-P.z)/d,3);trip(e,(e.x-P.x)/d,(e.z-P.z)/d,Math.random()<.4)}}}}}
/* a man was put to death before their eyes, or eaten */
function rlSeen(){if(!LV())return;
 if(!RL()){if(P.wrath<=0&&time>CR.qt){CR.qt=time+7;quiet_(1.0,.3)}for(const e of E){const s=e.nrv;if(!s||!small(e)||e.gone)continue;const d=dst(e,P);if(d>9)continue;s.fr+=.22;if(idle_(e)&&d>3&&s.k!=='brave'&&!(s.mt>0)&&Math.random()<.6)grip_(e,'froz',rnd(.8,.4))}return}
 quiet_(1.3);for(const e of menOf()){const d=dst(e,P);if(d>10)continue;e.nrv.fr+=.30;if(idle_(e)&&d>2.2&&time>e.nrv.im&&e.nrv.k!=='brave')grip_(e,Math.random()<.5?'froz':'awe',rnd(1.2,.6))}}
/* the god bleeds. Then he can be killed */
function rlRise(){if(!LV()||P.hp<=0||time<CR.ri||CR.ev==='break')return;
 if(!RL()){let n=0;for(const e of E){const s=e.nrv;if(!s||!small(e)||e.gone)continue;s.fr*=.3;if(idle_(e)&&dst(e,P)>3.6&&dst(e,P)<13&&n<5&&Math.random()<.5){n++;grip_(e,'joy',rnd(.8,.45))}}if(n>1){CR.ri=time+14;if(OPT.cry)ring('cheer',.8,1,.15)}return}
 const L=menOf();if(L.length<3)return;CR.ri=time+12;CR.ev='rise';CR.evT=2.5;if(OPT.cry)ring('cheer',1,1,.15);for(const e of L){const s=e.nrv;s.fr=0;s.im=time+4;if(s.m!=='last')s.mt=0;if(dst(e,P)<13)e.mad=2.4;if(idle_(e)&&dst(e,P)>3.4&&Math.random()<.55)grip_(e,'joy',rnd(.9,.5))}}
/* ---------- their voices ----------
   made once, when the first such battle begins: a throat of three hollows, driven by a buzz and by breath */
let rlV=0;function rlVoices(late){if(rlV)return;rlV=1;const sr=22050;Object.assign(MIX,{shout:[.80,.42,.5,.04],breath:[.30,.16,.25,.06],pray:[.34,.55,1,.02],cheer:[.70,.55,1,.02]});for(const k of['shout','breath','pray','cheer'])VOICES.add(k);
 const res=(f,q)=>{let a=0,b=0;const r=Math.exp(-Math.PI*f/q/sr),c=2*r*Math.cos(TAU*f/sr),g=1-r;return x=>{const y=g*x+c*a-r*r*b;b=a;a=y;return y}},
 throat=(d,at,T,o)=>{const n=T*sr|0,R=o.f.map((f,i)=>res(f*(o.sz||1),[7,9,10][i])),W=[1,.7,.35];let ph=Math.random(),j=0;for(let i=0;i<n;i++){const t=i/sr,u=t/T;if(!(i&63))j=Math.random()*2-1;ph+=o.p(u,t)*(1+j*.02)/sr;ph-=ph|0;const x=(o.v??1)*(1-2*Math.pow(ph,.6))+(o.n||0)*(Math.random()*2-1);let y=0;for(let k=0;k<3;k++)y+=R[k](x)*W[k];const q=at+i;if(q<d.length)d[q]+=Math.tanh(y*(o.dr||3))*o.a(u,t)}},
 mk=(T,f)=>{const b=new AudioBuffer({length:T*sr|0,numberOfChannels:1,sampleRate:sr}),d=b.getChannelData(0);f(d);let m=.001;for(const v of d)m=Math.max(m,Math.abs(v));for(let i=0;i<d.length;i++)d[i]*=.9/m;return b},
 A=[720,1150,2500],O=[480,850,2350],bell=(u,a,b)=>Math.min(1,u/a)*Math.min(1,(1-u)/b);
 /* two words, and on the second his voice breaks */
 const Q=[];for(const i of[0,1,2])Q.push(()=>(SND.shout||=[])[i]=mk(.95,d=>{throat(d,0,.30,{f:O,p:u=>165+45*u+i*9,n:.35,a:u=>.8*bell(u,.12,.25)});throat(d,.34*sr|0,.55,{f:A,p:u=>(225+i*12)*(1-.28*u)*(u>.42&&u<.56?1.38:1),n:.5,dr:4,a:u=>bell(u,.08,.5)})}));
 for(const i of[0,1,2,3])Q.push(()=>(SND.breath||=[])[i]=mk(.85,d=>{throat(d,0,.32,{f:[900,1700,3100],p:()=>1,v:0,n:1,a:(u,t)=>.55*Math.sin(Math.PI*u)*(1+.35*Math.sin(t*70))});throat(d,.38*sr|0,.45,{f:[620,1250,2600],p:()=>120,v:i&1?.10:0,n:1,a:(u,t)=>bell(u,.15,.8)*(1+.45*Math.sin(t*(48+i*6)))})}));
 Q.push(()=>SND.pray=[mk(2.8,d=>{for(let k=0;k<3;k++){let at=k*.13;for(let s=0;s<11&&at<2.5;s++){const T=.12+Math.random()*.13;throat(d,at*sr|0,T,{f:s%3?O:[380,1500,2300],sz:1+k*.05,p:u=>98+k*13-10*u,n:.5,dr:1.6,a:u=>.45*bell(u,.25,.4)});at+=T+.03+(s%4===3?.16:0)}}})]);
 Q.push(()=>SND.cheer=[mk(1.7,d=>{for(let k=0;k<8;k++)throat(d,Math.random()*.22*sr|0,1.0+Math.random()*.4,{f:A,sz:.92+k*.025,p:(u,t)=>(135+k*17)*(1+.25*Math.sin(Math.PI*Math.min(1,u*1.4)))+4*Math.sin(t*34+k),n:.45,dr:3.5,a:u=>.4*bell(u,.15,.6)})})]);
 /* one small piece at a time while the menu stands, so that nothing stutters */
 if(!late)return Q.forEach(f=>f());const go=()=>{const f=Q.shift();if(f){f();setTimeout(go,60)}};go()}
