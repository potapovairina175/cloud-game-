/* ---------- the masters ----------
   giant: chained, blind with rage. He runs from afar; if stone stands in his way, he breaks himself on it.
   inq: the inquisitor. No blade takes him while his ward holds. He brands the god, the sentence follows and falls: lead it onto him.
   king and queen: he presses close, she shoots from afar. When one falls, the other forgets fear. */
Object.assign(KD,{giant:{...EL,sc:1.86,gs:.36,hd:[0,.226,.078],hc:[0,.090,.030],rz:[.185,.170,.125,.095],cloth:[[.085,.066,.048],[.080,.062,.045]]},inq:{...EL,sc:1.20,gs:0,cloth:[[.20,.035,.04],[.18,.03,.035],[.16,.028,.035]]},king:{...EL,sc:1.24,gs:.17,cloth:[[.10,.13,.22],[.09,.12,.20],[.085,.11,.21]]},queen:{...KD.m,cloth:[[.105,.026,.052],[.090,.022,.045],[.62,.52,.34]]}});
Object.assign(IDLE,{giant:pose(HU+'pel=0,.80,0;pp=.10;py=.16;cy=.14;cp=.34;hp=-.14;fl=-.24,.090,.18;fr=.25,.090,-.18;yl=-.25;yr=.5;gr=.56,.86,.24;bd=.30,-.62,.72;lh=-.56,.76,.28;bl=-.3,.9,.2'),
 inq:pose(HU+'pel=0,.90,0;py=.20;cy=.22;cp=.02;gr=.38,.96,.18;bd=.16,-.20,.97;lh=-.20,1.16,.34;bl=0,1,.3'),
 king:pose(HU+'lw=1;pel=0,.885,0;py=.30;cy=.34;cp=.05;gr=.20,1.00,.30;bd=-.22,.84,-.36;lh=0,.8,.3;fl=-.18,.085,.20;fr=.20,.085,-.20;yr=.7'),queen:IDLE.m});
for(const[a,b]of[['kslash_','slash'],['kback_','back'],['ksmash_','smash'],['kleap_','leap']])TR[a]=track('king',TR[b].src.map(([t,s])=>[t,s&&!s.includes('lw=')?'lw=1;'+s:s]),0);
/* a beam with a piece of wall on it is not a sword: both hands, the hips first, the arms last, and it takes time to pull it out of the floor */
TR.gslam=track('giant',[[0,''],[.11,'lw=1;pel=0,.70,-.04;pp=.16;cp=.52;cy=.42;py=.24;hp=-.30;gr=.36,.88,.30;bd=.24,-.62,.74;fl=-.26,.09,.26;fr=.28,.09,-.26'],[.24,'lw=1;pel=.02,.84,-.16;cp=-.06;cy=.60;py=.34;hp=-.10;gr=.34,1.52,-.02;bd=.30,.74,-.60;fl=-.26,.09,.34;fr=.30,.09,-.36'],[.345,'lw=1;pel=0,.90,-.12;cp=-.36;cy=.12;py=.06;hp=.06;gr=.12,1.80,-.02;bd=.04,.42,-.90;fl=-.26,.12,.36;tl=-.2;fr=.28,.09,-.40'],[.41,'lw=1;pel=0,.62,.24;pp=.24;cp=.86;cy=-.04;py=0;hp=-.52;gr=.03,.84,.74;bd=0,-.66,.75;fl=-.28,.09,.50;fr=.28,.10,-.44;tR=.6'],[.47,'lw=1;pel=0,.57,.26;pp=.26;cp=.94;hp=-.56;gr=.03,.80,.74;bd=0,-.68,.73;fl=-.28,.09,.50;fr=.28,.10,-.44;tR=.6'],[.78,'lw=1;pel=0,.60,.22;pp=.24;cp=.88;hp=-.50;gr=.04,.82,.72;bd=0,-.66,.75;fl=-.28,.09,.50;fr=.28,.10,-.44;tR=.5'],[1.00,'lw=1;pel=0,.72,-.10;pp=.12;cp=.62;cy=.16;hp=-.34;gr=.20,.92,.46;bd=.12,-.52,.85;fl=-.27,.09,.36;fr=.28,.09,-.38'],[1.25,'']],0);
TR.gsweep=track('giant',[[0,''],[.09,'lw=1;pel=.04,.74,-.04;cp=.40;cy=.62;py=.34;gr=.42,.94,.16;bd=.80,-.34,.20'],[.20,'lw=1;pel=.08,.72,-.14;cp=.26;cy=1.12;py=.66;hy=-.7;gr=.42,1.12,-.18;bd=.74,.10,-.66;fl=-.24,.09,.36;fr=.32,.09,-.30'],[.30,'lw=1;pel=.10,.70,-.16;cp=.24;cy=1.26;py=.74;hy=-.8;gr=.38,1.16,-.26;bd=.60,.16,-.78;fl=-.24,.10,.38;fr=.32,.09,-.32'],[.375,'lw=1;pel=0,.72,.12;cp=.40;cy=-.05;py=.02;gr=.12,.98,.62;bd=.14,-.12,.98;fl=-.26,.09,.46;fr=.28,.10,-.36;tR=.4'],[.44,'lw=1;pel=-.06,.72,.14;cp=.36;cy=-.92;py=-.46;hy=.5;gr=-.32,1.00,.46;bd=-.88,-.04,.46;fl=-.26,.09,.46;fr=.24,.14,-.20;tR=.6'],[.58,'lw=1;pel=-.08,.74,.10;cp=.30;cy=-1.18;py=-.62;hy=.7;gr=-.40,1.06,.24;bd=-.92,.08,-.34;fl=-.26,.09,.44;fr=.24,.10,-.14;tR=.4'],[.95,'']],0);
TR.gback=track('giant',[[0,'lw=1;pel=-.08,.74,.06;cp=.30;cy=-1.14;py=-.60;hy=.7;gr=-.40,1.06,.24;bd=-.92,.08,-.34;fl=-.26,.09,.40;fr=.26,.09,-.16'],[.13,'lw=1;pel=-.10,.70,.02;cp=.30;cy=-1.28;py=-.70;hy=.8;gr=-.40,1.02,.16;bd=-.80,.10,-.58;fl=-.28,.09,.36;fr=.26,.09,-.18'],[.25,'lw=1;pel=0,.76,.14;cp=.34;cy=.06;py=.02;gr=.06,1.08,.64;bd=.08,.04,.99;fl=-.24,.10,.20;fr=.26,.09,.20'],[.32,'lw=1;pel=.06,.78,.12;cp=.24;cy=.92;py=.48;hy=-.5;gr=.42,1.18,.34;bd=.90,.20,.36;fl=-.26,.12,-.10;tl=.5;fr=.28,.09,.36'],[.50,'lw=1;pel=.08,.78,.08;cp=.22;cy=1.16;py=.62;hy=-.6;gr=.48,1.16,.06;bd=.90,.16,-.38;fl=-.26,.10,-.14;tl=.4;fr=.28,.09,.36'],[.74,'lw=.6;pel=.03,.76,0;cp=.40;cy=.60;py=.34;gr=.54,.92,.20;bd=.62,-.50,.52'],[1.0,'']],0);
TR.gthrow=track('giant',[[0,''],[.30,'cp=.95;cy=.45;py=.25;hp=-.35;pel=0,.62,-.06;lh=-.24,.34,.62;bl=0,.2,1'],[.46,'cp=.92;cy=.40;py=.25;hp=-.35;pel=0,.62,-.06;lh=-.20,.36,.60;bl=0,.2,1'],[.72,'cp=-.12;cy=-.60;py=-.30;pel=0,.86,-.10;lh=-.46,1.78,-.04;bl=0,.9,-.3;fl=-.24,.09,.34'],[.88,'cp=-.30;cy=-1.05;py=-.50;pel=0,.86,-.18;lh=-.52,1.80,-.26;bl=0,.6,-.8;fl=-.24,.16,.40;tl=-.3'],[.97,'cp=.56;cy=.65;py=.35;pel=0,.76,.20;lh=-.08,1.40,.78;bl=0,.1,1;fl=-.24,.09,.46;tR=.5'],[1.2,'cp=.46;cy=.60;py=.35;pel=0,.78,.14;lh=-.10,1.20,.66;bl=0,.1,1;fl=-.24,.09,.46;tR=.5'],[1.6,'']],0);
TR.gpaw=track('giant',[[0,''],[.4,'cp=.80;hp=-.45;cy=0;py=0;pel=0,.66,-.16;gr=.54,.80,-.20;bd=.3,-.2,-.9;lh=-.46,.40,.34;fl=-.24,.09,.36;fr=.26,.09,-.42'],[2,'cp=.84;hp=-.48;cy=0;py=0;pel=0,.65,-.18;gr=.54,.80,-.22;bd=.3,-.2,-.9;lh=-.46,.38,.36;fl=-.24,.09,.36;fr=.26,.09,-.44']],0);
TR.isweep=track('inq',TR.vmace.src.map(([t,k])=>[t,k?k.replace(/lh=[^;]*;?/g,'lh=-.36,1.12,.22;').replace(/bl=[^;]*;?/g,''):k]),0);
TR.ibrand=track('inq',[[0,''],[.30,'cp=-.10;hp=-.2;cy=-.3;gr=.34,1.58,.14;bd=.02,1,.12;lh=-.44,1.02,.24;pel=0,.92,-.02'],[.62,'cp=-.14;hp=-.25;cy=-.35;gr=.32,1.66,.08;bd=.02,1,.02;lh=-.46,1.0,.22;pel=0,.93,-.04'],[.74,'cp=.18;cy=.35;py=.2;gr=.16,1.42,.62;bd=0,.08,1;lh=-.40,1.0,.05;pel=0,.86,.10;fl=-.13,.085,.36'],[1.05,'cp=.16;cy=.32;py=.2;gr=.16,1.40,.60;bd=0,.08,1;lh=-.40,1.0,.05;pel=0,.86,.10;fl=-.13,.085,.36'],[1.4,'']],0);
Object.assign(TY,{giant:{sp:4.4,rad:.92,cost:30,h:3.3,big:1,pm:20},inq:{sp:4.3,rad:.42,cost:30,h:2.2,big:1,pm:12},king:{sp:4.4,rad:.50,cost:30,h:2.3,big:1,pm:12},queen:{sp:4.2,rad:.40,cost:30,h:2.2,big:1,pm:7}});
Object.assign(REST,{giant:[.75,.35],inq:[1.2,.7],king:[1.1,.6],queen:[2.2,1.4]});
Object.assign(NAMES,{giant:'Последний великан',inq:'Инквизитор',king:'Король людей',queen:'Королева эльфов',pair:'Король и Королева'});
Object.assign(AT,{gg1:{tr:'gslam',hit:.41,end:1.25,w:1.15,rng:6.2,unp:1,r:3.0,o:3.7,nx:'gg2',nxp:.45},gg2:{tr:'gsweep',hit:.375,end:.60,w:1.12,rng:6.0,reach:5.3,arc:1.6,nx:'gg3',nxp:.6},gg3:{tr:'gback',hit:.25,end:1.0,w:.78,rng:6,reach:5.3,arc:1.6},ggt:{tr:'gthrow',hit:.97,end:1.6,w:1.55,rng:18,x:1},
 iq1:{tr:'isweep',hit:.495,end:.95,w:.86,rng:4.2,reach:3.1,arc:1.2},iqb:{tr:'ibrand',hit:.74,end:1.3,w:.85,rng:20,x:1},iqf:{tr:'ibrand',hit:.74,end:1.2,w:1.0,rng:16,x:1},iqc:{tr:'ibrand',hit:.74,end:1.3,w:.70,rng:16,x:1},
 kg1:{tr:'kslash_',hit:.375,end:.46,w:.78,rng:4.8,reach:3.6,arc:1.3,nx:'kg2'},kg2:{tr:'kback_',hit:.25,end:.42,w:.55,rng:3.6,reach:3.6,arc:1.4,nx:'kg3',nxp:.85},kg3:{tr:'ksmash_',hit:.41,end:1.0,w:.95,rng:4,unp:1,r:2.5,o:2.5,open:1},kg4:{tr:'kleap_',hit:.62,end:1.05,w:1.05,rng:12,unp:1,r:3.0,o:0,open:1,j:1},
 qn1:{tr:'atkm',hit:.70,end:1.0,w:.95,rng:18,x:1},qn2:{tr:'atkm',hit:.70,end:1.1,w:.85,rng:18,x:1},qn3:{tr:'atkm',hit:.70,end:1.1,w:1.0,rng:18,x:1}});
Object.assign(FANS,{iqf:[5,1.3],qn3:[9,1.9]});
/* ---------- what falls: circles that strike when they are full ----------
   m: what comes down (body, stone, light) */
let sinks=[],brand=null;
const sink=(x,z,r,T,m,by,dl=0)=>{const q={x,z,r,t:-dl,T,m,by};sinks.push(q);return q};
function ledger(q){if(q.m==='root')plant(q.x,q.z);if(q.m==='blade')planted(q);/* the sentence */const gold=q.m==='light'||q.m==='blade';SFX.slam();if(gold)SFX.ward();shake=Math.max(shake,.55);if(!gold)quake(q.x,q.z,q.r,1);for(let i=0;i<(gold?40:26);i++){const a=rnd(TAU),r=rnd(q.r);if(room())parts.push({x:q.x+Math.sin(a)*r,y:gold?rnd(3,.1):.2,z:q.z+Math.cos(a)*r,vx:gold?0:Math.sin(a)*3,vz:gold?0:Math.cos(a)*3,vy:rnd(3.4,1),c:gold?GOLDC[i&1]:DST[i&1],s:gold?.08:.13,l:.6,g:gold?-2:6})}
 if(q.m==='body'){spray(150,q.x,.5,q.z,0,1,6,3.1);splash(q.x,q.z,0,1,16,3)}for(const v of foes()){const d=Math.hypot(v.x-q.x,v.z-q.z);if(d<q.r&&!TY[v.ty].big)hitFoe(v,(v.x-q.x)/(d||1),(v.z-q.z)/(d||1),{src:'boom',hard:1,kb:5})}
 if(Math.hypot(P.x-q.x,P.z-q.z)<q.r)strike({x:q.x+.01,z:q.z,ty:'b'},{unp:1,big:1})}
/* he takes one of his own and throws him */
function hurlMan(e){const v=e.prey&&!e.prey.gone&&alive(e.prey)?e.prey:null;e.prey=null;const[x,z]=ahead(.55),T=1.0;let m='stone';if(v){v.x=e.x+Math.sin(e.yaw)*1.2;v.z=e.z+Math.cos(e.yaw)*1.2;const g=slay(v,'none',0,0,0);g.dead=1;kills++;$('kl').textContent=kills;const dx=(x-v.x)/T,dz=(z-v.z)/T;for(let i=0;i<RN;i++)if(g.on[i]){g.p[i*3+1]+=2.2;g.q.set([g.p[i*3],g.p[i*3+1],g.p[i*3+2]],i*3);ragPush(g,i,-dx,4.4,dz)}SFX.agony(v);m='body'}else pots.push({x0:e.x+Math.sin(e.yaw),y0:3.2,z0:e.z+Math.cos(e.yaw),x1:x,z1:z,x:e.x,y:3,z:e.z,t:0,T,big:1,dud:1,rock:1});SFX.swing(1);SFX.beast();sink(x,z,2.4,T,m,e)}
function special2(e){const n=e.an;if(n==='ggt')hurlMan(e);
 else if(n==='iqb'){brand={e,t:0,x:P.x,z:P.z,r:2.9,k:0};SFX.ward();SFX.choir&&SFX.choir();0}
 else if(n==='iqf')fan(e,5,1.3,12);
 else if(n==='iqc'){/* a ring of sentences with one way out */const w=rnd(TAU);for(let i=0;i<8;i++){if(!i)continue;const a=w+i/8*TAU,x=P.x+Math.sin(a)*4.1,z=P.z+Math.cos(a)*4.1;sink(x,z,1.75,1.25,'light',e,0)}sink(P.x,P.z,2.4,1.9,'light',e,.25);SFX.ward()}
 else if(n==='qn1'){for(let i=0;i<3+deep(e);i++)shoot(e,'orb',(i-(2+deep(e))/2)*.55)}
 else if(n==='qn2'){SFX.orb();for(let i=0;i<5+deep(e)*2;i++){const[x,z]=ahead(.5+i*.3);sink(x+rnd(1.6,-1.6),z+rnd(1.6,-1.6),1.65,.95,'light',e,i*.32)}}
 else if(n==='qn3')fan(e,9,1.9,11)}
const blink=e=>{burst(40,e.x,1.3,e.z,3,GOLDC,.07,.7,0);SFX.orb();for(let i=0;i<24;i++){const b=rnd(TAU),x=P.x+Math.sin(b)*9,z=P.z+Math.cos(b)*9;if(rim(x,z)>3&&!pitAt(x,z,.8)&&!cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+1)){e.x=e.px=x;e.z=e.pz=z;e.cl&&e.cl.forEach(c=>c.on=0);break}}burst(40,e.x,1.3,e.z,3,GOLDC,.07,.7,0)};
const masters=()=>E.filter(e=>e.boss&&!e.gone);
const go_=(e,n)=>{begin(e,n,AT[n].w*pace()*.90*(e.rage||e.sore>time?.86:1));lastT=Math.max(lastT,time+e.w)};
Object.assign(WAYS,{
 /* his whole life is the charge. Two blows at the most for whoever stands under him, then he backs off and runs, turns and runs again; after the last run he stands and breathes */
 giant(e,dt,d,ty,ok){e.rn=0;const back=Math.abs(angd(e.yaw,ty))>1.5;
  if(ok&&e.cd<=0){const n=foes().filter(v=>!TY[v.ty].big&&v.st==='move'&&dst(v,e)<5.5&&dst(v,P)>3)[0];
   if((d>6.4||(e.nm||0)>=(deep(e)>1?1:2))&&!blind2(e)&&e.la!=='run'){e.la='run';e.nm=0;bossT=time+2.4;e.st='rush';e.ht=d>6.4?-.35:-.95;act(e,'gpaw');e.g1=e.rh=0;e.runs=1+deep(e);return[0,ty,ty]}
   if(d>6.4){e.prey=n||null;if(n)stagger(n,2.2,(e.x-n.x)/dst(n,e),(e.z-n.z)/dst(n,e),4);e.nm=0;go_(e,'ggt');return[0,ty,ty]}
   e.nm=(e.nm||0)+1;go_(e,back&&d<4?'gg3':Math.random()<.5?'gg1':'gg2');return[0,ty,ty]}
  return d>3.6?[e.spd*(d>8?1.3:1),ty,ty]:[.5,ty+e.side,ty]},
 inq(e,dt,d,ty,ok){if(e.ward===undefined||!e.ward&&time>(e.wdT||0)&&e.st==='move'){e.ward=1;SFX.ward();rings.push({x:e.x,y:1.2,z:e.z,t:0,big:1})}
  if(ok){if(e.ward&&!brand&&!sinks.length&&time>(e.brT||0)){e.brT=time+6.5;go_(e,'iqb');return[0,ty,ty]}if(d<3.9){go_(e,'iq1');return[0,ty,ty]}if(d>4.6&&!brand){if(deep(e)>=1&&!sinks.length&&Math.random()<.45){go_(e,'iqc');return[0,ty,ty]}if(Math.random()<.5){go_(e,'iqf');return[0,ty,ty]}e.cd=.5}}
  /* while the sentence hangs he keeps close: he believes it is not meant for him */return d>3.2?[e.spd*(d>7?1.3:brand?1.12:.95),ty,ty]:[1.2,ty+e.side*1.4,ty]},
 king(e,dt,d,ty,ok){if(ok){if(time>(e.cry||0)&&E.length>3){e.cry=time+15;SFX.horn();SFX.roar();0;for(const v of foes())if(!TY[v.ty].big)v.mad=6;e.cd=.8;return[0,ty,ty]}
   if(d>5.5&&d<12&&Math.random()<.35){go_(e,'kg4');return[0,ty,ty]}if(d<4.7){go_(e,Math.random()<.22?'kg3':'kg1');return[0,ty,ty]}}
  return d>3.4?[e.spd*(d>7?1.3:1)*(e.rage?1.2:1),ty,ty]:[1.4,ty+e.side*1.4,ty]},
 queen(e,dt,d,ty,ok){if(d<3.8&&time>(e.blT||0)){e.blT=time+rnd(8,6);blink(e);e.cd=Math.max(e.cd,.6);return[0,ty,ty]}
  if(ok&&d<18){const L=['qn1','qn2','qn3'].filter(n=>n!==e.la);go_(e,L[Math.random()*L.length|0]);return[0,ty,ty]}if(d<6.5)return[e.spd,ty+Math.PI+e.side*.7,ty];if(d>11)return[e.spd,ty,ty];if(Math.random()<dt*.4)e.side*=-1;return[1.6,ty+e.side*1.5,ty]}});
const blind2=e=>cols.some(c=>c[2]>.6&&(()=>{const x=P.x-e.x,z=P.z-e.z,l=Math.hypot(x,z)||1,a=c[0]-e.x,b=c[1]-e.z,t=(a*x+b*z)/l;return t>0&&t<2.4&&Math.abs(a*z-b*x)/l<c[2]+.4})());
/* a man of stone height who meets stone */
function crashed(e,soft){SFX.slam();SFX.bones();shake=1;punch=.6;quake(e.x,e.z,3.4,1);stonefall(e);burst(70,e.x+Math.sin(e.yaw)*1.2,1.8,e.z+Math.cos(e.yaw)*1.2,7,DST,.17,1.1,8);spray(60,e.x,2.4,e.z,-Math.sin(e.yaw),-Math.cos(e.yaw),5,1.2,1);e.g1=e.rh=e.runs=0;e.mvx=e.mvz=0;e.act=null;e.pt=Math.min(e.pm,e.pt+(soft?2:5));0;if(e.pt>=e.pm)kneel(e);else{e.st='stag';e.wary=0;e.still=stunP(e);e.stillN=3;e.ht=soft?1.7:2.8}}
/* one of two is left alone */
function bereaved(e){const L=masters().filter(q=>q!==e);boss=L[0]||null;for(const q of L){q.rage=1;q.spd*=1.15;q.cd=.4;SFX.roar();burst(50,q.x,1.4,q.z,4,TEAL2,.08,1,-2);msg((q.ty==='king'?'Король':'Королева')+' в ярости',1.6)}return L.length}
function mastersTick(dt){lateTick(dt);kingdomTick(dt);for(const q of sinks){const t0=q.t;q.t+=dt;if(t0<0&&q.t<0)continue;if(!q.q){q.t=Math.max(q.t,0);tele.push(q.q={x:q.x,z:q.z,r:q.r,t:0,T:q.T})}if(q.t>=q.T){q.end=1;q.q.dead=1;ledger(q)}}sinks=sinks.filter(q=>!q.end);
 const b=brand;if(b){b.t+=dt;if(b.e.gone||P.st==='die'){brand=null;return}if(b.t<2.7){const k=1-Math.exp(-dt*7);b.x+=(P.x-b.x)*k;b.z+=(P.z-b.z)*k;if(b.t>1.9&&!b.w){b.w=1;SFX.glint(1)}}else if(!b.l){b.l=1;SFX.guard&&0}
  if(b.t>=3.35){brand=null;const e=b.e,h=Math.hypot(e.x-b.x,e.z-b.z)<b.r+.45;ledger({x:b.x,z:b.z,r:b.r,m:'light'});if(h&&e.st!=='kneel'){SFX.beast();spray(160,e.x,1.6,e.z,0,1,6,3.1);giveWay(e,0,0);if(e.tgl){e.tgl.dead=1;e.tgl=null}e.pt=Math.min(e.pm,e.pt+4.5);e.act=null;if(e.pt>=e.pm)kneel(e);else{e.st='stag';e.wary=0;e.still=stunP(e);e.stillN=3;e.ht=3}}}}}
const clearMasters=()=>{sinks=[];brand=null};
/* one bar for all who rule the field. It shows what has been taken and never gives it back */
function bossBar(){const L=masters();let v=0,m=0;for(const e of L){const h=Math.max(0,e.ph-Math.min(1,e.pt/e.pm));e.lowH=e.ty==='druid'?h:Math.min(e.lowH??e.phm,h);v+=e.lowH;m+=e.phm}const n=L.map(e=>e.ty).join();if(L.length&&BAR_.n!==n){if(!L.every(e=>BAR_.L.includes(e))){BAR_.m=m;BAR_.L=L}BAR_.n=n;$('bbn').textContent=L.map(e=>NAMES[e.ty]).join(' и ');css('bbd','--n',BAR_.m)}return v/(BAR_.m||1)}
const BAR_={n:'',m:0,L:[]};
