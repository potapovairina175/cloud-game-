/* ---------- the lord of blood ----------
   He does not hunt and does not eat: he cannot stop. A leap in the place of the rope, ire that grows while he kills and cools while he stands,
   revenge in the place of food: what was taken from him he may win back, and nothing above it. All of it is tempo; against the great his arm weighs what it weighed. */
const lordB=()=>P&&P.ty==='h'&&!DU&&!story;
const IRE1=.42,IRE2=.88,LEAPR=9.5,LEAPN=3,LEAPT=5.2,VGT=4,VGN=12,FEASTT=8,FEASTN=16;
/* how hot he is: 0 cold, 1 warm, 2 raging */
const ireL=()=>lordB()?P.wrath>0||P.ire>=IRE2?2:P.ire>=IRE1?1:0:0,ireS=()=>.94+.09*ireL(),ireR=()=>1+.03*ireL(),swordL=o=>1+.95*(o.swG||0);
function ireUp(n){P.ire=Math.min(1,(P.ire||0)+n);P.ireT=2.1}
function avenge(n){const v=P.vg;if(!v)return;v.n+=n;if(v.n<VGN)return;P.vg=null;P.hp=Math.min(P.mx,P.hp+1);P.glow=1;SFX.ready();SFX.beast();burst(26,P.x,1.3,P.z,2.6,BLD,.09,.6,3)}
function bloodKill(e,x,z){if(!lordB()||P.st==='die')return;const big=TY[e.ty].big;ireUp(big?1:.06);avenge(big?3:1);if(P.wrath>0)P.fk=(P.fk||0)+(big?3:1);
 /* at the feast the torn bodies knock their neighbours off their feet */if(!big&&P.wrath>0&&!(time<(P.knT||0))){P.knT=time+.4;const a=Math.atan2(x-P.x,z-P.z);let n=0;for(const v of foes()){if(n)break;if(v===e||TY[v.ty].big)continue;const X=v.x-x,Z=v.z-z,d=Math.hypot(X,Z);if(d<2&&X*Math.sin(a)+Z*Math.cos(a)>-.3){n++;stagger(v,.5,Math.sin(a),Math.cos(a),6)}}}}
const bloodBig=n=>{if(!lordB())return;ireUp(.045*n);avenge(.6*n)};
/* ---------- the leap ---------- */
function quarry(){const di=dirIn(),a=di??cam.yaw;let b=null,s=1e9;for(const e of foes()){const d=dst(e,P);if(d>LEAPR+TY[e.ty].rad||!seen(e)||e.st==='sky')continue;const q=Math.abs(angd(a,toYaw(P,e)));if(di!=null&&q>1.0)continue;const c=d*.5+q*(di!=null?7:1.2)+(TY[e.ty].big?1.5:0)-(e.st==='kneel'?9:0);if(c<s){s=c;b=e}}return b}
const leapOk=()=>P.scd<=0;
function bound_(){if(['exec','spin','hurt','verd','open'].includes(P.st)||P.st==='bound'&&!P.bdn)return;if(!leapOk()){SFX.dull();return}const e=quarry();if(!e){SFX.dull();return}
 dropChain();P.lpN=time-(P.lnT??-9)<LEAPT?(P.lpN||0)+1:1;P.lnT=time;P.scd=LEAPT;P.cut=0;P.pend=null;P.buf=0;P.drag=0;const d=dst(e,P);P.yaw=P.dy=toYaw(P,e);if(e.st==='kneel'&&d<3){P.scd=.5;finish(e);return}
 P.tg=e;P.lp={t:0,T:cl(d/27,.17,.38),h:new Set,g:0};P.bdn=0;P.hit=new Set;P.tp=null;P.mvx=P.mvz=P.kx=P.kz=0;act(P,'leap','bound');P.at=.16;SFX.swing(1);SFX.effort();SFX.dash();punch=.5;burst(18,P.x,.1,P.z,3,DST,.08,.5,4)}
function boundTick(o,dt){const L=o.lp;if(!o.bdn){L.t+=dt;const u=Math.min(1,L.t/L.T);let e=o.tg;if(!e||e.gone||!alive(e)||e.st==='sky'){e=o.tg=smalls(o.x,o.z,3.4)[0]||null}
  o.at=.16+.44*u;o.hy=.62*Math.sin(Math.PI*Math.min(1,u*1.05));const a=e?toYaw(o,e):o.yaw,w=e?1.35+TY[e.ty].rad*.7:0,d=e?Math.max(0,dst(e,o)-w):0,v=e?Math.min(d,d*dt/Math.max(dt,L.T-L.t+dt)):dt*9;o.yaw+=angd(o.yaw,a)*Math.min(1,dt*30);o.x+=Math.sin(a)*v;o.z+=Math.cos(a)*v;
  /* whoever stands in the way is thrown aside, not killed */for(const q of foes())if(q!==e&&!L.h.has(q)&&!TY[q.ty].big&&dst(q,o)<1.15+TY[q.ty].rad){L.h.add(q);const s=angd(a,toYaw(o,q))>0?.9:-.9;stagger(q,.35,Math.sin(a+s),Math.cos(a+s),9);SFX.thud(1);shake=Math.max(shake,.3)}
  if((L.g-=dt)<=0){L.g=.045;ghosts.push({ty:o.ty,M:o.M.slice(),hid:o.hid.slice(),dis:.52})}if(u<1)return;
  /* down */o.bdn=1;o.at=.64;o.hy=0;const s=Math.sin(o.yaw),c=Math.cos(o.yaw);SFX.slam();quake(o.x+s*1.3,o.z+c*1.3,1.9,.6);shake=Math.max(shake,.65);punch=.7;hew(o.yaw,3,1.2,2);if(!e||dst(e,o)>3.2+TY[e.ty].rad)return;
  if(TY[e.ty].big&&e.st==='kneel'){o.scd=.5;finish(e);return}
  if('gv'.includes(e.ty)&&!e.noSh){tearShield(e,s,c);stagger(e,1.4,s,c,5);hitstop=.04;hsC=0;return}
  hitFoe(e,s,c,{src:'thrust',how:TY[e.ty].big?undefined:'waist',n:2,hard:!TY[e.ty].big,kb:5});hitstop=Math.max(hitstop,.05);hsC=0;
  /* the prey is dead: he may leap again, three times and no more */if(e.gone&&o.lpN<LEAPN){o.scd=0;SFX.ready()}return}
 o.at+=dt*1.25;if(o.at<.80)sweep(o,()=>{});if(o.at>.74&&o.buf>0)startAtk();else if(o.at>.90)free(o)}
/* ---------- the feast of blood ----------
   He opens the crack in his breast with the blade, and the blade wakes. Each one it cuts makes it longer. When the time is out, one blow with the whole of it. */
T_('open','h',[[0,''],[.16,'lw=0;cy=-.10;cp=.02;hp=-.10;gr=.20,1.30,.50;bd=-.97,.12,.10;lh=-.42,1.30,.46;bl=0,.4,.9'],[.30,'lw=0;cy=.05;cp=-.10;hp=-.24;gr=.34,1.34,.46;bd=-.95,.20,.08;lh=-.40,1.34,.44;bl=0,.4,.9'],[.48,'lw=0;cy=.62;py=.30;cp=-.22;hp=-.42;pel=0,.93,-.04;gr=.72,1.28,.18;bd=.20,.80,.36;lh=-.62,1.10,.06;bl=-.4,.3,.6'],[.70,'lw=0;cy=.50;py=.24;cp=-.18;hp=-.36;pel=0,.92,-.03;gr=.74,1.26,.14;bd=.24,.86,.20;lh=-.62,1.10,.04;bl=-.4,.3,.6'],[.95,'']]);
T_('verd','h',[[0,''],[.16,'lw=1;cp=.20;cy=.18;pel=0,.82,-.06;gr=.26,1.12,.18;bd=.14,.90,-.36'],[.42,'lw=1;cp=-.28;hp=.12;pel=0,.96,-.12;gr=.08,1.86,-.02;bd=.05,.42,-.90;fl=-.19,.18,.28;tl=-.2;fr=.21,.095,-.32'],[.58,'lw=1;cp=-.36;hp=.16;pel=0,.98,-.15;gr=.05,1.92,-.08;bd=.03,.24,-.97;fl=-.19,.24,.38;tl=-.3;fr=.21,.11,-.34;tR=.3'],[.64,'lw=1;cp=.05;pel=0,.86,.08;gr=.02,1.72,.46;bd=.02,.86,.50;fl=-.20,.14,.50;fr=.21,.11,-.36;tR=.6'],[.69,'lw=1;cp=.50;hp=-.26;pel=0,.68,.20;gr=.02,1.00,.72;bd=0,-.06,1;fl=-.21,.095,.60;fr=.21,.13,-.42;tR=.9'],[.76,'lw=1;cp=.60;hp=-.32;pel=0,.62,.21;gr=.02,.80,.70;bd=0,-.13,.99;fl=-.21,.095,.60;fr=.21,.13,-.44;tR=1'],[1.06,'lw=1;cp=.56;hp=-.30;pel=0,.64,.20;gr=.02,.82,.68;bd=0,-.12,.99;fl=-.21,.095,.60;fr=.21,.13,-.44;tR=1'],[1.40,'']]);
function feastOn(){P.fk=0;P.swG=0;P.vd=0;P.ire=1;P.wr0=P.wrath=Math.min(FEASTT*1.2,FEASTT*P.furyk);P.inv=Math.max(P.inv,.75);act(P,'open','open');P.opd=0;P.mvx=P.mvz=0}
function openTick(o,t0,dt){o.at+=dt*1.15;if(!o.opd&&o.at>=.36){o.opd=1;const f=[Math.sin(o.yaw),Math.cos(o.yaw)];SFX.sever();SFX.gore();spray(70,o.x+f[0]*.35,1.75,o.z+f[1]*.35,f[0],f[1],3.4,1,.6);o.wet[18]=1;o.wet[2]=Math.min(1.2,o.wet[2]+.4);o.swG=.10;shake=Math.max(shake,.4)}if(o.at>.62&&(o.buf>0||dirIn()!=null)||o.at>.80){if(o.buf>0)startAtk();else free(o)}}
/* the way that holds most of them; the player's hand has the first word */
function verdict(){const di=dirIn();let a=P.yaw,m=-1;const L=foes().filter(e=>dst(e,P)<11);for(const e of L){const q=toYaw(P,e);if(di!=null&&Math.abs(angd(di,q))>.9)continue;let n=0;for(const v of L){const d=dst(v,P),b=angd(q,toYaw(P,v));if(Math.abs(b)<1.2&&Math.abs(Math.sin(b))*d<1.3)n+=TY[v.ty].big?3:1}if(n>m){m=n;a=q}}if(m<0&&di!=null)a=di;
 dropChain();P.vd=1;P.vdn=0;P.ay=a;P.buf=0;P.cut=0;P.pend=null;P.inv=Math.max(P.inv,1.5);P.tp=null;P.hit=new Set;act(P,'verd','verd');P.at=.04;SFX.roar();punch=.4}
function verdTick(o,t0,dt){o.at+=dt*1.1;o.yaw+=angd(o.yaw,o.ay)*Math.min(1,dt*18);if(o.at>.52&&o.at<.60&&!o.sw_){o.sw_=1;SFX.swing(1);SFX.effort()}if(o.at>.58&&o.at<.78)sweep(o,()=>{});
 if(!o.vdn&&o.at>=.69){o.vdn=1;o.sw_=0;const g=o.swG||0,s=Math.sin(o.ay),c=Math.cos(o.ay),R=3.4+6.2*g,w=.85+.75*g;SFX.slam();SFX.sever();shake=1;punch=1;hitstop=.06;hsC=0;
  for(let r=1.4;r<R;r+=1.5){quake(o.x+s*r,o.z+c*r,1.7,.4);spray(46,o.x+s*r,.2,o.z+c*r,s*.3,c*.3,5.5,.7,1.5);burst(8,o.x+s*r,.2,o.z+c*r,4,DST,.13,.8,7)}streak(o.x+s,o.z+c,s,c,R);streak(o.x+s*R*.4,o.z+c*R*.4,s,c,R*.6);hew(o.ay,R,.4,3);
  for(const e of foes()){const X=e.x-o.x,Z=e.z-o.z,f=X*s+Z*c,l=X*c-Z*s;if(f<-.4||f>R+TY[e.ty].rad||Math.abs(l)>w+TY[e.ty].rad)continue;const k=l>0?.55:-.55,x=s+c*k,z=c-s*k,q=Math.hypot(x,z);
   if(!TY[e.ty].big)hitFoe(e,x/q,z/q,{src:'smash',hard:1,kb:7});else if(e.st==='kneel')topple(e,[s,c]);else for(let i=0,n=1+Math.round(2*g);i<n&&!e.gone&&e.st!=='kneel';i++)hitFoe(e,s,c,{src:'smash',hard:1,n:1.8,quiet:i>0})}}
 if(o.at>.98&&(o.buf>0||dirIn()!=null)||o.at>1.25){if(o.buf>0)startAtk();else free(o)}}
/* ---------- every frame ---------- */
function bloodTick(o,dt){if(DU)return;o.ire=o.ire||0;if((o.ireT=(o.ireT||0)-dt)<=0&&o.wrath<=0)o.ire=Math.max(0,o.ire-.42*dt);if(o.vg&&(o.vg.t-=dt)<=0)o.vg=null;
 if(o.st==='verd'&&o.at<1.0)o.wrath=Math.max(o.wrath,.02);const t=o.wrath>0&&!(o.st==='verd'&&o.at>1.0)?Math.max(o.opd?.10:0,Math.min(1,(o.fk||0)/FEASTN)):0;o.swG=(o.swG||0)+(t-(o.swG||0))*(1-Math.exp(-dt*(t?5:9)));if(o.swG<.004)o.swG=0;
 const n=ireL();if(n!==o.irl){if(n>(o.irl||0)&&o.wrath<=0){SFX.beast();burst(10+10*n,o.x,1.6,o.z,2.4,SPK,.05,.5,1);shake=Math.max(shake,.2)}o.irl=n}
 if(n&&Math.random()<dt*10*n&&room(320)){const b=bladeLine(o),u=rnd(1,.3);parts.push({x:mix(b[0],b[3],u),y:mix(b[1],b[4],u),z:mix(b[2],b[5],u),vx:0,vz:0,vy:-.4,c:SPK[Math.random()*3|0],s:.035,l:.45,g:3})}}
