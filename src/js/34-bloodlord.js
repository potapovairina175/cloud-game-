/* ---------- the lord of blood ----------
   He does not hunt and does not eat: he cannot stop. A leap in the place of the rope, ire that grows while he kills and cools while he stands,
   revenge in the place of food: what was taken from him he may win back, and nothing above it. All of it is tempo; against the great his arm weighs what it weighed. */
const lordB=()=>P&&P.ty==='h'&&!DU&&!story;
const IRE1=.42,IRE2=.88,LEAPR=9.5,LEAPN=3,LEAPT=5.2,VGT=4,VGN=12,FEASTT=10,FGAP=1.5,EDGET=[8,12,16],EGAP=1.15;
/* how hot he is: 0 cold, 1 warm, 2 raging */
const ireL=()=>lordB()?P.wrath>0||P.ire>=IRE2?2:P.ire>=IRE1?1:0:0,ireS=()=>(.94+.09*ireL())*(1+.2*(P.egS||0)),ireR=()=>(1+.03*ireL())*(1+.15*(P.egS||0));
/* on the edge: the last life, or the last two with the gift */const edgeOn=()=>lordB()&&P.st!=='die'&&P.mx>1&&P.hp<=(P.edge?2:1);
function ireUp(n){P.ire=Math.min(1,(P.ire||0)+n);P.ireT=2.1}
function avenge(n){const v=P.vg;if(!v)return;v.n+=n;if(v.n<VGN)return;P.vg=null;P.hp=Math.min(P.mx,P.hp+1);P.glow=1;SFX.ready();SFX.beast();burst(26,P.x,1.3,P.z,2.6,BLD,.09,.6,3)}
function bloodKill(e,x,z){if(!lordB()||P.st==='die')return;const big=TY[e.ty].big;P.blT=time;/* a knight laid down on the edge gives the way back at once, but only the first time in a wave; after that he only brings it nearer */if(big&&edgeOn()){if(P.egC&&P.egW===wave)P.egP=(P.egP||0)+5;else{P.egP=1e3;P.egk=1}}ireUp(big?1:.06);avenge(big?3:1);
 /* at the feast the torn bodies knock their neighbours off their feet */if(!big&&P.wrath>0&&!(time<(P.knT||0))){P.knT=time+.4;const a=Math.atan2(x-P.x,z-P.z);let n=0;for(const v of foes()){if(n)break;if(v===e||TY[v.ty].big)continue;const X=v.x-x,Z=v.z-z,d=Math.hypot(X,Z);if(d<2&&X*Math.sin(a)+Z*Math.cos(a)>-.3){n++;stagger(v,.5,Math.sin(a),Math.cos(a),6)}}}}
const bloodBig=n=>{if(!lordB())return;P.blT=time;ireUp(.045*n);avenge(.6*n)};
/* ---------- the leap ---------- */
function quarry(){const di=dirIn(),a=di??cam.yaw;let b=null,s=1e9;for(const e of foes()){const d=dst(e,P);if(d>LEAPR+TY[e.ty].rad||!seen(e)||e.st==='sky')continue;const q=Math.abs(angd(a,toYaw(P,e)));if(di!=null&&q>1.0)continue;const c=d*.5+q*(di!=null?7:1.2)+(TY[e.ty].big?1.5:0)-(e.st==='kneel'?9:0);if(c<s){s=c;b=e}}return b}
const leapOk=()=>P.scd<=0;
function bound_(){if(P.wrath>0){P.buf=.2;if(['move','dash'].includes(P.st))startAtk();return}if(['exec','spin','hurt','verd','open'].includes(P.st)||P.st==='bound'&&!P.bdn)return;if(!leapOk()){SFX.dull();return}const e=quarry();if(!e){SFX.dull();return}
 dropChain();P.lpN=time-(P.lnT??-9)<LEAPT?(P.lpN||0)+1:1;P.lnT=time;P.scd=LEAPT;P.cut=0;P.pend=null;P.buf=0;P.drag=0;const d=dst(e,P);P.yaw=P.dy=toYaw(P,e);if(e.st==='kneel'&&d<3){P.scd=.5;finish(e);return}
 P.tg=e;P.lp={t:0,T:cl(d/27,.17,.38),h:new Set,g:0};P.bdn=0;P.hit=new Set;P.tp=null;P.mvx=P.mvz=P.kx=P.kz=0;act(P,'leap','bound');P.at=.16;SFX.swing(1);SFX.effort();SFX.dash();punch=.5;burst(18,P.x,.1,P.z,3,DST,.08,.5,4)}
function boundTick(o,dt){const L=o.lp;if(L.k!==undefined){raveTick(o,dt);return}if(!o.bdn){L.t+=dt;const u=Math.min(1,L.t/L.T);let e=o.tg;if(!e||e.gone||!alive(e)||e.st==='sky'){e=o.tg=smalls(o.x,o.z,3.4)[0]||null}
  o.at=.16+.44*u;o.hy=.62*Math.sin(Math.PI*Math.min(1,u*1.05));const a=e?toYaw(o,e):o.yaw,w=e?1.35+TY[e.ty].rad*.7:0,d=e?Math.max(0,dst(e,o)-w):0,v=e?Math.min(d,d*dt/Math.max(dt,L.T-L.t+dt)):dt*9;o.yaw+=angd(o.yaw,a)*Math.min(1,dt*30);o.x+=Math.sin(a)*v;o.z+=Math.cos(a)*v;
  /* whoever stands in the way is thrown aside, not killed */for(const q of foes())if(q!==e&&!L.h.has(q)&&!TY[q.ty].big&&dst(q,o)<1.15+TY[q.ty].rad){L.h.add(q);const s=angd(a,toYaw(o,q))>0?.9:-.9;stagger(q,.35,Math.sin(a+s),Math.cos(a+s),9);SFX.thud(1);shake=Math.max(shake,.3)}
  if((L.g-=dt)<=0){L.g=.045;ghosts.push({ty:o.ty,M:o.M.slice(),hid:o.hid.slice(),dis:.52})}if(u<1)return;
  /* down */o.bdn=1;o.at=.668;o.hy=0;const s=Math.sin(o.yaw),c=Math.cos(o.yaw);SFX.slam();quake(o.x+s*1.3,o.z+c*1.3,1.9,.6);shake=Math.max(shake,.65);punch=.7;/* the floor gives way under him: the small ones fall, nobody dies of it */wave_(o.x+s*.9,o.z+c*.9,2.3,.5,e);hew(o.yaw,3,1.2,2);if(!e||dst(e,o)>3.2+TY[e.ty].rad)return;
  if(TY[e.ty].big&&e.st==='kneel'){o.scd=.5;finish(e);return}
  if('gv'.includes(e.ty)&&!e.noSh){tearShield(e,s,c);stagger(e,1.4,s,c,5);hitstop=.04;hsC=0;return}
  hitFoe(e,s,c,{src:'thrust',how:TY[e.ty].big?undefined:'waist',n:2,hard:!TY[e.ty].big,kb:5});hitstop=Math.max(hitstop,.05);hsC=0;
  /* the prey is dead: he may leap again, three times and no more */if(e.gone&&o.lpN<LEAPN){o.scd=0;SFX.ready()}return}
 o.at+=dt*1.25;if(o.at<.80)sweep(o,()=>{});if(o.at>.74&&o.buf>0)startAtk();else if(o.at>.90)free(o)}
/* a ring of dust and whoever stands in it off his feet */
function wave_(x,z,R,t,not){for(let i=0,n=10+R*5|0;i<n&&room(330);i++){const a=i/n*TAU+rnd(.2,-.1),v=R*(2.6+rnd(.8));parts.push({x:x+Math.sin(a)*.5,y:.12,z:z+Math.cos(a)*.5,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(.9),c:DST[Math.random()*DST.length|0],s:.13,l:.45,g:2})}for(const v of foes())if(v!==not&&!TY[v.ty].big){const X=v.x-x,Z=v.z-z,d=Math.hypot(X,Z)||1;if(d<R+TY[v.ty].rad)stagger(v,t,X/d,Z/d,5)}}
/* ---------- the feast of blood ----------
   Not armour but frenzy. Every press throws him at the next one, and each time he kills in another way: he falls from above, he goes through, he tears upward.
   A wound takes a life and does not stop him; it makes the next fall the heavier. The feast lives while blood flows. */
T_('open','h',[[0,''],[.16,'lw=0;cy=-.10;cp=.02;hp=-.10;gr=.20,1.30,.50;bd=-.97,.12,.10;lh=-.42,1.30,.46;bl=0,.4,.9'],[.30,'lw=0;cy=.05;cp=-.10;hp=-.24;gr=.34,1.34,.46;bd=-.95,.20,.08;lh=-.40,1.34,.44;bl=0,.4,.9'],[.48,'lw=0;cy=.62;py=.30;cp=-.22;hp=-.42;pel=0,.93,-.04;gr=.72,1.28,.18;bd=.20,.80,.36;lh=-.62,1.10,.06;bl=-.4,.3,.6'],[.70,'lw=0;cy=.50;py=.24;cp=-.18;hp=-.36;pel=0,.92,-.03;gr=.74,1.26,.14;bd=.24,.86,.20;lh=-.62,1.10,.04;bl=-.4,.3,.6'],[.95,'']]);
function feastOn(){P.vd=0;P.ire=1;P.fs=0;P.fw=0;P.blT=time+1;P.wr0=P.wrath=Math.min(FEASTT*1.2,FEASTT*P.furyk);P.inv=Math.max(P.inv,.4);act(P,'open','open');P.opd=0;P.mvx=P.mvz=0}
function openTick(o,t0,dt){o.at+=dt*1.3;if(!o.opd&&o.at>=.36){o.opd=1;const f=[Math.sin(o.yaw),Math.cos(o.yaw)];SFX.sever();SFX.gore();spray(70,o.x+f[0]*.35,1.75,o.z+f[1]*.35,f[0],f[1],3.4,1,.6);o.wet[18]=1;o.wet[2]=Math.min(1.2,o.wet[2]+.4);shake=Math.max(shake,.4)}if(o.at>.54&&(o.buf>0||dirIn()!=null)||o.at>.80){if(o.buf>0)startAtk();else free(o)}}
const RAVE=[{tr:'leap',a:.16,b:.61,hit:.668,go:.76,end:.90,v:30},{tr:'slash',a:.20,b:.40,hit:.42,go:.46,end:.62,v:31},{tr:'rise',a:.04,b:.17,hit:.20,go:.34,end:.50,v:30}];
/* k: 0 the fall, 1 through them, 2 the tearing. fin: the last fall, when the blood runs dry */
function rave(fin){const e=prey();P.buf=0;if(!e){if(fin)return 0;return 0}const w=P.fw||fin,k=w?0:P.fs%3,R=RAVE[k],d=dst(e,P),a=toYaw(P,e);if(!w)P.fs++;P.fw=0;P.tg=P.last=e;P.yaw=P.dy=P.ay=a;P.cut=0;P.drag=0;P.hit=new Set;P.tp=null;P.mvx=P.mvz=P.kx=P.kz=0;P.bdn=0;P.bw_=k===1?'slash':k===2?'rise':'smash';
 const L=k===1?Math.min(d+2.4,reach_(P.x,P.z,Math.sin(a),Math.cos(a),d+2.4)):d;P.lp={k,t:0,T:cl(L/R.v,.13,.38),L,a,h:new Set,g:0,w,fin};act(P,R.tr,'bound');P.at=R.a;SFX.swing(1);if(k!==2||w)SFX.effort();if(w)SFX.roar();punch=.4;return 1}
function raveCut(o,e,a,how,n,up){if(o.lp.h.has(e))return 0;o.lp.h.add(e);const x=Math.sin(a),z=Math.cos(a);if(TY[e.ty].big&&e.st==='kneel'){topple(e,[x,z]);return 1}hitFoe(e,x,z,{src:up?'rise':how?'smash':'turn',how:TY[e.ty].big?undefined:how,up,hard:1,n,kb:up?4:7});return 1}
function raveTick(o,dt){const L=o.lp,R=RAVE[L.k];let e=o.tg;if(!o.bdn){L.t+=dt;const u=Math.min(1,L.t/L.T);if(!e||e.gone||!alive(e)||e.st==='sky')e=o.tg=smalls(o.x,o.z,3.6)[0]||null;o.at=mix(R.a,R.b,u);o.hy=L.k?0:(L.fin?1.1:.66)*Math.sin(Math.PI*Math.min(1,u*1.05));
  let a=L.a,v=0;if(L.k===1)v=L.L/L.T*dt;else if(e){a=toYaw(o,e);const d=Math.max(0,dst(e,o)-1.25-TY[e.ty].rad*.7);v=Math.min(d,d*dt/Math.max(dt,L.T-L.t+dt))}else v=dt*8;o.yaw+=angd(o.yaw,a)*Math.min(1,dt*30);o.x+=Math.sin(a)*v;o.z+=Math.cos(a)*v;
  if(L.k===1){sweep(o,()=>{});for(const q of foes())if(dst(q,o)<1.45*o.rc+TY[q.ty].rad&&raveCut(o,q,a+(angd(a,toYaw(o,q))>0?.7:-.7),TY[q.ty].big?undefined:'waist',.8)){hitstop=Math.max(hitstop,.022);shake=Math.max(shake,.4);streak(q.x,q.z,Math.sin(a),Math.cos(a),1.6)}}
  if((L.g-=dt)<=0){L.g=.04;ghosts.push({ty:o.ty,M:o.M.slice(),hid:o.hid.slice(),dis:.52})}if(u<1)return;
  o.bdn=1;o.at=R.hit;o.hy=0;const s=Math.sin(o.yaw),c=Math.cos(o.yaw),x=o.x+s*1.2,z=o.z+c*1.2;hsC=0;
  if(L.k===0){const r=L.fin?2.6:L.w?2.2:1.55;SFX.slam();if(L.w)SFX.sever();quake(x,z,L.w?3.4:2,.8);shake=L.w?1:Math.max(shake,.7);punch=L.w?1:.7;for(const q of foes())if(Math.hypot(q.x-x,q.z-z)<r+TY[q.ty].rad*.6)raveCut(o,q,Math.atan2(q.x-o.x,q.z-o.z),'all',L.fin?3:L.w?2:1.5);wave_(x,z,L.fin?5:L.w?3.6:2.4,L.fin?1:.55);hew(null,3,9,2);hitstop=.05}
  else if(L.k===2){SFX.sever();let n=0;for(const q of foes().sort((a,b)=>dst(a,o)-dst(b,o)))if(n<3&&dst(q,o)<2.15*o.rc+TY[q.ty].rad&&Math.abs(angd(o.yaw,toYaw(o,q)))<1.1)n+=raveCut(o,q,toYaw(o,q),n?'waist':'all',1.2,1);for(let i=0;i<5;i++)spray(16,x,.6+i*.35,z,s*.2,c*.2,3,.6,1.6);shake=Math.max(shake,.55);punch=.6;hew(o.yaw,2.6,1.2,2);hitstop=.045}return}
 o.at+=dt*1.35;if(o.at<R.go)sweep(o,()=>{});if(o.at>=R.go&&o.buf>0)startAtk();else if(o.at>=R.end||o.at>R.go+.04&&dirIn()!=null)free(o)}
/* the last fall. Nobody near: it simply ends */
function verdict(){P.vd=1;if(!rave(1))P.wrath=0}
/* ---------- every frame ---------- */
function bloodTick(o,dt){if(DU)return;o.ire=o.ire||0;if((o.ireT=(o.ireT||0)-dt)<=0&&o.wrath<=0)o.ire=Math.max(0,o.ire-.42*dt);if(o.vg&&(o.vg.t-=dt)<=0)o.vg=null;
 if(o.wrath>.01&&!o.vd&&time-(o.blT||0)>FGAP&&o.st!=='exec'&&o.st!=='open')o.wrath=.001;
 /* the edge. While blood flows the heart runs faster and faster, until it bursts out of him; if he stands, it falls back. Every way back in one wave is longer than the last */
 const E_=edgeOn();if(E_!==!!o.egd){o.egd=E_;o.egP=0;o.egT0=time;if(E_)o.vg=null}if(o.egW!==wave){o.egW=wave;o.egC=0}o.egS=(o.egS||0)+((E_?1:0)-(o.egS||0))*(1-Math.exp(-dt*5));if(o.egS<.004)o.egS=0;
 if(E_){const N=EDGET[Math.min(2,o.egC||0)];o.egN=N;o.egP=time-(o.blT??-9)<EGAP?o.egP+dt:Math.max(0,o.egP-dt*1.6);if(o.egP>=N&&o.st!=='exec'){o.hp=Math.min(o.mx,o.hp+1);o.egC=(o.egC||0)+1;o.egP=0;o.egd=false;o.inv=Math.max(o.inv,.6);o.glow=1;o.fl=.8;SFX.roar();SFX.beast();SFX.slam();SFX.ready();quake(o.x,o.z,4.4,1);wave_(o.x,o.z,4.6,1);shake=1;punch=.8;window.EGX=(window.EGX||0)+1;if(o.egk)window.EGK=(window.EGK||0)+1;o.egk=0}}
 const n=ireL();if(n!==o.irl){if(n>(o.irl||0)&&o.wrath<=0){SFX.beast();burst(10+10*n,o.x,1.6,o.z,2.4,SPK,.05,.5,1);shake=Math.max(shake,.2)}o.irl=n}
 if(n&&Math.random()<dt*10*n&&room(320)){const b=bladeLine(o),u=rnd(1,.3);parts.push({x:mix(b[0],b[3],u),y:mix(b[1],b[4],u),z:mix(b[2],b[5],u),vx:0,vz:0,vy:-.4,c:SPK[Math.random()*3|0],s:.035,l:.45,g:3})}}
