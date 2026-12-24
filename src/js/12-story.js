/* ---------- the tale: whom the priests called, who came, and who opened the door ----------
   On the night of the full moon the priests of the elves read the prayer to the god of light. One word was wrong.
   story.k: call (the summoning), teach (lessons on those who gave themselves), door (the traitor lets the elves in).
   story.cut: hands are off, the camera tells. Anything can be skipped. */
let story=null,gateK=1;
const CAP_=(s)=>{const c=$('cap');if(s){c.textContent=s;c.className='on'}else c.className=''},veil=k=>$('veil').style.opacity=k;
const cutOn=c=>{story.cut=c;document.body.classList.toggle('cut',!!c);if(c)letGo()};
/* those who kneel. cu: pray, give (stands and offers himself), mad (has understood), run (to the gate) */
function cult(x,z,cu,slow_){const e=placeE('p',{at:{x,z}});Object.assign(e,{cu,st:'move',dis:slow_?1:0,ti:[1.15,1.05,1.02],cd:99,sl:rnd(TAU),still:new Float32Array(IDLE.p),stillN:7,spd:0});e.hid[18]=1;e.yaw=toYaw(e,P);if(slow_)burst(20,x,.9,z,1.6,PALE,.06,.7,-2);return e}
const KNEE=pose('pel=0,.50,-.02;pp=.10;py=0;cy=0;cp=.12;hp=-.15;fl=-.13,.10,-.30;fr=.13,.10,-.30;tl=1.1;tR=1.1;yl=0;yr=0;gr=.34,1.02,.30;bd=0,1,.15;lh=-.34,1.02,.30;bl=0,1,.1'),
 BOW_=pose('pel=0,.42,-.14;pp=.55;py=0;cy=0;cp=1.02;hp=.35;fl=-.13,.10,-.32;fr=.13,.10,-.32;tl=1.1;tR=1.1;yl=0;yr=0;gr=.26,.12,.58;bd=0,.1,1;lh=-.26,.12,.58;bl=0,.1,1'),
 HIGH=pose('pel=0,.52,.0;pp=-.02;py=0;cy=0;cp=-.24;hp=-.50;fl=-.13,.10,-.30;fr=.13,.10,-.30;tl=1.1;tR=1.1;yl=0;yr=0;gr=.40,1.42,.14;bd=.2,1,-.1;lh=-.40,1.42,.14;bl=-.2,1,-.1'),
 GIVE=pose('pel=0,.885,-.02;pp=0;py=.05;cy=0;cp=-.16;hp=-.38;fl=-.11,.085,.05;fr=.12,.085,-.08;yl=-.1;yr=.35;gr=.56,1.16,.12;bd=.5,.3,.7;lh=-.56,1.16,.12;bl=-.6,.2,.6'),
 FEAR=pose('pel=0,.80,-.06;pp=.08;py=.2;cy=.1;cp=.36;hp=-.1;fl=-.13,.085,.12;fr=.15,.085,-.16;yl=0;yr=.5;gr=.20,1.30,.34;bd=-.2,.9,.3;lh=-.20,1.36,.34;bl=.2,.9,.2');
function acolyte(e,dt,ty){const t=time+e.sl,S=e.still||(e.still=new Float32Array(IDLE.p)),k=1-Math.exp(-dt*(e.cu==='pray'?2.6:5));e.dis=Math.max(0,e.dis-dt*1.8);let T=GIVE,sw=.02;
 if(e.cu==='pray'){const m=story&&story.awe?story.awe:.5+.5*Math.sin(time*1.15+e.sl*.12);T=W1;T.set(KNEE);lerpP(T,m>.5?BOW_:HIGH,Math.min(1,Math.abs(m-.5)*2.2));sw=.03}
 else if(e.cu==='mad')T=FEAR;
 else if(e.cu==='run'){const g=e.goal,a=Math.atan2(g.x-e.x,g.z-e.z),l=Math.hypot(g.x-e.x,g.z-e.z);e.yaw+=angd(e.yaw,a)*Math.min(1,dt*9);if(l>1.2){e.x+=Math.sin(a)*6.2*dt;e.z+=Math.cos(a)*6.2*dt;e.still=null;return}e.cu='pray2'}
 else if(e.cu==='pray2')T=HIGH;
 if(e.cu!=='pray2')e.yaw+=angd(e.yaw,ty)*Math.min(1,dt*(e.cu==='pray'?2:5));
 for(let i=0;i<NF;i++)S[i]+=(T[i]-S[i])*k;S[7]+=Math.sin(t*2.1)*sw*.10;S[8]=Math.sin(t*1.3)*sw;
 if(e.cu==='mad'&&(e.mt=(e.mt||0)+dt)>1.1&&!P.vic){/* he runs with a knife; he will come again until he is slipped or cut */e.mt=0;e.st='run';e.ht=0;e.act=null;e.still=null;e.ps1=e.cued=0;e.yaw=ty}}
const alive_=cu=>E.filter(e=>e.cu===cu&&alive(e)&&!e.gone);
/* a free place near him, d steps away, in front of the eye */
function spot(d,a){for(let i=0;i<14;i++){const b=cam.yaw+a+(i?rnd(i*.18,-i*.18):0),x=P.x+Math.sin(b)*d,z=P.z+Math.cos(b)*d;if(Math.hypot(x,z)<21&&!pitAt(x,z,1)&&!cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.8))return[x,z]}const b=Math.atan2(-P.x,-P.z);return[P.x+Math.sin(b)*d*.7,P.z+Math.cos(b)*d*.7]}
const say=(s,b,key,note)=>{const T=$('tip');T.textContent=s+(MAC&&key?': '+label(binds[key]):'');if(note){const n=document.createElement('small');n.textContent=note;T.append(n)}$('tip').className='on';for(const i of['atk','dsh','par','ans'])$(i).classList.toggle('now',i===b)};
const hush=()=>{$('tip').className='';for(const i of['atk','dsh','par','ans'])$(i).classList.remove('now')};
/* the lessons. in: prepare, go: every step of time, says whether it is learned */
const LES=[
 {in:s=>{s.x=P.x;s.z=P.z;s.way=0;say(MAC?'Ходи: '+['up','left','down','right'].map(k=>label(binds[k])).join(' ')+'. Мышь: обзор':'Левый палец: ходьба')},go:s=>{s.way+=Math.hypot(P.x-s.x,P.z-s.z);s.x=P.x;s.z=P.z;return s.way>4.5}},
 {in:s=>{s.k0=kills;const l=alive_('pray').sort((a,b)=>dst(a,P)-dst(b,P)).slice(0,3);l.forEach(e=>e.cu='give');say('Руби жреца','atk','atk')},go:s=>{if(alive_('give').length<1){const[x,z]=spot(3.5,rnd(.6,-.6));cult(x,z,'give',1)}return kills-s.k0>=3}},
 {in:s=>{s.n=0;for(const a of[-.35,0,.35]){const[x,z]=spot(6.5,a);cult(x,z,'give',1)}P.scd=0;say('Притяни щупальцем','ans','sac')},go:s=>{P.hg=0;if(!P.vic&&!s.n&&!alive_('give').length){const[x,z]=spot(6,0);cult(x,z,'give',1)}if(P.vic&&!s.n){s.n=1;for(let i=0;i<3;i++){const[x,z]=spot(5.5,(i-1)*.28);cult(x,z,'give',1)}say('Швырни его в толпу','atk','atk')}return s.n&&!P.vic&&P.st!=='skewer'}},
 {in:s=>{P.hp=Math.min(P.hp,P.mx-2);s.hp=P.hp;s.n=0;P.scd=0;say('Ты голоден! Притяни врага','ans','sac','Голод приходит за 15 убийств')},go:s=>{if(P.st!=='eat'&&s.n!==2)P.hg=P.hgn;if(!P.vic&&P.st!=='eat'&&!alive_('give').length){const[x,z]=spot(5,0);cult(x,z,'give',1)}if(P.vic&&s.n!==1){s.n=1;say('Съешь его','ans','sac','Съеденный враг возвращает жизнь')}else if(!P.vic&&s.n===1&&P.hp<=s.hp){s.n=0;say('Притяни врага ещё раз','ans','sac')}if(P.hp>s.hp){s.n=2;P.hg=0;return 1}return 0}},
 {in:s=>{s.n=0;P.wh=WHEEL;for(let i=0;i<8;i++){const a=i/8*TAU,x=P.x+Math.sin(a)*2.5,z=P.z+Math.cos(a)*2.5;if(!pitAt(x,z,.6)&&Math.hypot(x,z)<23)cult(x,z,'give',1)}say('Окружили! Круговой','par','spin','Заряжается за 8 убийств')},go:s=>{if(!s.n)P.wh=WHEEL;if(P.st==='spin')s.n=1;return s.n&&P.st!=='spin'}},
 {in:s=>{s.n=0;for(const e of alive_('give'))e.cu='pray';const[x,z]=spot(7.5,0);s.e=cult(x,z,'mad',1);say('Он бросается! Рывок','dsh','dash','От золотого круга можно только уйти')},go:s=>{if(P.st==='dash')s.n=1;if(!s.n&&(!s.e||s.e.gone)){const[x,z]=spot(7.5,0);s.e=cult(x,z,'mad',1)}if(s.n&&P.st!=='dash'){if(s.e&&!s.e.gone){s.e.cu='give';if(s.e.st==='run')s.e.st='move';s.e.mvx=s.e.mvz=0}return 1}return 0}}];
function begin_(){story={k:'call',t:0,cut:1,awe:0,seal:0,red:0,i:0,s:{},fx:0};document.body.classList.add('tale','cut');gateK=0;veil(1);P.gone=1;P.x=P.z=0;P.yaw=0;P.st='move';P.act=null;P.sink=-2.7;P.scd=0;P.wh=0;cam.yaw=.6;letGo();for(let i=0;i<11;i++){const a=(i+.5)/11*TAU;const e=cult(Math.sin(a)*4.1,Math.cos(a)*4.1,'pray');e.sl=i*.4;e.yaw=a+Math.PI}}
/* the camera of the tale: [second, turn, tilt, distance, height] */
const SHOT={call:[[0,.12,.02,.62,-.62,1],[3.9,.52,.05,.80,-.55,1],[4.01,2.35,.62,2.2,-.7],[8,2.75,.66,1.9,-.7],[8.01,3.05,.02,1.35,-.35],[10.6,3.15,-.06,1.12,.05],[10.61,2.86,-.05,.60,.10],[12.7,3.08,-.03,.36,.42],[12.71,.35,.30,1.35,0],[14.6,0,.38,1,0]],
 door:[[0,0,.12,1.15,-.1],[2.2,.16,.10,.95,-.1],[4.6,.10,.06,1.25,-.1]]};
function lens_(){if(!story||!story.cut)return;const S=SHOT[story.k],t=story.t;let i=0;while(i<S.length-2&&S[i+1][0]<=t)i++;const a=S[i],b=S[i+1],k=ssf(cl((t-a[0])/(b[0]-a[0]),0,1)),m=j=>mix(a[j],b[j],k);cam.yaw=m(1)+(story.k==='door'?story.a:0);cam.pitch=m(2);cam.zk=cam.zt=m(3);cam.ky=m(4);cam.free=2;if(story.k==='door'){cam.x=story.g.x*.86;cam.z=story.g.z*.86}else{const f=a[5]&&E[0]?1:0;cam.x=f?E[0].x*.95:P.x;cam.z=f?E[0].z*.95:P.z}}
const at_=(s,t,dt)=>s>=t&&s-dt<t;
function tale(dt){const s=story,t=s.t+=dt;P.streak=0;P.hp=Math.max(2,P.hp);
 if(s.k==='call'){veil(t<1.4?1-t/1.4:0);
  if(at_(t,.7,dt))CAP_('Ночь полной луны. Храм эльфов');if(at_(t,3.7,dt))CAP_('');if(at_(t,4.2,dt))CAP_('Жрецы зовут бога света');if(at_(t,6.2,dt))CAP_('');if(at_(t,6.6,dt))CAP_('Одно слово было не тем');if(at_(t,8.4,dt))CAP_('');
  if(at_(t,10.7,dt))CAP_('Отозвался бог крови');if(at_(t,13,dt))CAP_('');
  if(at_(t,.3,dt)||at_(t,3.4,dt)){ring('choir',1.3,.75);SFX.ward()}for(const q of[6.4,7.0,7.5,7.9])if(at_(t,q,dt))SFX.heart();
  /* the seal fills with white light; at the wrong word it stumbles, and what comes up is red */
  s.seal=t<6.2?ssf(t/4.6)*(.85+.15*Math.sin(t*5)):t<6.7?(Math.sin(t*47)>0?.9:.12):t<13?1:Math.max(0,1-(t-13)/1.6);s.red=ssf(cl((t-6.6)/1.5,0,1));if(at_(t,6.2,dt)){SFX.clang();SFX.sever();shake=.35}
  if(t<8.4&&Math.random()<dt*70&&room()){const a=rnd(TAU),r=Math.random()<.5?rnd(7.6,6.3):rnd(6);parts.push({x:Math.sin(a)*r,y:.05,z:Math.cos(a)*r,vx:0,vz:0,vy:rnd(1.9,.6),c:t>6.7?BLD[Math.random()*3|0]:PALE[Math.random()*3|0],s:rnd(.05,.025),l:rnd(1.6,.8),g:-.4})}
  if(t>6.9&&t<8.4){s.fx-=dt;while(s.fx<0){s.fx+=.06;const a=rnd(TAU),r=rnd(5);splash(Math.sin(a)*r,Math.cos(a)*r,-Math.sin(a),-Math.cos(a),2,.6)}}
  if(t>6.8&&t<8.4&&Math.random()<dt*30)spray(3,rnd(.5,-.5),.05,rnd(.5,-.5),0,.2,1.6+t*.3,3);
  if(at_(t,8.1,dt)){P.gone=0;P.dis=0;SFX.slam();shake=.9;quake(0,0,3.4,1);s.awe=.01}
  if(t>8.1&&t<10.3){P.sink=-2.7*(1-ssf((t-8.1)/2.1));if(Math.random()<dt*34)spray(6,rnd(.6,-.6),.05,rnd(.6,-.6),rnd(.5,-.5),rnd(.5,-.5),rnd(4.6,2.6),1.6);shake=Math.max(shake,.16);P.wet.fill(.9);for(const c of P.cl||[])if(P.sink<-1.2)c.on=0}
  if(at_(t,9.4,dt))SFX.slam();
  if(at_(t,10.35,dt)){P.sink=0;splash(0,0,1,0,14,3);splash(0,0,-1,0,14,3)}
  if(at_(t,10.75,dt)){act(P,'roar','heave');P.at=0;shake=.7;SFX.horn();SFX.slam()}
  if(t>10.75&&t<12.7)P.at=Math.min(P.at,.38);
  if(t>10.6)s.awe=Math.min(1,s.awe+dt*.9);
  if(t>=14.6)teachAll();return}
 if(s.k==='teach'){if(s.wait>0){if((s.wait-=dt)<=0){s.s={};LES[s.i].in(s.s)}return}if(LES[s.i].go(s.s)){hush();SFX.ready();s.i++;if(s.i>=LES.length)traitor();else s.wait=.9}return}
 if(s.k==='door'){const e=s.e,g=s.g;
  if(at_(t,.2,dt))CAP_('«Это не он…»');if(at_(t,2.5,dt))CAP_('«Стража! Остановите его!»');
  if(t>2.3&&t<3.5){gateK=Math.pow(ssf((t-2.3)/1.2),2);if(Math.random()<dt*40)burst(3,g.x*.97+rnd(.9,-.9),rnd(2.4,.3),g.z*.97+rnd(.9,-.9),2,TEAL,.06,.7,-1)}
  if(at_(t,3.3,dt)){gateK=1;SFX.horn();SFX.slam();shake=.6;burst(70,g.x*.95,1.3,g.z*.95,6,TEAL2,.07,.9,0);if(e&&!e.gone){const l=Math.hypot(e.x,e.z)||1,r=slay(e,'none',-e.x/l,-e.z/l,6);e.gone=1;splash(e.x,e.z,-e.x,-e.z,8,1.6)}for(let i=0;i<3;i++){const c=Math.cos(g.a),n=Math.sin(g.a),q=placeE('b',{at:{x:g.x*.965+c*(i-1)*.9,z:g.z*.965-n*(i-1)*.9}});q.rt=-i*.18;q.cd=2.2}}
  if(t>=5)finale()}}
/* lessons begin: the god stands among those who called another */
function teachAll(){const s=story;if(!s)return;s.k='teach';s.i=0;s.red=.40;s.wait=.5;s.awe=1;CAP_('');veil(0);P.gone=0;P.sink=0;P.dis=0;if(P.st==='heave')free(P);cutOn(0);cam.yaw=0;cam.pitch=.38;cam.ky=0;cam.zt=1;cam.zk=1;cam.free=0;setTimeout(()=>{if(story===s&&s.k==='teach')s.awe=0},2500)}
/* the last of them runs to a gate and lets the light in */
function traitor(){const s=story;s.k='door';s.t=0;hush();burstVic();dropChain();free(P);P.mvx=P.mvz=0;const g=GATES.map(g=>[g,Math.hypot(g.x-P.x,g.z-P.z)]).filter(q=>q[1]>11).sort((a,b)=>a[1]-b[1])[0][0];s.g=g;s.a=Math.atan2(g.x,g.z);
 for(const e of E)if(e.cu&&!e.gone)e.cu='pray';const L=alive_('pray').sort((a,b)=>Math.hypot(a.x-g.x,a.z-g.z)-Math.hypot(b.x-g.x,b.z-g.z));let e=L[0]||cult(g.x*.7,g.z*.7,'pray');e.x=g.x*.68;e.z=g.z*.68;e.px=e.x;e.pz=e.z;e.cl&&e.cl.forEach(c=>c.on=0);e.cu='run';e.st='move';e.goal={x:g.x*.90,z:g.z*.90};e.yaw=s.a;s.e=e;for(const q of E)if(q!==e&&Math.hypot(q.x-e.x,q.z-e.z)<4){q.gone=1}cutOn(1)}
/* everything the elves need to know: the door is open */
function finale(){const s=story;if(!s)return;known.temple=1;try{localStorage.setItem('godKnows4',JSON.stringify(known))}catch(e){}CAP_('');veil(0);hush();gateK=1;document.body.classList.remove('tale','cut');burstVic();dropChain();P.gone=0;P.sink=0;P.dis=0;P.mvx=P.mvz=0;free(P);
 // the faithful stay on their knees no longer: they are food for the first wave of blood
 for(const e of E)if(e.cu){e.gone=1;if(!e.dis)splash(e.x,e.z,rnd(1,-1),rnd(1,-1),6,1.2);burst(10,e.x,.6,e.z,2,PALE,.07,.5,-1)}
 P.hp=P.mx;P.wh=WHEEL;P.hg=0;P.streak=0;P.rg=0;P.wrath=0;P.scd=0;P.ch=P.mch;P.inv=1;cmb=cmbBest=0;$('cmb').className='';kills=0;$('kl').textContent=0;tot=0;wave=0;nextWave=.2;queue=[];cam.pitch=.38;cam.ky=0;cam.zt=1;cam.free=0;const e=E.find(q=>!q.gone);if(s.k==='door')cam.yaw=s.a;story=null;if(E.some(q=>!q.gone))spawnWave()}
