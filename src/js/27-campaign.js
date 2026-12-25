/* ---------- the long road: thirty waves ----------
   A master waits at every tenth, gifts come at every fifth, two of them for a master.
   After the tenth wave the best of each kind step forward in black and gold: they know one trick more. */
const GOAL=30,BOSS_=[['lord','druid','w'],['giant','inq','pair']];
const bossOf=()=>wave%10?null:tm&&!BD.druid?'w':BOSS_[tm?0:1][(wave/10-1)%3];
/* what is done a little later */
let LATER=[];const later=(t,f)=>LATER.push({t,f});
function lampsDraw(tube){for(const l of LAMPS){tube(t=>[-l.x,t*1.25,l.z],3,t=>.045+.05*(t<.1?1:0),1,1);tube(t=>[-l.x,1.16+t*.22,l.z],4,t=>.05+.17*Math.sin(t*1.5),2,1)}}
/* ---------- those who fight from behind other men's backs ---------- */
/* they wear no mail and die of one blow, so they do what a man without mail does: keep behind knights and shields, and jump away when a blade is raised beside them */
const slip_=(e,d,ty)=>{if(d>3.7||time<(e.hop_||0)||P.st!=='atk'&&P.st!=='dash'&&P.st!=='spin')return 0;e.hop_=time+4.2;const a=ty+Math.PI+e.side*.55,s=Math.sin(a),c=Math.cos(a);if(rim(e.x+s*3,e.z+c*3)<.8)return 0;e.kx=s*17;e.kz=c*17;e.cd=Math.max(e.cd,.3);burst(8,e.x,.1,e.z,2,DST,.06,.4,4);SFX.swing(0);return[0,ty,ty]};
const hideBack=(e,d,ty)=>{if(!(e.hdT>time)||!e.hd||e.hd.gone||!alive(e.hd)){e.hdT=time+2;let b=null,m=12;for(const v of E)if(v!==e&&alive(v)&&!v.boss&&!'axzemplu'.includes(v.ty)){const q=dst(v,e)-(TY[v.ty].big?6:'gv'.includes(v.ty)&&!v.noSh?4:0);if(q<m&&dst(v,P)<d+2){m=q;b=v}}e.hd=b}
 const b=e.hd;if(!b||d<3)return 0;const l=dst(b,P)||1,k=l<4?3.6:2.5,x=b.x+(b.x-P.x)/l*k,z=b.z+(b.z-P.z)/l*k,q=Math.hypot(x-e.x,z-e.z);if(rim(x,z)<1)return 0;return q>.6?[Math.min(e.spd*1.3,q*3),Math.atan2(x-e.x,z-e.z),ty]:[0,ty,ty]};
{const l0=WAYS.l,e0=WAYS.e;
 WAYS.l=(e,dt,d,ty,ok)=>{
  const h=slip_(e,d,ty);if(h)return h;const r=l0(e,dt,d,ty,ok);if(e.st!=='move'||r===0&&(ok&&d<2.9))return r;if(P.leash||e.hk&&e.hk.l>0)return r;return hideBack(e,d,ty)||r};
 WAYS.e=(e,dt,d,ty,ok)=>{const h=slip_(e,d,ty);if(h)return h;const r=e0(e,dt,d,ty,ok);return e.st!=='move'||d<5?r:hideBack(e,d,ty)||r};
 WAYS.z=(e,dt,d,ty,ok)=>slip_(e,d,ty)||(ok&&d>3&&d<13&&time-lastA>.5?0:hideBack(e,d,ty));
 {const p0=WAYS.p,u0=WAYS.u;WAYS.p=(e,dt,d,ty,ok)=>{if(e.cu)return 0;const h=slip_(e,d,ty);if(h)return h;const r=p0(e,dt,d,ty,ok);return e.st!=='move'||d<5?r:hideBack(e,d,ty)||r};WAYS.u=(e,dt,d,ty,ok)=>slip_(e,d,ty)||u0(e,dt,d,ty,ok)}}
/* ---------- the best of each kind ---------- */
const ELITE='kdogvbcaxjf';
function rank_(e,ty,boss){if(DU||story)return;if(ty==='l')e.cd=.1;if(boss)e.pm=Math.round(e.pm*(ty==='giant'||ty==='druid'?1.15:1.35));if(boss||ty.length>1||wave<11||!ELITE.includes(ty))return;const big=TY[ty].big,n=E.filter(v=>v.el&&!v.gone).length;if(big&&wave<13||n>=2+(wave-10)/4)return;if(wave===11&&!CAMP.el||Math.random()<Math.min(.62,.10+.036*(wave-10))){CAMP.el=1;e.el=1;e.sc*=1.06;if(big)e.pm+=3}}
const CAMP={el:0},ELVISH=['lord','druid','w','queen'];
/* a blow at one of the great, before it is counted. Says 1 when it did nothing else */
function bossHit(e,ux,uz,o){if(e.st==='kneel'||e.st==='sky')return 0;
 /* the order is cut short: the men do not know what to do */if(e.an==='lo1'&&e.st==='atk'&&!e.dn){SFX.clang();SFX.sever();e.act=null;e.st='stag';e.still=STN[e.ty]||STUN;e.stillN=3;e.ht=2.2;e.pt=Math.min(e.pm-1,e.pt+1);shake=Math.max(shake,.6);spray(60,e.x,1.6,e.z,ux,uz,5,.8,.6);for(const v of foes())if(!TY[v.ty].big){v.mad=0;const d=dst(v,e)||1;stagger(v,rnd(2.4,1.7),(v.x-e.x)/d,(v.z-e.z)/d,1.5)}return 1}
 /* the king of the elves is not where the steel falls, and he answers. The rope, the wheel, a blow out of a dash and his own misses give him away */
 if(e.ty==='w'&&e.boss&&e.st==='move'&&!o.hard&&P.wrath<=0&&(o.n??1)<3&&o.src!=='thrust'&&o.src!=='spin'&&time>(e.evT||0)){e.evT=time+2.8-.4*deep(e);const s=e.side||1;ghosts.push({by:{x:e.x,z:e.z,ty:e.ty},ty:e.ty,M:e.M.slice(),hid:e.hid.slice(),dis:.35});e.kx=ux*12-uz*s*10;e.kz=uz*12+ux*s*10;e.cnt=time+.42;e.cd=.5;SFX.swing(0);return 1}
 return 0}
const twin2=e=>{/* the royal knight does not stop after one attack */if(!e.el||!TY[e.ty].big||e.x2||P.st==='die')return 0;const d=dst(e,P);if(d>5)return 0;e.x2=1;const n={k:'k1',d:'d2',o:'o1'}[e.ty];if(!n)return 0;const w=AT[n].w*pace()*.86;lastT=Math.max(lastT,time+w);grp=9;begin(e,n,w);return 1};
/* ---------- the six masters ---------- */
TR.lorder=track('lord',TR.bless.src,0);AT.lo1={tr:'lorder',hit:.98,end:1.35,w:1.6,rng:40,x:1};
Object.assign(AT,{gg4:{...AT.gg2,reach:6.6,rng:8,w:1.3,nx:undefined},dr4:{tr:'dcall',hit:.98,end:1.4,w:.95,rng:20,x:1},w5b:{...AT.w5,w:.80,nx:'w5c'},w5c:{...AT.w5,w:.62,rng:12,nx:'w5d'},w5d:{...AT.w5,w:.62,rng:12,end:1.0,open:1}});
let LAMPS=[];
/* three fires hold the ward of the inquisitor; any edge puts them out */
function lampsUp(){LAMPS=[];const a0=rnd(TAU);for(let i=0;i<3;i++){let q=null;for(let k=0;k<14&&!q;k++){const a=a0+i/3*TAU+k*.17,r=rnd(11,7),x=Math.sin(a)*r,z=Math.cos(a)*r;if(rim(x,z)>2.4&&!cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+1.2)&&!(W3.ob||[]).some(b=>seg2(x,z,b)<b[4]+1))q={x,z,lit:1,t:0}}if(q)LAMPS.push(q)}}
const lampFires=()=>LAMPS.filter(l=>l.lit).map(l=>[l.x,1.28,l.z,.62+.06*Math.sin(time*9+l.x)]);
function lampHit(a,R,arc){for(const l of LAMPS){if(!l.lit)continue;const x=l.x-P.x,z=l.z-P.z,d=Math.hypot(x,z)-.45;if(d<R&&(a===null||d<.6||Math.abs(angd(a,Math.atan2(x,z)))<arc)){l.lit=0;l.t=0;SFX.sizzle();SFX.clang();burst(40,l.x,1.3,l.z,4,GOLDC,.08,.7,3);burst(16,l.x,1.3,l.z,2,DST,.14,.9,-1);shake=Math.max(shake,.4);const e=E.find(v=>v.ty==='inq'&&!v.gone);
   if(e&&!LAMPS.some(q=>q.lit)){e.ward=0;SFX.beast();rings.push({x:e.x,y:1.2,z:e.z,t:0,big:1});if(e.st!=='kneel'){if(e.tgl){e.tgl.dead=1;e.tgl=null}brand=null;e.pt=Math.min(e.pm,e.pt+2);e.act=null;if(e.pt>=e.pm)kneel(e);else{e.st='stag';e.still=STN[e.ty]||STUN;e.stillN=3;e.ht=5}}}}}}
function special4(e){const n=e.an;if(n==='lo1'){/* the order: for a while they fight like men possessed */SFX.horn();SFX.roar();rings.push({x:e.x,y:1.6,z:e.z,t:0,big:1});for(const v of foes())if(!TY[v.ty].big)v.mad=7;return 1}
 if(n==='dr4'){/* a hedge of thorns closes round him; one way is left open */SFX.beast();const w=rnd(TAU);for(let i=1;i<8;i++){const a=w+i/8*TAU,o={x:P.x+Math.sin(a)*3.3,z:P.z+Math.cos(a)*3.3};sink(o.x,o.z,1.35,1.05,i%3?'thorn':'root',e,.05*i)}sink(P.x,P.z,1.9,1.75,'thorn',e,.2);return 1}return 0}
{const g0=WAYS.giant,i0=WAYS.inq,q0=WAYS.queen,k0=WAYS.king,l0=WAYS.lord,d0=WAYS.druid,w0=WAYS.w;
 /* in the second breath his chain is torn loose: it reaches much farther */
 WAYS.giant=(e,dt,d,ty,ok)=>{if(ok&&e.cd<=0&&deep(e)>0&&d>4.6&&d<7.4&&e.la!=='gg4'&&Math.random()<.55){go_(e,'gg4');return[0,ty,ty]}return g0(e,dt,d,ty,ok)};
 WAYS.inq=(e,dt,d,ty,ok)=>{if(!e.lm){e.lm=1;lampsUp()}if(LAMPS.length&&!LAMPS.some(l=>l.lit)){e.wdT=Math.max(e.wdT||0,time+.2);if((e.rl_=(e.rl_||0)+dt)>13-2*deep(e)&&e.st==='move'){e.rl_=0;for(const l of LAMPS){l.lit=1;burst(20,l.x,1.3,l.z,2,GOLDC,.07,.7,-1)}SFX.ward();e.wdT=0}}else e.rl_=0;return i0(e,dt,d,ty,ok)};
 WAYS.queen=(e,dt,d,ty,ok)=>{const k=E.find(v=>v.ty==='king'&&!v.gone);if(k&&!k.halo&&time>(e.shT||time*0+(e.shT=time+3))){e.shT=time+8.5;k.halo=e;SFX.ward();burst(26,k.x,1.4,k.z,1.8,PALE,.07,.7,-1);rings.push({x:k.x,y:1.2,z:k.z,t:.2})}return q0(e,dt,d,ty,ok)};
 WAYS.king=(e,dt,d,ty,ok)=>{if(deep(e)>0&&!e.gd){e.gd=1;SFX.horn();queue.push('v','v','g','g')}if(ok&&e.rage&&d>4.5&&d<12&&e.la!=='kg4'&&Math.random()<.6){go_(e,'kg4');return[0,ty,ty]}return k0(e,dt,d,ty,ok)};
 WAYS.lord=(e,dt,d,ty,ok)=>{if(e.ordT===undefined)e.ordT=time+3;if(ok&&time>e.ordT&&d>3&&foes().length>3){e.ordT=time+13-2*deep(e);go_(e,'lo1');return[0,ty,ty]}return l0(e,dt,d,ty,ok)};
 WAYS.druid=(e,dt,d,ty,ok)=>{if(deep(e)>(e.wv||0)){e.wv=deep(e);SFX.beast();queue.push(...(BD.n?'nnn':'bbj'))}if(ok&&deep(e)>0&&d<16&&time>(e.hgT||0)){e.hgT=time+9;go_(e,'dr4');return[0,ty,ty]}return d0(e,dt,d,ty,ok)};
 WAYS.w=(e,dt,d,ty,ok)=>{if(e.boss){if(e.cnt&&time>e.cnt){e.cnt=0;if(d<8){go_(e,'w5');return[0,ty,ty]}}if(ok&&deep(e)>0&&d>3.4&&d<9&&e.la!=='w5d'&&Math.random()<.4){go_(e,'w5b');return[0,ty,ty]}}return w0(e,dt,d,ty,ok)}}
/* stone breaks loose where the giant met the wall */
const stonefall=e=>{if(deep(e)>0)for(let i=0;i<3+deep(e);i++){const a=rnd(TAU),r=rnd(7,4),o={x:e.x+Math.sin(a)*r,z:e.z+Math.cos(a)*r};if(rim(o.x,o.z)>1)sink(o.x,o.z,1.5,.95,'stone',e,.15+i*.16)}};
/* ---------- the army of the thirty waves ---------- */
SQUADS.push(['Стража и огонь','ovvzcc',12,'m'],['Охота короля','lkiiccc',12,'a'],['Чёрный строй','dvvvxx',13,'m'],['Белый строй','kgggaa',13,'e'],['Знамя мёртвых','uoiiiccc',15,'m'],['Танец смерти','ffffkss',15,'e'],['Суд и щиты','eeoccvv',16,'a'],['Последний двор','dkfffm',19,'a'],['Железо и пламя','odzzvv',20,'m'],['Все, кто остался','kdouie',23,'a']);
EVENT[13]=['Рогатая ночь','nnnnnnnnbb',1];EVENT[17]=['Гвардия','kkggggjjjj'];EVENT[19]=['Лес копий','jjjjjjjjjpp'];EVENT[23]=['Танец смерти','ffffffffkk'];EVENT[27]=['Железный двор','kkkgggggpp'];EVENT[29]=['Последняя ночь','ssssffffkkjjj',1];
const waveN=()=>$('wv').textContent='Волна '+wave+(wave<=GOAL?' из '+GOAL:'');
/* how much flesh there is. After the tenth wave it hardly grows: the men grow better instead */
const mass_=()=>wave<=10?9+wave*4:Math.min(110,49+(wave-10)*1.7);
/* ---------- the end of the road ---------- */
function victory(){P.won=1;mode='won';freeMouse();letGo();const T=tot|0;SFX.horn();my().roar();$('ttl').textContent='Победа';$('sub').innerHTML='Все '+GOAL+' волн пройдены<br>Убито '+kills+'<br>Лучшая серия '+cmbBest+'<br>Время '+(T/60|0)+':'+String(T%60).padStart(2,'0')+(hard?'<br>Сложный':'');$('go').textContent='Дальше без конца';$('menu').className='dead'}
function goOn(){mode='play';takeMouse();$('menu').className='off';placeName();nextWave=.2}
/* ---------- gifts ----------
   Few, but each turns the slaughter into something else. Taken twice, a gift opens fully.
   d: what it does, first and opened; h: the same on the hard way; f: the deed; w: whose; r 2: it takes something away */
let TORN=[],RIPE=[],DBL=[];
const cut_=(p,n)=>{p.mx=Math.max(1,p.mx-n);p.hp=Math.min(p.hp,p.mx)};
PERKS.push(
 {k:'l',n:'Кровавый пир',s:'Пир душ',d:['Голод приходит на пять убийств раньше, а еда лечит две жизни','Съел врага: восемь секунд удары быстрее на треть, а все рядом падают от ужаса'],h:['Голод приходит на пять убийств раньше, ешь вдвое быстрее'],f:[p=>{p.hgn-=5;hard?p.eatv*=2:p.eats=2},p=>p.fst=1]},
 {k:'l',n:'Второе сердце',s:'Вторая тень',d:['Ещё одна жизнь. И один раз смерть отступит, а толпу разорвёт','Сердце снова оживает после каждого босса, и ещё одна жизнь'],h:['Ещё одно место под жизнь, и сразу корка на один удар','И ещё одно место. После каждого босса корка возвращается'],f:[p=>{p.mx++;if(hard)p.arm=1;else{p.hp=Math.min(p.mx,p.hp+2);p.again=1}},p=>{p.mx++;if(!hard){p.hp=Math.min(p.mx,p.hp+2);p.again=1}else p.arm=1;p.agB=1}]},
 {k:'l',n:'Корка из крови',s:'Броня из теней',d:['Каждые двадцать убийств на боге нарастает корка. Она держит один удар','Корка растёт каждые двенадцать убийств, а лопаясь, рвёт всех вокруг'],f:[p=>{p.crust=1;p.crN=20},p=>{p.crN=12;p.cr2=1}]},
 {k:'t',n:'Армия мёртвых',s:'Слуги тени',d:['Съешь врага, и двое мёртвых встанут биться за тебя','Каждое восьмое убийство поднимает ещё одного. Их до пяти, и живут они вдвое дольше'],f:[p=>p.risen=1,p=>p.risen=2]},
 {k:'t',n:'Кровный долг',s:'Долг ужаса',r:2,max:1,d:['Гнев приходит в полтора раза чаще и длится дольше. Но в каждой волне больше стрелков'],f:[p=>{p.rgk=1.5;p.furyk*=1.3;p.debt=1}]},
 {k:'s',n:'Исполин',r:2,max:1,d:['Ты выше, оружие длиннее, рыцари ломаются вдвое быстрее. Но рывок всего один'],f:[p=>{p.sc*=1.16;p.rc*=1.16;p.hang+=2;p.mch=1;p.ch=1}]},
 {k:'s',n:'На грани',r:2,max:1,ok:p=>p.mx>3,d:['Две жизни и меньше: удары быстрее на треть и достают дальше. Но всего жизней на одну меньше'],f:[p=>{p.edge=1;cut_(p,1)}]},
 {k:'s',w:0,n:'Волна клинка',d:['Удар снизу вверх и удар сверху пускают кровавые волны','Кровавую волну пускает каждый удар'],f:[p=>p.wv=2,p=>p.wvA=1]},
 {k:'s',w:0,n:'Мясорубка',d:['Чем длиннее серия без раны, тем быстрее меч','С серии в двадцать меч ещё и длиннее на четверть, а предел скорости выше'],f:[p=>p.mill=1,p=>p.mill=2]},
 {k:'s',w:0,n:'Палач',d:['Рыцари и боссы ломаются в полтора раза быстрее, а казнь взрывает всех вокруг','Казнь заряжает круговой удар и на семь секунд ускоряет меч'],f:[p=>{p.hang+=1;p.mass=1},p=>p.exe=1]},
 {k:'s',w:0,n:'Мясной снаряд',d:['Щупальце тянет троих сразу, а брошенное тело взрывается','Из взрыва вырастает лес кровавых копий'],f:[p=>{p.bomb=1;p.net=1},p=>p.bomb=2]},
 {k:'t',w:0,n:'Кровавый смерч',d:['Круговой удар оставляет смерч. Он сам ищет врагов, затягивает и рвёт','Смерчей два, живут они дольше и под конец взрываются'],f:[p=>p.torn=1,p=>p.torn=2]},
 {k:'t',w:0,n:'Дурная кровь',d:['Каждый шестой убитый вздувается и взрывается, забирая соседей','Взрывается каждый третий, и взрывы идут цепью'],f:[p=>p.ripe=6,p=>p.ripe=3]},
 {k:'t',w:0,n:'Лес копий',d:['Удар сверху поднимает волну копий, рывок из-под удара пронзает троих','Кого убило копьё, тот поднимает новое под соседом'],f:[p=>{p.gey=1;p.rainy=1},p=>p.spC=3]},
 {k:'t',w:0,n:'Кровавая плеть',d:['Удар с полным оборотом хлещет кровью ещё двоих подальше','Хлещет каждый смертельный удар, а полный оборот достаёт четверых'],f:[p=>p.whip=1,p=>p.whip=2]},
 {k:'s',w:1,n:'Двойник',d:['Последний удар серии повторяет твой двойник за спиной','Двойник повторяет каждый второй удар'],f:[p=>p.dbl=1,p=>p.dbl=2]},
 {k:'s',w:1,n:'Лишняя рука',d:['Каждый второй смертельный удар выпускает чёрную руку. Она достаёт ещё одного','Рук три, и они бьют после каждого смертельного удара'],f:[p=>p.xh=1,p=>p.xh=2]},
 {k:'s',w:1,n:'Живые снаряды',d:['Отлетевшее тело убивает до двух врагов на пути','До пяти врагов, и летит оно дальше'],f:[p=>p.live=1,p=>p.live=2]},
 {k:'s',w:1,n:'Расколотый пол',d:['Последний удар серии шире и пускает вперёд убивающую трещину','Трещин три'],f:[p=>{p.crk=1;p.bigc=1},p=>p.crk=2]},
 {k:'t',w:1,n:'Жадные тени',d:['Каждая поднятая тень хватает двоих, и теней помещается двенадцать','Кто наступит на тень, того она утащит сама'],f:[p=>{p.twin=1;p.tcap=12},p=>p.trip=2]},
 {k:'t',w:1,n:'Голова в клочья',d:['Голова в пасти разлетается и убивает до пяти врагов рядом','Остальные каменеют от ужаса, а тени снова готовы'],f:[p=>p.shred=1,p=>p.shred=2]},
 {k:'t',w:1,n:'Две жертвы',d:['Верхние руки хватают сразу двоих. Пойманный принимает удар вместо бога','Брошенные тела взрываются'],f:[p=>{p.duo=1;p.cvr=1},p=>p.bomb=1]},
 {k:'t',w:1,n:'Ненасытная тьма',d:['Час ужаса длиннее на четверть, а тьма растёт от еды вдвое быстрее','Час ужаса приходит в полтора раза чаще, и тьма сразу огромная'],f:[p=>{p.grab5=1;p.furyk*=1.25},p=>{p.rgk=1.5;p.mawB=1}]},
 {k:'l',w:1,n:'Чужая сила',d:['Голова щитника даёт броню, стрелка поднимает копья, любая другая заряжает тени','Любая голова даёт всё сразу'],f:[p=>p.stl=1,p=>p.stl=2]});
for(const p of PERKS)p.max=p.max||2;
/* three gifts: what is already begun may be opened, the rest is new. Never more than one that takes its price */
function perkPick(){const L=i=>perkN[i]||0,all=PERKS.map((p,i)=>i).filter(i=>{const p=PERKS[i];return(p.w==null||p.w===who)&&L(i)<p.max&&(!p.ok||p.ok(P))}),out=[],draw=A=>{A=A.filter(i=>!out.includes(i)&&(PERKS[i].r!==2||!out.some(j=>PERKS[j].r===2)));if(!A.length)return;let s=0;const w=i=>(PERKS[i].r===2?.45:1)*(perkL.has(i)?.3:1);for(const i of A)s+=w(i);let r=Math.random()*s;for(const i of A)if((r-=w(i))<=0){out.push(i);return}out.push(A[A.length-1])};
 const own=all.filter(i=>L(i)>0),nw=all.filter(i=>!L(i));if(own.length)draw(own);if(own.length>1&&Math.random()<.5)draw(own);const K=[...'slt'].sort(()=>Math.random()-.5);for(const k of K)if(out.length<3&&!out.some(i=>PERKS[i].k===k))draw(nw.filter(i=>PERKS[i].k===k));while(out.length<3){const n=out.length;draw(all);if(out.length===n)break}perkL=new Set(out);return out}
function perkFace(i){const p=PERKS[i],n=perkN[i]||0;return{kind:p.r===2?'Проклятый дар':n?KIND[p.k]+', раскрыть':KIND[p.k],name:who&&p.s||p.n,text:hard&&p.h&&p.h[n]||p.d[n],n}}
/* ---------- what the gifts do ---------- */
const smalls=(x,z,r,not)=>foes().filter(v=>v!==not&&!TY[v.ty].big&&Math.hypot(v.x-x,v.z-z)<r).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z));
function pop_(x,z,r,n){SFX.gore();SFX.slam();shake=Math.max(shake,.45);quake(x,z,r,.6);spray(170,x,1,z,0,1,6.5,3.1,1);splash(x,z,0,1,12,r);for(const v of foes()){const d=Math.hypot(v.x-x,v.z-z);if(d<r+TY[v.ty].rad)hitFoe(v,(v.x-x)/(d||1),(v.z-z)/(d||1),{src:'boom',hard:1,n,kb:6})}}
function cardKill(e,x,z){if(DU||story||P.st==='die')return;P.kN=(P.kN||0)+1;if(P.crN&&P.kN%P.crN===0)armour();if(P.risen>1&&!(P.rsT>time)&&P.kN%8===0&&risen.length<5&&'bcgvxsfa'.includes(e.ty)&&e.ty.length<2){P.rsT=time+2.2;wakeDead(e.ty,x,z)};if(P.ripe&&(P.rpN=(P.rpN||0)+1)%P.ripe===0&&RIPE.length<4)RIPE.push({x,z,t:0})}
function double_(o,n){const M=o.M.slice(),cx=-o.x,cz=o.z;for(let b=0;b<NB;b++){const j=b*12;for(let k=0;k<9;k+=3){M[j+k]*=-1;M[j+k+2]*=-1}M[j+9]=2*cx-M[j+9];M[j+11]=2*cz-M[j+11]}ghosts.push({ty:o.ty,by:o,M,hid:o.hid.slice(),dis:.12,x2:1});const a=o.ay+Math.PI,x=o.x+Math.sin(a)*1.7,z=o.z+Math.cos(a)*1.7;SFX.slam();SFS.reap();quake(x,z,1.8);inky(x,z,1.4,.8);for(let i=0;i<3;i++)smk_(x+rnd(.6,-.6),rnd(1.4,.4),z+rnd(.6,-.6),.8,.6,0,.6,0);shake=Math.max(shake,.5);
 for(const v of foes()){const d=dst(v,o)-TY[v.ty].rad;if(d<3.0*o.rc&&Math.abs(angd(a,toYaw(o,v)))<1.35&&!o.hit.has(v)){const q=toYaw(o,v);o.hit.add(v);hitFoe(v,Math.sin(q),Math.cos(q),{src:'turn',hard:1,n:1.4,kb:6})}}}
function campTick(dt){for(const q of LATER)q.t-=dt;if(LATER.length){const L=LATER.filter(q=>q.t<=0);LATER=LATER.filter(q=>q.t>0);for(const q of L)q.f()}
 if(LAMPS.length&&!E.some(e=>e.ty==='inq'&&!e.gone))LAMPS=[];
 for(const q of RIPE){q.t+=dt;if(Math.random()<dt*50)spray(3,q.x,.6,q.z,rnd(1,-1),rnd(1,-1),1.4,3,1.5);if(q.t>.42){q.end=1;pop_(q.x,q.z,P.ripe<5?2.8:2.7,1.2);if(P.ripe<5)P.rpN=(P.rpN||0)+1}}RIPE=RIPE.filter(q=>!q.end);
 for(const q of TORN){q.t+=dt;q.n=(q.n||0)-dt;let b=null,m=99;for(const v of foes()){const d=Math.hypot(v.x-q.x,v.z-q.z);if(d<m){m=d;b=v}if(d<3.4&&!TY[v.ty].big&&v.st!=='rise'&&d>.3){const k=dt*3.4*(1.15-d/3.4);v.x+=(q.x-v.x)/d*k-(q.z-v.z)/d*k*1.2;v.z+=(q.z-v.z)/d*k+(q.x-v.x)/d*k*1.2}}
  if(b){const a=Math.atan2(b.x-q.x,b.z-q.z);q.x+=Math.sin(a)*3.6*dt;q.z+=Math.cos(a)*3.6*dt;collide(q,.4);if(m<1.25+TY[b.ty].rad&&q.n<=0){q.n=TY[b.ty].big?.6:.52;hitFoe(b,rnd(1,-1),rnd(1,-1),{src:'torn',hard:1,n:TY[b.ty].big?.45:1,kb:4,quiet:TY[b.ty].big})}}
  if(Math.random()<dt*7)gout(q.x,rnd(1.6,.5),q.z,rnd(TAU),3.4,1.6,rnd(.13,.07));if(q.t>q.T){q.end=1;if(P.torn>1)pop_(q.x,q.z,3,1.6)}}TORN=TORN.filter(q=>!q.end);
 if(P.mill>1&&cmb>=20)P.reachT=Math.max(P.reachT,.1)}
const twist=()=>{if(P.torn)TORN.length=0;if(P.torn)for(let i=0;i<P.torn;i++){const a=P.yaw+(P.torn>1?i?1.2:-1.2:0);TORN.push({x:P.x+Math.sin(a)*1.8,z:P.z+Math.cos(a)*1.8,t:0,T:P.torn>1?6:4.5,s:rnd(9)})}};
/* the whirl is only a spiral of threads, counted anew every frame: nothing flies, nothing falls */
function campMarks(pt){for(const q of TORN){const k=Math.min(1,q.t*3,(q.T-q.t)*2);for(let i=0;i<20;i++){const h=(i/20+time*.35)%1,a=h*7+time*9+i*2.399+q.s,r=(.20+h*h*1.10)*k,c=Math.cos(a),s=Math.sin(a),t=(.35+r*.85)*k;pt(q.x+s*r,.10+h*2.5*k,q.z+c*r,(.10+.13*h)*k,BLD[0],c*t,.10,-s*t,4+(i*7+(q.s*5|0))%50+.18+.45*h)}
 for(let i=0;i<46;i++){const h=(i/46+time*.6)%1,a=h*10+time*13+i*2.1+q.s,r=(.16+h*h*1.25+.08*Math.sin(time*9+i))*k,c=Math.cos(a),s=Math.sin(a),t=.10+r*.34;pt(q.x+s*r,.05+h*2.7*k,q.z+c*r,(.012+.016*h)*k,BLD[i%3],c*t,.04,-s*t,2)}}
 for(const q of RIPE)for(let i=0;i<10;i++){const a=i*2.4+time*9,r=.25+q.t*.9;pt(q.x+Math.sin(a)*r,.35+.25*Math.sin(i*3+time*20),q.z+Math.cos(a)*r,.10+q.t*.12,i%3?BLD[2]:[.8,.10,.05])}
 const e=LAMPS.length&&E.find(v=>v.ty==='inq'&&!v.gone);if(e&&e.ward)for(const l of LAMPS)if(l.lit)for(let i=0;i<18;i++){const u=(i/18+time*.25)%1,k=Math.sin(u*Math.PI);pt(mix(l.x,e.x,u),mix(1.5,1.4,u)+.5*k,mix(l.z,e.z,u),.028+.026*k,i%3?GOLDC[0]:GOLDC[1])}}
const clearCamp=()=>{LATER=[];TORN=[];RIPE=[];DBL=[];LAMPS=[];CAMP.el=0};
