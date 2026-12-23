/* ---------- those who live in the forest ----------
   n crawler: comes up from the earth beside him and takes him by the leg. The grip does not wound, it holds; a dash tears it.
     Whoever is held can be wounded, by the crawler too.
   y mushroom: throws spores. The cloud wounds only the one who stays in it, but elves inside it go mad and quick.
     Cut the mushroom among them and all who stand near are stunned.
   t the old one: wakes the roots under his feet, three times in a row. Roots do not choose: elves die on them as well. */
const WDC=[[.34,.24,.15],[.20,.14,.09],[.52,.40,.27]],SPR=[[.42,1,.60],[.20,.62,.36],[.75,1,.78]];
let clouds=[];
/* a free place in the earth, between r0 and r1 steps from him */
function nook(r0,r1){for(let i=0;i<24;i++){const a=rnd(TAU),d=rnd(r1,r0),x=P.x+Math.sin(a)*d,z=P.z+Math.cos(a)*d;if(Math.hypot(x,z)<23&&!cols.some(c=>Math.hypot(c[0]-x,c[1]-z)<c[2]+.7))return{x,z}}return{x:P.x*.6+rnd(2,-2),z:P.z*.6+rnd(2,-2)}}
function hint_(k,s){if((known['n_'+k]||0)>1||window.TEST)return;known['n_'+k]=(known['n_'+k]||0)+1;try{localStorage.setItem('godKnows4',JSON.stringify(known))}catch(e){}msg(s,2.4)}
/* up from below: the earth stirs, then hands, then teeth */
function unearth(e,dt,ty){const t0=e.rt;e.rt+=dt;e.yaw=ty;if(e.rt<0){if(e.rt>-.65&&Math.random()<dt*46)burst(2,e.x+rnd(.4,-.4),.05,e.z+rnd(.4,-.4),1.5,WDC,.07,.4,6);return}if(t0<0){e.dis=0;e.fl=0;SFX.thud(0);SFX.tear();burst(18,e.x,.1,e.z,3.2,WDC,.09,.6,8);e.cl&&e.cl.forEach(c=>c.on=0)}
 const u=Math.min(1,e.rt/.55);e.hy=-1.55*(1-ssf(u));if(u>=1){e.hy=0;calm(e,rnd(.8,.25))}}
function dive(e){burst(20,e.x,.15,e.z,3,WDC,.09,.6,8);SFX.thud(0);const q=nook(3.6,5.8);e.x=e.px=q.x;e.z=e.pz=q.z;e.mvx=e.mvz=e.kx=e.kz=0;e.st='rise';e.act=null;e.still=null;e.rt=-.75;e.dis=1;e.dug=time}
/* the grip. 2: it closed on nothing */
function snare(e){if(P.inv>0||P.wrath>0||P.st==='die'||['dash','spin','maul','exec','eat'].includes(P.st)||first(e))return 2;P.snr=1.5;P.mvx*=.2;P.mvz*=.2;SFX.tear();SFX.thud(1);burst(16,P.x,.2,P.z,2.4,WDC,.08,.5,6);jolt(P,Math.sin(e.yaw),Math.cos(e.yaw),1,0);hint_('hold','Корни держат! Рвись рывком');return 1}
/* returns 1 when it has done something of its own */
function woodStep(e,dt,d){if(e.ty==='n'){if(e.cd<0&&time-(e.dug??-9)>5&&(d>8.5||d>5&&Math.random()<dt*.35)){dive(e);return 1}}
 else if(e.ty==='t'&&!e.met){e.met=1;hint_('t','Древень! Следи за землёй')}else if(e.ty==='y'&&!e.met){e.met=1;hint_('y','Споры! Не стой в тумане')}return 0}
const rootsUp=e=>{SFX.slam();shake=Math.max(shake,.5);const n=wave>9?4:3;for(let i=0;i<n;i++)falls.push({t:-i*.52,T:.98,r:1.45,s:.45,root:1})};
/* where the roots break through */
function rootBurst(x,z,r){for(let i=0;i<9;i++){const a=i/9*TAU+rnd(.3),d=i?rnd(r*.85,r*.25):0;spears.push({x:x+Math.sin(a)*d,z:z+Math.cos(a)*d,t:-d*.03,h:rnd(2.1,1.3)*(1-d/r*.35),lx:Math.sin(a)*rnd(.4,.1),lz:Math.cos(a)*rnd(.4,.1),w:1,s:rnd(9),tame:1,wood:1})}burst(22,x,.2,z,4.5,WDC,.10,.7,8)}
function spore(e){const m=e.y||0,q={x:P.x+(P.mvx||0)*.45+rnd(.5,-.5),z:P.z+(P.mvz||0)*.45+rnd(.5,-.5)},h=bpt(e.M,18,0,.8,0);clouds.push({x:q.x,z:q.z,r:1.75,t:-.95,T:5.2,a:[-h[0],h[1],h[2]]});if(clouds.length>5)clouds.shift();SFX.orb()}
function woodTick(dt){if(P.snr>0){P.snr-=dt;if(P.st==='dash')P.snr=0;if(P.snr<=0)burst(10,P.x,.4,P.z,2.6,WDC,.07,.5,8)}
 let inn=0;for(const c of clouds){const t0=c.t;c.t+=dt;if(c.t<0){const k=1+c.t/.95;for(let i=0;i<2;i++)if(room())parts.push({x:mix(c.a[0],c.x,k),y:mix(c.a[1],.2,k)+Math.sin(k*Math.PI)*2.2,z:mix(c.a[2],c.z,k),vx:rnd(.4,-.4),vz:rnd(.4,-.4),vy:rnd(.4,-.4),c:SPR[i],s:.09,l:.35,g:0});continue}
  if(t0<0){SFX.pop();burst(30,c.x,.3,c.z,3.4,SPR,.09,.9,-1)}
  if(Math.random()<dt*42*gfx&&room(200)){const a=rnd(TAU),d=Math.sqrt(Math.random())*c.r;parts.push({x:c.x+Math.sin(a)*d,y:rnd(.5,.05),z:c.z+Math.cos(a)*d,vx:rnd(.2,-.2),vz:rnd(.2,-.2),vy:rnd(.9,.3),c:SPR[Math.random()*3|0],s:rnd(.10,.04),l:rnd(1.5,.7),g:-.1})}
  if(Math.hypot(P.x-c.x,P.z-c.z)<c.r){inn=1;P.poi=(P.poi||0)+dt;if(P.poi>1.05){P.poi=0;strike({x:c.x+.01,z:c.z,ty:'b'},{unp:1})}}
  for(const e of E)if(!TY[e.ty].wood&&!e.boss&&Math.hypot(e.x-c.x,e.z-c.z)<c.r+.2){e.mad=1.2;e.cd-=dt*.7}}
 if(!inn)P.poi=Math.max(0,(P.poi||0)-dt*2);clouds=clouds.filter(c=>c.t<c.T);for(const e of E)if(e.mad>0){e.mad-=dt;if(Math.random()<dt*9&&room(300))parts.push({x:e.x+rnd(.25,-.25),y:rnd(1.8,.8),z:e.z+rnd(.25,-.25),vx:0,vz:0,vy:.6,c:SPR[0],s:.05,l:.6,g:0})}}
/* chips instead of iron; the mushroom bursts and takes the breath of all who stand near */
function felled(e){if(!TY[e.ty].wood)return;const b=TY[e.ty].big;burst(b?46:16,e.x,b?1.8:1,e.z,b?5:3.6,WDC,.11,.9,9);SFX.bones();if(e.ty==='y'){SFX.pop();burst(50,e.x,1.2,e.z,5,SPR,.10,.9,-.5);rings.push({x:e.x,y:1.2,z:e.z,t:0});for(const v of foes())if(v!==e&&!TY[v.ty].big&&dst(v,e)<4.6){const x=v.x-e.x,z=v.z-e.z,l=Math.hypot(x,z)||1;stagger(v,rnd(2.0,1.5),x/l,z/l,2)}}}
/* who comes in the forest: the wood and the elves together */
const WOODS={ev:{7:['Земля шевелится','nnnnnnnnbbb'],9:['Гнилое дыхание','yyybbbbnn'],12:['Старый лес','ttnnnnyb'],14:['Последний поход эльфов','kkggbbbbynn']},intro:{1:'n',2:'nn',3:'y',4:'t',6:'yg',8:'tk',11:'ty'},mix:()=>({n:3.0,b:3.2,y:wave>3?.8:0,t:wave>5?.40:0,a:wave>4?.7:0,g:wave>4?.9:0,k:wave>7?.25:0,s:wave>7?.45:0,f:wave>9?.45:0,m:0})};
