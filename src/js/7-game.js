/* ---------- the fight ---------- */
const HP0=100;
function newP(){const o=newBody('h',0,-1.5,0);Object.assign(o,{hero:1,k:1,hp:HP0,mx:HP0,rl:0,rlt:0,st:'move',combo:0,cm:0,buf:0,inv:0,hit:new Set,ch:2,mch:2,cr:0,mvx:0,mvz:0,kx:0,kz:0,dm:1,as:1.28,rc:1,df:1,heal:1,exh:1,rg:0,rgk:1,fire:0,wv:0,boom:0,chr:1,ck:1,ccd:0,cn:0,held:0,down:0,crit:0,glow:0,bf:0,rhy:0,rhT:0,mono:0,lastV:'',wrath:0,step:heroStep,bl0:26});o.ti=[1.62,1.52,1.55];return o}
function footprint(o,x,z,i){const b=bloodAt(x,z);if(b>70)o.bf=1;if(o.bf>.12){const F=[Math.sin(o.yaw),Math.cos(o.yaw)],s=o.sc;for(const[k,r]of[[.10,.055],[.0,.045],[-.07,.05]])blot(x+F[0]*k*s,z+F[1]*k*s,r*s,60+190*o.bf,F[0],F[1],1.2);o.bf*=.80}}
function heroStep(o,x,z,run,i){SFX.step(.6+run*.6);shake=Math.max(shake,run?.10:.06);cam.ky-=run*.015;burst(run?6:3,x,.04,z,1.1,DST,.05,.45,1);footprint(o,x,z,i);if(bloodAt(x,z)>90)spray(4,x,.05,z,Math.sin(o.yaw),Math.cos(o.yaw),1.6,3,.8)}
function foeStep(o,x,z,run,i){footprint(o,x,z,i);if(o.sc>1.3){SFX.step(1);const d=Math.hypot(P.x-x,P.z-z);if(d<9)shake=Math.max(shake,.22*(1-d/9));burst(4,x,.05,z,1,DST,.06,.4,1)}}
/* foes. ps: poise, big: heavy, cost: share of a wave */
const TY={b:{hp:4,sp:3.9,rad:.30,ps:9,cost:1,h:1.75},a:{hp:2,sp:3.2,rad:.30,ps:3,cost:1,h:1.75},g:{hp:4,sp:3.0,rad:.36,ps:4.2,cost:2,h:1.8},m:{hp:3,sp:2.2,rad:.32,ps:5,cost:2,h:1.95},f:{hp:5,sp:4.6,rad:.30,ps:9,cost:2,h:1.8},s:{hp:3.4,sp:4.9,rad:.28,ps:8,cost:2,h:1.6},k:{hp:9,sp:3.0,rad:.42,ps:12,cost:4,h:2.05,big:1},p:{hp:3,sp:2.8,rad:.32,ps:5,cost:2,h:1.8},r:{hp:18,sp:3.4,rad:.80,ps:16,cost:5,h:2.5,big:1},w:{hp:46,sp:3.6,rad:.45,ps:20,cost:9,h:2.2,big:1}};
const PERKS=[
 {n:'Кровавая жатва',d:'Кровь убитых лечит на 40% сильнее',f:p=>p.heal*=1.4},
 {n:'Второе сердце',d:'Запас жизни +30 и лечение на 30',f:p=>{p.mx+=30;p.hp=Math.min(p.mx,p.hp+30)}},
 {n:'Тень',d:'Ещё один заряд рывка',f:p=>{p.mch++;p.ch++},max:3},
 {n:'Жажда',d:'Кровь копится быстрее на 35%',f:p=>p.rgk*=1.35},
 {n:'Тяжёлая сталь',d:'Урон +25%',f:p=>p.dm*=1.25},
 {n:'Быстрые руки',d:'Удары быстрее на 10%',f:p=>p.as*=1.10,max:4},
 {n:'Живая цепь',d:'Цепь готова быстрее и тянет ещё одного врага',f:p=>{p.ck*=.72;p.cn++},max:3},
 {n:'Огненный шаг',d:'Рывок оставляет горящий след',f:p=>p.fire++},
 {n:'Волна клинка',d:'Последний удар серии выпускает кровавую волну',f:p=>p.wv++,max:4},
 {n:'Пир палача',d:'Казнь лечит в полтора раза сильнее',f:p=>p.exh*=1.5},
 {n:'Длинная тень',d:'Клинок достаёт дальше',f:p=>p.rc*=1.14,max:4},
 {n:'Каменная кожа',d:'Получаешь меньше урона на 15%',f:p=>p.df*=.85,max:5},
 {n:'Дурная кровь',d:'Разрубленные взрываются и ранят соседей',f:p=>p.boom++},
 {n:'Жернова',d:'Долгий удар готов быстрее на 30%',f:p=>p.chr*=1.3,max:4}];
const alive=e=>e.st!=='rise'&&e.st!=='hless'&&!e.gone,foes=()=>E.filter(alive),dst=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),toYaw=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),inMode=()=>mode==='play'&&P.st!=='die';
function nearest(r,f){let b=null,d=r;for(const e of E)if(alive(e)&&(!f||f(e))){const q=dst(e,P)-(TY[e.ty].rad-.3);if(q<d){d=q;b=e}}return b}
function dirIn(){const l=Math.hypot(inp.x,inp.y);return l>.3?cam.yaw-Math.atan2(inp.x,inp.y):null}
/* the foe the player means: stick direction first, then distance */
/* whom the plain blow cannot hurt, until something else opens him */
const closed=e=>e.st!=='stun'&&P.wrath<=0&&(e.arm||e.st==='guard'||e.ty==='g'&&!e.noSh);
function aim(r,w=1.2,f,strike){const di=dirIn(),a=di??P.yaw;let b=null,s=1e9;for(const e of E)if(alive(e)&&(!f||f(e))){const d=dst(e,P)-TY[e.ty].rad+.3;if(d>r)continue;const q=Math.abs(angd(a,toYaw(P,e))),c=d+q*(di!=null?2.6:1.1)*w+(strike?(di==null&&closed(e)?6:0)-(e.st==='stun'?1.6:0):0);if(di!=null&&q>1.9&&d>1.6)continue;if(c<s){s=c;b=e}}return b}
const act=(o,tr,st)=>{o.act=tr;o.at=0;if(st)o.st=st;o.seq=(o.seq||0)+1&1023};
const free=o=>{o.act=null;o.st='move'};
/* blows of the god. win: when the edge cuts, can: when the next blow may begin */
const COMBO=['slash','back','rise','turn','smash'];
const BLOW={rise:{win:[.19,.335],lun:[.12,.27],can:.46,end:.60,dmg:1.3,kb:3,sw:.19,up:1},turn:{win:[.13,.45],lun:[.09,.36],can:.58,end:.74,dmg:1.5,kb:5,sw:.13,rot:[.11,.41,-1]},slash:{win:[.30,.48],lun:[.22,.38],can:.53,end:.68,dmg:1,kb:3.4,sw:.29},back:{win:[.18,.35],lun:[.12,.27],can:.42,end:.58,dmg:1.1,kb:3.4,sw:.17},smash:{win:[.33,.45],lun:[.24,.39],can:.58,end:.72,dmg:2.3,kb:6,big:1,sw:.32,q:.415},spin:{rot:[.06,.50,1],win:[.08,.52],lun:[.10,.46],can:.70,end:.86,dmg:2.2,kb:7,big:1,sw:.10},thrust:{win:[.10,.26],lun:[.07,.17],can:.36,end:.48,dmg:2,kb:5,sw:.09,thr:1}};
/* finishing blows. from: where the move is entered, t: the cut, can: when the next blow may follow */
const FIN={exec:{tr:'exec',from:0,t:.56,sp:1.05,can:.86,end:.98,how:'waist'},behead:{tr:'behead',from:0,t:.38,sp:1,can:.74,end:.90,how:'neck'},impale:{tr:'impale',from:0,t:.21,rel:1.30,sp:1,can:1.40,end:1.56,how:'none'},
 cback:{tr:'back',from:.05,t:.20,sp:1.30,can:.34,end:.54,how:'waist',ctr:1},crise:{tr:'rise',from:.05,t:.24,sp:1.35,can:.38,end:.58,how:'all',up:1,ctr:1},cturn:{tr:'turn',from:.04,t:.24,sp:1.30,can:.48,end:.70,how:'waist',rot:[.07,.40,-1],ctr:1},
 qhead:{tr:'behead',from:.20,t:.375,sp:1.30,can:.47,end:.70,how:'neck'},qsplit:{tr:'exec',from:.38,t:.565,sp:1.35,can:.68,end:.92,how:'waist'},qrise:{tr:'rise',from:.08,t:.255,sp:1.20,can:.38,end:.60,how:'all',up:1},qturn:{tr:'turn',from:.05,t:.26,sp:1.20,can:.50,end:.72,how:'waist',rot:[.09,.42,-1],area:2.7},qfling:{tr:'fling',from:0,t:.13,rel:.33,sp:1.0,can:.42,end:.66,how:'none'}};
/* the fury of the god grows when he kills in different ways, and sleeps when he only swings */
function flow(v){if(v===P.lastV&&v!=='exec')return;P.lastV=v;P.exN=v==='exec'?(P.exN||0)+1:0;if(v!=='exec')P.mono=0;combo();SFX.note(P.rhy)}
/* he throws himself at whoever is meant, however far; a long series carries him farther */
const reachF=()=>7+P.rhy*.7;
function blow(n){const B=BLOW[n];if(n==='thrust'&&P.st==='dash')flow('dash');else if(n==='spin')flow('spin');else P.mono++;P.bw_=n;act(P,n,'atk');P.hit=new Set;P.did=0;P.y0=P.yaw;P.exr=Math.min(1,(P.exr||0)+.16);P.fr0=0;P.crn=P.crit>0?1:0;P.spn=0;P.tp=null;P.far=0;const e=P.tg=P.want&&alive(P.want)?P.want:aim(n==='spin'?4.6:reachF(),1.2,null,1);P.want=null;P.flyT=0;P.hold0=0;if(e&&n!=='spin'&&dst(e,P)-TY[e.ty].rad>3)P.far=1;if(e)P.tyw=toYaw(P,e);else P.tyw=dirIn()??P.yaw}
function startAtk(n){P.buf=0;const di=dirIn(),t=n==='spin'?null:aim(reachF(),1.2,null,1),near=E.filter(e=>alive(e)&&e.st==='stun'&&dst(e,P)-TY[e.ty].rad<2.6).sort((a,b)=>dst(a,P)-dst(b,P))[0],s=t&&t.st==='stun'?t:di==null?near:null;
 if(s&&n!=='spin'){finish(s);return}if(!n){const e=t;P.want=e;if(e&&dst(e,P)-TY[e.ty].rad>3.4)n=P.lastFar==='thrust'?'rise':'thrust',P.lastFar=n;else{n=COMBO[P.combo];P.combo=(P.combo+1)%5}}else P.combo=1;P.cm=1.1;blow(n)}
/* the wrong answer: steel rings, the arm goes numb, the series is gone */
function bounce(e,ux,uz){const X=e.x-ux*.55,Z=e.z-uz*.55;burst(26,X,1.35,Z,5.5,SPK,.04,.35,6);rings.push({x:X,y:1.35,z:Z,t:.3});SFX.clang();SFX.dull();hitstop=.05;shake=Math.max(shake,.35);jolt(e,ux,uz,.8);cmb=0;P.rhy=0;$('cmb').className='';P.buf=0;P.held=0;P.cut=0;P.kx=-ux*4;P.kz=-uz*4;act(P,'clash','hurt');jolt(P,-ux,-uz,1.2);msg(e.arm?'Броня: держи удар':e.ty==='g'?'Щит: сорви цепью':'Закрылся: держи удар',1);if(e.st!=='atk'){e.st='move';e.act=null;e.cd=Math.min(e.cd,.15)}return 0}
function crackArmor(e,ux,uz){e.arm=0;SFX.parry();SFX.bones();burst(40,e.x,1.5,e.z,6,SPK,.05,.5,6);chunks(4,e.x,1.5,e.z,ux,uz,4);rings.push({x:e.x,y:1.4,z:e.z,t:0});stun(e,2.4);shake=Math.max(shake,.6);msg('Броня треснула',.7)}
/* a plain blow does not kill: it breaks. The broken one kneels, and if he is left alone he gets up angrier */
function broken(e,ux,uz){e.hp=Math.max(.4,e.mhp*.08);if(!TY[e.ty].big&&!e.lost&&e.ty!=='a'&&e.ty!=='g'&&Math.random()<.5)maim(e,ux,uz);stun(e,TY[e.ty].big?2.6:3);e.brk=1;SFX.bones();spray(40,e.x,1.3,e.z,ux,uz,5,.9);shake=Math.max(shake,.35)}
/* every tenth wound of a series bursts out of him */
function blast(){SFX.slam();SFX.gore();SFX.effort();shake=Math.max(shake,.9);punch=.8;quake(P.x,P.z,4.6,2);rings.push({x:P.x,y:1.2,z:P.z,t:0,big:1});for(let i=0;i<8;i++){const a=i/8*TAU;spray(16,P.x,1.2,P.z,Math.sin(a),Math.cos(a),7,.4,1);streak(P.x+Math.sin(a),P.z+Math.cos(a),Math.sin(a),Math.cos(a),2.6)}lensHit(3);msg('Взрыв крови',.8);rage(8);
 for(const e of foes()){const d=dst(e,P);if(d>4.8+TY[e.ty].rad||e.lock)continue;const x=(e.x-P.x)/(d||1),z=(e.z-P.z)/(d||1);if(e.arm){crackArmor(e,x,z)}else if(e.ty==='g'&&!e.noSh){tearShield(e,x,z);stun(e,2.4)}else if(!e.boss)broken(e,x,z);e.kx=x*6;e.kz=z*6}}
function finish(e){const big=TY[e.ty].big,F=foes(),last=mode==='play'&&!queue.length&&F.length===1,near=F.filter(q=>q!==e&&dst(q,P)<3).length;P.cine=last&&wave%5===0&&(!big||e.hp<=10*P.dm);let n;
 if(P.cine)n=big?'exec':['impale','behead','exec'][Math.random()*3|0];else if(big)n='qsplit';else{const L=near>1?['qturn','qfling','qrise']:near?['qfling','qhead','qturn','qsplit']:['qhead','qsplit','qrise'];do n=L[Math.random()*L.length|0];while(n===P.lastF)}
 P.lastF=P.fin=n;const f=FIN[n];flow('exec');act(P,f.tr,'exec');P.at=f.from;P.tg=e;P.y0=P.yaw=toYaw(P,e);/* one death after another in the same way feeds less and shields less */P.inv=P.cine?9:.30;P.did=0;P.tp=null;P.meat=null;P.mvx=P.mvz=P.kx=P.kz=0;P.foeT=2.6;P.exr=Math.min(1,(P.exr||0)+.12);e.stun=Math.max(e.stun,1.6);e.lock=1;if(n!=='exec'&&!big){e.still=VIC;e.stillN=7}cam.zt=P.cine?.66:.90;cam.sg=Math.random()<.5?-1:1}
/* the answer: every raised blade that is about to fall on him can be turned back on its owner */
function strikers(){const L=[];if(P.st==='die')return L;for(const e of E){if(e.st!=='atk'||AT[e.an].red||e.gone)continue;const d=dst(e,P);if(d>5)continue;const k=(AT[e.an].sp||1);for(const v of AT[e.an].ev)if(v[1]==='h'&&v[0]>e.at){e.tt=(v[0]-e.at)/k;if(e.tt<.72&&d<v[2]+2)L.push(e);break}}return L.sort((a,b)=>dst(a,P)-dst(b,P))}
function counter(L){coached('ctr');if(P.tg)P.tg.lock=0;dropChain();P.held=0;P.buf=0;P.cut=0;if(P.meat){P.meat.held=0;P.meat.pin=null;P.meat=null}const e=L[0],n=L.length>1?'cturn':P.lastC==='cback'?'crise':'cback';P.lastC=n;flow('counter');P.fin=n;P.cine=0;act(P,FIN[n].tr,'exec');P.at=FIN[n].from;P.tg=e;P.y0=P.yaw=toYaw(P,e);P.inv=Math.max(P.inv,.62);P.did=0;P.tp=null;P.mvx=P.mvz=P.kx=P.kz=0;P.foeT=2.6;P.ans=L.slice(0,3);P.perf=e.tt<.24?1:0;for(const q of E)if(q.lock)q.lock=0;if(P.perf){msg('Идеально',.6);rage(10);SFX.ready()}cam.zt=.94;
 for(const q of P.ans){const a=toYaw(P,q),ux=Math.sin(a),uz=Math.cos(a),X=q.x-ux*.6,Z=q.z-uz*.6;if(q.tgl){q.tgl.dead=1;q.tgl=null}burst(20,X,1.4,Z,6,SPK,.04,.35,6);rings.push({x:X,y:1.4,z:Z,t:.2});act(q,DEF[q.ty]?'eb'+q.ty:q.act,'stun');q.act=null;q.still=STUN;q.stillN=5;q.stun=TY[q.ty].big?1.0:1.5;q.st0=q.stun;jolt(q,ux,uz,1.8);q.kx=ux*1.5;q.kz=uz*1.5}
 SFX.parry();shake=Math.max(shake,.4);punch=.4}
function dash(){if(inMode()&&P.st!=='leap'&&P.st!=='dash'){const L=strikers();if(L.length){counter(L);return}}coached('dash');if(!inMode()||P.ch<1||['dash','leap'].includes(P.st)||P.st==='exec'&&!(P.did&&!P.meat&&!P.cine))return;if(P.st==='exec'){cam.zt=1;P.combo=(P.combo+1)%5}if(P.st==='flick')free(P);P.cut=0;dropChain();P.ch--;const di=dirIn(),e=di!=null?aim(9,2.2,q=>Math.abs(angd(di,toYaw(P,q)))<.5):null;const lk=nearest(4.5),da=e?toYaw(P,e):di??P.yaw;P.dy=da;let dn='dash';if(lk&&!e&&di!=null){const q=angd(toYaw(P,lk),da),w=Math.abs(q);if(w>.85){P.yaw=toYaw(P,lk);dn=w>2.2?'dashb':q>0?'dashl':'dashr'}}if(dn==='dash')P.yaw=da;act(P,dn,'dash');P.el=0;P.dl=e?cl(dst(e,P)-1.1,2.4,6):dn==='dash'?5:4.4;P.inv=.34;P.mvx=P.mvz=P.kx=P.kz=0;P.gt=0;P.buf=0;P.pd=0;P.hit=new Set;P.held=0;SFX.dash();punch=.6;burst(16,P.x,.1,P.z,2.4,DST,.065,.5,3)}
/* one press is one blow. Pressed early, it waits for its moment and follows without a seam */
function attack(){if(!inMode())return;coached('exec');coached('hit');P.held=1;P.buf=P.st==='atk'||P.st==='exec'?.60:.34}
function release(){P.held=0;if(P.st==='hold')spin()}
function spin(){coached('heavy');const c=P.chg;P.held=0;blow('spin');P.chg=c;P.y0=P.yaw;P.bw=30;SFX.swing(1);punch=.3+c*.5;if(c>=1)SFX.roar()}
const chainGoal=e=>'amp'.includes(e.ty)?dst(e,P)>3.6:e.ty==='g'?!e.noSh:e.st==='guard';
function chain(){coached('chain');if(!inMode()||P.ccd>0||!['move','atk','hold','flick','mag'].includes(P.st))return;if(P.st==='atk'&&P.at>BLOW[P.bw_].win[0]&&P.at<BLOW[P.bw_].win[1])return;const pr={a:-3.5,m:-4,p:-5,s:-1},di=dirIn();let b=null,s=1e9;for(const e of foes()){const d=dst(e,P);if(d>10.5||d<1.7)continue;const q=Math.abs(angd(di??cam.yaw,toYaw(P,e)));if(q>(di!=null?.9:1.3))continue;const c=d*.5+q*(di!=null?7:3)+(e.st==='guard'?-5:e.ty==='g'&&!e.noSh?-3:pr[e.ty]||0);if(c<s){s=c;b=e}}
 const a=b?toYaw(P,b):di??P.yaw;P.yaw=a;act(P,'cast','cast');P.held=0;P.mvx*=.3;P.mvz*=.3;P.chn={x:P.x,y:1.6,z:P.z,a,e:b,ph:0,t:0,l:0,got:[]};P.ccd=2.6*P.ck;SFX.swing(0)}
const closed_=e=>e&&!e.gone&&closed(e);
const dropChain=()=>{P.chn=null};
function leap(){if(!inMode()||P.st==='exec'||P.st==='leap'||P.st==='mag')return;if(P.rg<100||P.wrath>0){if(P.rg>=33){coached('spear');cast()}return}coached('wrath');dropChain();P.wrath=1;document.body.classList.add('wrath');let b=null,bs=-1;for(const e of foes()){const d=dst(e,P);if(d>10)continue;const s=foes().filter(q=>dst(q,e)<4).length*2-d*.12+(TY[e.ty].big?2:0);if(s>bs){bs=s;b=e}}act(P,'leap','leap');P.yaw=b?toYaw(P,b):dirIn()??P.yaw;P.ld=b?Math.max(0,dst(b,P)-1.6):4;P.inv=1.2;P.el=0;P.did=0;P.held=0;P.mvx=P.mvz=P.kx=P.kz=0;SFX.roar();SFX.laugh();msg('Гнев бога',1.1);burst(24,P.x,.6,P.z,3,TEAL2,.05,.7,-2);shake=.4;punch=.8}
/* spears of blood: the floor remembers every kill and gives it back */
let spears=[];
function bloom(x0,z0){SFX.slam();shake=Math.max(shake,.45);for(let i=0;i<11;i++){const a=i/11*TAU+rnd(.2),d=rnd(2.7,1.1),x=x0+Math.sin(a)*d,z=z0+Math.cos(a)*d;if(floorY(x,z)||cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]*.8))continue;spears.push({x,z,t:-d*.05,h:rnd(1.9,1.2),lx:Math.sin(a)*.34,lz:Math.cos(a)*.34,w:bloodAt(x,z)>70?1.5:1,s:rnd(9)})}}
function cast(){dropChain();P.rg-=33;P.held=0;const v=aim(11,1.6,q=>!q.boss)||nearest(11);if(v){P.exN=0;flow('spear');finish(v);P.bld=1;P.inv=Math.max(P.inv,.6);burst(20,P.x,1,P.z,3,TEAL2,.05,.5,-2);for(let i=0;i<3;i++)ghosts.push({ty:'h',M:P.M.slice(),hid:P.hid.slice(),dis:.3+i*.2});return}flow('spear');const e=null;P.yaw=e?toYaw(P,e):dirIn()??P.yaw;act(P,'spear','mag');P.mvx=P.mvz=0;P.inv=Math.max(P.inv,.25);P.foeT=2.6;SFX.charge()}
function erupt(){const a=P.yaw;SFX.slam();shake=Math.max(shake,.45);cam.ky-=.08;punch=.4;for(let i=0;i<9;i++)for(const q of i>2&&i<8?[-1,1]:[0]){const d=1.5+i*.92,w=q*(.42+i*.05)+rnd(.14,-.14),x=P.x+Math.sin(a)*d+Math.cos(a)*w,z=P.z+Math.cos(a)*d-Math.sin(a)*w;if(floorY(x,z)||cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]*.8))continue;spears.push({x,z,t:-i*.045,h:rnd(1.9,1.25)*(i===8?1.2:1),lx:Math.sin(a)*.30+rnd(.16,-.16),lz:Math.cos(a)*.30+rnd(.16,-.16),w:bloodAt(x,z)>70?1.5:1,s:rnd(9)})}}
function updSpears(dt){const hit=updSpears.h||(updSpears.h=new WeakMap);for(const s of spears){const t0=s.t;s.t+=dt;if(t0<0&&s.t>=0){spray(16,s.x,.1,s.z,s.lx,s.lz,2.6,3,3);burst(4,s.x,.1,s.z,2,DST,.07,.4,4);SFX.spear();for(const e of foes())if(Math.hypot(e.x-s.x,e.z-s.z)<TY[e.ty].rad+.55&&time-(hit.get(e)??-9)>.45){hit.set(e,time);const l=Math.hypot(s.lx,s.lz)||1,g=hurtE(e,2.2*s.w*P.dm,{dx:s.lx/l,dz:s.lz/l,y:1.1,kind:'thr',how:'none',kb:1,pierce:1});if(e.gone&&g&&g.on&&g.on[4]){const px=s.x,pz=s.z,y=s.h*.62;g.pin=[[4,()=>[-px-s.lx*.4,y,pz+s.lz*.4]]];g.drip=2;s.g=g;g.age=0}else if(!e.gone&&!TY[e.ty].big)stun(e,1.4)}}
  if(s.t>1.25&&s.g){s.g.pin=null;s.g.rest=0;s.g.still=0;s.g=null}}spears=spears.filter(s=>s.t<1.6)}

/* ---------- waves ---------- */
let queue=[],boss=null,cmb=0,cmbT=0,cmbBest=0,tot=0,perkN={},perkAt=0,moon=0,shots=[],burn=[],spT=0;
const NAMES={r:'Хозяин леса',w:'Король эльфов'};
function placeE(ty,opt={}){const gs=GATES.map(g=>[g,Math.hypot(g.x-P.x,g.z-P.z)]).filter(g=>g[1]>7).sort((a,b)=>a[1]-b[1]),g=opt.at||gs[Math.min(gs.length-1,Math.random()*3.3|0)][0],a=g.a??0,x=opt.at?opt.at.x:g.x-Math.sin(a)*.9+Math.cos(a)*rnd(1,-1),z=opt.at?opt.at.z:g.z-Math.cos(a)*.9-Math.sin(a)*rnd(1,-1),T=TY[ty],e=newBody(ty,x,z,Math.atan2(P.x-x,P.z-z)),hp=T.hp*(1+Math.max(0,wave-6)*.05)*(opt.boss?(ty==='r'?2.4+wave*.04:.8+wave*.03):1);
 Object.assign(e,{hp,mhp:hp,st:'rise',rt:-(opt.dl||0),cd:rnd(1.3,.3),spd:T.sp*rnd(1.1,.92)*(moon?1.25:1),kx:0,kz:0,mvx:0,mvz:0,side:Math.random()<.5?-1:1,dis:1,stun:0,pz:T.ps*(opt.boss?1.4:1),boss:opt.boss,tp:rnd(4,2),slot:rnd(TAU),step:foeStep,bl0:22,arm:ty==='k'?1:0,ward:0,wn:0,ph3:0});e.ti=opt.boss?(ty==='w'?[1.3,1.2,1.0]:[1.35,1.02,.86]):T.big?[1.2,1.17,1.15]:[[1.12,1.10,1.06],[1.02,1.08,1.14],[1.16,1.08,1.0]][Math.random()*3|0];if(opt.boss&&ty==='r')e.sc*=1.16;E.push(e);if(opt.boss){boss=e;$('bbn').textContent=NAMES[ty]}return e}
const EVENT={7:['Ночная охота',['s','s','s','s','a','a'],1],9:['Стена щитов',['g','g','g','g','g','a','a','p']],13:['Танец клинков',['f','f','f','f','f','s','s']],14:['Железный строй',['k','k','k','p','a','a']]};
function spawnWave(){wave++;$('wv').textContent='Волна '+wave;const ev=EVENT[wave]||(wave>15&&wave%4===3?Object.values(EVENT)[(wave>>2)%4]:null),B=wave%10===0?'w':wave%5===0?'r':null;moon=wave%6===0||wave>16&&wave%3===0?1:0;SFX.horn();queue=[];
 msg(B?NAMES[B]:ev?ev[0]:moon?'Кровавая луна':'Волна '+wave,1.8);document.body.classList.toggle('moon',!!moon);for(let i=0;i<bMap.length;i++)if(bMap[i])bMap[i]*=.80;for(let i=0;i<BG*BG;i++)bDirty.add(i);let m=3.6+wave*1.75+Math.max(0,wave-9)*.8;const M=t=>({b:3.0,a:wave>1?1.3:0,g:wave>2?1.6:0,k:wave>3?1.0:0,s:wave>5?1.2:0,f:wave>5?1.4:0,p:wave>6?.7:0,m:wave>7?1.0:0,r:wave>10&&!B?.5:0})[t]||0;
 const intro={2:['a'],3:['g','g'],4:['k'],6:['s','f'],7:['p'],8:['m']}[wave];if(B){queue.push(B.toUpperCase());m*=.55}if(ev){for(const t of ev[1])queue.push(t);m-=ev[1].reduce((s,t)=>s+TY[t].cost,0)*.75}else if(intro){queue.push(...intro);m-=2}
 let big=0,pr=queue.includes('p')?1:0;while(m>=1){let s=0;const c='bagsmfpkr'.split('').filter(t=>M(t)>0&&TY[t].cost<=m+.5&&!(TY[t].big&&big>=1+wave/7)&&!(t==='p'&&pr>=2));for(const t of c)s+=M(t);let r=Math.random()*s,t=c[0];for(const q of c){r-=M(q);if(r<=0){t=q;break}}if(TY[t].big)big++;if(t==='p')pr++;queue.push(t);m-=TY[t].cost}
 pump()}
const capE=()=>Math.min(7+Math.floor(wave*.9),18);
function pump(){let n=E.length,i=0;while(queue.length&&n+i<capE()){const t=queue.shift(),b=t<'a';placeE(b?t.toLowerCase():t,{boss:b,dl:.1+i*.16});i++}}
function perkMenu(){mode='perk';freeMouse();letGo();msgT=0;$('msg').className='';$('cmb').className='';dropChain();P.held=0;const L=PERKS.map((p,i)=>i).filter(i=>!(PERKS[i].max&&(perkN[i]||0)>=PERKS[i].max)),pick=[];while(pick.length<3)pick.push(L.splice(Math.random()*L.length|0,1)[0]);
 $('cards').innerHTML='';for(const i of pick){const p=PERKS[i],b=document.createElement('button');b.className='card';const n=perkN[i]||0;b.innerHTML='<b></b><span></span><i></i>';b.children[0].textContent=p.n;b.children[1].textContent=p.d;b.children[2].textContent=n?'Уровень '+(n+1):'Новое';b.onclick=()=>{if(mode!=='perk')return;p.f(P);perkN[i]=n+1;mode='play';takeMouse();$('perk').className='off';nextWave=.5;SFX.perk();burst(30,P.x,1,P.z,3,TEAL2,.05,.8,-2)};$('cards').append(b)}$('perk').className=''}
let msgT=0;function msg(s,t=1.5){const m=$('msg');m.textContent=s;m.className='on';msgT=t}
/* walls, columns, stakes and pits stop those who still stand */
function collide(o,r,fly){const d=Math.hypot(o.x,o.z);if(d>AR-r&&!(fly&&inGap(o.x,o.z))){o.x*=(AR-r)/d;o.z*=(AR-r)/d}let hit=0;for(const c of cols){const dx=o.x-c[0],dz=o.z-c[1],l=Math.hypot(dx,dz),m=c[2]+r-.1;if(l<m&&l>0){o.x=c[0]+dx/l*m;o.z=c[1]+dz/l*m;hit=1}}
 if(!fly){for(const c of PITS){const dx=o.x-c[0],dz=o.z-c[1],l=Math.hypot(dx,dz),m=c[2]+r*.6;if(l<m&&l>0){o.x=c[0]+dx/l*m;o.z=c[1]+dz/l*m}}for(const s of SPIKES){const dx=o.x-s.x,dz=o.z-s.z,u=dx*s.ux+dz*s.uz,n=dx*s.nx+dz*s.nz,U=s.L+.2+r,N=.62+r*.7;if(Math.abs(u)<U&&Math.abs(n)<N){if(N-Math.abs(n)<U-Math.abs(u)){const k=(N-Math.abs(n))*(n<0?-1:1);o.x+=s.nx*k;o.z+=s.nz*k}else{const k=(U-Math.abs(u))*(u<0?-1:1);o.x+=s.ux*k;o.z+=s.uz*k}}}}return hit}
const rage=n=>{const o=P.rg;P.rg=Math.min(100,P.rg+n*P.rgk*(P.wrath>0?.30:1+.12*P.rhy));if(P.wrath<=0&&o<100&&P.rg>=100){SFX.ready();$('rg').classList.add('pop');setTimeout(()=>$('rg').classList.remove('pop'),500)}};
const RANK=[[5,'Резня'],[10,'Бойня'],[18,'Жатва душ'],[28,'Гнев бога'],[42,'Конец эльфов'],[60,'Бог насытился']];
function combo(n=1){for(let i=0;i<n;i++){cmb++;for(const[k,s]of RANK)if(cmb===k)msg(s,1)}cmbT=3.6;P.rhy=Math.min(4,cmb/5|0);if(cmb%10===0&&mode==='play'&&P.st!=='die')P.blast=1;cmbBest=Math.max(cmbBest,cmb);const c=$('cmb');c.textContent='x'+cmb;c.className=cmb>1?'on':'';c.style.transform='scale(1.35)';requestAnimationFrame(()=>c.style.transform='')}
const glints=[],rings=[];const glint=(x,y,z,red,q)=>{glints.push({x,y,z,t:0,red,q:q||1});if(!q)SFX.glint(red)};
const soakH=(n,b=[9,11,7,2,18])=>{for(const i of b)P.wet[i]=Math.min(i===18||i===9||i===11?1:.80,P.wet[i]+n*rnd(.8,.3));P.so=Math.min(1.1,P.so+n*.5)};
/* tearing. how: neck waist arm legs all none */
function slay(e,how,ux,uz,kb,by){const R=e.ty==='r',s=e.sc,ri=[ux*kb,uz*kb];e.gone=1;e.hid[20]=1;let g=null;
 if(how==='neck'&&e.ty!=='m'&&!TY[e.ty].big&&Math.random()<.55&&kb<5){// the body has not understood yet
  const hair=e.cl.filter(c=>c.d.hair);const h=mkRag(e,ux*2.2+rnd(1,-1),5.2,uz*2.2+rnd(1,-1),{only:[2],cl:hair,drip:3});h.cut.neck=1;h.hid[21]=1;h.hid[22]=0;e.cl=e.cl.filter(c=>!c.d.hair);e.hid[3]=1;e.hid[21]=0;e.gone=0;e.st='hless';e.ht=0;e.act=null;e.still=STUN;e.stillN=5;e.kx=ux*1.2;e.kz=uz*1.2;return h}
 g=mkRag(e,ri[0],how==='none'?1.6:1.2,ri[1]);g.dead=1;for(const c in e.lost||{}){cutRag(g,c)}
 if(by&&by.up&&how!=='none')for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,0,3.4,0);
 const P_=(i,k,y)=>ragPush(g,i,-(ux*k+rnd(1,-1)),y,uz*k+rnd(1,-1));
 if(how==='neck'){cutRag(g,'neck');for(const i of[9,10])P_(i,2.5,5.2)}
 else if(how==='waist'){cutRag(g,'waist');const q=rnd(1,.3)*(Math.random()<.5?-1:1);for(const i of[4,5,6,7,8])P_(i,kb*.45,2.6);ragPush(g,5,uz*3*q,1.4*q,ux*3*q);ragPush(g,6,-uz*3*q,-1.4*q,-ux*3*q)}
 else if(how==='arm'){const n=Math.random()<.5?'aR':'aL';cutRag(g,n);for(const i of n==='aR'?[20,13,14]:[19,11,12])P_(i,3.4,4.6);if(Math.random()<.4)cutRag(g,'neck')}
 else if(how==='legs'){for(const n of['lL','lR'])cutRag(g,n);for(const i of[0,1,2,3,4,5,6,7])P_(i,2.4,3.0)}
 else if(how==='all'){for(const n of['neck','waist','aL','aR','lL','lR'])if(Math.random()<.86)cutRag(g,n);for(const G of GRP){const a=rnd(TAU),v=rnd(5.2,1.6),y=rnd(6.5,2);for(const i of G)ragPush(g,i,Math.sin(a)*v+rnd(.8,-.8),y+rnd(1,-1),Math.cos(a)*v+rnd(.8,-.8))}}
 return g}
const HOWS={side:['neck','waist','waist','arm','legs','neck'],down:['all','arm','waist'],thr:['none']};
/* damage to foes. o: dx,dz direction of the blow, y height, kind side|down|thr, big, kb, quiet, src */
function hurtE(e,dmg,o={}){const T=TY[e.ty],R=T.big,ux=o.dx??Math.sin(P.yaw),uz=o.dz??Math.cos(P.yaw),bx=e.x-P.x,bz=e.z-P.z,bl=Math.hypot(bx,bz)||1,y=o.y??(R?1.5:1.25);
 if(e.ward&&!o.quiet){e.ward=0;SFX.pop();burst(26,e.x,1.3,e.z,3.4,GOLDC,.05,.5,1);rings.push({x:e.x,y:1.2,z:e.z,t:0});if(!o.big){react(e,ux,uz,1);return 0}dmg*=.5}
 if(e.ty==='g'&&!e.noSh&&e.st!=='stun'&&!o.quiet&&!o.pierce&&Math.abs(angd(e.yaw,Math.atan2(-bx,-bz)))<1.5){if(o.big||P.wrath>0){tearShield(e,ux,uz);stun(e,2.2)}else return bounce(e,bx/bl,bz/bl);return 0}
 if(e.arm&&!o.quiet&&e.st!=='stun'){if(o.big||o.pierce||P.wrath>0){crackArmor(e,ux,uz);dmg*=.6}else return bounce(e,bx/bl,bz/bl)}
 if(e.st==='guard'&&!o.quiet&&warded(e,bx/bl,bz/bl,o))return 0;
 if(e.st==='stun'&&!o.quiet)dmg*=1.5;if(P.crn&&!o.quiet)dmg*=2;e.hp-=dmg;e.fl=o.quiet?.4:1;const near=y>1.45?[3,2]:y<.8?[0,12,13]:[2,1,0];for(const b of near)e.wet[b]=Math.min(1.3,e.wet[b]+(o.quiet?.06:.55));e.so=Math.min(1,(e.so||0)+.3);
 if(!o.quiet){combo(0+(e.hp<=0&&!o.soft?0:1));rage(1.6+.4*P.rhy);heal(Math.min(P.rl,(1.0+dmg*1.4)*(P.wrath>0?1.6:1)));soakH(.05)}
 if(e.hp<=0&&o.soft&&e.st!=='rise'){if(e.st!=='stun'||!e.brk){broken(e,ux,uz);jolt(e,ux,uz,2.4);SFX.hit();return 1}e.hp=.4}
 if(e.hp<=0){let how=o.how;if(!how){if(e.st==='rise')how='none';else if(o.big&&!R)how=Math.random()<.45?'all':o.kind==='down'?'all':'waist';else if(R)how=Math.random()<.6?'neck':'all';else{const L=HOWS[o.kind||'side'];how=o.kind==='side'&&y>1.45&&Math.random()<.6?'neck':L[Math.random()*L.length|0]}}
  const g=slay(e,how,ux,uz,(o.kb??3)*(R?.5:1),o);died(e,how,ux,uz,y,o);return g||1}
 spray(R?30:22,e.x-bx/bl*.15,y,e.z-bz/bl*.15,ux,uz,4.8,.7);if(o.quiet)return 1;chunks(1,e.x,y,e.z,ux,uz,3);streak(e.x,e.z,ux,uz,rnd(1.7,.9));splash(e.x,e.z,ux,uz,5,1.5);burst(5,e.x-bx/bl*.3,y,e.z-bz/bl*.3,4,SPK,.035,.3,3);SFX.hit();e.pz-=dmg*(o.big?1.8:o.kind==='thr'?1.6:.42+.08*P.rhy);
 const kb=(o.kb??3)*(R?.16:1);const kq=e.st==='atk'?.35:1;e.kx=mix(bx/bl,ux,.45)*kb*kq;e.kz=mix(bz/bl,uz,.45)*kb*kq;jolt(e,ux,uz,R?.9:2.0,(o.y>1.3?1:-1)*rnd(.8,.3));
 // a heavy cut may take an arm and leave him standing
 if(!o.big&&e.st==='atk'&&e.ty!=='a'&&e.ty!=='m'&&e.ty!=='p')return 1; // the blow is already on its way
 if(e.pz<=0){stun(e,R?2.4:1.9);if(R)msg('Добей его',.8)}else if(!R||o.big&&e.st!=='atk')react(e,ux,uz,o.big?1.6:1);return 1}
/* a raised guard turns light blows and answers the second one. Weight, a rush, the chain or blood go through it */
const DEF={b:.55,f:.65,s:.5,k:.8,w:.85},RIPO={b:'atkb',f:'fslash',k:'kslash',w:'wthrust'};
function maybeGuard(e,d){if(e.gq===P.seq||!DEF[e.ty]||e.lost||P.wrath>0||P.st!=='atk'||P.at>.24||d>3.3||P.bw_==='spin'||P.bw_==='thrust')return 0;e.gq=P.seq;if(Math.random()>DEF[e.ty]*Math.min(.9,Math.max(0,wave-2)*.03+Math.max(0,P.mono-5)*.18))return 0;
 if(e.ty==='s'){e.st='fade';e.ht=0;e.mvd=0;e.act=null;e.still=null;SFX.orb();return 1}
 act(e,'eb'+e.ty,'guard');e.still=null;e.ht=1.5;e.gh=0;e.mvx=e.mvz=0;const h=bpt(e.M,18,0,.45,0);glint(-h[0],h[1],h[2],0,1.3);SFX.glint(0);return 1}
function warded(e,ux,uz,o){if(Math.abs(angd(e.yaw,Math.atan2(-ux,-uz)))>1.7)return 0;const X=e.x-ux*.55,Z=e.z-uz*.55;burst(22,X,1.35,Z,5.5,SPK,.04,.35,6);
 if(o.big||o.pierce||o.kind==='thr'){SFX.parry();rings.push({x:X,y:1.35,z:Z,t:0});stun(e,TY[e.ty].big?1.6:1.9);e.kx=ux*3;e.kz=uz*3;hitstop=Math.max(hitstop,.07);shake=Math.max(shake,.45);return 0}
 return bounce(e,ux,uz)||1}
function react(e,ux,uz,k){if(e.st==='stun'||e.st==='pull'||e.st==='guard')return;if(TY[e.ty].big){if(k<1.5)return}e.st='hurt';e.act=null;e.still=null;e.ht=(TY[e.ty].big?.45:.30)*k;e.dis=0}
function stun(e,t){e.st='stun';e.act=null;e.still=TY[e.ty].big?STUN:Math.random()<.5?STUN:BEG;e.stillN=e.still===BEG?2:1;e.stun=t;e.st0=t;e.pz=TY[e.ty].ps*(e.boss?1.4:1);e.kx*=.6;e.kz*=.6;e.dis=0;SFX.tear()}
function maim(e,ux,uz){e.lost={aL:1};const g=mkRag(e,ux*3,3.6,uz*3,{only:[3,8],noCloth:1,drip:2.4});g.cut.aL=1;for(const b of[6,8,10,19,25])e.hid[b]=1;g.hid[25]=1;g.hid[26]=0;e.hid[25]=0;e.spurt=3;SFX.gore();SFX.tear();SFX.agony(e);spray(50,e.x,1.35,e.z,ux,uz,5.6,1);chunks(3,e.x,1.3,e.z,ux,uz,3)}
function tearShield(e,ux,uz){if(e.noSh)return;e.noSh=1;const h=e.hid.slice();mkRag(e,ux*4,4.4,uz*4,{only:[8],noCloth:1});e.hid.set(h);e.hid[19]=1;SFX.clang();SFX.tear();burst(20,e.x,1.2,e.z,5,SPK,.045,.5,6);msg('Щит сорван',.7)}
function heal(n){if(P.st==='die'||n<=0)return;P.hp=Math.min(P.mx,P.hp+n);P.rl=Math.max(0,P.rl-n)}
function died(e,how,ux,uz,y,o){const R=TY[e.ty].big,big=o.big||how==='all';SFX.gore();SFX.die(e,how);if(how!=='none')SFX.bones();
 spray(R?170:big?130:90,e.x,y,e.z,ux,uz,big||R?7:6,big?1.6:.75,1);spray(R?60:26,e.x,y,e.z,-ux,-uz,3,1.4);chunks(R?16:big?9:4,e.x,y,e.z,ux,uz,big?5:3.4);streak(e.x,e.z,ux,uz,R?4:rnd(3.2,2));splash(e.x,e.z,ux,uz,(R?26:big?16:11)*gfx,R?4:2.8);blot(e.x,e.z,R?.8:.34,235);burst(6,e.x,y,e.z,3.4,BONEC,.045,.8);
 kills++;combo();$('kl').textContent=kills;const exe=o.exec?P.exh*1.75*Math.max(.3,Math.pow(.62,(P.exN||1)-1)):1,mn=moon?1.6:1;feed(e.x,y,e.z,(R?(e.boss?40:16):2.3)*P.heal*exe*mn*(P.wrath>0?1.4:1),(R?18:o.exec?12:6));if(dst(e,P)<3.4)soakH(R?.5:.20,[9,11,7,2,18,3,8,6,4,5,1,0,12,13]);rage(R?30:o.exec?11:7);if(e===boss)slow=.6;if(dst(e,P)<3.5)lensHit(R?12:big?6:2);
 if(P.boom&&!o.boom)setTimeout(()=>{if(mode!=='play')return;burst(26,e.x,1,e.z,5,BLD,.10,.6,6);spray(60,e.x,1,e.z,0,1,6,3.1);SFX.gore();for(const q of foes())if(q!==e&&dst(q,e)<2.4){const l=dst(q,e)||1;hurtE(q,.8*P.boom*P.dm,{dx:(q.x-e.x)/l,dz:(q.z-e.z)/l,kb:3,boom:1,quiet:0,kind:'side'})}},130);
 if(e===boss){SFX.laugh();boss=null;msg(NAMES[e.ty]+' мёртв',2.2);P.rl=0;feed(e.x,1.5,e.z,P.mx*.4,20)}}
/* wounds of the god: most of the loss can be won back by hitting in time */
function hurtP(e,dmg,stag){dmg*=P.df*(1.5+Math.max(0,wave-4)*.12);P.hp-=dmg;P.rl=Math.min(P.mx-P.hp,P.rl*.5+dmg*.6);P.rlt=3.2;P.inv=.28;P.fl=1;flash=Math.min(1,.45+dmg/22);shake=Math.max(shake,.35+dmg*.02);hitstop=.05;punch=-.5;cmb=0;P.rhy=0;$('cmb').className='';rage(3);const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l,k=stag?2.4+dmg*.14:1.4,arm=P.wrath>0||['exec','leap'].includes(P.st);P.kx=ux*k*(arm?.4:1);P.kz=uz*k*(arm?.4:1);jolt(P,ux,uz,1+dmg*.06,rnd(1,-1));cam.kx+=ux*.12;cam.kz+=uz*.12;for(const b of[2,1,3])P.wet[b]=Math.min(1.2,P.wet[b]+.12);
 spray(16,P.x-ux*.3,1.6,P.z-uz*.3,ux,uz,3.4);splash(P.x,P.z,ux,uz,4,1);burst(6,P.x-ux*.35,1.4,P.z-uz*.35,4,SPK,.03,.25,3);SFX.hurt();
 if(P.hp<=0){P.hp=0;P.st='die';P.wrath=0;document.body.classList.remove('wrath');mode='dead';freeMouse();dropChain();P.hid[20]=1;P.hid[10]=0;P.gone=1;const g=mkRag(P,ux*3.2,1.4,uz*3.2);g.dead=1;P.rag=g;slow=1.1;cam.zt=.8;setTimeout(()=>{if(mode!=='dead')return;const T=tot|0;$('ttl').textContent='Бог повержен';$('sub').innerHTML='Волна '+wave+'<br>Убито '+kills+'<br>Лучшая серия '+cmbBest+'<br>Время '+(T/60|0)+':'+String(T%60).padStart(2,'0')+(wave>=best?'<br><b>Новый рекорд</b>':'<br>Рекорд: волна '+best);$('go').textContent='Ещё раз';$('menu').className=''},2600)}
 else if(!arm&&P.st!=='dash'){P.held=0;P.buf=0;P.cut=0;dropChain();{const bk=Math.abs(angd(P.yaw,Math.atan2(ux,uz)))<1.3;act(P,bk?'khurtb':'khurt','hurt')}}}
function strike(e,dmg,o={}){if(P.st==='die'||mode!=='play')return 2;if(P.inv>0){if(P.st==='dash'&&!P.pd){P.pd=1;rage(12);flow('dodge');P.crit=1.6;P.ch=Math.min(P.mch,P.ch+1);SFX.ready();if(e.ty&&alive(e)){if(TY[e.ty].big)e.pz-=3;if(!TY[e.ty].big||e.pz<=0)stun(e,1.9)}msg('Промахнулся',.6);rings.push({x:P.x,y:1.3,z:P.z,t:0})}return 2}hurtP(e,dmg*(moon?1.15:1),o.stag);return 0}
function quake(x,z,r,q=1){sk={x,z,t:0,r};for(let i=0;i<26;i++){const a=i/26*TAU;if(room())parts.push({x:x+Math.sin(a)*.4,y:.08,z:z+Math.cos(a)*.4,vx:Math.sin(a)*r*1.5,vz:Math.cos(a)*r*1.5,vy:rnd(1.8,.5),c:DST[i&1],s:.07,l:rnd(.6,.35),g:5})}for(let i=0;i<16*q;i++){const a=rnd(TAU),d=rnd(r*.7);if(bloodAt(x+Math.sin(a)*d,z+Math.cos(a)*d)>80)spray(4,x+Math.sin(a)*d,.1,z+Math.cos(a)*d,Math.sin(a),Math.cos(a),2.4,1,2.4)}for(const g of rags){const d=Math.hypot(g.x-x,g.z-z);if(d<r&&!g.pin&&g.y<2){const k=(1-d/r)*4;for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,-(g.x-x)/(d+.3)*k*.6,k*rnd(1.1,.7),(g.z-z)/(d+.3)*k*.6)}}}
/* ---------- the edge of the blade ---------- */
function bladeLine(o){const b=BD[o.ty].blade,l=b[1]*(o.hero?P.rc*1.10:1),A=bpt(o.M,18,0,b[1]*.12,0),B=bpt(o.M,18,0,l,0);return[-A[0],A[1],A[2],-B[0],B[1],B[2]]}
function sweep(o,fn){const c=bladeLine(o),p=o.tp||c;o.tp=c;const tx=c[3]-p[3],ty=c[4]-p[4],tz=c[5]-p[5],l=Math.hypot(tx,tz);trail.push({l:c,t:0});for(let q=1;q<=4;q++){const k=q/4,L=c.map((v,i)=>p[i]+(v-p[i])*k);fn(L,l>.02?tx/l:Math.sin(o.yaw),l>.02?tz/l:Math.cos(o.yaw),ty)}}
const near2=(L,x,z,r,h)=>{for(let i=0;i<=6;i++){const t=i/6,X=mix(L[0],L[3],t),Y=mix(L[1],L[4],t),Z=mix(L[2],L[5],t);if(Y<h&&Math.hypot(X-x,Z-z)<r)return[X,Y,Z]}return null};
function cutting(){const B=BLOW[P.bw_],big=P.wrath>0||P.bw_==='spin'&&P.chg>=.6;sweep(P,(L,ux,uz,vy)=>{
  for(const e of E){if(!alive(e)||P.hit.has(e))continue;const T=TY[e.ty],h=near2(L,e.x,e.z,T.rad+(B.thr?.42:.34),T.h*1.12);if(!h)continue;P.hit.add(e);let dx=ux,dz=uz;const ox=e.x-P.x,oz=e.z-P.z,ol=Math.hypot(ox,oz)||1;if(B.thr||P.bw_==='smash'){dx=ox/ol;dz=oz/ol}else{dx=mix(ux,ox/ol,.35);dz=mix(uz,oz/ol,.35);const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l}
   const dm=B.dmg*P.dm*(P.bw_==='spin'?.55+P.chg*.75:.95+.12*P.rhy)*(P.wrath>0?1.6:1);if(P.st!=='atk')return;const r=hurtE(e,dm,{dx,dz,y:cl(h[1],.5,T.h*.92),kind:B.thr&&P.lastV==='dash'?'thr':P.bw_==='smash'?'down':'side',up:B.up,big,soft:!big,kb:B.kb});const dead=e.gone||e.st==='hless';hitstop=Math.max(hitstop,big?.075:dead?.06:.045);shake=Math.max(shake,big?.55:.28);cam.kx+=dx*.05;cam.kz+=dz*.05;
   P.sv[0]*=.7;P.sv[2]*=.7}
  // bodies in the way are cut again
  for(const g of rags){if(P.hit.has(g)||g.held||g.hero||g.age<.25)continue;const y=g.y,h=near2(L,g.x,g.z,.55,Math.max(y+.5,.5));if(!h||Math.min(L[1],L[4])>y+.6)continue;P.hit.add(g);const J=Object.keys(WELD).filter(n=>!g.cut[n]);if(J.length&&g.on[4])cutRag(g,J[Math.random()*J.length|0]);for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,-(ux*2.6+rnd(1,-1)),rnd(3,1),uz*2.6+rnd(1,-1));spray(26,g.x,y,g.z,ux,uz,4);chunks(2,g.x,y,g.z,ux,uz,3);splash(g.x,g.z,ux,uz,5,1.4);SFX.gore();hitstop=Math.max(hitstop,.02)}
  for(const w of shots)if(!w.own&&near2([L[0],0,L[2],L[3],0,L[5]],w.x,w.z,.6,9)){if(w.k==='orb'){w.own=1;w.l=1.8;const t=w.src&&!w.src.gone?w.src:nearest(12),a=t?toYaw(w,t):P.yaw;w.vx=Math.sin(a)*17;w.vz=Math.cos(a)*17;SFX.clang();rage(6);hitstop=Math.max(hitstop,.05);msg('Отбито',.5)}else{w.l=0;burst(10,w.x,w.y,w.z,3,SPK,.035,.35,4);SFX.clang()}}})}
const evt=(o,t0,t)=>t0<t&&o.at>=t;
function updP(dt){const o=P;if(o.blast&&o.st!=='die'){o.blast=0;blast()}o.fl=Math.max(0,o.fl-dt*6);o.glow=Math.max(0,o.glow-dt*4);if(o.st==='die')return;
 o.inv-=dt;o.buf-=dt;o.crit-=dt;if(cmb===0)o.rhy=0;if(o.st==='move')o.mono=Math.max(0,o.mono-dt*1.2);if(o.wrath>0&&o.st!=='leap'){o.rg=Math.max(0,o.rg-dt*11);if(o.rg<=0){o.wrath=0;document.body.classList.remove('wrath')}if(Math.random()<dt*40){const a=rnd(TAU);parts.push({x:o.x+Math.sin(a)*.4,y:rnd(2.2,.2),z:o.z+Math.cos(a)*.4,vx:0,vz:0,vy:rnd(2.4,.8),c:TEAL2[Math.random()*2|0],s:.05,l:.5,g:-2})}}o.ccd=Math.max(0,o.ccd-dt);if(o.ch<o.mch&&(o.cr+=dt)>1.35){o.cr=0;o.ch++}for(let i=0;i<NB;i++)o.wet[i]=Math.max(0,o.wet[i]-dt*.012);o.so=Math.max(0,o.so-dt*.01);if((o.rlt-=dt)<0)o.rl=Math.max(0,o.rl-dt*14);if(o.cm>0&&(o.cm-=dt)<=0&&o.st==='move')o.combo=0;
 const F=()=>[Math.sin(o.yaw),Math.cos(o.yaw)],t0=o.at;let fr=Math.exp(-dt*7),want=null,ws=0;o.x+=(o.kx+o.mvx)*dt;o.z+=(o.kz+o.mvz)*dt;o.kx*=fr;o.kz*=fr;o.hy=0;o.lookY=null;
 o.foeT=(o.foeT||0)-dt;const lk=nearest(9);o.foe=lk&&dst(lk,o)<8.5||o.foeT>0;if(lk)o.lookY=toYaw(o,lk);const di=dirIn(),l=Math.min(1,Math.hypot(inp.x,inp.y));
 if(o.st==='dash'){o.at+=dt;o.el+=dt;const T_=.23,f=[Math.sin(o.dy),Math.cos(o.dy)],v=o.el<T_?o.dl/T_*(1.4-.8*o.el/T_):2*Math.max(0,1-(o.el-T_)*7);o.x+=f[0]*v*dt;o.z+=f[1]*v*dt;if((o.gt-=dt)<=0&&o.el<.26){o.gt=.05;ghosts.push({ty:'h',M:o.M.slice(),hid:o.hid.slice(),dis:.45});if(o.fire)burn.push({x:o.x,z:o.z,t:0,n:0})}burst(2,o.x,.08,o.z,1.2,DST,.05,.4,2);
  // shoulder first: light foes fly
  if(o.el<.25)for(const e of foes())if(!o.hit.has(e)&&dst(e,o)<TY[e.ty].rad+.75){o.hit.add(e);const x=e.x-o.x,z=e.z-o.z,q=Math.hypot(x,z)||1,a=x/q*.35+f[0]*.65,b=z/q*.35+f[1]*.65;if(!TY[e.ty].big&&!(e.ty==='g'&&!e.noSh)){e.kx=a*8.5;e.kz=b*8.5;e.st='hurt';e.act=null;e.still=null;e.ht=.55;e.pz-=1;jolt(e,a,b,3,rnd(1,-1));SFX.thud(1);hitstop=.03;shake=Math.max(shake,.3);burst(6,e.x,1.2,e.z,3,DST,.06,.4,3);if(e.pz<=0)stun(e,1.6)}else{e.pz-=1;jolt(e,a,b,1.4)}}
  if(o.buf>0&&o.el>.17){startAtk('thrust');return}if(o.el>.34||(o.el>.27&&di!=null))free(o)}
 else if(o.st==='atk'){const n=o.bw_,B=BLOW[n],sp=o.as*(1+.03*o.rhy)*(o.wrath>0?1.18:1);{const e=o.tg&&!o.tg.gone?o.tg:null,d=e?dst(e,o)-TY[e.ty].rad*.8:0,w=n==='thrust'?1.7:1.4;if(o.far&&e&&o.at<B.win[0]&&d>w+.2&&o.flyT<.42){o.flyT+=dt;const a=toYaw(o,e),v=Math.min((d-w)/Math.max(dt,.001),25+o.rhy*1.5);o.yaw=a;o.x+=Math.sin(a)*v*dt;o.z+=Math.cos(a)*v*dt;o.at=Math.min(o.at+dt*sp*.7,B.win[0]-.012);if((o.gt=(o.gt||0)-dt)<=0){o.gt=.05;ghosts.push({ty:'h',M:o.M.slice(),hid:o.hid.slice(),dis:.62});burst(4,o.x,.1,o.z,2,DST,.05,.4,2)}}else{o.far=0;o.at+=dt*sp}}const k=1-Math.exp(-dt*16);
  if(B.rot&&(n==='spin'||o.at>=B.rot[0])){const u=cl((o.at-B.rot[0])/(B.rot[1]-B.rot[0]),0,1);if(!o.spn){o.spn=1;o.y0=o.yaw}o.yaw=o.y0+B.rot[2]*TAU*(n==='spin'&&o.chg>=1?2:1)*(u*u*(3-2*u)*.6+u*.4);if(n==='spin')if(o.at<.5){const a=di??o.y0,v=2+3.4*o.chg;o.x+=Math.sin(a)*v*dt;o.z+=Math.cos(a)*v*dt}}
  else if(o.at<B.win[0]){if(o.tg&&!o.tg.gone)o.tyw=toYaw(o,o.tg);else if(di!=null)o.tyw=di;o.yaw+=angd(o.yaw,o.tyw)*k}
  if(n!=='spin'&&o.at>B.lun[0]&&o.at<B.lun[1]){const e=o.tg&&!o.tg.gone?o.tg:null,d=e?dst(e,o)-TY[e.ty].rad*.8:2.6,w=n==='smash'?1.55:n==='thrust'?1.7:1.35,v=cl((d-w)*(e?13:6),0,n==='thrust'?17:11),f=F();o.x+=f[0]*v*dt;o.z+=f[1]*v*dt}
  if(evt(o,t0,B.sw)){if(o.rhy>1&&!B.big)SFX.effort();o.foeT=2.6;SFX.swing(B.big);o.im[7]-=.5}o.cut=o.at>=B.win[0]&&o.at<=B.win[1]+.03;
  // the blow he aimed is never lost to a hair's breadth
  if(n!=='spin'&&evt(o,t0,mix(B.win[0],B.win[1],.7))&&o.tg&&alive(o.tg)&&!o.hit.has(o.tg)&&dst(o.tg,o)<TY[o.tg.ty].rad+2.3){const e=o.tg,l=dst(e,o)||1,big=o.wrath>0;o.hit.add(e);hurtE(e,B.dmg*o.dm*(.95+.12*o.rhy),{dx:(e.x-o.x)/l,dz:(e.z-o.z)/l,kind:n==='smash'?'down':'side',up:B.up,big,soft:!big,kb:B.kb});if(o.st!=='atk')return}
  if(B.q&&evt(o,t0,B.q)){const f=F(),X=o.x+f[0]*2,Z=o.z+f[1]*2;SFX.slam();quake(X,Z,2.6);shake=Math.max(shake,.75);cam.ky-=.10;punch=.5;for(const e of foes())if(!o.hit.has(e)&&Math.hypot(e.x-X,e.z-Z)<1.7+TY[e.ty].rad){o.hit.add(e);const x=e.x-o.x,z=e.z-o.z,q=Math.hypot(x,z)||1;if(o.wrath>0||!closed(e))hurtE(e,B.dmg*.5*o.dm,{dx:x/q,dz:z/q,kind:'down',big:o.wrath>0,soft:o.wrath<=0,kb:5})}
   for(let i=0;i<o.wv;i++){const a=o.yaw+(i-(o.wv-1)/2)*.35;shots.push({k:'wave',own:1,x:o.x+f[0],y:1,z:o.z+f[1],vx:Math.sin(a)*13,vz:Math.cos(a)*13,l:.8,hit:new Set})}}
  if((o.at>=B.can||o.at>.16&&o.at<B.win[0]&&closed_(o.tg))&&o.held&&o.buf<=0&&n!=='spin'){act(o,'hold','hold');o.chg=0;o.rdy=0;SFX.charge()}else if(o.at>=B.can&&o.buf>0)startAtk();else if(o.at>=B.end||(o.at>=B.can+.04&&di!=null)){free(o);o.cm=.75}}
 else if(o.st==='hold'){o.at+=dt;o.chg=Math.min(1,o.chg+dt/.50*o.chr);if(di!=null){want=di;ws=2.2}const e=aim(6);const a=e?toYaw(o,e):di;if(a!=null)o.yaw+=angd(o.yaw,a)*Math.min(1,dt*7);if(o.chg>=1&&!o.rdy){o.rdy=1;SFX.ready();const b=bladeLine(o);glint(b[3],b[4],b[5],1);punch=.2}if(Math.random()<dt*50*o.chg){const b=bladeLine(o),t=rnd();parts.push({x:mix(b[0],b[3],t),y:mix(b[1],b[4],t),z:mix(b[2],b[5],t),vx:0,vz:0,vy:rnd(1.4,.3),c:TEAL2[Math.random()*3|0],s:.045,l:.4,g:-1})}if(!o.held)spin()}
 else if(o.st==='exec')execute(o,t0,dt);
 else if(o.st==='mag'){o.at+=dt;if(evt(o,t0,.17))erupt();if(o.at>.52||o.at>.30&&(o.buf>0||di!=null)){if(o.buf>0)startAtk();else free(o)}}
 else if(o.st==='cast'||o.st==='yank'){o.at+=dt;updChain(dt);if(o.st==='yank'&&(o.at>.46||o.at>.22&&(o.buf>0||di!=null))){dropChain();if(o.buf>0)startAtk();else free(o)}}
 else if(o.st==='leap'){o.at+=dt;const A=.42,s=.18;if(o.at>=s&&o.at<s+A){const k=(o.at-s)/A,f=F();o.hy=Math.sin(Math.min(1,k*1.02)*Math.PI)*2.4;o.x+=f[0]*o.ld/A*dt;o.z+=f[1]*o.ld/A*dt;if((o.gt=(o.gt||0)-dt)<=0){o.gt=.05;ghosts.push({ty:'h',M:o.M.slice(),hid:o.hid.slice(),dis:.45})}}o.cut=0;if(o.at>.5&&o.at<.68)sweep(o,()=>{});
  if(evt(o,t0,.62)){const f=F(),X=o.x+f[0]*1.6,Z=o.z+f[1]*1.6;SFX.slam();SFX.gore();shake=1.2;hitstop=.10;cam.ky-=.25;punch=1;quake(X,Z,4.8,2);for(const e of foes()){const d=Math.hypot(e.x-X,e.z-Z);if(d<4.6+TY[e.ty].rad*.6){const x=(e.x-X)/(d||1),z=(e.z-Z)/(d||1);hurtE(e,(4.6-d*.35)*o.dm,{dx:x,dz:z,kind:'down',big:1,kb:9-d,pierce:1});if(alive(e)&&!e.gone)stun(e,1.7)}}}
  if(o.at>1.2||(o.at>.95&&(o.buf>0||di!=null)))free(o)}
 else if(o.st==='hurt'){o.at+=dt;if(o.at>.32||o.at>.2&&o.buf>0)free(o)}
 else{if(o.buf>0){startAtk();return}
  // the fight is over: he throws the blood off the blade
  if(o.st==='flick'){o.at+=dt;if(evt(o,t0,.44)){SFX.swing(0);const b=bladeLine(o),f=F();for(let i=0;i<8;i++){const t=.3+i*.09;spray(8,mix(b[0],b[3],t),mix(b[1],b[4],t),mix(b[2],b[5],t),-f[1]*.8+f[0]*.4,f[0]*.8+f[1]*.4,5.5,.5,.6)}streak(o.x-f[1]*1.2,o.z+f[0]*1.2,-f[1]*.9+f[0]*.3,f[0]*.9+f[1]*.3,2.6);o.wet[18]*=.15}if(l>.15||o.at>1.1||o.foe)free(o);else{ws=0}}
  else if(!o.foe&&o.wet[18]>.35&&l<.1&&o.qt>.5){act(o,'flick','flick')}o.qt=l<.1?(o.qt||0)+dt:0;
  if(o.st!=='flick'&&l>.15){const wy=cam.yaw-Math.atan2(inp.x,inp.y),nr=nearest(3.6),lock=nr||nearest(6.5),ang=nr?Math.abs(angd(toYaw(o,nr),wy)):9;ws=4.3*(.45+.55*l);if(l>.72&&(!nr||ang>1.5)){ws=7.2;o.yaw+=angd(o.yaw,wy)*Math.min(1,dt*10)}else if(lock)o.yaw+=angd(o.yaw,toYaw(o,lock))*Math.min(1,dt*10);else o.yaw+=angd(o.yaw,wy)*Math.min(1,dt*10);want=wy;if(!cam.free&&!lock)cam.yaw+=angd(cam.yaw,wy)*dt*(Math.abs(angd(cam.yaw,wy))<2.4?1.1:0)}
  else if(lk&&dst(lk,o)<7)o.yaw+=angd(o.yaw,toYaw(o,lk))*Math.min(1,dt*7)}
 {const r=1-Math.exp(-dt*(want!=null?9:12)),x=want!=null?Math.sin(want)*ws:0,z=want!=null?Math.cos(want)*ws:0;o.mvx+=(x-o.mvx)*r;o.mvz+=(z-o.mvz)*r}
 if(o.st!=='atk')o.cut=0;collide(o,.45,o.far&&o.st==='atk')}
/* finishing blows */
function execute(o,t0,dt){const f=FIN[o.fin],e=o.tg;o.at+=dt*f.sp;const ok=e&&!e.gone,B=e&&TY[e.ty].big;if(ok&&o.at<f.t){const d=dst(e,o),w=(f.rel?1.45:1.40)+TY[e.ty].rad*.7,a=toYaw(o,e);if(!f.rot)o.yaw=a;const m=(d-w)*Math.min(1,dt*(o.cine?12:22));o.x+=Math.sin(a)*m;o.z+=Math.cos(a)*m;e.yaw+=angd(e.yaw,toYaw(e,o))*Math.min(1,dt*(o.cine?8:20))}
 if(f.rot){const u=cl((o.at-f.rot[0])/(f.rot[1]-f.rot[0]),0,1);o.yaw=o.y0+f.rot[2]*TAU*(u*u*(3-2*u)*.6+u*.4)}
 const a0=f.rot?o.y0:o.yaw,s=[Math.sin(a0),Math.cos(a0)];if(evt(o,t0,f.t-.07))SFX.swing(1);if(o.at>f.t-.14&&o.at<f.t+.14&&!f.rel)sweep(o,()=>{});
 if(!o.did&&o.at>=f.t){o.did=1;hitstop=o.cine?.13:.055;shake=Math.max(shake,o.cine?.7:.45);punch=o.cine?1:.6;if(ok){e.lock=0;const full=!B||e.hp<=10*o.dm,side=f.how==='neck'||f.rot,dx=side?s[1]*.6*(f.rot?-1:1)+s[0]*.6:s[0],dz=side?-s[0]*.6*(f.rot?-1:1)+s[1]*.6:s[1];
   if(f.ctr){const A=(o.ans||[e]).filter(q=>!q.gone);for(const q of A){const x=q.x-o.x,z=q.z-o.z,l=Math.hypot(x,z)||1;hurtE(q,(o.perf?9:1.4)*o.dm,{soft:!o.perf,dx:x/l*.6+(q===e?dx:-z/l)*.4,dz:z/l*.6+(q===e?dz:x/l)*.4,y:1.3,kind:'side',how:TY[q.ty].big?undefined:f.how,up:f.up,big:1,kb:o.perf?6:3,pierce:1});if(!q.gone&&q.st!=='hless'){stun(q,TY[q.ty].big?1.8:2.8)}else if(o.perf)feed(q.x,1.3,q.z,5*P.heal,6)}}
   else if(f.rel&&!B){const g=slay(e,'none',s[0],s[1],1.5);died(e,'none',s[0],s[1],1.25,{exec:1});g.held=1;g.drip=0;o.meat=g;const b=BD.h.blade[1];g.pin=[[4,()=>bpt(o.M,18,0,b*.62,0)],[3,()=>{const a=bpt(o.M,18,0,b*.62,0);return[a[0],a[1]-.30*g.sc,a[2]]}]];SFX.pierce()}
   else if(full){e.hp=0;const how=B?(Math.random()<.5?'neck':'all'):f.how;e.st='stun';slay(e,how,dx,dz,o.cine?3.4:4.6,f);died(e,how,dx,dz,how==='neck'?1.6:1.2,{exec:1,big:B||f.up})}
   else{hurtE(e,10*o.dm/1.5,{dx,dz,kind:'side',big:1,kb:2,pierce:1});feed(e.x,1.5,e.z,12*P.heal*P.exh,10);if(!e.gone){e.st='hurt';e.act=null;e.still=null;e.ht=.8}}}
  if(o.bld&&!f.rel){o.bld=0;bloom(e?e.x:o.x,e?e.z:o.z)}
  if(f.area)for(const q of foes())if(q!==e&&dst(q,o)<f.area+TY[q.ty].rad){const x=q.x-o.x,z=q.z-o.z,l=Math.hypot(x,z)||1;hurtE(q,.9*o.dm,{dx:x/l*.6-z/l*.6,dz:z/l*.6+x/l*.6,kind:'side',kb:4,pierce:1})}if(o.cine)msg('Казнь',.6)}
 // the body on the blade pours out over him
 const g=o.meat;if(g&&g.held){spray((o.cine?260:160)*dt,g.x,g.y,g.z,0,1,1.6,3.1,-.6);soakH(dt*.5,[3,2,1,0,9,11,7,8,6,4,5,18]);if(o.cine&&Math.random()<dt*8)lensHit(1);if(o.at>=f.rel){g.held=0;g.pin=null;if(o.bld){o.bld=0;bloom(o.x,o.z)}const q=foes().filter(q=>dst(q,o)<10).sort((a,b)=>Math.abs(angd(o.yaw,toYaw(o,a)))+dst(a,o)*.12-Math.abs(angd(o.yaw,toYaw(o,b)))-dst(b,o)*.12)[0],a=q?toYaw(o,q):o.yaw;for(let i=0;i<RN;i++)if(g.on[i]){g.q.set([g.p[i*3],g.p[i*3+1],g.p[i*3+2]],i*3);ragPush(g,i,-Math.sin(a)*13+rnd(1,-1),(o.cine?.4:1.4)+rnd(1,-1),Math.cos(a)*13+rnd(1,-1))}g.thr=.9;g.age=0;g.drip=2;if(Math.random()<.5)cutRag(g,'waist');o.meat=null;SFX.gore();SFX.swing(1);shake=Math.max(shake,.4)}}
 if(o.at>f.t+.12)cam.zt=1;if(o.at>=f.end||(o.at>=f.can&&(o.buf>0||o.held&&!o.cine||dirIn()!=null))){cam.zt=1;o.cine=0;o.inv=.30;o.combo=(o.combo+1)%5;if(o.buf>0)startAtk();else{free(o);o.cm=1.1}}}
/* thrown bodies knock others down */
function thrown(){for(const g of rags)if(g.thr>0){for(const e of foes())if(Math.hypot(e.x-g.x,e.z-g.z)<TY[e.ty].rad+.75&&!g.hits.has(e)){g.hits.add(e);const u=[Math.sin(P.yaw),Math.cos(P.yaw)];hurtE(e,1.2*P.dm,{dx:u[0],dz:u[1],kind:'side',big:1,kb:7,pierce:1});if(!e.gone&&!TY[e.ty].big)stun(e,1.5);SFX.thud(1);shake=Math.max(shake,.4)}}}
/* ---------- the chain of blood ---------- */
const handL=()=>{const h=bpos(P.M,10);return[-h[0],h[1],h[2]]};
function updChain(dt){const c=P.chn;if(!c){if(P.st==='cast')free(P);return}c.t+=dt;const h=handL();
 if(c.ph===0){if(P.at<.12){c.x=h[0];c.y=h[1];c.z=h[2];return}if(!c.on){c.on=1;SFX.chain()}if(c.e&&!c.e.gone){const a=toYaw(c,c.e);c.a+=cl(angd(c.a,a),-dt*5,dt*5)}const v=30*dt;c.x+=Math.sin(c.a)*v;c.z+=Math.cos(c.a)*v;c.y+=(1.25-c.y)*dt*6;c.l+=v;
  const e=foes().find(q=>!c.got.includes(q)&&dst(q,c)<TY[q.ty].rad+.6);if(e){flow('chain');hookE(e,c)}else if(c.l>10.5||cols.some(k=>Math.hypot(k[0]-c.x,k[1]-c.z)<k[2])||Math.hypot(c.x,c.z)>25.4){c.ph=2;if(c.l<10.5){burst(8,c.x,c.y,c.z,3,SPK,.04,.3,4);SFX.clang()}act(P,'yank','yank')}}
 else if(c.ph===1){const e=c.got[0];if(e&&!e.gone){c.x=e.x;c.y=1.2*(e.sc>1.3?1.3:1);c.z=e.z}else{const k=1-Math.exp(-dt*14);c.x+=(h[0]-c.x)*k;c.z+=(h[2]-c.z)*k}
  if(P.zip){const z=P.zip,d=dst(z,P);if(z.gone||d<1.7+TY[z.ty].rad||c.t>.6){P.zip=null;P.inv=Math.max(P.inv,.1);dropChain();P.buf=Math.max(P.buf,.01);P.st='move';P.act=null;startAtk('thrust')}else{const v=20*dt;P.x+=(z.x-P.x)/d*v;P.z+=(z.z-P.z)/d*v;P.inv=.15}}}
 else{const k=1-Math.exp(-dt*16);c.x+=(h[0]-c.x)*k;c.y+=(h[1]-c.y)*k;c.z+=(h[2]-c.z)*k}}
function hookE(e,c){c.got.push(e);const a=toYaw(P,e),ux=Math.sin(a),uz=Math.cos(a);SFX.pierce();spray(26,e.x,1.3,e.z,ux,uz,4);rage(4);combo();hitstop=.05;shake=Math.max(shake,.3);if(e.ward){e.ward=0;SFX.pop()}
 c.ph=1;c.t=0;if(TY[e.ty].big){act(P,'yank','yank');P.zip=e;e.pz-=1;jolt(e,ux,uz,1.5);return}
 act(P,'yank','yank');SFX.chain();if(e.ty==='g'&&!e.noSh){tearShield(e,-ux,-uz);hurtE(e,.3,{dx:-ux,dz:-uz,quiet:1});if(!e.gone){stun(e,1.5);e.kx=-ux*5;e.kz=-uz*5}return}
 pull(e);let n=P.cn;for(const q of foes().filter(q=>q!==e&&!TY[q.ty].big&&dst(q,e)<4).slice(0,n)){c.got.push(q);pull(q)}}
function pull(e){hurtE(e,.35*P.dm,{dx:P.x-e.x>0?.7:-.7,dz:P.z-e.z>0?.7:-.7,quiet:1});if(e.gone||e.st==='hless')return;e.st='pull';e.act=null;e.still=STUN;e.stillN=3;e.pt=0;e.px0=e.x;e.pz0=e.z;e.dis=0}
/* ---------- arrows, orbs, waves ---------- */
function shoot(e,k='arrow',da=0){const a=toYaw(e,P)+da,sp=k==='orb'?6.2:17;shots.push({k,x:e.x+Math.sin(a)*.8,y:k==='orb'?1.9:1.45,z:e.z+Math.cos(a)*.8,vx:Math.sin(a)*sp,vz:Math.cos(a)*sp,l:k==='orb'?4.4:1.5,src:e});k==='orb'?SFX.orb():SFX.bow()}
function updShots(dt){for(const w of shots){w.l-=dt;if(w.k==='orb'){const t=w.own?w.src&&!w.src.gone?w.src:nearest(9):P;if(t){const a=Math.atan2(w.vx,w.vz),b=toYaw(w,t),n=a+cl(angd(a,b),-dt*(w.own?6:1.5),dt*(w.own?6:1.5)),s=w.own?14:6.2;w.vx=Math.sin(n)*s;w.vz=Math.cos(n)*s}w.y+=(1.3-w.y)*dt*2;if(Math.random()<dt*50)parts.push({x:w.x,y:w.y,z:w.z,vx:rnd(.5,-.5),vz:rnd(.5,-.5),vy:rnd(.5,-.3),c:w.own?SPK[1]:ORB[Math.random()*2|0],s:.05,l:.4,g:0})}
  w.x+=w.vx*dt;w.z+=w.vz*dt;let end=0;const v=Math.hypot(w.vx,w.vz)||1;
  if(w.own){for(const e of foes())if(!(w.hit&&w.hit.has(e))&&dst(e,w)<(w.k==='wave'?1.25:.7)+TY[e.ty].rad){if(w.hit)w.hit.add(e);else end=1;hurtE(e,(w.k==='wave'?1.5:3)*P.dm,{dx:w.vx/v,dz:w.vz/v,kind:'side',big:w.k==='orb',kb:4,pierce:1})}if(w.k==='wave')spray(120*dt,w.x,.3,w.z,w.vx/v,w.vz/v,2,1.4,1)}
  else if(P.st!=='die'&&Math.hypot(w.x-P.x,w.z-P.z)<.58&&(P.hy||0)<.8){const r=strike({x:w.x-w.vx*.1,z:w.z-w.vz*.1},w.k==='orb'?13+wave*.4:7+wave*.25,{stag:w.k==='orb'});if(r===0)end=1}
  else if(!w.own&&w.k==='arrow'){for(const g of rags)if(g.held&&Math.hypot(g.x-w.x,g.z-w.z)<.6){end=1;spray(10,w.x,w.y,w.z,w.vx/v,w.vz/v,3)}}
  if(Math.hypot(w.x,w.z)>27||cols.some(c=>Math.hypot(c[0]-w.x,c[1]-w.z)<c[2]*.75))end=1;
  if(end){w.l=0;burst(w.k==='orb'?22:6,w.x,w.y,w.z,w.k==='orb'?4:2,w.k==='orb'&&!w.own?ORB:SPK,.04,.4,3);if(w.k==='orb')SFX.pop()}}shots=shots.filter(w=>w.l>0)}
