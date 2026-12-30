/* ---------- an army, not a crowd ----------
   Every wave has a man who leads it. Five natures; three of them are drawn for a run and take turns. He brings a plan, the plan gives each trade its work,
   and with his death the plan falls apart: some run, some go mad. The slaughter never waits: whatever the plan is, a good part of them always goes in.
   Nothing is written on the screen. He is seen by his size, his long cloak and by how the others look at him. */
const CMDS={
 hunt:{m:'l',e:'j',c:[.045,.075,.040],add:{m:'lxx',e:'jaa'}},      /* the hunter: hooks first, arrows when the prey is held */
 old:{m:"d",e:"k",c:[.105,.005,.007],add:{m:'vvii',e:'ggjj'}},      /* the old knight: a wall of shields, spears over it, he behind it */
 fan:{m:'e',e:'m',c:[.42,.38,.31],add:{m:'cv',e:'mg'}},            /* the zealot: he prays, the others die so that he may end the prayer */
 but:{m:"v",e:"g",c:[.040,.007,.008],add:{m:'ccc',e:'bbb'}},        /* the butcher: one heap, one breath, all at once */
 cow:{m:"u",e:"p",c:[.050,.030,.075],add:{m:'xx',e:'aa'}}};          /* the coward: few come out, the rest wait until the god is busy; he himself stays far behind */
const FROM_={l:4,d:3,k:3,e:5,m:3,j:2,v:2,g:2,u:2,p:4};
let ARM={L:[],i:0,cmd:null,plan:'',t:0,ph:0};
const armyOn=()=>ct&&!DU&&!story&&!SB,armyNew=()=>{ARM={L:Object.keys(CMDS).sort(()=>Math.random()-.5).slice(0,3),i:0,cmd:null,plan:'',t:0,ph:0,want:'',hold:0,open:0,heavy:0,out:0,bk:0}};
/* called when the queue of a wave is ready, before the first of them comes out */
function armyWave(){if(!armyOn()||wave===1||!ARM.L.length)armyNew();const heavy=ARM.heavy;ARM.heavy=0;ARM.cmd=null;ARM.plan='';ARM.want='';ARM.hold=ARM.open=ARM.t=ARM.ph=ARM.out=ARM.nx=0;if(!armyOn())return;
 const men=queue.filter(t=>t!=='|'&&!(t<'a'));/* the bargain: half as many again, and one knight more */
 if(heavy){const X=men.slice(0,Math.ceil(men.length*.5));for(const t of X)queue.splice(1+Math.random()*queue.length|0,0,t);queue.splice(3,0,tm?'k':'d')}
 if(wave<2||bossOf())return;
 let k='';for(let n=0;n<3&&!k;n++){const q=ARM.L[ARM.i++%ARM.L.length];const el=armyElf(men),ty=CMDS[q][el?'e':'m'];if((FROM_[ty]||1)<=wave&&BD[ty])k=q}
 if(!k)k='but';const el=armyElf(men),K=CMDS[k];ARM.plan=k;wc_('план '+k);ARM.want=K[el?'e':'m'];if(!BD[ARM.want])ARM.want=el?'b':'c';
 /* his own men take the place of plain ones: the wave grows no longer for it */
 const add=K.add[el?'e':'m'].split('').filter(t=>BD[t]&&(FROM_[t]||1)<=wave),pl=t=>t==='c'||t==='b';let n=wave>8?add.length:Math.min(add.length,2+(wave>4?1:0));for(const t of add.slice(0,n)){const j=queue.findIndex(pl);if(j>=0)queue.splice(j,1)}
 queue.splice(Math.min(queue.length,2),0,...add.slice(0,n));queue.splice(Math.min(queue.length,k==='but'?1:4),0,ARM.want);if(k==='cow')ARM.hold=1}
const c0_=k=>{const t=CMDS[k][armyElf(queue.filter(t=>t!=='|'&&!(t<'a')))?'e':'m'];return BD[t]&&(FROM_[t]||1)<=wave?t:tm?'g':'v'};
const armyElf=L=>{let e=0,m=0;for(const t of L)(ELVES.includes(t)?e++:m++);return tm||e>m};
/* the one who leads: a head taller, in a long cloak of his own colour. A small one is not killed by the first blow */
function crown_(e,ty){if(!armyOn()||!ARM.want||ty!==ARM.want||ARM.cmd||e.boss)return;const big=TY[ty].big;ARM.want='';ARM.cmd=e;e.ldr=ARM.plan;wc_('вождь вышел');e.sc*=big?1.12:1.20;if(big)e.pm+=wave<6?3:5;else e.lives=wave>12?4:3;e.fan=0;
 const d=BD.d||BD.k,q=d&&d.cl.find(c=>c.bone===2&&!c.hair),c=CMDS[ARM.plan].c;if(q&&e.cl){/* everything of cloth on him wears his colour, and the cloak is wide enough to be seen past his shoulders */e.cl=e.cl.filter(v=>v.d.hair||v.d.bone!==2);for(const v of e.cl)if(!v.d.hair)v.d={...v.d,col:c};const n=q.nc*q.nr,p=new Float32Array(n*3);e.cl.push({d:{...q,col:c,L:q.L*1.04,rag:.12,w0:q.w0*1.25,w1:q.w1*1.6,a:q.a.map(v=>[v[0]*1.22,v[1],v[2]])},p,q:new Float32Array(n*3),on:0,so:0})}}
/* he wards off what would kill another man; in the wrath of the god nothing helps him */
function leadHit(e,ux,uz,o){if(!e.ldr||!(e.lives>0)||P.wrath>0||o.src==='torn')return 0;e.lives--;wc_('вождь отбил удар');stagger(e,.62,ux,uz,6);if(e.st==='stag')reel(e,ux,uz);SFX.clang();SFX.gore();burst(18,e.x-ux*.3,1.4,e.z-uz*.3,4.5,SPK,.055,.5,6);spray(34,e.x,1.35,e.z,ux,uz,4.5,.7,.8);for(const b of[1,2])e.wet[b]=Math.min(1.2,e.wet[b]+.5);shake=Math.max(shake,.45);e.cd=Math.max(e.cd,.5);if(ARM.plan==='cow'||ARM.plan==='hunt')e.flee=1.6;return 1}
/* ---------- the plan, a few times a second ---------- */
const plain_=e=>small(e)&&!e.ldr&&alive(e);
function armyTick(dt){const A=ARM;for(const e of E){if(e.rst_>0)e.rst_-=dt;if(e.flee>0)e.flee-=dt}
 if(!armyOn()){if(A.plan||A.want||A.hold)armyNew();return}if(P.st==='die')return;if(A.open>0)A.open-=dt;const c=A.cmd;if(!c&&!A.want&&A.nx){if(time>A.nx){A.nx=0;const ty=c0_(A.np);A.plan=A.np;A.want=ty;A.t=0;A.ph=0;A.alt=null;const j=queue.findIndex(t=>t==='c'||t==='b');if(j>=0)queue.splice(j,1);queue.unshift(ty);wc_('новый вождь')}return}if(!c&&!A.want){if(A.hold)A.hold=0;return}
 if(A.want){/* no door for him: somebody else has to do it */A.wt=(A.wt||0)+dt;if(A.wt>14){A.wt=0;A.want='';A.hold=0}return}A.wt=0;
 if(c.gone||c.st==='hless'){fallen2(c);return}
 A.t+=dt;/* now and then he raises his arm, and those near him look round */if((A.g=(A.g??2.5)-dt)<=0&&c.st==='move'&&!c.act&&!(c.flee>0)){A.g=rnd(9,6);bid_(c)}
 if(A.plan==='hunt'){let got=!!P.leash||busy_();/* no hook has held him for long: then at the hunter's arm they all loose together */if(got||A.open>0)A.vo=7;else if((A.vo=(A.vo??7)-dt)<=0&&c.st==='move'&&!(c.flee>0)){A.vo=7;A.g=rnd(9,6);bid_(c);got=true;for(const e of foes())if('axj'.includes(e.ty))e.cd=Math.min(e.cd,rnd(.75,.55));wc_('залп по знаку')}if(got&&A.open<=0){wc_('охота: навалились');A.open=2.4;for(const e of foes())if(plain_(e)&&dst(e,P)<13){e.cd=Math.min(e.cd,rnd(.5,.05));if(!'axj'.includes(e.ty)&&Math.random()<.5)e.mad=1.6}}}
 else if(A.plan==='fan')pray_(c,dt);
 else if(A.plan==='but'){/* they gather, they breathe in, and then all at once */A.ph-=dt;if(A.ph<=-3.6){A.ph=2.5;A.g=99}else if(A.ph<=0&&!A.go){A.go=1;A.g=5;wc_('натиск');bid_(c);if(OPT.cry)ring('cheer',.9,.94,.1);for(const e of foes())if(plain_(e)){e.mad=2.6;e.cd=Math.min(e.cd,rnd(.7,.1));e.rst_=0}}if(A.ph>0)A.go=0}
 else if(A.plan==='cow'&&A.hold){A.k0??=kills;if(kills-A.k0>=5+wave*.3||A.t>10||busy_()&&A.t>4){wc_('засада');A.hold=0;A.k0=null;A.rush=time+2.2;SFX.horn();if(OPT.cry)ring('cheer',1,1,.1);bid_(c)}}}
const bid_=c=>{if(c.nrv)grip_(c,'order',.8);else{c.nrv=soulOf(c);grip_(c,'order',.8)}if(OPT.cry)ring('shout',1.0,TY[c.ty].big?.86:1.0,0,c);for(const e of foes())if(plain_(e)&&dst(e,c)<9&&!(e.glT>time)&&Math.random()<.75){e.glT=time+rnd(.65,.35);e.glO=c}};
/* the prayer: a place far from the god; when it is ended, his men wear a skin of light and the knights stand as if nobody had touched them */
function pray_(c,dt){const A=ARM;if(!A.alt||A.altE!==c){A.altE=c;const b=Math.atan2(c.x-P.x,c.z-P.z);let m=null,q=-9;for(let i=0;i<10;i++){const a=i/10*TAU,r=(land?CR_:22)*.62,x=Math.sin(a)*r,z=Math.cos(a)*r;if(cols.some(k=>Math.hypot(k[0]-x,k[1]-z)<k[2]+1.2)||pitAt(x,z,1.2))continue;const s=Math.min(14,Math.hypot(x-P.x,z-P.z))-Math.hypot(x-c.x,z-c.z)*.5;if(s>q){q=s;m={x,z}}}A.alt=m||{x:c.x,z:c.z};A.ph=0}
 const at=Math.hypot(c.x-A.alt.x,c.z-A.alt.z)<1.3&&c.st==='move';c.chant=at?1:0;if(!at)return;A.ph+=dt;c.cd=Math.max(c.cd,.4);if((A.r=(A.r||0)-dt)<=0){A.r=Math.max(.45,1.5-A.ph*.08);rings.push({x:c.x,y:.12,z:c.z,t:0,big:A.ph>8});burst(7,c.x,.3,c.z,1.3,PALE,.06,1.0,-2.4);if(A.ph>2&&!A.pr_){A.pr_=1;if(OPT.cry)ring('pray',1,1,0,c)}}
 if(A.ph>12){A.ph=0;A.pr_=0;wc_('молитва дочитана');SFX.ward();SFX.horn();for(let i=0;i<3;i++)rings.push({x:c.x,y:.5+i*.7,z:c.z,t:-i*.08,big:1});for(const e of foes()){if(e===c||e.boss)continue;if(TY[e.ty].big){e.pt=0;rings.push({x:e.x,y:1.2,z:e.z,t:0})}else if(Math.random()<.45&&dst(e,P)<16){e.halo=c;burst(8,e.x,1.3,e.z,1.6,PALE,.06,.5,-1)}}}}
/* he is dead. Many of them: half run. Few: they have nothing to lose */
function fallen2(c){const A=ARM;if(window.TEST)(window.LFE=window.LFE||[]).push(A.plan+' '+A.t.toFixed(0));A.cmd=null;A.plan='';A.hold=0;A.open=0;A.alt=null;quiet_(.9);P.streak+=P.wrath<=0&&P.wcd<=0?FURY*.12:0;/* those who stand before the god's eyes break first */const L=foes().filter(plain_).sort((a,b)=>dst(a,P)-dst(b,P)),n=L.length,run=n>=7;let k=0;for(const e of L){e.frm=0;e.rst_=0;e.halo=e.halo===c?null:e.halo;if(dst(e,P)>16)continue;const r=Math.random();if(run&&r<.5&&k<n/2){k++;e.flee=rnd(4.2,2.4);e.mad=0;e.cd=Math.max(e.cd,e.flee*.8);if(OPT.cry&&k<4)ring('fear',1,rnd(1.12,.94),k*.12,e)}else if(run&&r<.72){const d=dst(e,P)||1;stagger(e,rnd(1.3,.8),(e.x-P.x)/d,(e.z-P.z)/d,1.4);atLoss(e)}else{e.mad=run?3:5.5;e.cd=Math.min(e.cd,rnd(.8,.1))}}LINE.L=null;if(!run&&n&&OPT.cry)ring('shout',1.1,1.1,.15,L[0]);/* there are many more behind the gates: another one takes his place */if(!A.out&&queue.length>8){A.out=1;A.nx=time+7;A.np=c.ldr}if(window.TEST)wc_('вождь убит, бегут '+(run?'да':'нет'))}
/* ---------- each man under the plan ----------
   returns speed and course, or nothing: then he goes on as he is used to */
const free_=e=>((e.slot*7.3)%1)<.45;/* these always go in: the slaughter does not wait for the plan */
function army_(e,dt,mv,a,ty,d){const A=ARM,sm=small(e);
 /* who is come upon from behind starts and turns too late */
 if(sm&&d<3&&Math.abs(angd(e.yaw,ty))>1.9&&!(time<(e.stT||0))&&e.sp<3){e.stT=time+5;e.fln=.46;e.flY=e.yaw;e.cd=Math.max(e.cd,.55);jolt(e,Math.sin(ty+Math.PI),Math.cos(ty+Math.PI),1.3,rnd(1,-1));wc_('вздрогнул')}
 if(e.glT>time&&e.glO&&!e.glO.gone)e.lookY=toYaw(e,e.glO);
 if(e.flee>0){e.cd=Math.max(e.cd,.25);if(d<14){let b=ty+Math.PI+e.side*.35;if(rim(e.x,e.z)<2.2)b=hub(e)+(angd(hub(e),ty)>0?-1.25:1.25);e.lookY=Math.sin(e.clock*3+e.slot)>.5?ty:null;return[e.spd*1.32,b,b]}return[0,ty,ty]}
 if(DU||P.st==='die')return 0;
 /* the arm grows heavy: he steps out, another one takes his place */
 if(sm&&!e.ldr){if((e.tir||0)>=2+(e.slot>3?1:0)&&!(e.rst_>0)&&E.length>5){e.tir=0;e.rst_=rnd(2.8,1.7);let b=null,m=9;for(const v of E)if(v!==e&&plain_(v)&&v.st==='move'&&!(v.rst_>0)&&!'axmp'.includes(v.ty)){const q=dst(v,e);if(q<m&&dst(v,P)>3){m=q;b=v}}if(b){b.cd=Math.min(b.cd,.15);b.glT=time+.4;b.glO=e}wc_('устал, сменился')}
  if(e.rst_>0&&!'axmp'.includes(e.ty)){e.cd=Math.max(e.cd,.3);return d<5.2?[Math.min(e.spd*.8,3),ty+Math.PI+e.side*.5,ty]:[.4,ty+e.side*1.5,ty]}}
 if(!A.plan||!armyOn())return trail_(e,mv,a,ty,d);const c=A.cmd;
 if(e===c){if(A.plan==='fan'&&A.alt){const x=A.alt.x-e.x,z=A.alt.z-e.z,q=Math.hypot(x,z);if(d<3.2&&!(e.flT>time)){e.flT=time+6;e.flee=1.4}return q>1.1?[Math.min(e.spd*1.4,q*3),Math.atan2(x,z),Math.atan2(x,z)]:[0,ty,ty]}
  if(A.plan==='cow'){if(d<4.2&&!(e.flT>time)){e.flT=time+3.5;e.flee=2;return 0}const h=hideBack(e,d,ty);if(h)return h;return d<9?[e.spd,ty+Math.PI+e.side*.5,ty]:d>12?[e.spd,ty,ty]:[.8,ty+e.side*1.5,ty]}
  if(A.plan==='hunt'&&e.ty==='j')return d<6.5?[e.spd*.9,ty+Math.PI+e.side*.5,ty]:0;
  if(A.plan==='old'&&LINE.L){const s=Math.sin(LINE.b),k=Math.cos(LINE.b),x=P.x+s*(LINE.R+2.8),z=P.z+k*(LINE.R+2.8),q=Math.hypot(x-e.x,z-e.z);if(d>4&&q>.5)return[Math.min(e.spd*1.4,q*3),Math.atan2(x-e.x,z-e.z),ty]}
  /* first he looks on over the backs of his men; when they are few, or the god has come to him, he fights himself */
  if(A.t<(A.plan==='old'?16:11)&&E.length>4&&d<8){e.cd=Math.max(e.cd,e.ty==='l'?0:.3);const h=hideBack(e,d,ty);if(e.ty==='l'&&e.cd<=0&&d>4)return 0;if(d<6.2&&rim(e.x,e.z)>1.6)return h||[e.spd*1.05,ty+Math.PI+e.side*.45,ty];return h||[.8,ty+e.side*1.5,ty]}
  return 0}
 if(!sm)return 0;
 if(A.plan==='hunt'&&A.open<=0){/* the arrows wait for the hook, but not for ever */if('axj'.includes(e.ty)){e.wtS=(e.wtS||0)+dt;if(e.wtS<4.5)e.cd=Math.max(e.cd,.2);else if(e.cd<=0)e.wtS=0}else if(e.ty!=='l'&&!free_(e)&&d<7)return ringAt(e,ty,d,4.9)}
 else if(A.plan==='but'&&A.ph>0&&!free_(e)&&d<9.5&&!'axmp'.includes(e.ty)){e.cd=Math.max(e.cd,.2);/* one of them cannot bear it and goes alone */if(Math.random()<dt*.035){e.slot=.02;e.mad=1.5;e.cd=0;wc_('сорвался раньше');return 0}return ringAt(e,ty,d,5.4)}
 else if(A.plan==='fan'&&c&&c.chant&&!free_(e)&&!'axmp'.includes(e.ty)){/* between him and the god */const b=Math.atan2(c.x-P.x,c.z-P.z)+(((e.slot*3.1)%1)-.5)*1.5,R=3.4+((e.slot*5.7)%1)*1.6,x=P.x+Math.sin(b)*R,z=P.z+Math.cos(b)*R,q=Math.hypot(x-e.x,z-e.z);if(q>1)return[Math.min(e.spd*1.25,q*3),Math.atan2(x-e.x,z-e.z),ty]}
 return trail_(e,mv,a,ty,d)}
const ringAt=(e,ty,d,R)=>Math.abs(d-R)<.5?[1.1,ty+e.side*1.5,ty]:[Math.min(e.spd,Math.abs(d-R)*2.6),d>R?ty+e.side*.3:ty+Math.PI-e.side*.4,ty];
/* a knight breaks in, those who are near go in behind his back. Two swords of the elves always come from two sides */
function trail_(e,mv,a,ty,d){if(!small(e)||e.fan>0||e.frm)return 0;
 if((e.ty==='b'||e.ty==='s')&&d>2.6&&d<8&&e.nrv){const m=e.nrv.mate;if(m&&!m.gone&&m.st!=='rise'&&(m.ty==='b'||m.ty==='s')&&dst(m,P)<9){const b=Math.atan2(e.x-P.x,e.z-P.z),q=Math.atan2(m.x-P.x,m.z-P.z),w=angd(q,b);if(Math.abs(w)<2.1){const t=b+(w>=0?1:-1)*.7,x=P.x+Math.sin(t)*3.1,z=P.z+Math.cos(t)*3.1;if(rim(x,z)>1)return[e.spd*1.1,Math.atan2(x-e.x,z-e.z),ty]}else if(e.cd<.5&&m.cd>.3&&m.st==='move')m.cd=Math.max(.12,e.cd+.12)}}
 if('cb'.includes(e.ty)&&d>3.6&&d<10&&!free_(e)){let k=null,m=5.5;for(const v of E)if(TY[v.ty].big&&!v.boss&&alive(v)&&v.st!=='kneel'){const q=dst(v,e);if(q<m&&dst(v,P)<d+1.5){m=q;k=v}}if(k){const l=dst(k,P)||1,s=(k.x-P.x)/l,w=(k.z-P.z)/l,o=(((e.slot*4.7)%1)-.5)*2.4,x=k.x+s*1.5+w*o,z=k.z+w*1.5-s*o,q=Math.hypot(x-e.x,z-e.z);if(k.st==='atk'&&k.wt>k.w*.7)e.cd=Math.min(e.cd,.35);if(q>.8)return[Math.min(e.spd*1.25,q*3),Math.atan2(x-e.x,z-e.z),ty]}}
 return 0}
/* a shield is iron too: struck with it the god loses no life but his footing, and his blow is gone */
function shoved_(e){if(!'gv'.includes(e.ty)||e.noSh||e.ldr||DU||MAW||P.wrath>0||TY[e.ty].big||!(P.st==='atk'||P.st==='move')||(e.shv=(e.shv||0)+1)%2===0)return 0;const x=P.x-e.x,z=P.z-e.z,l=Math.hypot(x,z)||1;P.kx=x/l*9;P.kz=z/l*9;P.inv=Math.max(P.inv,.35);jolt(P,x/l,z/l,1.5,rnd(.8,-.8));SFX.thud(1);SFX.oak&&SFX.oak();shake=Math.max(shake,.5);burst(10,P.x-x/l*.5,1.3,P.z-z/l*.5,3.5,SPK,.05,.4,6);if(P.st==='atk'){P.cut=0;P.buf=0;P.combo=0;free(P)}for(const v of foes())if(plain_(v)&&v!==e&&dst(v,P)<4.5)v.cd=Math.min(v.cd,.35);wc_('толчок щитом');return 1}
/* the breath of a tired man, and the hands of him who prays */
function armyPose(o,p){if(o.rst_>0&&!o.act&&!o.still){const q=Math.min(1,o.rst_*2),b=Math.sin(o.clock*6.5+(o.slot||0));p[7]+=(.17+.055*b)*q;p[10]+=(.12-.05*b)*q;p[1]-=(.035-.012*b)*q;p[22]-=(.10-.02*b)*q;p[8]+=.05*q}
 if(o.chant&&!o.act&&!o.still){const b=Math.sin(o.clock*1.9);p[10]-=.34;p[7]-=.10;p[27]=-.46;p[28]=1.62+.05*b;p[29]=.22;if(p[30]>.5)p[30]=0;p[22]+=.10+.04*b}}
/* the bargain on the table of gifts */
let dealOn=0;function dealCard(){const o=document.getElementById('deal');if(o)o.remove();dealOn=0;if(!armyOn()||P.pk2||P.dealt||wave%10===0)return;const b=document.createElement('button');b.id='deal';b.innerHTML='<b>Сделка</b><span>Следующая волна в полтора раза больше. Взамен два дара вместо одного</span>';b.onclick=()=>{if(mode!=='perk')return;dealOn=dealOn?0:1;b.className=dealOn?'on':'';SFX.tick(1)};$('perk').append(b)}
function dealTake(){const y=dealOn;dealOn=0;const o=document.getElementById('deal');if(o)o.remove();if(y){ARM.heavy=1;P.dealt=1;P.pk2=1;SFX.horn();return 1}P.dealt=0;return 0}
