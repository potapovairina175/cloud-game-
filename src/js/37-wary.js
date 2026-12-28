/* ---------- after the wound ----------
   A god who was hit gets a breath. The crowd used to be stunned for it, all in one pose, and stood like posts. Now nobody is stunned: they have hurt a monster and wait for the answer.
   They spring back and cover themselves, each with what he holds, and look at the god. The time is the same and the cover is only for the eye: a blow kills as before.
   The hanging head and arms are kept for those who are really stunned, and for the kneeling.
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
 e.still=wary(e.ty,F);e.stillN=4+F;e.wary=F;if(A){e.act=A;e.at=at;e.foT=Math.min(.22,t*.45);e.foK=[ux*k,uz*k]}else{e.im[1]*=.35;e.im[3]*=.5}}
function lurch(e){e.st='stag';e.act=null;e.still=heave_(e.ty);e.stillN=7;e.ht=1.1;e.wary=3}
/* one step of him who covers himself; the world is moved as before */
function waryStep(e,dt,ty){const q=e.wary;if(e.act){e.at+=dt*1.15;if((e.foT-=dt)<=0){e.act=null;e.kx+=e.foK[0];e.kz+=e.foK[1]}return}
 if(q===3){/* he takes hold of himself and lifts his guard again */if(e.ht<.46){e.wary=1;e.still=wary(e.ty,1);e.stillN=5}else{e.im[1]+=Math.sin(e.clock*7)*dt*5;return}}
 e.yaw+=cl(angd(e.yaw,ty),-dt*7,dt*7);const s=e.clock*(q>1?31:5)+(e.slot||0);e.im[3]+=Math.sin(s)*dt*(q>1?9:2.4);e.im[1]+=Math.cos(s*.8)*dt*(q>1?6:2.6)}
