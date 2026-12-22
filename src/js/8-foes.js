/* ---------- the elves ----------
   Every blow is a script: g glint, r red circle, l lunge, s sound, h hit [reach, arc, damage, stagger], x special. */
const AT={
 atkb:{tr:'atkb',rng:2.6,end:1.0,face:.42,ev:[[.30,'g'],[.40,'l',7.5],[.40,'s'],[.49,'h',2.15,.95,8],[.66,'l',5.5],[.66,'s'],[.745,'h',2.15,.95,9,1]]},
 atkg:{tr:'atkg',rng:3.2,end:.98,face:.44,ev:[[.34,'g'],[.46,'l',8],[.46,'s'],[.54,'h',3.0,.5,14,1]]},
 atka:{tr:'atka',rng:16,end:1.5,face:1.0,draw:1,ev:[[.78,'g'],[1.03,'x']]},
 atkm:{tr:'atkm',rng:12,end:1.2,face:.7,ev:[[.45,'g'],[.70,'x']]},
 bless:{tr:'bless',rng:99,end:1.35,face:2,ev:[[1.0,'x']]},
 stab:{tr:'stab',rng:2.6,end:.92,face:.30,ev:[[.16,'g'],[.29,'l',10],[.30,'s'],[.37,'h',2.0,.9,9],[.47,'l',4],[.53,'h',2.0,.9,9,1]]},
 fslash:{tr:'fslash',rng:3.2,end:.76,face:.28,nx:'fback',nxp:.7,ev:[[.15,'g'],[.26,'l',8],[.28,'s'],[.375,'h',2.7,1.3,10]]},
 fback:{tr:'fback',rng:3,end:.66,face:.12,ev:[[.12,'l',7],[.16,'s'],[.25,'h',2.7,1.3,11,1]]},
 fspin:{tr:'fspin',rng:6.5,end:1.42,face:.52,red:1,ev:[[.10,'g',1],[.55,'s'],[.62,'h',2.35,9,8],[.74,'s'],[.80,'h',2.35,9,8],[.92,'s'],[.98,'h',2.35,9,9,1]]},
 kslash:{tr:'kslash',unp:1,rng:3.5,sp:.68,end:.74,face:.28,nx:'kback',nxp:.55,ev:[[.17,'g'],[.27,'l',9],[.28,'s'],[.375,'h',3.0,1.3,18,1]]},
 kback:{tr:'kback',unp:1,rng:3.3,sp:.66,end:.70,face:.12,nx:'ksmash',nxp:.4,ev:[[.10,'g'],[.12,'l',8],[.16,'s'],[.25,'h',3.0,1.3,18,1]]},
 ksmash:{tr:'ksmash',rng:3.6,sp:.55,end:.82,face:.24,ev:[[.02,'r',2.1,2.3,.40],[.30,'s'],[.41,'q',27]]},
 atkr:{tr:'atkr',rng:3.6,end:1.6,face:.5,ev:[[.05,'r',2.6,2.9,.86],[.25,'g',1],[.80,'s'],[.905,'q',25]]},
 sweep:{tr:'sweep',rng:3.9,end:1.22,face:.42,ev:[[.30,'g'],[.52,'l',7],[.54,'s'],[.665,'h',3.7,1.6,19,1]]},
 howl:{tr:'howl',rng:99,end:1.4,face:.4,ev:[[.45,'x']]},
 wslash:{tr:'wslash',rng:3.4,sp:.95,end:.62,face:.28,nx:'wback',nxp:.85,ev:[[.14,'g'],[.26,'l',10],[.28,'s'],[.375,'h',3.0,1.3,14]]},
 wback:{tr:'wback',rng:3.4,sp:.95,end:.54,face:.12,nx:'wsmash',nxp:.6,ev:[[.12,'l',9],[.16,'s'],[.25,'h',3.0,1.3,14,1]]},
 wsmash:{tr:'wsmash',rng:3.6,sp:.72,end:.80,face:.26,ev:[[.02,'r',2.1,2.4,.40],[.30,'s'],[.41,'q',26]]},
 wthrust:{tr:'wthrust',unp:1,rng:8,sp:.42,end:.58,face:.08,ev:[[.0,'g'],[.10,'l',30],[.10,'s'],[.155,'h',2.9,.6,20,1]]},
 wleap:{tr:'wleap',rng:11,sp:.80,end:1.2,face:.16,ev:[[.02,'j'],[.62,'q',28]]}};
const PICK={b:e=>'atkb',a:e=>'atka',g:e=>'atkg',m:e=>'atkm',s:e=>'stab',f:(e,d)=>d>3?'fspin':Math.random()<.35?'fspin':'fslash',k:(e,d)=>Math.random()<.4?'ksmash':'kslash',r:(e,d)=>Math.random()<.5?'atkr':'sweep',w:(e,d)=>d>6?(Math.random()<.6?'wleap':'wthrust'):d>3.6?'wthrust':Math.random()<.65?'wslash':Math.random()<.5?'wsmash':'wleap',p:e=>'atkm'};
const DUR0=[.40,.16];
const wearer=e=>TY[e.ty].big||e.ty==='g'&&!e.noSh;
let lastB=0;
function begin(e,n){if(!'amp'.includes(e.ty))lastB=time;const A=AT[n];act(e,A.tr,'atk');e.an=n;e.at0=-1;e.hitP=0;e.fe=!A.red&&!e.boss&&!'amp'.includes(e.ty)&&Math.random()<Math.min(.5,wave*.045)?rnd(.38,.14):0;e.still=null;e.tgl=null;e.draw=0;e.dis=0;if(e.ty==='r'&&n==='atkr')SFX.beast()}
function calm(e,cd){e.st='move';e.act=null;e.still=null;e.cd=cd;e.lock=0;e.draw=0;e.fly=0;e.hy=0;if(e.tgl){e.tgl.dead=1;e.tgl=null}}
function script(e,dt,d,ty){const A=AT[e.an],hard=Math.min(1,wave/14),sp=(A.sp||1)*(1.06+hard*.20)*(moon?1.1:1),t0=e.at0;if(e.fe>0&&e.at>=Math.max(.05,A.ev[0][0]-.06)){e.fe-=dt;e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*6);return}{const h=A.ev.find(v=>v[1]==='h');e.at+=dt*sp*(h&&!A.red&&e.at<h[0]-.10?.66+.22*hard:1)}e.at0=e.at;const cross=t=>t0<t&&e.at>=t,air=(P.hy||0)>.8,see=w=>Math.abs(angd(e.yaw,ty))<w,F=[Math.sin(e.yaw),Math.cos(e.yaw)];
 if(e.at<A.face)e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*(TY[e.ty].big?5:8));
 if(e.an==='fspin'){if(e.at>.54&&e.at<1.06){e.yaw+=dt*sp*24;const v=5.2;e.x+=Math.sin(e.sa)*v*dt;e.z+=Math.cos(e.sa)*v*dt;e.sa+=cl(angd(e.sa,ty),-dt*1.6,dt*1.6)}else if(e.at<=.54)e.sa=ty}
 if(e.an==='atka')e.draw=e.at>.2&&e.at<1.03?1:0;
 if(e.an==='wleap'&&e.at>.18&&e.at<.62&&e.j){const k=(e.at-.18)/.44;e.hy=Math.sin(k*Math.PI)*2.2;e.fly=1;e.x=mix(e.j[0],e.j[2],k);e.z=mix(e.j[1],e.j[3],k)}else if(e.an==='wleap'){e.hy=0;e.fly=0}
 for(const v of A.ev){if(!cross(v[0]))continue;const k=v[1];
  if(k==='g'){const h=bpt(e.M,e.ty==='a'?19:18,0,.5,0);glint(-h[0],h[1],h[2],v[2])}
  else if(k==='s')SFX.swing(TY[e.ty].big);
  else if(k==='l'){const l=cl((d-1.15-(TY[e.ty].rad-.3))*5.4,.6,v[2]);e.kx+=F[0]*l;e.kz+=F[1]*l}
  else if(k==='h'){if(d<v[2]+(e.boss?.2:0)&&see(v[3])&&!air)e.hitP=strike(e,(v[4]+wave*.32)*(e.lost?.8:1),{stag:v[5]})===0||e.hitP;for(const q of cols)if(e.ty==='r'&&Math.hypot(q[0]-e.x,q[1]-e.z)<2)burst(3,q[0],1,q[1],3,DST,.08,.5,5)}
  else if(k==='r'){const X=e.x+F[0]*v[2],Z=e.z+F[1]*v[2],u={x:X,z:Z,r:v[3]*(e.boss?1.15:1),t:0,T:(v[4]-v[0])/sp,e,o:v[2]};tele.push(u);e.tgl=u}
  else if(k==='j'){const l=Math.min(9,d),X=e.x+Math.sin(ty)*l,Z=e.z+Math.cos(ty)*l;e.yaw=ty;const q={x:X,z:Z};collide(q,1);const u={x:q.x,z:q.z,r:3.1,t:0,T:.60/sp};tele.push(u);e.tgl=u;e.j=[e.x,e.z,q.x-Math.sin(ty)*1.4,q.z-Math.cos(ty)*1.4]}
  else if(k==='q'){const u=e.tgl;if(!u)continue;u.dead=1;e.tgl=null;SFX.slam();shake=Math.max(shake,.7);quake(u.x,u.z,u.r+.3);if(Math.hypot(P.x-u.x,P.z-u.z)<u.r+.1&&!air)e.hitP=strike({x:u.x-F[0],z:u.z-F[1]},v[2]+wave*.4,{stag:1})===0||e.hitP}
  else special(e)}
 if(e.tgl&&e.tgl.e&&e.at<A.face){e.tgl.x=e.x+F[0]*e.tgl.o;e.tgl.z=e.z+F[1]*e.tgl.o}
 if(e.at>=A.end&&(A.unp||e.an==='ksmash'||e.an==='wsmash'||e.an==='fspin')&&!e.hitP&&Math.random()<(e.boss?.45:.75)){e.arm=0;stun(e,e.boss?1.5:2.2);return}
 if(e.at>=A.end){if(A.nx&&Math.random()<A.nxp*(.6+hard*.4)&&d<4.6&&P.st!=='die'){begin(e,A.nx);return}
  const R=e.ty;if((R==='b'||R==='s'||R==='f')&&Math.random()<.6)hop(e,ty);else calm(e,({b:rnd(1.3,.4),a:rnd(2.2,1),g:rnd(1.4,.6),m:rnd(2.8,1.5),p:rnd(5,3.4),f:rnd(1.5,.5),s:rnd(1.8,.8),k:rnd(1.5,.7),r:rnd(1.6,.7),w:rnd(.9,.25)})[R]*(e.fury?.45:.80-hard*.35))}}
function special(e){if(e.an==='atka'){shoot(e);if(wave>9){shoot(e,'arrow',.15);shoot(e,'arrow',-.15)}}
 else if(e.an==='atkm'){shoot(e,'orb');if(wave>10&&e.ty==='m'){shoot(e,'orb',.5);shoot(e,'orb',-.5)}}
 else if(e.an==='bless'){SFX.ward();burst(40,e.x,2.2,e.z,4,GOLDC,.05,.8,0);let n=2+(wave>12);for(const q of foes().filter(q=>q!==e&&!q.ward&&q.ty!=='p').sort((a,b)=>dst(a,e)-dst(b,e)).slice(0,n)){q.ward=1;q.hp=Math.min(q.mhp,q.hp+1.5);burst(18,q.x,1.2,q.z,1.5,GOLDC,.045,.8,-1)}}
 else if(e.an==='howl'){SFX.roar();SFX.beast();shake=Math.max(shake,.6);rings.push({x:e.x,y:2,z:e.z,t:0,big:1});if(dst(e,P)<5){const a=toYaw(e,P);P.kx+=Math.sin(a)*5;P.kz+=Math.cos(a)*5}for(let i=0;i<2+(wave>10);i++)queue.unshift(e.ty==='w'?(i?'g':'k'):'b')}}
function hop(e,ty){e.st='hop';e.act=null;e.still=null;e.ht=.34;const a=ty+Math.PI+e.side*rnd(.9,.1);e.kx=Math.sin(a)*8;e.kz=Math.cos(a)*8;e.cd=rnd(1.1,.3);e.side*=Math.random()<.5?-1:1}
/* death by the arena */
function doom(e){const v=Math.hypot(e.kx,e.kz),R=Math.hypot(e.x,e.z),T=TY[e.ty];if(v<3.6||T.big)return;
 const p=pitAt(e.x,e.z,.15);if(p){e.hp=0;const g=slay(e,'none',e.kx/v,e.kz/v,v*.55);for(let i=0;i<RN;i++)g.on[i]&&ragPush(g,i,(p[0]-e.x)*-1*1.4,1.5,(p[1]-e.z)*1.4);envKill(e,'В лаву');return}
 if(R>25.6&&inGap(e.x,e.z)){e.hp=0;const g=slay(e,'none',e.x/R,e.z/R,6);g.dead=1;envKill(e,'В бездну');return}
 const s=v>4.2&&spikeAt(e.x,e.z,.7);if(s){e.hp=0;const g=slay(e,'none',e.kx/v,e.kz/v,2);skewer(g,s);envKill(e,'На кол');return}
 for(const c of cols)if(Math.hypot(e.x-c[0],e.z-c[1])<c[2]+T.rad+.06&&v>5.4&&!(e.wl>0)){e.wl=.5;const x=(e.x-c[0]),z=(e.z-c[1]),l=Math.hypot(x,z)||1;SFX.thud(1);shake=Math.max(shake,.3);e.kx=x/l*2;e.kz=z/l*2;hurtE(e,1.1*P.dm,{dx:-x/l,dz:-z/l,kind:'none',how:'none',quiet:0,kb:1});if(!e.gone&&e.st!=='hless')stun(e,1.4);return}}
function envKill(e,s){SFX.die(e,s==='На кол'?'neck':'all');kills++;combo(2);$('kl').textContent=kills;rage(10);msg(s,.8);if(s==='На кол')feed(e.x,1,e.z,9*P.heal,8);else feed(e.x,.8,e.z,5*P.heal,5);if(e===boss)boss=null}
function updE(e,dt){const T=TY[e.ty],R=T.big;e.fl=Math.max(0,e.fl-dt*7);e.wl=(e.wl||0)-dt;e.x+=(e.kx+e.mvx)*dt;e.z+=(e.kz+e.mvz)*dt;const fr=Math.exp(-dt*(e.st==='hop'?4.4:e.st==='hurt'?4.6:7));e.kx*=fr;e.kz*=fr;let mv=0,a=0;
 const d=dst(e,P)||.01,ty=toYaw(e,P),air=(P.hy||0)>.8;e.lookY=e.st==='stun'||e.st==='hless'?null:ty;
 if(e.spurt>0){e.spurt-=dt;jet(e,25,Math.min(1,e.spurt/2),time,dt)}
 switch(e.st){
 case'rise':{const t0=e.rt;e.rt+=dt;if(t0<0&&e.rt>=0)R?SFX.beast():SFX.rise();if(e.rt>0){e.dis=cl(1-e.rt/.45,0,1);if(Math.random()<.6)burst(1,e.x+rnd(.4,-.4),rnd(1.7,.1),e.z+rnd(.4,-.4),.5,TEAL,.04,.7,-1.2);mv=e.spd*.8;const c=Math.atan2(-e.x,-e.z);a=c;e.yaw=c;if(e.rt>.7){e.dis=0;if(e.boss)begin(e,e.ty==='r'?'howl':'wslash');else calm(e,rnd(1.2,.3))}}break}
 case'hless':{e.ht+=dt;jet(e,21,Math.max(0,1.15-e.ht*.7),e.ht,dt);e.yaw+=dt*.5;if(e.ht>.35&&!e.w1){e.w1=1;tearLoose(e)}if(e.ht>rnd(1.15,.9)){e.gone=1;const g=mkRag(e,Math.sin(e.yaw)*.8*e.side,-.2,Math.cos(e.yaw)*.8*e.side,{drip:2.2});g.cut.neck=1;g.hid[3]=1;g.hid[21]=0;for(const i of[9,10])g.on[i]=0;g.c=g.c.filter(c=>g.on[c[0]]&&g.on[c[1]]);g.dead=1}return}
 case'hurt':if((e.ht-=dt)<=0){if((e.ty==='b'||e.ty==='s')&&Math.random()<.45)hop(e,ty);else calm(e,Math.min(e.cd,.45))}break;
 case'block':e.at+=dt;e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*9);if((e.ht-=dt)<=0){if(d<4.5&&P.st!=='die')begin(e,RIPO[e.ty]);else calm(e,.2)}break;
 case'guard':e.at=Math.min(.19,e.at+dt);e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*7);if((e.ht-=dt)<=0||d>5.2)calm(e,.15);break;
 case'hop':e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*8);if((e.ht-=dt)<=0)calm(e,e.cd);break;
 case'stun':if(!e.lock)e.stun-=dt;if(e.stun<=0&&e.brk){e.brk=0;e.hp=e.mhp*.6;e.fury=1;SFX.beast()}if(Math.random()<dt*7&&room()){const w=R?1.6:1.2;parts.push({x:e.x+rnd(.2,-.2),y:w,z:e.z+rnd(.2,-.2),vx:rnd(.6,-.6),vz:rnd(.6,-.6),vy:rnd(1,.2),c:BLD[0],s:.05,l:2,g:11,b:1})}if(e.stun<=0)calm(e,rnd(.8,.3));break;
 case'pull':{e.pt+=dt;const k=cl(e.pt/.30,0,1),l=Math.hypot(P.x-e.px0,P.z-e.pz0)||1,X=P.x-(P.x-e.px0)/l*1.5,Z=P.z-(P.z-e.pz0)/l*1.5,q=k*k*(3-2*k);const ox=e.x,oz=e.z;e.x=mix(e.px0,X,q);e.z=mix(e.pz0,Z,q);e.hy=Math.sin(k*Math.PI)*.7;e.fly=1;if(dt>0){e.kx=(e.x-ox)/dt;e.kz=(e.z-oz)/dt;const h=pitAt(e.x,e.z,-.3)||spikeAt(e.x,e.z,.35);if(h&&k<.9&&l>3){e.fly=0;e.hy=0;doom(e);if(e.gone)return}}e.kx=e.kz=0;if(k>=1){e.hy=0;e.fly=0;stun(e,1.7);SFX.thud(0)}return}
 case'atk':script(e,dt,d,ty);if(e.gone)return;break;
 case'fade':{e.ht+=dt;const t=e.ht;e.act=null;if(t<.3)e.dis=t/.3*.96;else if(!e.mvd){e.mvd=1;const b=P.yaw+Math.PI+rnd(.7,-.7),q={x:P.x+Math.sin(b)*2.1,z:P.z+Math.cos(b)*2.1};collide(q,.5);burst(14,e.x,1,e.z,2,DST,.10,.6,-1);e.x=q.x;e.z=q.z;e.px=q.x;e.pz=q.z;e.cl&&e.cl.forEach(c=>c.on=0);e.ft.forEach(f=>f.on=0);e.yaw=toYaw(e,P);burst(14,e.x,1,e.z,2,DST,.10,.6,-1)}else if(t<.62){e.dis=cl(.96-(t-.32)/.3,0,1);e.yaw=toYaw(e,P)}else{e.dis=0;e.mvd=0;begin(e,'stab')}break}
 case'run':{e.ht+=dt;const v=RUNV;if(!e.ps1)e.yaw+=cl(angd(e.yaw,ty),-dt*2.6,dt*2.6);e.mvx=Math.sin(e.yaw)*v;e.mvz=Math.cos(e.yaw)*v;if(!e.sw&&d<3){e.sw=1;SFX.swing(0)}if(!e.ps1&&d<1.75){e.ps1=1;strike(e,11+wave*.4,{stag:1})}else if(!e.ps1&&d<4&&Math.abs(angd(e.yaw,ty))>1.5)e.ps1=1;if(Math.random()<.4)burst(1,e.x,.08,e.z,1,DST,.05,.4,2);if(e.ht>1.9||e.ps1&&d>5||Math.hypot(e.x,e.z)>AR-1){e.mvx*=.4;e.mvz*=.4;calm(e,rnd(1.6,.6))}break}
 case'rush':{e.ht+=dt;if(e.ht<.55){e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*6);if(e.ht>.1&&!e.g1){e.g1=1;const h=bpos(e.M,3);glint(-h[0],h[1],h[2],1);SFX.beast()}}else{const v=12.5;e.mvx=Math.sin(e.yaw)*v;e.mvz=Math.cos(e.yaw)*v;e.yaw+=cl(angd(e.yaw,ty),-dt*.9,dt*.9);if(!e.rh&&d<T.rad+.95&&!air){e.rh=1;strike(e,21+wave*.4,{stag:1})}for(const q of foes())if(q!==e&&!TY[q.ty].big&&dst(q,e)<1.4&&q.st!=='hurt'){q.kx=Math.cos(e.yaw)*6;q.kz=-Math.sin(e.yaw)*6;q.st='hurt';q.act=null;q.still=null;q.ht=.5;jolt(q,q.kx/6,q.kz/6,3)}
    const h=collide(e,T.rad);if(h){e.mvx=e.mvz=0;SFX.slam();shake=.9;quake(e.x,e.z,2);burst(40,e.x,1.4,e.z,5,DST,.12,.9,8);e.g1=e.rh=0;stun(e,2.8);msg('Зверь оглушён',.8);return}if(e.ht>1.55||Math.hypot(e.x,e.z)>AR-T.rad-.2){e.g1=e.rh=0;e.mvx*=.3;e.mvz*=.3;begin(e,'sweep')}}break}
 default:{e.cd-=dt;const all=E,busy=all.reduce((n,q)=>n+(['atk','rush','fade','run'].includes(q.st)&&!'amp'.includes(q.ty)?(TY[q.ty].big?1.5:1):0),0),tok=1.1+Math.min(4.4,wave*.34)+(moon?1:0)+(P.mono>6?1.2:0);let face=ty;
  if(P.st==='die'){mv=0}
  else if(e.ty==='a'){if(d<4.4){mv=e.spd;a=ty+Math.PI+e.side*.5;face=a;if(Math.hypot(e.x,e.z)>23.6){a=Math.atan2(-e.x,-e.z)+e.side*.9;face=a}if(e.cd<=-.8){begin(e,'atka');break}}else if(d>12)mv=e.spd,a=ty;else if(e.cd<=0){begin(e,'atka');break}else{mv=1.6;a=ty+e.side*1.45}if(Math.random()<dt*.35)e.side*=-1}
  else if(e.ty==='m'||e.ty==='p'){e.tp-=dt;if(e.ty==='m'&&d<3.4&&e.tp<=0){e.tp=rnd(5,3.2);burst(26,e.x,1.3,e.z,2.6,ORB,.05,.6,0);const s=Math.random()<.5?-1:1;for(let i=0;i<14;i++){const b=ty+s*(1.2+i*.15),q={x:P.x+Math.sin(b)*7.5,z:P.z+Math.cos(b)*7.5};if(Math.hypot(q.x,q.z)<23&&!pitAt(q.x,q.z,.6)&&!cols.some(c=>Math.hypot(c[0]-q.x,c[1]-q.z)<c[2]+.7)){e.x=e.px=q.x;e.z=e.pz=q.z;e.cl.forEach(c=>c.on=0);break}}burst(26,e.x,1.3,e.z,2.6,ORB,.05,.6,0);SFX.orb();e.cd=Math.min(e.cd,.4);break}
   if(e.cd<=0){if(e.ty==='p'&&foes().some(q=>q!==e&&!q.ward&&q.ty!=='p')){begin(e,'bless');break}if(d<11){begin(e,'atkm');break}}if(d<6){mv=e.spd;a=ty+Math.PI+e.side*.7;if(Math.hypot(e.x,e.z)>23.4)a=Math.atan2(-e.x,-e.z)+e.side*.9;if(e.ty==='p')face=a}else if(d>10)mv=e.spd,a=ty;else{mv=1.3;a=ty+e.side*1.5}if(Math.random()<dt*.3)e.side*=-1}
  else{const want=PICK[e.ty],reach={b:2.5,g:3.0,s:2.5,f:3.1,k:3.2,r:3.5,w:3.4}[e.ty];
   if(e.boss&&e.hp<e.mhp*(e.ph3?.33:.66)&&e.ph3<2){e.ph3++;begin(e,'howl');break}
   if(maybeGuard(e,d))break;
   if(P.st==='atk'&&P.at<.25&&d<2.9&&!e.dd&&(e.ty==='b'||e.ty==='s'||e.ty==='f')){e.dd=1;if(Math.random()<Math.min(.08+wave*.018,.32)){hop(e,ty);break}}if(P.st!=='atk')e.dd=0;
   if(e.cd<=0&&busy<tok&&time-lastB>.26){
    if('sb'.includes(e.ty)&&d>4.6&&d<13&&(e.ty==='s'||wave>4)&&Math.random()<dt*(e.ty==='s'?3:.35)){e.st='run';e.ht=0;e.act=null;e.ps1=e.sw=0;e.yaw=ty;lastB=time;SFX.effort();break}
    if(e.ty==='s'&&wave>7&&d<4.6&&d>2.4&&Math.random()<dt*1.2){e.st='fade';e.ht=0;e.mvd=0;SFX.orb();break}
    if(e.ty==='r'&&d>5&&d<13&&Math.random()<dt*1.6){e.st='rush';e.ht=0;e.act=null;break}
    if(e.ty==='w'&&d<9&&d>3.6&&Math.random()<dt*2.4||e.ty==='f'&&d<6&&d>3.2&&Math.random()<dt*1.4){begin(e,want(e,d));break}
    if(d<=reach){begin(e,want(e,d));break}mv=e.spd*(d>5?1.2:1);a=ty}
   else if(d>5.6){mv=e.spd*(d>9?1.2:.95);a=ty}else{// circle the god and wait for an opening
    const ring=R?3.6:e.ty==='g'?3.2:4.1;if(d>ring+.5){mv=e.spd*.6;a=ty+e.side*.5}else if(d<ring-.7){mv=1.9;a=ty+Math.PI-e.side*.7}else{mv=1.5;a=ty+e.side*1.45}if(Math.random()<dt*.35)e.side*=-1}}
  if(e.st!=='move'){break}
  // nobody waits behind a stake or a column: whoever is stopped goes around
  if(mv>1){const v=Math.hypot(e.x-(e.lx0??e.x),e.z-(e.lz0??e.z))/Math.max(dt,.001);e.stk=v<mv*.35?(e.stk||0)+dt:Math.max(0,(e.stk||0)-dt*2);if(e.stk>.45){e.stk=0;e.slp=1.1;e.side*=-1}}e.lx0=e.x;e.lz0=e.z;if(e.slp>0){e.slp-=dt;a+=e.side*1.45;mv=Math.max(mv,e.spd*.8)}
  if(e.lost&&mv)mv*=.8;const run=mv>e.spd*.85&&Math.abs(angd(a,ty))<.5;e.yaw+=angd(e.yaw,run?a:face)*Math.min(1,dt*(R?4.5:7))}}
 if(e.st!=='rush'&&e.st!=='run'){const k=1-Math.exp(-dt*7),go=e.st==='move'||e.st==='rise';e.mvx+=((go?Math.sin(a)*mv:0)-e.mvx)*k;e.mvz+=((go?Math.cos(a)*mv:0)-e.mvz)*k}
 if(e.gone)return;for(const q of E)if(q!==e&&!q.gone){const x=e.x-q.x,z=e.z-q.z,l=Math.hypot(x,z),m=T.rad+TY[q.ty].rad+.34;if(l<m&&l>0){const w=TY[q.ty].rad>T.rad?.7:.3;e.x+=x/l*(m-l)*w;e.z+=z/l*(m-l)*w}}
 const m=T.rad+.66;if(d<m&&P.st!=='die'&&P.st!=='dash'&&!air&&!e.fly){e.x-=(P.x-e.x)/d*(m-d);e.z-=(P.z-e.z)/d*(m-d)}
 doom(e);if(!e.gone&&e.st!=='hless')collide(e,T.rad,e.fly||Math.hypot(e.kx,e.kz)>4&&!R&&e.st!=='hop'&&e.st!=='atk')}
/* fingers forget the weapon */
function tearLoose(e){const h=e.hid.slice();if(BD[e.ty].lod[0].has.has(18)&&!e.hid[18])mkRag(e,rnd(1,-1),.5,rnd(1,-1),{only:[7],noCloth:1});e.hid.set(h);e.hid[18]=1}

/* ---------- one step of the world ---------- */
let perkT=0,heartT=0,hsC=0;
/* is a blow about to land on him? */
function threat(){const s=.40;for(const t of tele)if(t.T-t.t<s&&t.T-t.t>-.02&&Math.hypot(t.x-P.x,t.z-P.z)<t.r+.25)return t.e||1;for(const w of shots)if(!w.own&&w.k!=='wave'){const x=P.x-w.x,z=P.z-w.z,d=Math.hypot(x,z);if(d<(w.k==='orb'?2.6:5.5)&&(x*w.vx+z*w.vz)>d*Math.hypot(w.vx,w.vz)*.94)return w}
 for(const e of E){if(e.st==='rush'&&e.ht>.4&&dst(e,P)<7)return e;if(e.st!=='atk'||e.fe>0)continue;const A=AT[e.an],k=A.sp||1;for(const v of A.ev)if(v[1]==='h'&&v[0]>e.at&&(v[0]-e.at)/k<s&&dst(e,P)<v[2]+.9)return e}return null}
/* the first time something new can be done, its button is shown; the fight never waits */
const LESSON={hit:['Бей','atk','ЛКМ'],ctr:['Белый крест: ответь','ans','E'],dash:['Этот удар не отбить: уйди','dsh','Shift'],exec:['На коленях: казни','atk','ЛКМ'],chain:['Цепь','par','ПКМ']},MAC=matchMedia('(hover:hover) and (pointer:fine)').matches;
let known={},lesson='',lesT=0,ansL=[],chG=null,thr=null;try{known=JSON.parse(localStorage.getItem('godKnows')||'{}')}catch(e){}
function coached(k){if(lesson!==k&&!(k==='hit'&&lesson==='exec'))return;known[lesson]=(known[lesson]||0)+1;try{localStorage.setItem('godKnows',JSON.stringify(known))}catch(e){}endLesson()}
function endLesson(){lesson='';lesT=0;$('tip').className='';for(const i of['atk','dsh','par','ans'])$(i).classList.remove('now')}
function teach(k){const L=LESSON[k];lesson=k;lesT=1.8;$('tip').textContent=L[0]+(MAC?': '+L[2]:'');$('tip').className='on';$('msg').className='';$(L[1]).classList.add('now')}
function coach(raw){ansL=P.st==='die'?[]:strikers();thr=P.st==='die'||P.inv>0?null:ansL[0]||threat();chG=null;if(P.ccd<=0&&P.st!=='die'){let s=1e9;for(const e of foes()){const d=dst(e,P);if(d<1.7||d>10||!chainGoal(e))continue;const c=d+Math.abs(angd(cam.yaw,toYaw(P,e)))*4;if(c<s&&Math.abs(angd(cam.yaw,toYaw(P,e)))<1.3){s=c;chG=e}}}
 if(window.TEST&&!window.COACH)return;if(lesson&&lesson!=='dash'&&lesson!=='ctr'&&thr&&P.st!=='exec'&&(known.ctr||0)<1)endLesson();
 if(lesson){if((lesT-=raw)<=0||!E.length)endLesson();else return}
 const n=foes(),un=k=>(known[k]||0)<1,near=n.some(e=>dst(e,P)<3.4);
 if(un('ctr')&&ansL.length&&P.st!=='exec')teach('ctr');else if(un('dash')&&thr&&!ansL.length&&P.ch>=1&&P.st!=='exec'&&P.st!=='dash')teach('dash');else if(un('exec')&&n.some(e=>e.st==='stun'&&!e.lock&&dst(e,P)-TY[e.ty].rad<3.2)&&P.st!=='exec')teach('exec');else if(un('chain')&&chG&&P.st==='move'&&dst(chG,P)>2.4)teach('chain');else if(un('hit')&&near)teach('hit')}
function update(dt){const raw=dt;if(mode==='play')coach(raw);if(slow>0){slow-=dt;dt*=.26}time+=dt;mood(raw);for(const g of ghosts)g.dis+=dt*2.2;ghosts=ghosts.filter(g=>g.dis<1);if(lensT>0){lensT-=dt*.55;if(lensT<=0)lx2.clearRect(0,0,lens.width,lens.height)}
 if(msgT>0&&(msgT-=raw)<=0)$('msg').className='';flash=Math.max(0,flash-raw*3);shake=Math.max(0,shake-raw*2.6);punch*=Math.exp(-raw*7);cam.zk+=(cam.zt-cam.zk)*(1-Math.exp(-raw*(cam.zt<1?6:3.4)));for(const k of['kx','ky','kz'])cam[k]*=Math.exp(-raw*9);
 if(mode==='perk'){cam.yaw+=dt*.12;animate(P,dt);cloth(P,dt,0,0);updParts(dt);updSouls(dt);updRags(dt);return}
 const K=inp.keys;if(!inp.touch){inp.x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0);inp.y=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)}if(K.KeyZ)cam.yaw+=raw*2;if(K.KeyX)cam.yaw-=raw*2;
 for(const g of glints)g.t+=dt*3.2;while(glints.length&&glints[0].t>1)glints.shift();for(const g of rings)g.t+=dt*3.6;while(rings.length&&rings[0].t>1)rings.shift();for(const t of trail)t.t+=raw;while(trail.length&&trail[0].t>.13)trail.shift();
 /* a blow bites for an instant; many blows at once never add up to a stutter */
 if(hsC>0){hsC-=raw;hitstop=0}else if(hitstop>0){hitstop=Math.min(hitstop,.05)-raw;if(hitstop<=0)hsC=.16;return}
 if(mode==='menu'){cam.yaw=2.80+.42*Math.sin(time*.22);animate(P,dt)}
 else{if(mode==='play'){tot+=dt;if((btT-=dt)<=0){btT+=moon?.150:.168;if(btT<0)btT=0;if(ac)SFX.beat(btI,1+(wave>2)+(wave>5));btI=(btI+1)%32}low=ss(.38,.12,P.hp/P.mx);if(low>.1&&(heartT-=raw)<0){heartT=.8;SFX.heart()}}
  if(cmbT>0&&(cmbT-=dt)<=0){cmb=0;$('cmb').className=''}
  if(P.st!=='die'){updP(dt);if(P.st!=='die'){animate(P,dt);if(P.cut)cutting();else if(P.st==='atk')P.tp=null}}
  const far=E.length>9;for(const e of E.slice()){if(e.gone)continue;updE(e,dt);if(e.gone)continue;e.wet.forEach((v,i)=>{e.wet[i]=Math.max(e.so*.55,v)});if(e.st==='rise'&&e.rt<0)continue;const o=e.act?null:e.still;if(e.st!=='stun'&&e.st!=='pull'&&e.st!=='hless')e.still=null;if(e.st==='stun'&&o){const s=Math.sin(time*2.6+e.slot);e.im[3]+=s*dt*3;e.im[1]+=Math.cos(time*1.9+e.slot)*dt*2}animate(e,dt)}
  updShots(dt);updSpears(dt);thrown();for(const g of rags)if(g.thr>0)g.thr-=dt;updRags(dt);updPools(dt);updSouls(dt);sk.t=Math.min(1,sk.t+dt/.9);for(const t of tele)t.t+=dt;tele=tele.filter(t=>!t.dead&&t.t<t.T+.2&&!(t.e&&(t.e.gone||t.e.st!=='atk')));E=E.filter(e=>!e.gone);
  for(const b of burn){b.t+=dt;if(Math.random()<dt*26)parts.push({x:b.x+rnd(.25,-.25),y:.1,z:b.z+rnd(.25,-.25),vx:0,vz:0,vy:rnd(2.4,1),c:SPK[Math.random()*3|0],s:.07,l:.5,g:-1});if((b.n-=dt)<=0){b.n=.3;for(const e of foes())if(Math.hypot(e.x-b.x,e.z-b.z)<.8+TY[e.ty].rad)hurtE(e,.35*P.fire*P.dm,{dx:0,dz:1,quiet:1,pierce:1,how:'none'})}}burn=burn.filter(b=>b.t<1.7);
  if(mode==='play'){if(queue.length)pump();else if(!E.length){nextWave-=dt;if(nextWave<=0&&P.st!=='exec'){if(wave>best){best=wave;try{localStorage.setItem('godArena',best)}catch(x){}}if(wave>0&&(wave%2===1||wave%10===0)&&perkAt!==wave){perkAt=wave;perkMenu()}else{spawnWave();nextWave=.6}}}}
  const lk=nearest(9);cam.free=Math.max(0,cam.free-raw);if(P.st==='exec'&&P.cine){const a=angd(cam.yaw,P.yaw+(cam.sg||1)*.75);cam.yaw+=a*Math.min(1,raw*2.2)}else if(lk&&!cam.free&&mode==='play'){const a=angd(cam.yaw,toYaw(P,lk));if(Math.abs(a)>.34)cam.yaw+=(a-Math.sign(a)*.34)*Math.min(1,raw*2.4)}}
 // cloth of those who are close; the rest every second frame
 cloths(dt);updParts(dt);const o=P.rag||P,s=1-Math.exp(-dt*9);cam.x+=(o.x+(P.mvx||0)*.10-cam.x)*s;cam.z+=(o.z+(P.mvz||0)*.10-cam.z)*s}
let fN2=0;function cloths(dt){fN2++;const wx=Math.sin(time*.4)*.6,wz=.4;if(!P.gone)cloth(P,dt,wx,wz);for(const e of E)if(e.cl&&(e.st!=='rise'||e.rt>=0)&&e.ld!==1)cloth(e,dt,wx,wz);else if(e.cl)e.cl.forEach(c=>c.on=0);for(const g of rags)if(g.cl&&(!g.rest||g.pin&&g.age<8))cloth(g,dt,wx,wz)}
