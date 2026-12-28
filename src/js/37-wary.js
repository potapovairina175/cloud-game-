/* ---------- after the wound ----------
   A god who was hit gets a breath. The crowd used to be stunned for it, all in one pose, and stood like posts. Now nobody is stunned: they have hurt a monster and wait for the answer.
   They spring back and cover themselves, each with what he holds, and look at the god. The time is the same and the cover is only for the eye: a blow kills as before.
   Poses are made once for each kind and shared. w: 1 on his guard, 2 afraid */
const WARY_={},HEAVE_={};
function wary(ty,w){const k=ty+w;if(WARY_[k])return WARY_[k];const I=IDLE[ty]||IDLE.b,two=I[PX.lw]>.5,F=w>1;
 let s=F?'pel+=0,-.13,-.11;pp-=.10;cp+=.20;hp+=.10;fr+=.02,0,-.12;fl+=0,0,-.02;':'pel+=0,-.085,-.05;pp-=.03;cp+=.12;hp-=.06;fr+=.02,0,-.09;fl+=0,0,.05;';
 if('gvuo'.includes(ty))s+=F?'lh=-.05,1.34,.36;gr=.36,.96,.02;bd=.10,.55,.80':'lh=-.07,1.27,.44;gr=.36,1.10,.04;bd=.05,.62,.76';
 else if('cijzμ'.includes(ty))/* a long shaft is kept between himself and the god */s+=F?'gr+=.02,.05,-.12;bd=-.10,.22,.96':'gr+=.02,.10,-.06;bd=-.16,.30,.93';
 else if('amepqκ60βs'.includes(ty))/* no steel to hide behind: the free arm goes up before the face */s+=F?'lh=-.10,1.50,.30;cy+=.22;hy-=.18;gr+=-.04,-.04,-.10':'lh=-.17,1.36,.38;cy+=.14;gr+=-.03,.04,-.04';
 else if(two)s+=F?'gr=.17,1.16,.27;bd=-.66,.70,.10':'gr=.19,1.10,.34;bd=-.52,.80,.22';
 else s+=F?'gr=.18,1.24,.28;bd=-.80,.52,.12;lh=-.16,1.40,.28;cy+=.12':'gr=.20,1.16,.36;bd=-.66,.70,.16;lh=-.26,1.18,.34';
 return WARY_[k]=pose(s,I)}
/* the great blow found nobody: its weight drags him after it, and for a moment he hangs on his weapon */
const heave_=ty=>HEAVE_[ty]||(HEAVE_[ty]=pose('pel+=0,-.17,.15;pp+=.20;cp+=.26;hp-=.16;cy-=.10;fl+=-.02,0,.20;fr+=.02,0,-.16;tR=.5;gr=.17,.84,.46;bd=.10,-.50,.86'+(IDLE[ty][PX.lw]>.5?'':';lh=-.20,.72,.34'),IDLE[ty]));
/* e covers himself for t. He who struck first ends his swing, and only then leaps away */
function shrink(e,t,ux,uz,k,w=1,by){if(e.gone||e.st==='hless'||e.st==='rise'||e.st==='kneel')return;const A=e===by&&e.st==='atk'?e.act:null,at=e.at,F=w>1||Math.random()<.34?2:1;
 stagger(e,t,A?0:ux,A?0:uz,k*(F>1?1.12:.9));if(e.st!=='stag')return;
 e.still=wary(e.ty,F);e.stillN=4+F;e.wary=F;e.fix=0;if(A){e.act=A;e.at=at;e.foT=Math.min(.22,t*.45);e.foK=[ux*k,uz*k]}else{e.im[1]*=.35;e.im[3]*=.5}}
function lurch(e){e.st='stag';e.act=null;e.still=heave_(e.ty);e.stillN=7;e.ht=1.1;e.wary=3;e.fix=0}
/* ---------- stunned ----------
   A blow on the head is not the same for everyone: he with a shaft hangs on it, he with a shield lets it sink, he with empty hands holds his skull, a knight leans on his sword */
const DAZE_={},KNELT_={},TRIP_={},LOSS_={};
const D0='pel=0,.74,-.03;pp=.12;cp=.44;hp=.34;fl=-.19,.085,.16;fr=.20,.085,-.20;yl=-.2;yr=.5;';
function stunP(e){const ty=e.ty,v=((e.slot||0)*7|0)&1,k=ty+v;if(DAZE_[k])return DAZE_[k];let s=D0;
 if(ty==='giant'||ty==='r'||ty==='t')s+='pel=0,.70,-.02;cp=.50;gr=.52,.62,.26;bd=.40,-.50,.60;lh=-.12,1.16,.46';
 else if('gvuo'.includes(ty))s+=v?'lh=-.34,.72,.24;gr=.38,.70,.20;bd=.40,-.50,.60':'lh=-.30,.80,.34;gr=.10,1.28,.38;bd=-.70,.55,-.20';
 else if('bas'.includes(ty))/* both his hands are full: they hang */s+='lw=0;'+(v?'cr=-.12;cy=-.16;gr=.40,.66,.20;bd=.45,-.55,.50;lh=-.42,.76,.12;':'cr=.12;cy=.14;hp=.44;gr=.26,.62,.34;bd=.20,-.50,.80;lh=-.44,.70,.04;')+(ty==='a'?'bl=-.15,.55,.80':'bl=-.35,-.60,.55')
 else if('cijzμ'.includes(ty)||ty==='lord')s+='pel=.03,.74,-.05;cr=.10;lw=0;gr=.20,1.12,.42;bd=-.04,.99,.04;lh=.12,.90,.44';
 else if('amepqκ60βsxl'.includes(ty)||ty==='druid'||ty==='queen'||ty==='inq')s+=v?'lw=0;cr=-.10;lh=-.12,1.36,.40;gr=.40,.74,.20;bd=.40,-.45,.65':'lw=0;cr=.10;cy=.18;lh=-.40,.76,.22;gr=.14,1.32,.40;bd=.30,.85,.15';
 else if('kdw'.includes(ty)||ty==='king')s+='lw=0;gr=.24,.86,.40;bd=.10,-.92,.22;lh=-.12,1.34,.40';
 else s+=v?'lw=0;cr=.12;gr=.40,.68,.18;bd=.45,-.55,.50;lh=-.12,1.36,.40':'lw=0;cr=-.10;cy=-.20;gr=.42,.70,.10;bd=.45,-.62,.35;lh=-.42,.74,.06;hp=.40';
 return DAZE_[k]=pose(s,IDLE[ty]||IDLE.b)}
/* ---------- on his knees ----------
   The beaten knight is down on one knee and holds to his steel; what comes next is plain without any sign */
const KN='lw=0;pel=0,.50,-.04;py=0;pp=.12;cy=0;cp=.36;cr=0;hy=0;hp=.34;fl=-.17,.085,.27;tl=0;fr=.17,.13,-.38;tR=1;yl=-.2;yr=.2;';
const kneltP=ty=>KNELT_[ty]||(KNELT_[ty]=pose(KN+(ty==='giant'||ty==='r'||ty==='t'?'pel=0,.52,-.10;pp=.46;cp=.52;hp=-.20;fl=-.26,.095,.22;fr=.26,.13,-.42;gr=.44,.30,.62;bd=.75,.05,.55;lh=-.40,.14,.66'
 :'cijzμ'.includes(ty)||ty==='lord'||ty==='druid'||ty==='queen'||ty==='q'?'gr=.40,.98,.32;bd=.05,.99,.04;lh=-.16,.56,.36;cr=.14;hy=.10'
 :ty==='o'||ty==='v'?'gr=.38,.44,.24;bd=.60,-.25,.72;lh=-.22,.62,.42;hp=.42'
 :ty==='inq'?'gr=.40,.44,.22;bd=.60,-.30,.70;lh=.02,.86,.30;hp=.20;cp=.44'
 :'gr=.16,.80,.42;bd=.04,-.95,.26;lh=.02,.86,.40;cp=.42;hp=.44'),IDLE[ty]||IDLE.b));
/* ---------- thrown off his feet ----------
   k: 0 forward, 1 back, 2 and 3 to the sides, 4 down upon his hand. The arms fly out to the other side and the feet cross */
const tripP=(ty,k)=>TRIP_[ty+k]||(TRIP_[ty+k]=pose('lw=0;'+['pel=0,.68,.12;pp=.30;cp=.44;hp=-.34;fl=-.13,.085,.38;fr=.16,.20,-.36;tR=.9;lh=-.30,.92,.56;gr=.40,.96,.40;bd=.55,.30,.78',
 'pel=0,.76,-.15;pp=-.16;cp=-.14;hp=.30;fl=-.15,.22,.30;tl=-.4;fr=.19,.085,-.38;lh=-.56,1.22,.18;gr=.55,1.20,.08;bd=.80,.60,-.10',
 'pel=.14,.74,0;pr=.20;cr=.30;cy=.20;hr=-.20;fl=-.02,.18,.06;fr=.34,.085,-.04;lh=-.50,1.40,.12;gr=.50,.84,.26;bd=.80,.10,.55',
 'pel=-.14,.74,0;pr=-.20;cr=-.30;cy=-.20;hr=.20;fl=-.34,.085,.04;fr=.02,.18,-.06;lh=-.52,.82,.26;gr=.50,1.40,.08;bd=.70,.70,.0',
 'pel=0,.48,.04;pp=.50;cp=.46;hp=-.50;cr=.14;fl=-.17,.095,.30;fr=.18,.13,-.46;tR=1;lh=-.24,.12,.66;gr=.44,.40,.42;bd=.70,.10,.70'][k],IDLE[ty]||IDLE.b));
/* where the push came from, as he feels it: the sign is that of jolt */
const sway_=(e,ux,uz)=>{const f=ux*Math.sin(e.yaw)+uz*Math.cos(e.yaw),r=-ux*Math.cos(e.yaw)+uz*Math.sin(e.yaw);return Math.abs(f)>Math.abs(r)?f>0?0:1:r>0?2:3};
function trip(e,ux,uz,down){if(e.st!=='stag'||e.gone)return;e.still=tripP(e.ty,down?4:sway_(e,ux,uz));e.stillN=8;e.wary=4;e.up=down?.34:.16}
/* struck back: first the weight of the blow throws him, and if it was heavy he stands stunned after it */
function reel(e,ux,uz){if(e.st!=='stag'||e.gone)return;e.still=tripP(e.ty,sway_(e,ux,uz));e.stillN=8;e.wary=6;e.up=e.ht>1.3?e.ht-.55:e.ht*.45}
/* ---------- nobody commands ----------
   The order broke off in the middle of a word: arms sink, heads turn to one another */
function lossP(ty,v){const k=ty+v;if(LOSS_[k])return LOSS_[k];const I=IDLE[ty]||IDLE.b;return LOSS_[k]=pose('lw=0;py=0;cy=0;cp=.08;hp=.02;hy=0;pel=0,.875,-.02;fl=-.13,.085,.10;fr=.14,.085,-.10;'+('cijzμ'.includes(ty)||ty==='lord'||ty==='druid'?'gr=.34,1.08,.20;bd=.04,.99,.05;lh=-.32,.78,.12':'gvuo'.includes(ty)?'gr=.36,.76,.14;bd=.20,-.55,.80;lh=-.30,.92,.26':v?'gr=.38,.76,.12;bd=.25,-.60,.75;lh=-.24,1.16,.30':'gr=.36,.78,.16;bd=.20,-.55,.80;lh=-.36,.76,.10')+(ty==='a'?';bl=-.10,.60,.76':'bs'.includes(ty)?';bl=-.20,-.55,.75':''),I)}
function atLoss(e){if(e.st!=='stag'||e.gone)return;e.still=lossP(e.ty,(e.slot|0)&1);e.stillN=10;e.wary=5}
/* ---------- the god is dead ----------
   For a moment nobody believes it. Then some howl with the steel over their heads, some let their arms sink, and the nearest come to look whether it is true */
let deadT=0;const JOY_={};
const joyP=ty=>JOY_[ty]||(JOY_[ty]=pose('py=0;cy=.05;cp=-.12;hp=-.26;hy=0;pel=0,.90,0;fl=-.19,.085,.08;fr=.20,.085,-.08;'+('gvuo'.includes(ty)?'gr=.36,1.66,.10;bd=.10,.98,-.05;lh=-.40,1.06,.30':'lw=0;gr=.36,1.68,.08;bd=.10,.97,.10;lh=-.42,1.36,.16'),IDLE[ty]||IDLE.b));
function godDead(e){if(P.rag!==deadT){deadT=P.rag;for(const v of E)v.ddT=time+.35+dst(v,P)*.07+Math.random()*.5}
 e.lookY=toYaw(e,P);if(!(time>e.ddT)){e.still=wary(e.ty,1);e.stillN=5;return}
 const c=e.boss||e.ty==='v'||e.ty==='6'?0:(e.slot*13|0)%3,s=time*8+(e.slot||0);
 if(c===0){e.still=joyP(e.ty);e.stillN=11;e.im[7]+=Math.max(0,Math.sin(s))*.22;e.im[1]-=Math.max(0,Math.sin(s))*.10}else if(c===1||dst(e,P)>4){e.still=lossP(e.ty,0);e.stillN=10;e.im[7]+=Math.sin(s*.35)*.03}else{e.still=wary(e.ty,1);e.stillN=5}}
/* ---------- the neighbour was cut in two ----------
   One or two who stood beside him start back and throw an arm up. It lives over any stance and holds nobody */
function flinch(v){let n=0;for(const e of foes()){if(n>1)break;if(e===v||e.st!=='move'||TY[e.ty].big||e.fln>0||time<(e.flC||0))continue;const x=e.x-v.x,z=e.z-v.z;if(x*x+z*z>6.8)continue;n++;e.fln=.46;e.flC=time+2.2+Math.random()*2;e.flY=Math.atan2(-x,-z)}}
function flinchPose(o,p,dt,A){o.fln-=dt;if(A||o.still||o.fln<=0)return;const u=1-o.fln/.46,q=Math.sin(Math.PI*Math.pow(u,.6)),y=cl(angd(o.yaw,o.flY),-.9,.9);p[7]-=.12*q;p[4]-=.06*q;p[10]+=.22*q;p[1]-=.06*q;p[2]-=.07*q;p[6]-=y*.25*q;p[9]-=y*.5*q;
 if(p[30]<.5){p[27]+=(-.12-p[27])*q*.8;p[28]+=(1.40-p[28])*q*.8;p[29]+=(.36-p[29])*q*.8}else p[22]+=.12*q}
/* one step of him who covers himself; the world is moved as before */
function waryStep(e,dt,ty){const q=e.wary;if(e.act){e.at+=dt*1.15;if((e.foT-=dt)<=0){e.act=null;e.kx+=e.foK[0];e.kz+=e.foK[1]}return}
 if(q===3){/* he takes hold of himself and lifts his guard again */if(e.ht<.46){e.wary=1;e.still=wary(e.ty,1);e.stillN=5}else{e.im[1]+=Math.sin(e.clock*7)*dt*5;return}}
 if(q>3){const s=e.clock*(q===5?2.1:15)+(e.slot||0)*3;if(q===5){/* he looks to the left, to the right, and at the god only at the end */e.lookY=e.ht<.35?ty:e.yaw+Math.sin(s)*1.05;if(e.ht<.35&&e.stillN===10){e.stillN=5;e.still=wary(e.ty,1)}return}
  e.lookY=null;e.im[3]+=Math.sin(s)*dt*7;e.im[1]+=Math.cos(s*.8)*dt*5;if(e.ht<e.up){if(q===6&&e.ht>.6){e.wary=0;e.still=stunP(e);e.stillN=3}else{e.wary=1;e.fix=1;/* only the eye sees it: he turns no sooner than before */e.still=e.pnc?tripP(e.ty,0):wary(e.ty,1);e.stillN=5}}return}
 if(!e.fix)e.yaw+=cl(angd(e.yaw,ty),-dt*7,dt*7);const s=e.clock*(q>1?31:5)+(e.slot||0);e.im[3]+=Math.sin(s)*dt*(q>1?9:2.4);e.im[1]+=Math.cos(s*.8)*dt*(q>1?6:2.6)}
