/* ---------- the duel ----------
   Brother against brother: five lives, two rounds to win, weak elves underfoot for hunger and shadows.
   The brother is no enemy of the common kind. He is a god like the player, moved by the same hand of rules:
   the whole engine speaks of P, so for his moments P simply becomes him (asGod), and the picture is given back untouched */
if(!TY.h)TY.h={sp:3,rad:.4,cost:1,h:2.4};
const DUMEAL=2,DUMOB=7,DUWIN=2,duBro=()=>DU?(P===DU.A?DU.B:DU.A):null;
const take_=()=>[flash,punch,cam.yaw,cam.kx,cam.ky,cam.kz,cam.zt,cam.sg,kills,cmb,cmbBest,shake,slow,inp.x,inp.y,trail,low],give_=s=>{[flash,punch,cam.yaw,cam.kx,cam.ky,cam.kz,cam.zt,cam.sg,kills,cmb,cmbBest,shake,slow,inp.x,inp.y,trail,low]=s};
function asGod(o,f){if(!DU||P===o)return f();const was=P;let r;
 if(o===DU.B){const h=DU.hold=take_();P=o;cam.yaw=0;kills=o.kl_||0;cmb=o.cm_||0;inp.x=o.ix||0;inp.y=o.iy||0;trail=o.tr_||[];shake=0;try{r=f()}finally{o.kl_=kills;o.cm_=cmb;o.tr_=trail;const s=shake*(Math.hypot(o.x-DU.A.x,o.z-DU.A.z)<9?.5:.2),sl=slow;give_(DU.hold);shake=Math.max(shake,s);slow=Math.max(slow,sl);P=was}}
 else{const b=take_();give_(DU.hold);P=o;try{r=f()}finally{DU.hold=take_();give_(b);P=was}}
 for(const g of ghosts)if(!g.by)g.by=o;return r}
function mkGod(i,x,z,yaw){const w=who;who=i;const o=newP();who=w;Object.assign(o,{x,z,px:x,pz:z,yaw,pyw:yaw,hgn:4,whk:i?2.1:1.6,wh:0,rgk:0,meals:0});return o}
/* steel of one brother finds the other */
function duHit(e,ux,uz,o){if(DU.ph!=='fight'||e.st==='die'||e.st==='kneel')return 0;const a=P;
 if(e.inv>0||e.st==='spin'){if(e.st==='dash'&&!e.pd)asGod(e,()=>{P.pd=1;P.ch=Math.min(P.mch,P.ch+1);slipped(a)});return 0}
 DU.idle=0;
 /* a corpse thrown at him knocks the breath out, no more */
 if(o.quiet){asGod(e,()=>duStun(ux,uz,9));SFX.thud(1);return 1}
 const B=e.st==='atk'&&BLOW[e.bw_];
 if(B&&P.st==='atk'&&e.at>B.win[0]-.08&&e.at<B.win[1]+.01&&(B.all||Math.abs(angd(e.ay??e.yaw,toYaw(e,P)))<1.2)){duClash(e,ux,uz);return 1}
 asGod(e,()=>{wound(a,{});if(DU.ph==='fight')P.inv=1.5});if(a.br_)a.br_.bk=rnd(hard?1.3:1.6,hard?.5:.75);if(e.br_)e.br_.bk=rnd(1.6,.6);DU.hits=(DU.hits||0)+1;return 1}
/* both struck at once: iron against iron, nobody bleeds, both are thrown back */
function duClash(e,ux,uz){const a=P,x=(a.x+e.x)/2,z=(a.z+e.z)/2;SFX.clang();SFX.parry();burst(46,x,1.45,z,6.5,SPK,.05,.55,6);glint(x,1.45,z,0,2);rings.push({x,y:1.4,z,t:0});DU.cl=(DU.cl||0)+1;
 for(const[g,s]of[[a,-1],[e,1]])asGod(g,()=>{duStun(ux*s,uz*s,10);P.inv=Math.max(P.inv,.22);shake=Math.max(shake,.7)});hitstop=.05;hsC=0}
function duStun(ux,uz,k){P.pend=null;P.cut=0;P.buf=0;P.drag=0;if(P.st==='eat'||P.vic)burstVic(1);dropChain();P.kx=ux*k;P.kz=uz*k;jolt(P,ux,uz,1.6,rnd(1,-1));P.fl=.5;act(P,Math.abs(angd(P.yaw,Math.atan2(ux,uz)))<1.3?'khurtb':'khurt','hurt')}
/* the rope does not lift a god: it drags him under the blade */
function duPull(e,c,dt,d){if(e.st==='die'||e.st==='kneel'){dropChain();free(P);return}const v=Math.min(23*dt,Math.max(0,d-1.6));e.x+=(P.x-e.x)/d*v;e.z+=(P.z-e.z)/d*v;e.mvx=e.mvz=e.kx=e.kz=0;if(e.st==='hurt')e.at=Math.min(e.at,.08);P.yaw+=angd(P.yaw,toYaw(P,e))*Math.min(1,dt*18);if(d<2.05||c.t>.6){dropChain();P.scd=SACT*1.25;if(P.st==='yank')free(P)}}
const KNEEL={};
function duFall(){burstVic();dropChain();P.st='kneel';P.act=null;P.cut=0;P.still=KNEEL[P.ty]||(KNEEL[P.ty]=P.ty==='h'?pose('pel=0,.52,-.02;pp=.10;cp=.48;hp=.52;fl=-.16,.095,.22;fr=.17,.13,-.36;tR=.7;gr=.34,.50,.30;bd=.10,.96,.22;lw=0;lh=-.34,.30,.24',IDLE.h):pose('pel=0,.52,-.02;pp=.10;cp=.50;hp=.50;fl=-.16,.095,.22;fr=.17,.13,-.36;tR=.7;gr=.36,.56,.26;bd=.20,-.60,.76;lw=0;lh=-.34,.28,.22;hr=.34,-.44,.26;hl=-.36,-.46,.20',IDLE.dr8));P.stillN=2;P.inv=9;P.buf=0;P.mvx=P.mvz=0;P.jb=null;
 DU.ph='kneel';DU.t=0;DU.L=P;DU.W=duBro();slow=.45;SFX.parry();for(const e of E)if(alive(e))e.cd=9}
function duFinish(){const e=DU.L;burstVic();dropChain();P.cut=0;P.pend=null;P.buf=0;P.fin=shady(P.ty)?'exec':'behead';const f=FIN[P.fin];act(P,f.tr,'exec');P.at=f.from*.5;P.tg=e;P.y0=P.yaw=toYaw(P,e);P.inv=9;P.did=0;P.tp=null;P.mvx=P.mvz=P.kx=P.kz=0;P.jb=null;my().effort()}
/* each brother has his own way to end it: the axe splits from the crown down, the sword takes the head */
function duDeath(e,s){const W=P;DU.ph='after';DU.t=0;slow=.7;e.st='die';e.act=null;e.hid[20]=1;let g;
 if(e.ty==='h'){e.hid[10]=0;g=mkRag(e,s[0]*.6,.8,s[1]*.6);g.dead=1;e.gone=1;cleaved(e,g)}
 else{const hair=e.cl.filter(c=>c.d.hair),h=mkRag(e,s[0]*2.4+rnd(1,-1),5.4,s[1]*2.4+rnd(1,-1),{only:[2],cl:hair,drip:3});h.dead=1;e.cl=e.cl.filter(c=>!c.d.hair);e.hid[3]=1;e.hid[19]=1;g=mkRag(e,s[0]*1.4,.9,s[1]*1.4);for(const i of[9,10])g.on[i]=0;g.c=g.c.filter(c=>g.on[c[0]]&&g.on[c[1]]);g.dead=1;e.gone=1;DU.jet={g,t:1.7}}
 e.rag=g;for(const q of HELD)letFall(q,0,0);HELD=[];LEG=[];TAIL=null;
 spray(260,e.x,1.5,e.z,s[0],s[1],7,1.4,2);spray(160,e.x,1.7,e.z,0,1,4,3.1,4);chunks(18,e.x,1.4,e.z,s[0],s[1],5);splash(e.x,e.z,s[0],s[1],24,3.6);blot(e.x,e.z,.9,235);SFX.sever();SFX.bones();SFX.gore();shake=1;asGod(DU.A,()=>{shake=1;punch=.9});
 DU.sc[W===DU.A?0:1]++;duScore()}
function duScore(){for(const[id,n]of[['dwa',DU.sc[0]],['dwb',DU.sc[1]]])$(id).innerHTML=[0,1].map(i=>'<i'+(i<n?' class="on"':'')+'></i>').join('')}
function duRound(){DU.n++;E=[];queue=[];shots=[];spears=[];tele=[];rags=[];ghosts=[];souls=[];trail=[];SPINE=[];DROWN=[];WRAP=[];TEN=[];UP=[];SMK=[];LEG=[];HELD=[];TAIL=null;INKY=[];cuts.length=0;hitstop=0;cmb=0;$('cmb').className='';
 /* a clear line between them, and nothing before the eye */let a0=0,bs=-1;for(let i=0;i<16;i++){const a=i/16*TAU+DU.n*.9,sx=Math.sin(a),sz=Math.cos(a);let m=9;for(let k=-13;k<=7;k+=1)for(const c of cols)m=Math.min(m,Math.hypot(sx*k-c[0],sz*k-c[1])-c[2]);if(m>bs+.05){bs=m;a0=a}}const X0=Math.sin(a0)*5.4,Z0=Math.cos(a0)*5.4;P=DU.A=mkGod(who,-X0,-Z0,a0);DU.B=mkGod(1-who,X0,Z0,a0+Math.PI);for(const o of[DU.A,DU.B]){collide(o,.6);o.px=o.x;o.pz=o.z}DU.ph='intro';DU.t=0;DU.idle=0;DU.nx=0;DU.jet=null;cam.yaw=toYaw(DU.A,DU.B)+.28;cam.x=P.x;cam.z=P.z;cam.zt=1;cam.zk=.75;cam.w=cam.push=0;low=0;duScore();msg('Раунд '+DU.n,1.2)}
function startDuel(){start(-1);for(const k of['h','dr8'])TY[k].big=1;wave=3;nextWave=99;tot=0;DU={A:null,B:null,sc:[0,0],n:0,ph:'',t:0};document.body.classList.add('duel');$('dn').textContent=GODN[1-who];$('dn2').textContent=GODN[who];$('dpf').style.background=who?'var(--broA)':'var(--broB)';duRound()}
function duEnd(){if(!DU)return;DU=null;for(const k of['h','dr8'])TY[k].big=0;document.body.classList.remove('duel')}
function duOver(){const w=DU.sc[0]>DU.sc[1];mode='dead';freeMouse();const T=tot|0;$('ttl').textContent=w?'Победа':'Поражение';$('sub').innerHTML='Счёт '+DU.sc[0]+' : '+DU.sc[1]+'<br>Время '+(T/60|0)+':'+String(T%60).padStart(2,'0')+(hard?'<br>Сложный':'');$('go').textContent='Ещё раз';$('menu').className='dead'}
/* one step of a god */
function godStep(dt){if(P.st==='die')return;if(P.st==='kneel'){P.fl=Math.max(0,P.fl-dt*6);const f=Math.exp(-dt*7);P.x+=P.kx*dt;P.z+=P.kz*dt;P.kx*=f;P.kz*=f;collide(P,.45);animate(P,dt);if(Math.random()<dt*30)spray(3,P.x,1.3,P.z,rnd(1,-1),rnd(1,-1),1,2,.4);return}
 updP(dt);if(P.st!=='die'){animate(P,dt);if(P.cut)cutting();else if(P.st==='atk')P.tp=null}}
/* whom a mortal runs at: the nearer god, but never all at one */
function duPrey(e){const A=DU.A,B=DU.B;if(e.pr&&(e.prT-=1/60)>0&&e.pr.st!=='die')return e.pr;const nA=E.filter(q=>q!==e&&q.pr===A&&alive(q)).length,nB=E.filter(q=>q!==e&&q.pr===B&&alive(q)).length;e.prT=rnd(4,2);return e.pr=dst(e,A)+nA*2.2<dst(e,B)+nB*2.2?A:B}
function duelTick(dt){DU.t+=dt;const{A,B}=DU;
 /* once it is decided, no mortal may touch either of them */if(DU.ph!=='fight')for(const o of[A,B])o.inv=Math.max(o.inv,.5);
 /* two bodies, one place */
 if(A.st!=='die'&&B.st!=='die'&&A.st!=='dash'&&B.st!=='dash'){const x=B.x-A.x,z=B.z-A.z,l=Math.hypot(x,z)||.01,m=1.05;if(l<m){const k=(m-l)/2/l;A.x-=x*k;A.z-=z*k;B.x+=x*k;B.z+=z*k}}
 css('dpf','width',(B.hp/B.mx*100).toFixed(1)+'%');css('dp','--n',B.mx);
 if(DU.jet&&(DU.jet.t-=dt)>0){const g=DU.jet.g,i=7*3;if(Math.random()<dt*60)spray(9,-g.p[i],g.p[i+1]+.05,g.p[i+2],rnd(.6,-.6),rnd(.6,-.6),1.2,1,5*DU.jet.t)}
 if(DU.ph==='intro'){if(DU.t>1.35){DU.ph='fight';DU.t=0;msg('Бой',.7);SFX.horn()}}
 else if(DU.ph==='fight'){DU.idle+=dt;
  /* elves keep coming while the brothers bleed each other; whoever only hides will soon have nothing to eat */
  if(DU.idle<16&&E.length<DUMOB&&(DU.nx-=dt)<=0){DU.nx=rnd(1.5,.8)+(E.length>4?.8:0);placeE(ct?Math.random()<.6?'c':'b':'b',{dl:.05})}}
 else if(DU.ph==='kneel'){if(DU.t>.42||DU.W===A&&A.buf>0&&DU.t>.18){DU.ph='exec';DU.t=0;asGod(DU.W,duFinish);if(DU.W===A)cam.zt=.80}}
 else if(DU.ph==='exec'){if(DU.t>2){/* he could not reach him */asGod(DU.W,()=>duDeath(DU.L,[Math.sin(P.yaw),Math.cos(P.yaw)]))}}
 else if(DU.ph==='after'){cam.zt=1;if(!DU.rr&&DU.t>.55&&DU.W.st!=='exec'){DU.rr=1;asGod(DU.W,()=>{act(P,'roar','heave');my().roar()})}if(DU.t>2.7){DU.rr=0;Math.max(...DU.sc)>=DUWIN?duOver():duRound()}}}
/* ---------- the brother's own head. He sees what the player sees and presses the same keys, with the haste of a man */
function duBrain(dt){const o=P,R=duBro();o.ix=o.iy=0;inp.x=inp.y=0;if(DU.ph!=='fight'||o.st==='die')return;const b=o.br_||(o.br_={cd:.7,n:0,side:1,sT:0,rp:2,seq:-1,rt:0,dT:0,stk:0}),d=dst(o,R),ty=toYaw(o,R),H=hard?1:0;
 for(const k of['cd','sT','rp','dT','bk'])b[k]=(b[k]||0)-dt;if(b.sT<=0){b.sT=rnd(1.8,.7);b.side=Math.random()<.5?-1:1}
 const go=a=>{a-=cam.yaw;o.ix=inp.x=-Math.sin(a);o.iy=inp.y=Math.cos(a)},near=foes().filter(e=>!e.hero),mob=near.slice().sort((x,y)=>dst(x,o)-dst(y,o))[0],md=mob?dst(mob,o):99,full=o.hg>=o.hgn&&o.meals<DUMEAL&&o.hp<o.mx;
 /* a blow is raised over him: sometimes he sees it in time */
 if(R.st==='atk'&&R.seq!==b.seq&&d<4.1&&Math.abs(angd(R.ay??R.yaw,toYaw(R,o)))<1.4){const B=BLOW[R.bw_];b.wt=(b.wt||0)+dt;if(b.wt>(H?.05:.065)){b.seq=R.seq;b.wt=0;const x=Math.random(),pd=H?.46:.34,pc=H?.70:.55;if(B&&R.at<B.win[0]+.04)if(x<pd&&o.ch>0&&o.st!=='exec'){go(ty+Math.PI+b.side*rnd(1.3,.5));dash();b.cd=Math.min(b.cd,H?.12:.35);return}else if(x<pc&&(o.st==='move'||o.st==='atk')){b.n=1;b.cd=0}}}else if(R.st!=='atk')b.wt=0;
 /* the prey is in his hands */
 if(o.vic){if(o.st==='eat'){if(d<3.4)go(ty+Math.PI+b.side*.5);return}
  if(full){if(d>4.6||R.st==='hurt'){seize();return}go(ty+Math.PI+b.side*.7);if(o.vt<2)seize();return}
  if(d<9){go(ty);if(Math.abs(angd(o.yaw,ty))<.35&&(o.vicT=(o.vicT||0)+dt)>(H?.15:.35)){o.vicT=0;shady(o.ty)?seize():attack()}return}}
 if(o.chn||['hurt','exec','cast','yank','skewer','spin','heave','dash'].includes(o.st)){if(o.st==='dash'&&b.n>0)attack();return}
 /* hungry and wounded: he takes one of the crowd, away from his brother */
 if(full&&mob&&md<8&&d>(R.st==='hurt'?2.5:4)){go(toYaw(o,mob));if(Math.abs(angd(o.yaw,toYaw(o,mob)))<.4){seize();return}return}
 if(full&&d<=4&&b.dT<=0&&o.ch>0&&Math.random()<dt*(H?2.2:1.2)){b.dT=1.2;go(ty+Math.PI+b.side*.6);dash();return}
 /* the wheel, or the shadows */
 if(o.wh>=WHEEL&&(d<2.9&&Math.random()<dt*(H?3:1.6)||near.filter(e=>dst(e,o)<3.2).length>3&&Math.random()<dt*2)){spin();return}
 /* the rope: when he stands far, and not too often */
 if(!full&&o.scd<=0&&b.rp<=0&&d>4.4&&d<8.8&&R.inv<=0){b.rp=rnd(H?5:9,H?3:5.5);go(ty);o.yaw=ty;seize();b.n=1+(Math.random()*2|0);b.cd=.12;return}
 /* blood was spilled: for a moment they part, and he goes for the crowd to feed */
 if(b.bk>0&&o.st==='move'&&d>2.2){if(mob&&md<9){const m=toYaw(o,mob);if(md<2.2){go(m);attack();return}go(ct?detour(o,m):m);return}b.cd=Math.max(b.cd,.4)}
 const open=R.st==='hurt'||R.st==='eat'||R.st==='cast'||R.st==='yank'||R.st==='heave';if(open&&R.inv<=0&&!(b.bk>0))b.cd=Math.min(b.cd,H?.05:.10);
 if(o.st==='atk'){if(b.n>0&&d<3.9){go(ty);if(o.buf<=0&&o.at>BLOW[o.bw_].win[1]-.08){b.n--;attack()}}return}
 if(d<3.0&&b.cd<=0&&R.st!=='kneel'){b.n=(H?1:0)+(Math.random()*(H?3:2.4)|0);b.cd=b.n*.3+rnd(H?1.0:1.35,H?.45:.65);go(ty);attack();return}
 if(md<2.3&&(d>3.4||b.cd>.4)&&Math.random()<dt*(H?9:6)){go(toYaw(o,mob));attack();return}
 /* his feet */
 let a;if(b.cd>0&&d<4.6&&!open)a=d<3.3?ty+Math.PI-b.side*.9:ty+b.side*1.35;else a=ty+(d>5?b.side*.22:0);
 if(o.hp<=2&&!full&&o.meals<DUMEAL&&mob&&md<7&&d>4)a=toYaw(o,mob);
 if(b.cd<.15&&d>4.6&&d<7&&o.ch>1&&b.dT<=0&&Math.random()<dt*(H?1.6:.8)){b.dT=1.5;b.n=1;go(ty);dash();return}
 const v=Math.hypot(o.x-(b.x??o.x),o.z-(b.z??o.z))/Math.max(dt,.001);b.x=o.x;b.z=o.z;if(v<2)b.stk+=dt;else b.stk=Math.max(0,b.stk-dt*2);if(b.stk>.35){b.stk=0;b.go=1.0;b.side*=-1}if((b.go=(b.go||0)-dt)>0)a+=b.side*1.3;
 if(rim(o.x,o.z)<1.6)a=hub(o)+b.side*.6;go(ct?detour(o,a):a)}
