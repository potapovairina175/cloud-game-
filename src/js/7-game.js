/* ---------- the fight ----------
   One cut kills. He has four lives. Every foe shows his blow before it lands,
   nobody strikes from outside the picture, and every key does one thing:
   cut, slip away, hook a victim with a rope of blood, and the wheel that is paid for with deaths.
   The hooked one ends in the left hand. He can be carried off and eaten (a life comes back, but it takes time) or thrown into the crowd. */
const HP0=5,SEE=.34,WHEEL=8,FURY=35,FURYT=5,REST_=12,SACT=4,HUNGER=15,HOLDT=8,EATT=1.5,ROPE=10.5;
function newP(){const o=newBody('h',ct?CT.sp[0]:land?land[0][0]:0,ct?CT.sp[1]:land?land[0][1]-1.5:-1.5,0);Object.assign(o,{hero:1,k:1,hp:HP0,mx:HP0,rl:0,st:'move',combo:0,cm:0,buf:0,pbuf:0,inv:0,hit:new Set,ch:2,mch:2,cr:0,mvx:0,mvz:0,kx:0,kz:0,as:1.35,rc:1,rg:0,rgk:1,fire:0,wv:0,boom:0,rend:0,thorn:0,ab:0,mb:0,whk:1,wh:WHEEL,heal:0,glow:0,bf:0,rhy:0,wrath:0,wcd:0,streak:0,furyk:1,scd:0,hg:0,hgn:HUNGER,vic:null,eats:1,eatv:1,chn:null,zip:null,drag:0,dcut:0,rip:0,bomb:0,late:0,suck:0,hang:0,reachT:0,pend:null,step:heroStep,bl0:26});o.ti=[1.62,1.52,1.55];return o}
function footprint(o,x,z,i){const b=bloodAt(x,z);if(b>70)o.bf=1;if(o.bf>.12){const F=[Math.sin(o.yaw),Math.cos(o.yaw)],s=o.sc;for(const[k,r]of[[.10,.055],[.0,.045],[-.07,.05]])blot(x+F[0]*k*s,z+F[1]*k*s,r*s,60+190*o.bf,F[0],F[1],1.2);o.bf*=.80}}
function heroStep(o,x,z,run,i){SFX.step(.6+run*.6);shake=Math.max(shake,run?.10:.06);cam.ky-=run*.015;burst(run?6:3,x,.04,z,1.1,DST,.05,.45,1);footprint(o,x,z,i);if(bloodAt(x,z)>90)spray(4,x,.05,z,Math.sin(o.yaw),Math.cos(o.yaw),1.6,3,.8)}
function foeStep(o,x,z,run,i){footprint(o,x,z,i);if(o.sc>1.3){SFX.step(1);const d=Math.hypot(P.x-x,P.z-z);if(d<9)shake=Math.max(shake,.22*(1-d/9));burst(4,x,.05,z,1,DST,.06,.4,1)}}
/* foes. big ones have posture: pm cuts or turned blows to bring one to his knees */
const TY={b:{sp:5.0,rad:.30,cost:1,h:1.75},a:{sp:3.6,rad:.30,cost:1,h:1.75},g:{sp:4.2,rad:.36,cost:1.6,h:1.8},m:{sp:2.6,rad:.32,cost:2,h:1.95},q:{sp:3.2,rad:.42,cost:12,h:2.3,big:1,pm:13},f:{sp:4.0,rad:.30,cost:1.5,h:1.8},s:{sp:4.0,rad:.28,cost:1.5,h:1.6},p:{sp:2.8,rad:.32,cost:2,h:1.8},k:{sp:3.6,rad:.42,cost:5,h:2.05,big:1,pm:7},r:{sp:3.8,rad:.80,cost:9,h:2.5,big:1,pm:22},w:{sp:4.2,rad:.45,cost:14,h:2.2,big:1,pm:25},
 /* the forest. t: bull, n: goat-legged, y: shaman */t:{sp:3.0,rad:.62,cost:6,h:2.6,big:1,pm:8,kin:1},n:{sp:4.9,rad:.32,cost:1.1,h:1.8,kin:1},y:{sp:2.6,rad:.32,cost:2.2,h:2,kin:1}};
/* gifts. r: 0 plain, 1 dark, 2 cursed: strong, but something is taken */
/* k: s strength, l life, t trick. One of each kind lies on the table every time */
const PERKS=[
 {k:'s',n:'Длинный клинок',d:'Меч достаёт на пятую часть дальше',f:p=>p.rc*=1.2,max:2,hd:'Меч достаёт на десятую часть дальше',h:p=>p.rc*=1.1},
 {k:'s',n:'Быстрые руки',d:'Удары на восьмую часть быстрее',f:p=>p.as*=1.12,max:2,hd:'Удары немного быстрее',h:p=>p.as*=1.06},
 {k:'s',n:'Жернова',d:'Круговой удар заряжается в полтора раза быстрее',f:p=>p.whk*=1.5,max:2,hd:'Круговой удар заряжается на четверть быстрее',h:p=>p.whk*=1.25},
 {k:'s',n:'Волна клинка',d:'Удар снизу вверх выпускает кровавую волну',f:p=>p.wv+=1,max:2},
 {k:'s',n:'Палач',d:'Рыцари и боссы ломаются в полтора раза быстрее',f:p=>p.hang+=1,max:2,hd:'Рыцари и боссы ломаются на четверть быстрее',h:p=>p.hang+=.5},
 {k:'s',n:'Мясной снаряд',d:'Брошенное тело взрывается там, куда попало',f:p=>p.bomb=1,max:1,r:1},
 {k:'l',n:'Большое сердце',d:'Ещё одна жизнь',f:p=>{p.mx++;p.hp=Math.min(p.mx,p.hp+2)},max:3,hd:'Места под жизнь станет больше, но заполнит его только еда',h:p=>p.mx++},
 {k:'l',n:'Вечный голод',d:'Съесть врага можно на 4 убийства раньше',f:p=>p.hgn-=4,max:1},
 {k:'l',n:'Широкая пасть',d:'Бог ест вдвое быстрее',f:p=>p.eatv*=2,max:1},
 {k:'l',n:'Вторая порция',d:'Съеденный возвращает две жизни вместо одной',f:p=>p.eats=2,max:1,r:1,nh:1},
 {k:'l',n:'Терновник',d:'Рана бога выпускает вокруг копья крови',f:p=>p.thorn=1,max:1},
 {k:'t',n:'Голодный круг',d:'Круговой удар затягивает врагов под меч',f:p=>p.suck=1,max:1,r:1},
 {k:'t',n:'Последний миг',d:'Рывок из-под удара заряжает круговой на треть',f:p=>p.late=1,max:1},
 {k:'t',n:'Дурная кровь',d:'Убитые круговым ударом взрываются',f:p=>p.boom=1,max:1,r:1},
 {k:'s',n:'Сделка',d:'Меч намного длиннее, но двумя жизнями меньше',f:p=>{p.rc*=1.4;p.mx-=2;p.hp=Math.min(p.hp,p.mx)},max:1,r:2,ok:p=>p.mx>3},
 {k:'t',n:'Безумие',d:'Гнев бога длиннее в полтора раза, но отдыхает тоже дольше',f:p=>p.furyk=1.5,max:1,r:2},
 {k:'l',n:'Обжорство',d:'Съеденный лечит полностью, но врагов намного больше',f:p=>{p.eats=99;p.more=1},max:1,r:2,nh:1},
 {k:'s',n:'Одержимость',d:'Удары на четверть быстрее, но рывок всего один',f:p=>{p.as*=1.25;p.mch=1;p.ch=1},max:1,r:2}];
const alive=e=>e.st!=='rise'&&e.st!=='hless'&&!e.gone,foes=()=>E.filter(alive),dst=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),toYaw=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),inMode=()=>mode==='play'&&P.st!=='die'&&!(story&&story.cut);
function nearest(r,f){let b=null,d=r;for(const e of E)if(alive(e)&&(!f||f(e))){const q=dst(e,P)-(TY[e.ty].rad-.3);if(q<d){d=q;b=e}}return b}
function dirIn(){if(story&&story.cut)return null;const l=Math.hypot(inp.x,inp.y);return l>.3?cam.yaw-Math.atan2(inp.x,inp.y):null}
const act=(o,tr,st)=>{o.act=tr;o.at=0;if(st)o.st=st;o.seq=(o.seq||0)+1&1023};
const free=o=>{o.act=null;o.st='move'};
/* ---------- his blows ---------- */
/* five blows, each from a different side: across, back, a full turn with the whole body, up, and down with both hands */
const COMBO=['slash','back','turn','rise','smash'];
const BLOW={slash:{from:.17,win:[.30,.46],end:.60},back:{from:.06,win:[.18,.33],end:.50},rise:{from:.10,win:[.19,.33],end:.52,up:1},thrust:{from:.0,win:[.10,.26],end:.42,thr:1},turn:{from:.03,win:[.14,.44],end:.56,all:1},smash:{from:.12,win:[.32,.42],end:.60,slam:1}};
/* where the player points; if a foe stands almost there, the edge finds him. It never turns him round and never carries him away */
function pointed(){const di=dirIn(),n=di==null?nearest(3.8):null,a=di??(n?toYaw(P,n):P.yaw);let b=null,s=.62;for(const e of foes()){if(dst(e,P)>3.9+TY[e.ty].rad)continue;const q=Math.abs(angd(a,toYaw(P,e)));if(q<s){s=q;b=e}}return b?a+angd(a,toYaw(P,b))*.8:a}
function attack(){if(!inMode())return;if(P.vic){hurl();return}coached('hit');P.buf=.26}
const release=()=>{};
function startAtk(n){P.buf=0;if(P.wrath>0){maul();return}const k=foes().filter(e=>e.st==='kneel'&&dst(e,P)-TY[e.ty].rad<2.9&&(dirIn()==null||Math.abs(angd(dirIn(),toYaw(P,e)))<1.3))[0];if(k){finish(k);return}
 if(!n){n=COMBO[P.combo];P.combo=(P.combo+1)%5}else P.combo=1;P.cm=.9;P.bw_=n;P.ay=pointed();act(P,n,'atk');P.at=BLOW[n].from;P.hit=new Set;P.nh=0;P.nd=0;P.drag=0;P.tp=null;P.run=dirIn()!=null?1:0;P.gor=0;P.sw=0}
/* the rope: it finds a victim along the way the player points, and brings him into the open hand. A great one does not budge: the god flies to him */
function seize(){if(!inMode()||['exec','spin','maul','hurt','cast','yank','skewer','eat'].includes(P.st))return;if(P.vic){P.hg>=P.hgn?eat():hurl();return}/* hunger is woken by deaths alone: once it is there, nothing else holds the hand back */if(P.scd>0&&P.hg<P.hgn){SFX.dull();return}coached('sac');const di=dirIn(),a=di??cam.yaw;let b=null,s=1e9;for(const e of foes()){const d=dst(e,P);if(d>ROPE||!seen(e))continue;const q=Math.abs(angd(a,toYaw(P,e)));if(di!=null&&q>1.0)continue;const c=d*.55+q*(di!=null?7:1.2)+(TY[e.ty].big?1.2:0)-(e.st==='sky'?7:0);if(c<s){s=c;b=e}}
 P.cut=0;P.pend=null;const ds=P.st==='dash',y=b?toYaw(P,b):a;if(ds&&P.chn)return;if(!ds)P.yaw=y;P.chn={x:P.x,y:1.6,z:P.z,a:y,e:b,ph:0,t:0,l:0,on:0,got:[]};if(ds){P.chn.fast=1;P.walkAtk=1}else{act(P,'cast','cast');P.walkAtk=1}SFX.swing(0)}
const dropChain=()=>{P.chn=null;P.zip=null};
function updChain(dt){const c=P.chn;if(!c)return;c.t+=dt;const h=handL();
 if(c.ph===0){if(P.at<.10&&!c.fast){c.x=h[0];c.y=h[1];c.z=h[2];return}if(!c.on){c.on=1;SFX.chain()}if(c.e&&!c.e.gone)c.a+=cl(angd(c.a,toYaw(c,c.e)),-dt*9,dt*9);const v=36*dt;c.x+=Math.sin(c.a)*v;c.z+=Math.cos(c.a)*v;c.y+=(1.25-c.y)*dt*6;c.l+=v;
  const e=foes().find(q=>(q===c.e||!c.e)&&dst(q,c)<TY[q.ty].rad+.7);if(e)hook(e,c);else if(c.l>ROPE+1||rim(c.x,c.z)<-.2){c.ph=2;if(P.st!=='dash')act(P,'yank','yank');P.scd=Math.max(P.scd,1.2)}}
 else if(c.ph===1){const e=c.got[0];if(!e||e.gone){c.ph=2;return}c.x=e.x;c.y=1.25*(e.sc>1.3?1.3:1);c.z=e.z;const d=dst(e,P)||.01;
  if(P.zip){if(d<1.75+TY[e.ty].rad||c.t>.55){const u=[Math.sin(P.yaw),Math.cos(P.yaw)];dropChain();P.scd=SACT*.5;hitFoe(e,u[0],u[1],{n:3});shake=Math.max(shake,.6);if(!e.gone&&e.st==='kneel')finish(e);else{P.buf=.2;free(P);startAtk('thrust')}}else{const v=24*dt,a=toYaw(P,e);P.yaw=a;P.x+=Math.sin(a)*v;P.z+=Math.cos(a)*v;P.inv=Math.max(P.inv,.15);if((P.gt-=dt)<=0){P.gt=.05;ghosts.push({ty:'h',M:P.M.slice(),hid:P.hid.slice(),dis:.55})}}}
  else{e.st='stag';e.ht=.5;e.kx=e.kz=0;const v=Math.min(26*dt,d-.5);e.x+=(P.x-e.x)/d*v;e.z+=(P.z-e.z)/d*v;e.yaw=toYaw(e,P);e.hy=.18*Math.sin(Math.min(1,c.t*5)*3.14);if(P.st==='yank')P.yaw+=angd(P.yaw,toYaw(P,e))*Math.min(1,dt*18);if(d<1.75){dropChain();skewer(e)}else if(c.t>1){dropChain();free(P)}}}
 else{const k=1-Math.exp(-dt*18);c.x+=(h[0]-c.x)*k;c.y+=(h[1]-c.y)*k;c.z+=(h[2]-c.z)*k;if(c.t>.9||Math.hypot(c.x-h[0],c.z-h[2])<.3)dropChain()}}
function hook(e,c){c.got.push(e);c.ph=1;c.t=0;const a=toYaw(P,e),x=Math.sin(a),z=Math.cos(a);SFX.pierce();SFX.chain();spray(30,e.x,1.3,e.z,-x,-z,4);hitstop=.04;hsC=0;shake=Math.max(shake,.3);if(P.st!=='dash'||TY[e.ty].big)act(P,'yank','yank');P.gt=0;
 if(TY[e.ty].big){P.zip=e;jolt(e,-x,-z,1.2);return}if(P.net)netted(e);if('gv'.includes(e.ty)&&!e.noSh)tearShield(e,-x,-z);stagger(e,.6,0,0,0)}
/* the left hand closes on the throat and lifts him off the ground */
function skewer(e){const y=toYaw(P,e);P.yaw=y;P.inv=Math.max(P.inv,.22);const v=slay(e,'none',0,0,0);v.held=1;v.thr=0;v.drip=.8;v.vt=e.ty;P.vic=v;P.vt=HOLDT;P.ek=0;act(P,'skewer','skewer');P.walkAtk=1;
 // he hangs from the fist; for the meal the fist brings him to the teeth
 const at=()=>{const h=bpos(P.M,10),f=-Math.sin(P.yaw),z=Math.cos(P.yaw),b=[h[0]+f*.12,h[1],h[2]+z*.12],k=P.ek*.55;if(k<=0)return b;const m=bpt(P.M,3,0,-.10,.26);return[mix(b[0],m[0],k),mix(b[1],m[1],k),mix(b[2],m[2],k)]};
 v.pin=[[4,()=>{const a=at();return[a[0],a[1]-.23*v.sc,a[2]]}],[9,()=>{if(v.cut.neck)return null;const a=at();return[a[0],a[1]+.11*v.sc,a[2]]}]];
 SFX.thud(1);SFX.agony(e);SFX.bones();hitstop=.05;hsC=0;shake=Math.max(shake,.6);punch=.6;shock(2.7,.8,5.5);const F=[Math.sin(y),Math.cos(y)];spray(26,e.x,1.5,e.z,-F[0],-F[1],3,1.2,.6)}
function eat(){const v=P.vic;if(!v||P.st==='eat'||P.hg<P.hgn)return;coached('eat');P.cut=0;P.pend=null;P.buf=0;act(P,'eat','eat');P.walkAtk=1;P.bt=0;P.el=0;SFX.beast()}
function fallen(v){died({ty:v.vt||'b',x:v.x,z:v.z,hp:0},'none',Math.sin(P.yaw),Math.cos(P.yaw),1.3,{src:'body'})}
/* the body slides off; torn: nothing whole is left */
function burstVic(torn){const v=P.vic;if(!v)return;P.vic=null;P.ek=0;P.scd=SACT;P.walkAtk=0;v.held=0;v.pin=null;v.dead=1;v.age=0;if(torn){for(const n of['neck','waist','aL','aR','lL','lR'])if(!v.cut[n])cutRag(v,n);for(let i=0;i<RN;i++)if(v.on[i])ragPush(v,i,rnd(4,-4),rnd(5,1),rnd(4,-4))}fallen(v);if(['skewer','carry','eat'].includes(P.st))free(P)}
function hurl(){const v=P.vic;if(!v)return;P.vic=null;P.ek=0;P.scd=SACT;P.walkAtk=0;P.buf=0;const a=pointed();P.yaw=a;act(P,'heave','heave');P.at=.04;P.inv=Math.max(P.inv,.2);v.held=0;v.pin=null;v.dead=1;v.age=0;v.drip=2.4;v.thr=.8;v.dir=a;v.hits=new Set;for(let i=0;i<RN;i++)if(v.on[i]){v.q.set([v.p[i*3],v.p[i*3+1],v.p[i*3+2]],i*3);ragPush(v,i,-Math.sin(a)*17+rnd(1.5,-1.5),1.2+rnd(1,-1),Math.cos(a)*17+rnd(1.5,-1.5))}SFX.swing(1);SFX.effort();SFX.gore();shake=Math.max(shake,.5);punch=.6;fallen(v)}
/* a thrown body mows down whoever stands in its way */
function thrown(dt){for(const v of rags)if(v.thr>0){v.thr-=dt;const a=v.dir,x=Math.sin(a),z=Math.cos(a);if(wd)bump(v.x,v.z,.9,a);for(const e of foes())if(!v.hits.has(e)&&Math.hypot(e.x-v.x,e.z-v.z)<TY[e.ty].rad+.95){v.hits.add(e);SFX.thud(1);shake=Math.max(shake,.5);hitstop=.03;if(TY[e.ty].big)hitFoe(e,x,z,{n:3,quiet:1});else if(P.rip)hitFoe(e,x,z,{src:'boom',hard:1,kb:7});else{stagger(e,1.9,x*.8+rnd(.4,-.4),z*.8+rnd(.4,-.4),9);e.im&&(e.im[1]-=4);spray(20,e.x,1.2,e.z,x,z,4)}
   if(P.bomb&&!v.bang){v.bang=1;v.thr=0;const X=v.x,Z=v.z;for(const n of['neck','waist','aL','aR','lL','lR'])if(!v.cut[n])cutRag(v,n);SFX.slam();quake(X,Z,3,1);burst(30,X,1,Z,6,BLD,.10,.6,6);spray(120,X,1,Z,0,1,7,3.1);for(const q of foes())if(Math.hypot(q.x-X,q.z-Z)<3+TY[q.ty].rad){const l=Math.hypot(q.x-X,q.z-Z)||1;hitFoe(q,(q.x-X)/l,(q.z-Z)/l,{src:'boom',hard:1,n:2,kb:7})}break}}}}
function dash(){if(!inMode()||P.ch<1||['dash','exec','spin','maul'].includes(P.st)||P.zip)return;/* the dash breaks neither the rope nor the meal */P.meal=P.st==='eat'?[P.el,P.bt]:P.st==='dash'?P.meal:null;if(P.chn)P.chn.fast=1;P.ek=0;coached('dash');/* on the hard way he who leaves the table leaves the food */if(H_()&&P.meal){P.meal=null;burstVic(1)}P.cut=0;P.pend=null;P.ch--;P.dh=new Set;P.dy=dirIn()??P.yaw;P.yaw=P.dy;act(P,'dash','dash');P.el=0;P.dl=P.leash?2.2:5;P.inv=Math.max(P.inv,.26);P.mvx=P.mvz=P.kx=P.kz=0;P.gt=0;P.pd=0;SFX.dash();punch=.5;burst(16,P.x,.1,P.z,2.4,DST,.065,.5,3)}
/* the wheel: paid for with deaths, nothing stops it */
function spin(){if(!inMode()||['exec','spin','maul'].includes(P.st)||P.zip)return;if(P.wh<WHEEL){SFX.dull();return}burstVic();dropChain();P.wh=0;P.cut=0;P.pend=null;act(P,'spin','spin');coached('wheel');P.at=.05;P.bw_='spin';P.y0=P.yaw;P.inv=Math.max(P.inv,.8);P.tp=null;P.pul=0;P.nh=0;P.hits=new Map;SFX.swing(1);SFX.roar();punch=.8;shake=Math.max(shake,.4)}
/* thirty five deaths, and wrath wakes by itself; a wound takes half of what was gathered. The small ones cannot hurt him then, the great ones can. While it lasts every press throws him
   at the next victim: he cuts a road through the crowd and turns like a wheel where he lands. Then it must rest */
function wake(){burstVic();dropChain();P.wrath=FURYT*P.furyk;P.rg=100;P.streak=0;P.pend=null;P.last=null;document.body.classList.add('wrath');SFX.roar();SFX.laugh();SFX.slam();msg('Гнев бога',.7);quake(P.x,P.z,5,2);rings.push({x:P.x,y:1.2,z:P.z,t:0,big:1});burst(40,P.x,1,P.z,5,TEAL2,.06,.9,-2);shake=1;punch=.8;shock(5.2,1.2,7)}
function shock(r,t,k,not){for(const e of foes()){const d=dst(e,P);if(e===not||d>r+TY[e.ty].rad)continue;const x=(e.x-P.x)/(d||1),z=(e.z-P.z)/(d||1);if(!TY[e.ty].big)stagger(e,t,x,z,k*(1.15-d/r*.5))}}
function prey(){const di=dirIn();let b=null,s=1e9;for(const e of foes()){const d=dst(e,P);if(d>11)continue;const q=di!=null?Math.abs(angd(di,toYaw(P,e))):0,c=d+q*3.2+(e===P.last?4:0)+(TY[e.ty].big?1.5:0)-foes().filter(v=>dst(v,e)<2.8).length*.55;if(c<s){s=c;b=e}}return b}
function maul(){P.buf=0;coached('fury');const e=prey();P.tg=P.last=e;act(P,'spin','maul');P.at=.12;P.bw_='spin';P.y0=P.yaw;P.fl_=0;P.land=0;P.tp=null;P.cut=0;P.hit=new Set;P.gt=0;SFX.swing(1);if(Math.random()<.5)SFX.effort()}
function rend_(e,a,kb){if(P.hit.has(e))return;P.hit.add(e);const x=Math.sin(a),z=Math.cos(a);if(TY[e.ty].big&&e.st==='kneel')topple(e,[x,z]);else hitFoe(e,x,z,{src:'spin',hard:1,n:3,kb})}
function finish(e){burstVic();dropChain();P.cut=0;P.pend=null;P.fin=['exec','behead','leap'].filter(k=>k!==P.fin)[Math.random()*2|0];const f=FIN[P.fin];act(P,f.tr,'exec');P.at=f.from;P.tg=e;P.y0=P.yaw=toYaw(P,e);P.inv=9;P.did=0;P.tp=null;P.mvx=P.mvz=P.kx=P.kz=0;e.ht=9;cam.zt=.80;cam.sg=1}
const FIN={exec:{tr:'exec',from:.24,t:.56,end:.86},behead:{tr:'behead',from:.10,t:.38,end:.70},leap:{tr:'leap',from:.10,t:.66,end:.94}};

let spears=[];
function bloom(x0,z0){SFX.slam();shake=Math.max(shake,.45);for(let i=0;i<11;i++){const a=i/11*TAU+rnd(.2),d=rnd(2.7,1.1),x=x0+Math.sin(a)*d,z=z0+Math.cos(a)*d;if(floorY(x,z)||cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]*.8))continue;spears.push({x,z,t:-d*.05,h:rnd(1.9,1.2),lx:Math.sin(a)*.34,lz:Math.cos(a)*.34,w:bloodAt(x,z)>70?1.5:1,s:rnd(9)})}}
function updSpears(dt){const hit=updSpears.h||(updSpears.h=new WeakMap);for(const s of spears){const t0=s.t;s.t+=dt;if(t0<0&&s.t>=0){spray(16,s.x,.1,s.z,s.lx,s.lz,2.6,3,3);burst(4,s.x,.1,s.z,2,DST,.07,.4,4);SFX.spear();if(!s.tame)for(const e of foes())if(Math.hypot(e.x-s.x,e.z-s.z)<TY[e.ty].rad+.55&&time-(hit.get(e)??-9)>.45){hit.set(e,time);const l=Math.hypot(s.lx,s.lz)||1,g=hitFoe(e,s.lx/l,s.lz/l,{how:'none',kb:1,hard:1,n:1,quiet:1});if(e.gone&&g&&g.on&&g.on[4]){const px=s.x,pz=s.z,y=s.h*.62;g.pin=[[4,()=>[-px-s.lx*.4,y,pz+s.lz*.4]]];g.drip=2;s.g=g;g.age=0}}}
  if(s.t>1.25&&s.g){s.g.pin=null;s.g.rest=0;s.g.still=0;s.g=null}}spears=spears.filter(s=>s.t<1.6)}
/* ---------- waves ---------- */
let queue=[],boss=null,cmb=0,cmbT=0,cmbBest=0,tot=0,perkN={},perkL=new Set,perkAt=0,moon=0,shots=[],burn=[],spT=0;
const NAMES={r:'Хозяин леса',w:'Король эльфов',q:'Пепельная ведьма'};
function placeE(ty,opt={}){const g=opt.at||(tm?doorT(ty):gateOf(ty)),a=g.a??0,x=opt.at?opt.at.x:g.x-Math.sin(a)*.9+Math.cos(a)*rnd(1,-1),z=opt.at?opt.at.z:g.z-Math.cos(a)*.9-Math.sin(a)*rnd(1,-1),T=TY[ty],e=newBody(ty,x,z,Math.atan2(P.x-x,P.z-z));
 Object.assign(e,{st:'rise',rt:-(opt.dl||0),cd:rnd(1.1,.3),spd:T.sp*rnd(1.1,.92)*(moon?1.15:1),kx:0,kz:0,mvx:0,mvz:0,side:Math.random()<.5?-1:1,dis:1,boss:opt.boss,tp:rnd(4,2),slot:rnd(TAU),step:foeStep,bl0:22,pt:0,pm:T.pm?Math.round(T.pm*(1+Math.max(0,wave-6)*.03)):0,ph:opt.boss?3:1,rg0:rnd(3.3,2.4)});e.phm=e.ph;e.ti=opt.boss?(ty==='w'?[1.3,1.2,1.0]:[1.35,1.02,.86]):T.big?[1.2,1.17,1.15]:[[1.12,1.10,1.06],[1.02,1.08,1.14],[1.16,1.08,1.0]][Math.random()*3|0];if(T.kin)e.ti=ty==='t'?[1.16,1.08,1.02]:[[1.10,1.04,.98],[1.02,.98,.94],[1.18,1.08,.98]][Math.random()*3|0];if(ty==='q')e.sc*=1.30;if(opt.boss&&ty==='r')e.sc*=1.22;if(opt.boss&&ty==='w')e.sc*=1.10;if(TINT[ty])e.ti=TINT[ty];if(ty==='z')e.hid[18]=1;if(ty==='u')e.hid[19]=1;if(g.leap){e.lpt=g.leap;e.x=e.px=g.leap[0];e.z=e.pz=g.leap[1]}e.fan=opt.at||T.big?0:rnd(4.6,2.4);e.fb=rnd(1.5,-1.5);E.push(e);if(opt.boss){boss=e;if(ty==='king'||ty==='queen')e.ph=e.phm=2;if(ty==='giant')e.ti=[1,1,1];if(ty==='queen'){e.sc*=1.26;e.ti=[1.5,1.42,1.15]}}return e}
const EVENT={11:['Копья храма','jjjjjjjpaaa'],7:['Ночная охота','sssssaaaabbbb',1],9:['Стена щитов','ggggggggggaaa'],12:['Танец клинков','ffffffssbbbbbb'],14:['Железный строй','kkkaaaabbbbbb']};
function spawnWave(){if(!tm)return cityWave();wave++;$('wv').textContent='Волна '+wave;const EV=wd?WOODS.ev:EVENT,ev=EV[wave]||(wave>15&&wave%4===3?Object.values(EV)[(wave>>2)%4]:null),B=wave%5?null:(BD.druid?['lord','druid','w']:['w','w','w'])[(wave/5-1)%3];moon=wave%6===0?1:0;SFX.horn();queue=[];nextIn=0;
 document.body.classList.toggle('moon',!!moon); let m=Math.min(110,7+wave*3.7)*(P.more?1.35:1);if(B){m*=wave>5?.40:.30;queue.push(...(B==='pair'?['KING','QUEEN']:[B.toUpperCase()]))}if(P.debt)queue.push('a','a','a');if(ev){for(const t of ev[1]){queue.push(t);m-=TY[t].cost}}
 // a new kind is met in small company first
 const intro_={2:'aa',3:'gg',4:'jjj',6:'ksss',7:'ff',8:'p',9:'mm'},intro=wd?WOODS.intro[wave]:intro_[wave];if(intro)for(const t of intro){queue.push(t);m-=TY[t].cost}
 const M=wd?WOODS.mix():{b:5,a:wave>2?1.2:0,g:wave>3?1.3:0,k:wave>5?.35:0,s:wave>6?.6:0,f:wave>7?.6:0,m:wave>9?.5:0,j:wave>4?1.0:0,p:wave>8?.45:0},rest=[];let big=0,far=queue.filter(t=>'amyxz'.includes(t)).length;
 while(m>=1){const c=Object.keys(M).filter(t=>M[t]>0&&TY[t].cost<=m+.6&&!('kt'.includes(t)&&big>=1+wave/6)&&!('amy'.includes(t)&&far>=2+wave*.5));let s=0;for(const t of c)s+=M[t];let r=Math.random()*s,t=c[0];for(const q of c){r-=M[q];if(r<=0){t=q;break}}if('kt'.includes(t))big++;if('amy'.includes(t))far++;rest.push(t);m-=TY[t].cost}
 for(const t of rest)queue.splice(1+Math.random()*queue.length|0,0,t);pump()}
/* the crowd thins before the picture suffers; those who wait come in as soon as others fall, so the slaughter is the same */
/* the same crowd for everyone, on any phone and at any quality */
const capE=()=>Math.min(7+wave*2,CROWD);
/* nobody waits for the god in a heap by a door. They come by one or two, now here, now there, and never from where he stands */
let nextIn=0,doors_=[];
function pump(){const n=E.length,cap=capE();if(!queue.length||n>=cap||time<nextIn&&n)return;const quick=E.filter(e=>'sf'.includes(e.ty)).length,big=queue[0]<'a',k=big?queue.findIndex(t=>!(t<'a'))<0?queue.length:Math.max(1,queue.findIndex(t=>!(t<'a'))):Math.random()<.35?2:1;let done=0;
 for(let i=0;i<k&&n+done<cap;i++){let j;while((j=queue.indexOf('|'))>=0)queue.splice(j,1);j=queue.findIndex(t=>(!'sf'.includes(t)||quick<3)&&(!ct||fits(t)));if(j<0)break;const t=queue.splice(j,1)[0],b=t<'a';placeE(b?t.toLowerCase():t,{boss:b,dl:.05+done*rnd(.45,.15)});done++}
 /* few of them: the next is already running. Enough: the next takes his time */if(!done){nextIn=time+.3;return}const f=(n+done)/cap;nextIn=time+(n+done<5?rnd(.22,.08):f<.7?rnd(.42,.18):rnd(.85,.35))}
/* a door for one: not the two that opened last, not the one the god stands at */
function doorOf(L){const far=L.filter(g=>Math.hypot(g.x-P.x,g.z-P.z)>12),A=far.length?far:L.slice().sort((a,b)=>Math.hypot(b.x-P.x,b.z-P.z)-Math.hypot(a.x-P.x,a.z-P.z)).slice(0,1),B=A.filter(g=>!doors_.includes(g)),C=B.length?B:A,u=()=>C[Math.random()*C.length|0],a=u(),b=u(),D=g=>Math.hypot(g.x-P.x,g.z-P.z),g=Math.random()<.7?D(a)<D(b)?a:b:a;/* rather the nearer one, or the god walks more than he kills */doors_.push(g);while(doors_.length>Math.min(3,L.length>>1))doors_.shift();return g}
const ssf=x=>{x=cl(x,0,1);return x*x*(3-2*x)};
const KIND={s:'Сила',l:'Жизнь',t:'Трюк'};
function perkMenu(){mode='perk';freeMouse();letGo();msgT=0;$('msg').className='';$('cmb').className='';const feast=wave%5===0;if(hard);else if(feast)P.hp=P.mx;else P.hp=Math.min(P.mx,P.hp+1);$('perk').querySelector('h2').textContent=feast?'Дар поверженного':'Выбери дар';
 /* strength, life, trick: one of each. The dark ones are rare, the cursed rarer still; a master leaves nothing plain behind if there is a choice */
 const pick=[];for(const k of'slt'){const L=PERKS.map((p,i)=>i).filter(i=>{const p=PERKS[i];return p.k===k&&!(hard&&p.nh)&&!(p.max&&(perkN[i]||0)>=p.max)&&(!p.ok||p.ok(P))}),w=i=>[1,feast?2.2:.45,feast?1.2:.28][PERKS[i].r||0]*(perkL.has(i)?.25:1);if(!L.length)continue;let s=0;for(const i of L)s+=w(i);let r=Math.random()*s,b=L[L.length-1];for(const i of L){r-=w(i);if(r<=0){b=i;break}}pick.push(b)}perkL=new Set(pick);
 $('cards').innerHTML='';for(const i of pick){const p=PERKS[i],b=document.createElement('button');b.className='card k'+p.k+(p.r===2?' cur':'');const n=perkN[i]||0;b.innerHTML='<i></i><b></b><span></span>';b.children[0].textContent=KIND[p.k]+(p.r===2?', проклятый дар':p.r?', редкий дар':'')+(n?', уровень '+(n+1):'');b.children[1].textContent=p.n;b.children[2].textContent=hard&&p.hd||p.d;b.onclick=()=>{if(mode!=='perk')return;(hard&&p.h||p.f)(P);perkN[i]=n+1;mode='play';takeMouse();$('perk').className='off';nextWave=.5;SFX.perk();burst(30,P.x,1,P.z,3,TEAL2,.05,.8,-2)};$('cards').append(b)}$('perk').className=''}
let msgT=0;function msg(s,t=1.5){if(/^(На кол|В лаву|В бездну|Зверь оглушён)/.test(s))return;const m=$('msg');m.textContent=s;m.className='on';msgT=t}
/* walls, columns and pits stop those who still stand */
function collide(o,r,fly){if(!(fly&&(land?deep_&&edge_(o):inGap(o.x,o.z))))hold(o,r);let hit=ct?block_(o,r,fly):0;for(const c of cols){const dx=o.x-c[0],dz=o.z-c[1],l=Math.hypot(dx,dz),m=c[2]+r-.1;if(l<m&&l>0){o.x=c[0]+dx/l*m;o.z=c[1]+dz/l*m;hit=1}}
 if(!fly){for(const c of PITS){const dx=o.x-c[0],dz=o.z-c[1],l=Math.hypot(dx,dz),m=c[2]+r*.6;if(l<m&&l>0){o.x=c[0]+dx/l*m;o.z=c[1]+dz/l*m}}}return hit}
/* every death makes him hungrier; a full hunger may be spent on one meal */
const starve=()=>{if(P.mute)return;if(P.hg<P.hgn&&++P.hg>=P.hgn){SFX.ready();P.glow=1}};
const tally=()=>{combo();if(!P.mute&&P.wrath<=0&&P.wcd<=0)P.streak+=Math.min(1.5,P.rgk)};
/* the number on the screen: deaths without a wound */
function combo(){cmb++;cmbT=9e9;P.rhy=Math.min(4,cmb/6|0);cmbBest=Math.max(cmbBest,cmb);const c=$('cmb');c.textContent='x'+cmb;c.className=cmb>2?'on':'';c.style.transform='scale(1.3)';requestAnimationFrame(()=>c.style.transform='')}
const glints=[],rings=[];const glint=(x,y,z,red,q)=>{glints.push({x,y,z,t:0,red,q:q||1});if(!q)SFX.glint(red)};
const soakH=(n,b=[9,11,7,2,18])=>{for(const i of b)P.wet[i]=Math.min(i===18||i===9||i===11?1:.80,P.wet[i]+n*rnd(.8,.3));P.so=Math.min(1.1,P.so+n*.5)};
/* tearing. how: neck waist arm legs all none */
function slay(e,how,ux,uz,kb,by){const R=e.ty==='r',s=e.sc,ri=[ux*kb,uz*kb];e.gone=1;e.hid[20]=1;let g=null;
 if(how==='neck'&&e.ty!=='m'&&!TY[e.ty].big&&Math.random()<.55&&kb<5){// the body has not understood yet
  const hair=e.cl.filter(c=>c.d.hair);const h=mkRag(e,ux*2.2+rnd(1,-1),5.2,uz*2.2+rnd(1,-1),{only:[2],cl:hair,drip:3});h.cut.neck=1;h.hid[21]=1;h.hid[22]=0;e.cl=e.cl.filter(c=>!c.d.hair);e.hid[3]=1;e.hid[21]=0;e.gone=0;e.st='hless';e.ht=0;e.act=null;e.still=STN[e.ty]||STUN;e.stillN=5;e.kx=ux*1.2;e.kz=uz*1.2;return h}
 g=mkRag(e,ri[0],how==='none'?1.6:1.2,ri[1]);g.dead=1;for(const c in e.lost||{}){cutRag(g,c)}
 if(by&&by.up&&how!=='none')for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,0,3.4,0);
 const P_=(i,k,y)=>ragPush(g,i,-(ux*k+rnd(1,-1)),y,uz*k+rnd(1,-1));
 if(how==='neck'){cutRag(g,'neck');for(const i of[9,10])P_(i,2.5,5.2)}
 else if(how==='waist'){cutRag(g,'waist');const q=rnd(1,.3)*(Math.random()<.5?-1:1);for(const i of[4,5,6,7,8])P_(i,kb*.45,2.6);ragPush(g,5,uz*3*q,1.4*q,ux*3*q);ragPush(g,6,-uz*3*q,-1.4*q,-ux*3*q)}
 else if(how==='arm'){const n=Math.random()<.5?'aR':'aL';cutRag(g,n);for(const i of n==='aR'?[20,13,14]:[19,11,12])P_(i,3.4,4.6);if(Math.random()<.4)cutRag(g,'neck')}
 else if(how==='legs'){for(const n of['lL','lR'])cutRag(g,n);for(const i of[0,1,2,3,4,5,6,7])P_(i,2.4,3.0)}
 else if(how==='all'){for(const n of['neck','waist','aL','aR','lL','lR'])if(Math.random()<.86)cutRag(g,n);for(const G of GRP){const a=rnd(TAU),v=rnd(5.2,1.6),y=rnd(6.5,2);for(const i of G)ragPush(g,i,Math.sin(a)*v+rnd(.8,-.8),y+rnd(1,-1),Math.cos(a)*v+rnd(.8,-.8))}}
 // an execution leaves nothing whole
 if(by&&by.exec&&how!=='none'&&how!=='all')for(const n of['aL','aR','lL','lR'])if(!g.cut[n]&&Math.random()<.42){cutRag(g,n);for(const i of({aR:[20,13,14],aL:[19,11,12],lL:[0],lR:[0]})[n])if(g.on[i])P_(i,3,4)}
 return g}
function tearShield(e,ux,uz){if(e.noSh)return;e.noSh=1;const h=e.hid.slice();mkRag(e,ux*4,4.4,uz*4,{only:[8],noCloth:1});e.hid.set(h);e.hid[19]=1;SFX.clang();SFX.tear();burst(20,e.x,1.2,e.z,5,SPK,.045,.5,6);}
/* ---------- wounds ---------- */
function stagger(e,t,ux,uz,k=3){if(e.gone||e.st==='hless'||e.st==='rise'||e.st==='kneel')return;if(e.tgl){e.tgl.dead=1;e.tgl=null}e.st='stag';e.act=null;e.still=STN[e.ty]||STUN;e.stillN=3;e.ht=t;e.fly=0;e.hy=0;e.kx=ux*k;e.kz=uz*k;e.dis=0;e.cd=Math.max(e.cd,.35);jolt(e,ux,uz,1.6,rnd(1,-1))}
function kneel(e){if(e.tgl){e.tgl.dead=1;e.tgl=null}e.pt=e.pm;e.st='kneel';e.act=null;e.still=STN[e.ty]||STUN;e.stillN=2;e.ht=4;e.fly=0;e.hy=0;e.mvx=e.mvz=0;SFX.gore();SFX.parry();spray(60,e.x,1.6,e.z,rnd(1,-1),rnd(1,-1),5,3.1);shake=Math.max(shake,.6);rings.push({x:e.x,y:1.4,z:e.z,t:0})}
const HOWS={slash:['waist','waist','arm','neck'],back:['neck','waist','arm','legs'],rise:['all','arm','waist'],thrust:['waist','none','arm'],spin:['waist','legs','all','neck','arm'],turn:['waist','neck','waist','legs'],smash:['all','all','arm'],wave:['waist','legs'],boom:['all']};
/* the only law of the slaughter: what the edge touches, it opens. A shield is spent instead of a life, the great ones lose footing */
function hitFoe(e,ux,uz,o={}){if(e.gone||e.st==='hless'||e.st==='rise'&&e.rt<.2)return 0;const T=TY[e.ty],y=o.y??(T.big?1.5:1.25);
 /* a skin of light takes one blow for him */
 if(e.halo&&!o.hard&&P.wrath<=0){e.halo=null;e.hlT=time+2.2;SFX.clang();burst(26,e.x-ux*.3,1.35,e.z-uz*.3,4,PALE,.06,.6,2);if(!T.big)stagger(e,.45,ux,uz,4);return 1}
 if(guards(e,ux,uz,o)){riposte(e,ux,uz);return 1}
 /* a pike set in the way is knocked aside first; the door of oak lets nothing through from the front */
 if(!o.hard&&P.wrath<=0&&(o.n??1)<3&&(e.ty==='i'&&e.br||e.ty==='o'&&!e.noSh&&e.st!=='stag'&&e.st!=='kneel'&&!(e.st==='atk'&&e.dn))&&Math.abs(angd(e.yaw,Math.atan2(-ux,-uz)))<(e.ty==='o'?1.15:.8)){SFX.clang();burst(16,e.x+Math.sin(e.yaw)*.6,1.25,e.z+Math.cos(e.yaw)*.6,4,e.ty==='o'?WDC:SPK,.06,.5,6);if(e.ty==='i'){e.br=0;e.brc=time+1.7;stagger(e,.7,ux,uz,3)}else{/* oak is only oak: the fourth blow splits it */e.sh=(e.sh||0)+1;chunks_(e,ux,uz,e.sh);if(e.sh>3){tearShield(e,ux,uz);e.act=null;if(e.tgl){e.tgl.dead=1;e.tgl=null}e.st='stag';e.still=STN.o||STUN;e.stillN=3;e.ht=1.5;e.kx=ux*4;e.kz=uz*4}else{e.kx+=ux*1.6;e.kz+=uz*1.6;jolt(e,ux,uz,.5+.2*e.sh,0)}}return 1}
 /* the dancer is not there when the first blow comes, and answers it at once. The second blow, the rope, the dash or the wheel will have him */
 if(e.ty==='f'&&!o.hard&&P.wrath<=0&&(e.st==='move'||e.st==='atk'&&!e.dn)&&!(e.evT>time)&&'slash back rise turn'.includes(o.src||'slash')){e.evT=time+3.2;const s=e.side||1;e.kx=ux*13-uz*s*8;e.kz=uz*13+ux*s*8;calm(e,.6);e.cnt=time+.32;ghosts.push({ty:'f',M:e.M.slice(),hid:e.hid.slice(),dis:.5});SFX.swing(0);return 0}
 if(T.big){if(e.st==='kneel'||e.st==='sky')return 0;if(e.ty==='inq'&&e.ward&&P.wrath<=0&&o.src!=='spin'){SFX.clang();burst(14,e.x-ux*.5,1.4,e.z-uz*.5,4,GOLDC,.05,.5,3);return 1}e.pt+=e.boss?Math.min(1.8,(o.n??1)+P.hang*.3)*(e.st==='stag'?1.6:1):((o.n??1)+P.hang*.5)*(e.st==='stag'?2:1);e.fl=1;spray(o.quiet?16:44,e.x,y,e.z,ux,uz,6,.7,.6);chunks(1,e.x,y,e.z,ux,uz,4);burst(10,e.x-ux*.4,y,e.z-uz*.4,5,SPK,.04,.3,4);splash(e.x,e.z,ux,uz,6,2);for(const b of[1,2])e.wet[b]=Math.min(1.3,e.wet[b]+.25);jolt(e,ux,uz,.7,rnd(.8,-.8));if(!o.quiet)SFX.hit();if(e.pt>=e.pm)kneel(e);return 1}
 if('gv'.includes(e.ty)&&!e.noSh&&!o.hard&&P.wrath<=0&&Math.abs(angd(e.yaw,Math.atan2(-ux,-uz)))<1.6){tearShield(e,ux,uz);stagger(e,.8,ux,uz,4);return 1}
 const L=HOWS[o.src]||HOWS.slash,how=o.how||(e.st==='rise'?'none':L[Math.random()*L.length|0]),g=slay(e,how,ux,uz,o.kb??4.6,o);died(e,how,ux,uz,y,o);return g||1}
/* splinters: the more of them, the nearer the end of the shield */
const chunks_=(e,ux,uz,k)=>{burst(8+k*9,e.x+Math.sin(e.yaw)*.6,1.3,e.z+Math.cos(e.yaw)*.6,3+k,WDC,.07+k*.015,.7,8);if(k>1)SFX.thud(1)};
let crowd=0;
function died(e,how,ux,uz,y,o={}){const R=TY[e.ty].big,q=1/(1+crowd*.45);crowd++;if(how==='none')SFX.gore();else{SFX.sever();if(crowd<3)SFX.bones()}SFX.die(e,how);
 spray((R?220:150)*q,e.x,y,e.z,ux,uz,how==='all'||R?7:6,how==='all'?1.6:.7,1);spray(26*q,e.x,y,e.z,-ux,-uz,3,1.4);chunks((R?20:how==='all'?12:6)*q,e.x,y,e.z,ux,uz,how==='all'?5:3.6);streak(e.x,e.z,ux,uz,R?4:rnd(3.4,2));splash(e.x,e.z,ux,uz,(R?26:13)*gfx*q,R?4:2.8);blot(e.x,e.z,R?.8:.34,235);
 kills++;tally();$('kl').textContent=kills;starve();P.wh=Math.min(WHEEL,P.wh+(o.src==='spin'?.35:1)*P.whk);feed(e.x,y,e.z,0,R?14:4);if(dst(e,P)<3.6){soakH(R?.5:.13,[9,11,7,2,18,3,8,6,4,5,1,0,12,13]);lensHit(R?10:how==='all'?4:1)}
 if(P.boom&&o.src==='spin'){const x0=e.x,z0=e.z,r=1.5+P.boom*.5;setTimeout(()=>{if(mode!=='play')return;burst(26,x0,1,z0,5,BLD,.10,.6,6);spray(70,x0,1,z0,0,1,6,3.1);SFX.gore();for(const v of foes())if(Math.hypot(v.x-x0,v.z-z0)<r){const l=Math.hypot(v.x-x0,v.z-z0)||1;hitFoe(v,(v.x-x0)/l,(v.z-z0)/l,{src:'boom',kb:5})}},120)}
 felled(e);onKill(e,e.x,e.z);
 if(e.boss){SFX.laugh();slow=.6;e.boss=0;if(!bereaved(e)){if(H_())P.hp=Math.min(P.mx,P.hp+2);msg(NAMES[e.ty]+(e.ty==='queen'?' мертва':' мёртв')+(e.ty==='w'?'. Королева бежит к людям':''),e.ty==='w'?3:2)}}}
/* a blow falls on him. The late hand is forgiven a few hundredths */
/* whose steel is first: a foe who runs into a swing already begun is cut down and does not wound.
   Against the quick ones any part of the swing will do, against the rest it must be nearly there */
function first(e){if(P.st!=='atk'||!E.includes(e)||e.gone||TY[e.ty].big)return 0;const B=BLOW[P.bw_],q=e.ty==='s'||e.st==='run';if(!B||P.at>B.win[1]+(q?.05:.0)||!q&&P.at<B.win[0]-.10||P.hit.has(e))return 0;if(!B.all&&Math.abs(angd(P.ay??P.yaw,toYaw(P,e)))>(q?1.25:.85))return 0;const x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z)||1;if(l>4.2)return 0;SFX.clang();carve(e,x/l,z/l);return 1}
function strike(e,o={}){if(P.st==='die'||mode!=='play')return 2;const big=o.big||TY[e.ty].big&&!e.shot;if(P.inv>0&&!o.pike||P.st==='spin'||(P.wrath>0||P.st==='maul')&&!big){if(P.st==='dash'&&!P.pd){P.pd=1;P.ch=Math.min(P.mch,P.ch+1);slipped(e)}return 2}if(P.pend)return 1;if(!o.unp&&first(e))return 2;if(crusted())return 2;P.pend={e,o,t:.06};return 1}
/* a life for a life */
function fed(){const v=P.vic,full=P.hp>=P.mx;burstVic(1);P.hg=0;P.hp=Math.min(P.mx,P.hp+P.eats);if(full)P.wh=WHEEL;P.glow=1;P.mb=1.15;P.fl=.8;fedOn();SFX.perk();SFX.roar();rings.push({x:P.x,y:1.4,z:P.z,t:0,big:1});feed(P.x+rnd(1,-1),.8,P.z+rnd(1,-1),0,14);soakH(.5,[3,2,10,8,11]);shake=Math.max(shake,.6);punch=.5;shock(2.8,.8,5);act(P,'roar','heave');P.at=.16}
function wound(e,o){P.pend=null;P.hp--;P.cut=0;P.buf=0;if(P.zip)dropChain();if(H_()&&P.st==='eat')burstVic(1);coached('x');if(P.thorn)bloom(P.x,P.z);P.inv=.95;P.fl=1;flash=.9;hitstop=.05;hsC=0;shake=Math.max(shake,.8);punch=-.6;cmb=0;P.rhy=0;P.streak*=.5;$('cmb').className='';const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l;P.kx=ux*5;P.kz=uz*5;jolt(P,ux,uz,1.8,rnd(1,-1));for(const b of[2,1,3])P.wet[b]=Math.min(1.2,P.wet[b]+.2);spray(50,P.x-ux*.3,1.6,P.z-uz*.3,ux,uz,4.5,1.2);splash(P.x,P.z,ux,uz,7,1.6);SFX.hurt();SFX.gore();lensHit(5);
 if(P.hp<=0&&!rebirth()){P.hp=0;burstVic();dropChain();P.st='die';P.wrath=0;document.body.classList.remove('wrath');mode='dead';freeMouse();P.hid[20]=1;P.hid[10]=0;P.gone=1;const g=mkRag(P,ux*3.2,1.4,uz*3.2);g.dead=1;P.rag=g;slow=1.1;cam.zt=.8;setTimeout(()=>{if(mode!=='dead')return;const T=tot|0;$('ttl').textContent='Бог повержен';$('sub').innerHTML='Волна '+wave+'<br>Убито '+kills+'<br>Лучшая серия '+cmbBest+'<br>Время '+(T/60|0)+':'+String(T%60).padStart(2,'0')+(hard?'<br>Сложный':'')+(wave>=best?'<br><b>Новый рекорд</b>':'<br>Рекорд: волна '+best);$('go').textContent='Ещё раз';$('menu').className=''},1900);return}
 // a breath: nobody finishes a staggering god
 shock(3.4,.9,5.5);lastT=Math.max(lastT,time+.6);if(P.vic||P.chn||P.st==='dash'){P.kx*=.45;P.kz*=.45}else act(P,Math.abs(angd(P.yaw,Math.atan2(ux,uz)))<1.3?'khurtb':'khurt','hurt')}
function quake(x,z,r,q=1){sk={x,z,t:0,r};for(let i=0;i<26;i++){const a=i/26*TAU;if(room())parts.push({x:x+Math.sin(a)*.4,y:.08,z:z+Math.cos(a)*.4,vx:Math.sin(a)*r*1.5,vz:Math.cos(a)*r*1.5,vy:rnd(1.8,.5),c:DST[i&1],s:.07,l:rnd(.6,.35),g:5})}for(let i=0;i<16*q;i++){const a=rnd(TAU),d=rnd(r*.7);if(bloodAt(x+Math.sin(a)*d,z+Math.cos(a)*d)>80)spray(4,x+Math.sin(a)*d,.1,z+Math.cos(a)*d,Math.sin(a),Math.cos(a),2.4,1,2.4)}for(const g of rags){const d=Math.hypot(g.x-x,g.z-z);if(d<r&&!g.pin&&g.y<2){const k=(1-d/r)*4;for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,-(g.x-x)/(d+.3)*k*.6,k*rnd(1.1,.7),(g.z-z)/(d+.3)*k*.6)}}}
/* ---------- the edge of the blade ---------- */
function bladeLine(o){const b=BD[o.ty].blade,l=b[1]*(o.hero?P.rc*1.10:1),A=bpt(o.M,18,0,b[1]*.12,0),B=bpt(o.M,18,0,l,0);return[-A[0],A[1],A[2],-B[0],B[1],B[2]]}
function sweep(o,fn){const c=bladeLine(o),p=o.tp||c;o.tp=c;const tx=c[3]-p[3],ty=c[4]-p[4],tz=c[5]-p[5],l=Math.hypot(tx,tz);trail.push({l:c,t:0});for(let q=1;q<=4;q++){const k=q/4,L=c.map((v,i)=>p[i]+(v-p[i])*k);fn(L,l>.02?tx/l:Math.sin(o.yaw),l>.02?tz/l:Math.cos(o.yaw),ty)}}
const near2=(L,x,z,r,h)=>{for(let i=0;i<=6;i++){const t=i/6,X=mix(L[0],L[3],t),Y=mix(L[1],L[4],t),Z=mix(L[2],L[5],t);if(Y<h&&Math.hypot(X-x,Z-z)<r)return[X,Y,Z]}return null};
function cutting(){const B=BLOW[P.bw_];sweep(P,(L,ux,uz)=>{for(const e of E)if(alive(e)&&!P.hit.has(e)&&near2(L,e.x,e.z,TY[e.ty].rad+.34,TY[e.ty].h*1.15))carve(e,ux,uz);
  // bodies in the way are cut again
  for(const g of rags){if(P.hit.has(g)||g.held||g.hero||g.age<.25)continue;const y=g.y,h=near2(L,g.x,g.z,.55,Math.max(y+.5,.5));if(!h||Math.min(L[1],L[4])>y+.6)continue;P.hit.add(g);const J=Object.keys(WELD).filter(n=>!g.cut[n]);if(J.length&&g.on[4]){cutRag(g,J[Math.random()*J.length|0]);g.rest=0}for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,-(ux*2.6+rnd(1,-1)),rnd(3,1),uz*2.6+rnd(1,-1));spray(20,g.x,y,g.z,ux,uz,4);chunks(1,g.x,y,g.z,ux,uz,3)}
  for(const w of shots)if(!w.own&&(w.k!=='hook'||w.src&&Math.abs(angd(P.ay??P.yaw,toYaw(P,w.src)))<.5)&&near2([L[0],0,L[2],L[3],0,L[5]],w.x,w.z,.6,9)){w.l=0;P.nh++;burst(10,w.x,w.y,w.z,3,SPK,.035,.35,4);SFX.clang()}})}
const cuts=[];
function carve(e,ux,uz){P.hit.add(e);if(P.nd<3){P.nd++;P.drag=.050}{const h=1.15+rnd(.35,-.25),up_=P.bw_==='rise'?1.1:P.bw_==='smash'?-1.6:P.bw_==='turn'||P.bw_==='thrust'?.1:rnd(.35,-.35);cuts.push({x:e.x,y:h*(TY[e.ty].big?1.25:1),z:e.z,a:ux,b:up_,c:uz,l:TY[e.ty].big?1.5:1.05,t:0})}const x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z)||1,k=.5;let dx=ux*k+x/l*(1-k),dz=uz*k+z/l*(1-k);const q=Math.hypot(dx,dz)||1;P.nh++;const r=hitFoe(e,dx/q,dz/q,{src:P.bw_,up:P.bw_==='rise',n:P.wrath>0?3:1,hard:P.wrath>0});if(r){hitstop=Math.max(hitstop,.05);if(P.nh===1)hsC=0;shake=Math.max(shake,.42);cam.kx+=dx*.11;cam.kz+=dz*.11;P.im[0]-=.8}}
const evt=(o,t0,t)=>t0<t&&o.at>=t;
function updP(dt){const o=P,W=o.wrath>0;crowd=Math.max(0,crowd-dt*14);o.fl=Math.max(0,o.fl-dt*6);o.glow=Math.max(0,o.glow-dt*4);if(o.st==='die')return;
 if(o.pend&&(o.pend.t-=dt)<=0){const q=o.pend;wound(q.e,q.o);if(o.st==='die')return}
 if(!W){o.wcd=Math.max(0,o.wcd-dt);o.rg=Math.min(100,o.streak/FURY*100);if(o.rg>=100&&!['hurt','exec','spin'].includes(o.st)&&(foes().length>3||boss&&!queue.length)&&!o.vic&&!o.chn)wake()}
 else{if(foes().length||o.wrath<1)o.wrath-=dt;o.rg=Math.max(0,o.wrath/FURYT/o.furyk*100);if(o.wrath<=0&&o.st!=='maul'){o.wrath=0;o.wcd=REST_*(o.furyk>1?1.6:1);o.streak=0;o.inv=Math.max(o.inv,.9);document.body.classList.remove('wrath');shock(4.2,1.1,6);SFX.slam();quake(o.x,o.z,3.4)}if(Math.random()<dt*60){const a=rnd(TAU);parts.push({x:o.x+Math.sin(a)*.4,y:rnd(2.2,.2),z:o.z+Math.cos(a)*.4,vx:0,vz:0,vy:rnd(2.4,.8),c:TEAL2[Math.random()*2|0],s:.05,l:.5,g:-2})}}
 o.inv-=dt;o.buf-=dt;o.reachT-=dt;o.scd=Math.max(0,o.scd-dt);updChain(dt);if(o.vic){if(o.vic.gone)burstVic();else if(o.st!=='eat'&&(o.vt-=dt)<=0)hurl()}if(cmb===0)o.rhy=0;if(o.ch<o.mch&&(o.cr+=dt*(o.chk||1))>1.1){o.cr=0;o.ch++}/* he drinks what falls on him: the stain sinks in and the cracks burn brighter */for(let i=0;i<NB;i++){const w=o.wet[i],d=Math.min(w,dt*(i===18?.05:.12+w*.55));o.wet[i]=w-d;if(i!==18)o.ab=Math.min(1,o.ab+d*.30)}o.ab=Math.max(0,o.ab-dt*.38);o.so=Math.max(0,o.so-dt*.35);o.mb=Math.max(0,o.mb-dt*.11);if(o.cm>0&&(o.cm-=dt)<=0)o.combo=0;
 const t0=o.at,di=dirIn(),l=Math.min(1,Math.hypot(inp.x,inp.y)),fr=Math.exp(-dt*7);let want=di,ws=0;o.x+=(o.kx+o.mvx)*dt;o.z+=(o.kz+o.mvz)*dt;o.kx*=fr;o.kz*=fr;o.hy=0;o.lookY=null;
 o.foeT=(o.foeT||0)-dt;const lk=nearest(9);o.foe=!!lk||o.foeT>0;if(lk)o.lookY=toYaw(o,lk);
 if(o.st==='dash'){o.at+=dt;o.el+=dt;const T_=.20,f=[Math.sin(o.dy),Math.cos(o.dy)],v=o.el<T_?o.dl/T_*(1.35-.7*o.el/T_):0;o.x+=f[0]*v*dt;o.z+=f[1]*v*dt;if((o.gt-=dt)<=0&&o.el<.24){o.gt=.05;ghosts.push({ty:'h',M:o.M.slice(),hid:o.hid.slice(),dis:.55});if(o.fire)burn.push({x:o.x,z:o.z,t:0,n:0})}burst(2,o.x,.08,o.z,1.2,DST,.05,.4,2);if(o.dcut&&o.el<.22)for(const e of foes())if(!o.dh.has(e)&&dst(e,o)<1.5+TY[e.ty].rad){o.dh.add(e);hitFoe(e,f[0],f[1],{src:'thrust',kb:5})}if(o.el>.15&&o.buf>0){startAtk('thrust');return}if(o.el>.25){if(o.vic&&o.meal){const m=o.meal;act(o,'eat','eat');o.el=m[0];o.bt=m[1];o.at=Math.min(1.5,o.el*1.5)}else if(o.vic){act(o,'carry','carry');o.at=.2}else if(o.chn){act(o,o.chn.ph?'yank':'cast',o.chn.ph?'yank':'cast');o.at=.15}else free(o);o.meal=null}}
 else if(o.st==='atk'){const n=o.bw_,B=BLOW[n],R=2.75*o.rc*(o.reachT>0?1.25:1)*(W?1.3:1);o.drag-=dt;/* steel goes through flesh slower than through air */o.at+=dt*o.as*haste()*(W?1.2:1)*(o.drag>0?.22:1);if(B.all)o.yaw=o.ay+TAU*(1-ssf((o.at-.10)/.36));else o.yaw+=angd(o.yaw,o.ay)*(1-Math.exp(-dt*34));
  // the step belongs to the player: it goes where he pointed and no farther
  if(o.gor<(B.thr?2.6:o.run?1.35:.55)&&o.at<B.win[1]){const w=foes().some(e=>dst(e,o)<1.05+TY[e.ty].rad&&Math.abs(angd(o.ay,toYaw(o,e)))<.7);if(!w){const v=(B.thr?19:10)*dt;o.gor+=v;o.x+=Math.sin(o.ay)*v;o.z+=Math.cos(o.ay)*v}}ws=2.6*l;
  if(!o.sw&&o.at>B.win[0]-.06){o.sw=1;SFX.swing(W||n==='rise'||B.all||B.slam);if(cmb>5||W)SFX.effort();o.im[7]-=.4}o.cut=o.at>=B.win[0]&&o.at<=B.win[1]+.02;
  if(B.slam&&evt(o,t0,.405)){const x=o.x+Math.sin(o.ay)*1.7,z=o.z+Math.cos(o.ay)*1.7;SFX.slam();quake(x,z,2);if(o.gey)for(let i=1;i<8;i++)for(let j=-1;j<2;j++){const d=1.4+i*.85,b=o.ay+j*.16;spears.push({x:o.x+Math.sin(b)*d,z:o.z+Math.cos(b)*d,t:-i*.035,h:rnd(2,1.3),lx:Math.sin(b)*.4,lz:Math.cos(b)*.4,w:1.5,s:rnd(9)})}shake=Math.max(shake,.7);punch=.4;for(const e of foes())if(!TY[e.ty].big&&!o.hit.has(e)&&Math.hypot(e.x-x,e.z-z)<2.4)stagger(e,.8,(e.x-o.x)/(dst(e,o)||1),(e.z-o.z)/(dst(e,o)||1),4)}
  if(evt(o,t0,mix(B.win[0],B.win[1],B.slam?.85:.55))){if(P.leash)sever(o.ay,B.all);if(roots.length)hew(B.all?null:o.ay,R*(B.thr?1.2:1),1.2,W||B.slam?2:1);for(const e of foes()){if(o.hit.has(e))continue;const d=dst(e,o)-TY[e.ty].rad,a=Math.abs(angd(o.ay,toYaw(o,e)));if(d<(B.thr?R*1.2:R)&&a<(B.thr?.55:B.all?3.2:B.slam?.95:1.45)||d<.75&&a<2)carve(e,Math.sin(toYaw(o,e)),Math.cos(toYaw(o,e)))}
   if(n==='rise'||W)for(let i=0;i<o.wv+(W?1:0);i++){const a=o.ay+(i-(o.wv+(W?1:0)-1)/2)*.35;shots.push({k:'wave',own:1,x:o.x+Math.sin(a),y:1,z:o.z+Math.cos(a),vx:Math.sin(a)*14,vz:Math.cos(a)*14,l:.7,hit:new Set})}}
  // steel that met nothing drags him after it: the next blow comes late
  const can=o.nh||W?B.win[1]+.02:B.end+.10;if(o.at>=can){o.cut=0;if(o.buf>0)startAtk();else if(o.at>=(o.nh?B.win[1]+.08:B.end+.10)&&di!=null||o.at>=B.end+.12)free(o)}}
 else if(o.st==='spin'){o.at+=dt*1.15;const u=cl((o.at-.06)/.52,0,1);o.yaw=o.y0+TAU*2.5*(u*u*(3-2*u)*.5+u*.5);ws=6.2;o.cut=0;sweep(o,()=>{});if(o.suck)for(const e of foes()){const d=dst(e,o);if(d<8&&d>1.8&&!TY[e.ty].big){const v=9*dt/d;e.x+=(o.x-e.x)*v;e.z+=(o.z-e.z)*v}}if((o.pul-=dt)<=0&&u>.02&&u<1){o.pul=.07;for(const e of foes()){const c=o.hits.get(e)||0;if(dst(e,o)<3.35*o.rc+TY[e.ty].rad&&c<(TY[e.ty].big?3:e.ty==='g'?2:1)){o.hits.set(e,c+1);const a=toYaw(o,e)-.7;hitFoe(e,Math.sin(a),Math.cos(a),{src:'spin',kb:6.5,hard:1});hitstop=.03;shake=Math.max(shake,.6)}}for(const w of shots)if(!w.own&&Math.hypot(w.x-o.x,w.z-o.z)<3)w.l=0;const a=o.yaw;spray(14,o.x+Math.sin(a)*1.6,1.2,o.z+Math.cos(a)*1.6,Math.cos(a),-Math.sin(a),6,.4)}
  if(evt(o,t0,.30))hew(null,3.5*o.rc,9,2);if(evt(o,t0,.34)){SFX.swing(1);SFX.effort();wheeled();if(o.toll){shock(8,2,5);SFX.clang();rings.push({x:o.x,y:1.2,z:o.z,t:0,big:1})}}if(o.at>.66){o.inv=Math.max(o.inv,.25);if(o.buf>0)startAtk();else free(o)}}
 else if(o.st==='maul'){o.yaw+=dt*27;const e=o.tg&&!o.tg.gone&&o.tg.st!=='hless'?o.tg:null,d=e?dst(e,o)-TY[e.ty].rad:0;sweep(o,()=>{});
  if(!o.land){o.fl_+=dt;o.at=Math.min(.24,o.at+dt);if(e&&d>1.25&&o.fl_<.34){const a=toYaw(o,e),v=Math.min(36,(d-1.1)/Math.max(dt,.001));o.x+=Math.sin(a)*v*dt;o.z+=Math.cos(a)*v*dt;for(const q of foes())if(q!==e&&dst(q,o)<1.7+TY[q.ty].rad)rend_(q,a+(angd(a,toYaw(o,q))>0?.9:-.9),5);if((o.gt-=dt)<=0){o.gt=.035;ghosts.push({ty:'h',M:o.M.slice(),hid:o.hid.slice(),dis:.5});streak(o.x,o.z,Math.sin(a),Math.cos(a),1.6)}}
   else{o.land=1;o.at=.26;hew(null,3.3*o.rc,9,2);let n=0;for(const q of foes())if(dst(q,o)<3.15*o.rc+TY[q.ty].rad&&!o.hit.has(q)){n++;rend_(q,toYaw(o,q)-.6,6.5)}for(const w of shots)if(!w.own&&Math.hypot(w.x-o.x,w.z-o.z)<3.4)w.l=0;SFX.swing(1);shake=Math.max(shake,.45+Math.min(.5,n*.12));punch=.5;if(n){hitstop=.03;for(let i=0;i<8;i++){const b=i/8*TAU;spray(9,o.x+Math.sin(b),1.2,o.z+Math.cos(b),Math.sin(b),Math.cos(b),6,.5,.5)}}}}
  else{o.at+=dt*1.25;ws=5;if(o.at>.40){if(o.buf>0&&W)maul();else if(o.at>.52)free(o)}}}
 else if(o.st==='cast'||o.st==='yank'){o.at+=dt;ws=o.zip?0:6.4*(.35+.65*l);if(l<.15)ws=0;if(!o.chn)free(o);else if(o.st==='yank'&&o.chn.ph===2&&o.at>.24){dropChain();if(o.buf>0)startAtk();else free(o)}}
 else if(o.st==='skewer'||o.st==='carry'){const v=o.vic;if(!v)free(o);else{o.at+=dt;if(o.st==='skewer'){ws=o.at>.30?4:0;if(o.at>.46){act(o,'carry','carry');o.at=.12}}else{o.at=Math.min(.6,o.at);ws=6.1*(.35+.65*l)}if(l<.15)ws=0;
   if(di!=null)o.yaw+=angd(o.yaw,di)*Math.min(1,dt*11);else if(lk)o.yaw+=angd(o.yaw,toYaw(o,lk))*Math.min(1,dt*7);if(Math.random()<dt*8*Math.max(.25,1-(HOLDT-o.vt)*.3))for(const i of[0,1,2,9,13,14,12])if(v.on[i])ragPush(v,i,rnd(4,-4),rnd(3,-1),rnd(4,-4));spray(18*dt,v.x,v.y-.1,v.z,rnd(1,-1),rnd(1,-1),1.2,3,-.6);}}
 else if(o.st==='eat'){const v=o.vic;if(!v)free(o);else{o.el+=dt*o.eatv/EATT;o.at=Math.min(1.5,o.el*1.5);o.ek=ssf(o.el/.22);ws=3.2*(.35+.65*l);if(l<.15)ws=0;if(di!=null)o.yaw+=angd(o.yaw,di)*Math.min(1,dt*5);const F=[Math.sin(o.yaw),Math.cos(o.yaw)];
   const B=[.30,.55,.80];if(o.bt<3&&o.el>=B[o.bt]){o.bt++;const h=bpt(o.M,3,0,-.06,.16),J=['aL','aR','neck','lL'].filter(n=>!v.cut[n]);if(J.length)cutRag(v,J[Math.random()*Math.min(2,J.length)|0]);SFX.gore();SFX.bones();SFX.tear();spray(80,-h[0],h[1],h[2],F[0]*.4+rnd(.8,-.8),F[1]*.4+rnd(.8,-.8),4,1.4,.8);chunks(5,-h[0],h[1],h[2],F[0],F[1],3);soakH(.35,[3,2,10]);lensHit(1);shake=Math.max(shake,.45);o.im[1]+=3;o.im[7]-=.5;splash(o.x+F[0]*.6,o.z+F[1]*.6,F[0],F[1],6,1)}
   if(o.el>=1)fed()}}
 else if(o.st==='heave'){o.at+=dt;ws=2;if(o.at>.42||o.at>.24&&(o.buf>0||di!=null)){if(o.buf>0)startAtk();else free(o)}}
 else if(o.st==='exec')execute(o,t0,dt);
 else if(o.st==='hurt'){o.at+=dt;if(o.at>.30)free(o)}
 else{if(o.buf>0){startAtk();return}ws=7.4*(.35+.65*l);if(l<.15)ws=0;
  if(o.st==='flick'){o.at+=dt;if(evt(o,t0,.44)){SFX.swing(0);const b=bladeLine(o),f=[Math.sin(o.yaw),Math.cos(o.yaw)];for(let i=0;i<8;i++){const t=.3+i*.09;spray(8,mix(b[0],b[3],t),mix(b[1],b[4],t),mix(b[2],b[5],t),-f[1]*.8+f[0]*.4,f[0]*.8+f[1]*.4,5.5,.5,.6)}o.wet[18]*=.15}if(l>.15||o.at>1.1||lk)free(o);ws=0}
  else if(!lk&&o.wet[18]>.35&&l<.1&&(o.qt=(o.qt||0)+dt)>.5){o.qt=0;act(o,'flick','flick')}else if(l>.1)o.qt=0;
  if(di!=null)o.yaw+=angd(o.yaw,di)*Math.min(1,dt*16);else if(lk&&dst(lk,o)<7)o.yaw+=angd(o.yaw,toYaw(o,lk))*Math.min(1,dt*8)}
 {const r=1-Math.exp(-dt*(ws>0&&want!=null?14:18)),x=want!=null?Math.sin(want)*ws:0,z=want!=null?Math.cos(want)*ws:0;o.mvx+=(x-o.mvx)*r;o.mvz+=(z-o.mvz)*r}
 if(o.st!=='atk')o.cut=0;collide(o,.45,o.st==='maul'&&!o.land)}
/* the great ones, on their knees */
function execute(o,t0,dt){const f=FIN[o.fin],e=o.tg;o.at+=dt*1.15;const ok=e&&!e.gone;if(ok&&o.at<f.t){const d=dst(e,o),w=1.4+TY[e.ty].rad*.7,a=toYaw(o,e),m=(d-w)*Math.min(1,dt*20);o.yaw=a;o.x+=Math.sin(a)*m;o.z+=Math.cos(a)*m;e.yaw+=angd(e.yaw,toYaw(e,o))*Math.min(1,dt*14)}
 const s=[Math.sin(o.yaw),Math.cos(o.yaw)];if(evt(o,t0,f.t-.07))SFX.swing(1);if(o.at>f.t-.14&&o.at<f.t+.14)sweep(o,()=>{});
 if(!o.did&&o.at>=f.t){o.did=1;executed();hitstop=.05;hsC=0;shake=Math.max(shake,.9);punch=1;if(!H_())o.hp=Math.min(o.mx,o.hp+1);if(ok){spray(160,e.x,1.6,e.z,s[0],s[1],7,1.2,1);topple(e,s,o.fin==='behead'?'neck':'all');shock(3.6,1,6,e);if(o.mass){spray(200,e.x,1.2,e.z,0,1,8,3.1);for(const v of foes())if(v!==e&&dst(v,e)<5){const d=dst(v,e)||1;hitFoe(v,(v.x-e.x)/d,(v.z-e.z)/d,{src:'boom',hard:1,n:3,kb:8})}}}}
 if(o.at>f.t+.1)cam.zt=1;if(o.at>=f.end||o.did&&o.at>f.t+.16&&(o.buf>0||dirIn()!=null)){cam.zt=1;o.inv=.45;if(o.buf>0)startAtk();else free(o)}}
function topple(e,s,how='all'){if(--e.ph>0){falls.length=0;{/* he shakes off whoever stands near: dust, no fire */quake(e.x,e.z,4,1);burst(40,e.x,.4,e.z,6,DST,.15,.9,5)}SFX.sever();SFX.beast();spray(120,e.x,1.6,e.z,s[0],s[1],7,1.2,1);e.pt=0;stagger2(e,s);for(let i=0;i<Math.min(6,2+wave/5);i++)queue.unshift(tm?'b':'c')}else{slay(e,how,s[0],s[1],4,{exec:1});died(e,how,s[0],s[1],1.6,{exec:1})}}
function stagger2(e,s){e.st='stag';e.still=STN[e.ty]||STUN;e.stillN=3;e.ht=1.1;e.kx=s[0]*7;e.kz=s[1]*7;e.cd=.4;jolt(e,s[0],s[1],2)}
/* ---------- arrows, orbs, waves ---------- */
function shoot(e,k='arrow',da=0){const a=(k==='arrow'&&e.an==='bow'?e.yaw:toYaw(e,P))+da,sp=k==='orb'?6.2:13;shots.push({k,x:e.x+Math.sin(a)*.8,y:k==='orb'?1.9:1.45,z:e.z+Math.cos(a)*.8,vx:Math.sin(a)*sp,vz:Math.cos(a)*sp,l:k==='orb'?4.4:1.9,src:e});k==='orb'?SFX.orb():SFX.bow()}
function updShots(dt){for(const w of shots){w.l-=dt;if(w.k==='orb'){const t=w.own?w.src&&!w.src.gone?w.src:nearest(9):P;if(t){const a=Math.atan2(w.vx,w.vz),b=toYaw(w,t),n=a+cl(angd(a,b),-dt*(w.own?6:1.5),dt*(w.own?6:1.5)),s=w.own?14:6.2;w.vx=Math.sin(n)*s;w.vz=Math.cos(n)*s}w.y+=(1.3-w.y)*dt*2;if(Math.random()<dt*50)parts.push({x:w.x,y:w.y,z:w.z,vx:rnd(.5,-.5),vz:rnd(.5,-.5),vy:rnd(.5,-.3),c:w.own?SPK[1]:ORB[Math.random()*2|0],s:.05,l:.4,g:0})}
  w.x+=w.vx*dt;w.z+=w.vz*dt;let end=0;const v=Math.hypot(w.vx,w.vz)||1;
  if(w.own){if(w.hot&&w.k==='arrow'&&Math.random()<.6)burst(1,w.x,w.y,w.z,.5,SPK,.04,.2,0);for(const e of foes())if(!(w.hit&&w.hit.has(e))&&dst(e,w)<(w.k==='wave'?1.25:.7)+TY[e.ty].rad){if(w.hit)w.hit.add(e);else end=1;hitFoe(e,w.vx/v,w.vz/v,{src:w.k==='wave'?'wave':'thrust',hard:w.k!=='wave',n:w.k==='wave'?1:2,kb:5})}if(w.k==='wave')spray(120*dt,w.x,.3,w.z,w.vx/v,w.vz/v,2,1.4,1)}
  else if(w.k==='hook'){if(P.st!=='die'&&Math.hypot(w.x-P.x,w.z-P.z)<.85){end=1;if(P.vic){/* the one in the hand takes the hook */SFX.gore();SFX.clang();spray(20,P.x,1.3,P.z,0,1,3,3.1)}else if(P.inv<=0&&P.st!=='spin'&&P.st!=='exec'&&P.wrath<=0)leash(w.src);else if(P.st==='dash'&&!P.pd){P.pd=1;P.ch=Math.min(P.mch,P.ch+1);slipped(w.src)}}}
  else if(P.st!=='die'&&Math.hypot(w.x-P.x,w.z-P.z)<.55&&(P.hy||0)<.8){const r=strike({x:w.x-w.vx*.1,z:w.z-w.vz*.1,ty:'b',shot:1,src:w.src},{shot:w});if(r===1)end=1}
  else if(!w.own&&w.k==='arrow'){for(const g of rags)if(g.held&&Math.hypot(g.x-w.x,g.z-w.z)<.6){end=1;spray(10,w.x,w.y,w.z,w.vx/v,w.vz/v,3)}}
  if(rim(w.x,w.z)<-1.6||cols.some(c=>Math.hypot(c[0]-w.x,c[1]-w.z)<c[2]*.75))end=1;
  if(end){w.l=0;burst(w.k==='orb'?22:6,w.x,w.y,w.z,w.k==='orb'?4:2,w.k==='orb'&&!w.own?ORB:SPK,.04,.4,3);if(w.k==='orb')SFX.pop()}}shots=shots.filter(w=>w.l>0)}
const handL=()=>{const h=bpos(P.M,10);return[-h[0],h[1],h[2]]};
