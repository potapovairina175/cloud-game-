/* ---------- the hard way ----------
   Not quicker and not stronger: they think. Every blow keeps its raised arm and its sign, every shot its drawn bow.
   What they have learned: to strike when the god has missed or spent his dash; to come from two sides, the one behind him first; not to stand in a heap;
   to step back from a blade that is already falling; to cover their own; to shoot when he is busy with somebody at his throat, and past a friend's back.
   Not everybody is clever. In the first waves it is every second man, later most of them */
const TAC={t:0,open:-9,ps:'',back:0,front:0,go:0,run:0,dsh:-9,va:0},FIGHT_='bcgvfkdo',COVER_='gvokdc',FRAIL_='axmpeu';
const bear_=e=>Math.atan2(e.x-P.x,e.z-P.z);
const clever=()=>HC()&&!window.NOHARD;
function hardTick(dt){if(!clever()||MAW){TAC.ps=P.st;return}
 /* he has struck the air, or his dash is spent */const s=P.st;if(s!==TAC.ps){if(TAC.ps==='dash'||TAC.ps==='atk'&&s==='move'&&P.hit&&!P.hit.size)TAC.open=time;if(s==='dash')TAC.dsh=time;TAC.ps=s}
 /* does he keep his course? the archers watch it */{const v=Math.hypot(P.mvx||0,P.mvz||0),a=Math.atan2(P.mvx||0,P.mvz||0);TAC.run=v>3&&s!=='atk'?Math.abs(angd(TAC.va,a))<.5?TAC.run+dt:0:0;if(!(TAC.run>0))TAC.va=a;else TAC.va+=angd(TAC.va,a)*Math.min(1,dt*3)}
 if((TAC.t-=dt)>0)return;TAC.t=.32;const L=[];let ring=0,old=0;TAC.back=TAC.front=0;for(const e of E){e.grd_=null;if(e.boss||!alive(e)||!FIGHT_.includes(e.ty))continue;const d=dst(e,P);if(d>15)continue;const b=Math.atan2(e.x-P.x,e.z-P.z);L.push([b,e]);if(d>8.5)continue;if(d>5&&e.st==='move'){ring++;old=Math.max(old,e.hld||0)}if(d<5.5){if(Math.abs(angd(P.yaw,b))>1.8)TAC.back++;else TAC.front++}}
 /* they gather out of his reach and go in together */if(time>TAC.go&&(ring>=Math.min(6,3+wave*.2)||old>1.5))TAC.go=time+1.9;
 /* a ring: everybody has a place of his own round the god, the nearest to where he already is, and runs to it and not to the heap */L.sort((a,b)=>a[0]-b[0]);{const n=L.length,st=TAU/Math.max(n,1);let x=0,z=0;for(let i=0;i<n;i++){const o=L[i][0]-i*st;x+=Math.sin(o);z+=Math.cos(o)}const o=Math.atan2(x,z);for(let i=0;i<n;i++)L[i][1].slA=n>2?L[i][0]+cl(angd(L[i][0],o+i*st),-1.5,1.5):null}
 /* he goes for one who cannot defend himself: the nearest shield steps in between */const v=Math.hypot(P.mvx||0,P.mvz||0);if(v>2){const a=Math.atan2(P.mvx,P.mvz);let w=null,m=7.5;for(const e of E)if(alive(e)&&FRAIL_.includes(e.ty)){const d=dst(e,P);if(d<m&&d>2.4&&Math.abs(angd(a,toYaw(P,e)))<.42){m=d;w=e}}
  if(w){let g=null,q=6;for(const[,e]of L)if(COVER_.includes(e.ty)&&e.st==='move'){const d=dst(e,w)+(e.ty==='c'?2:0);if(d<q){q=d;g=e}}if(g)g.grd_=w}}}
/* somebody of his own stands on the way of the shot */
const inLane=e=>{const X=P.x-e.x,Z=P.z-e.z,l=Math.hypot(X,Z)||1,x=X/l,z=Z/l;for(const v of E){if(v===e||!alive(v)||v.fly)continue;const a=v.x-e.x,b=v.z-e.z,f=a*x+b*z;if(f>.6&&f<l-1.6&&Math.abs(a*z-b*x)<TY[v.ty].rad+.12)return 1}return 0};
/* one, two: the second blow comes from the other side, a little after the first, and has a sign of its own. There is always time to answer both */
const pincer=()=>{const e=TAC.cur;return e&&TAC.lb!=null&&!TAC.pn&&Math.abs(angd(TAC.lb,bear_(e)))>1.35?.62:1},struck_=()=>{const e=TAC.cur;if(!e||!clever())return;const b=bear_(e);TAC.pn=TAC.lb!=null&&!TAC.pn&&Math.abs(angd(TAC.lb,b))>1.35?1:0;TAC.lb=b};
function tact(e,dt,d,ty,ok){TAC.cur=e;if(!clever()||P.wrath>0)return 0;if(e.wis===undefined)e.wis=Math.random()<Math.min(.85,.45+wave*.025)?1:0;
 const op=time-TAC.open;if(e.boss){if(op<.3&&e.cd<.45&&d<5)e.cd=Math.min(e.cd,.05);return 0}if(!e.wis)return 0;
 if(ARCH_.includes(e.ty)){/* while others hold him he is not looking at the bow */if(!ok&&e.cd<.85&&(op<.35||lastT>time+.25&&time-lastA>.45))e.cd=0;if(ok&&d>4&&d<16){if((e.hb_||0)<.45&&inLane(e)){e.hb_=(e.hb_||0)+dt;return[e.spd*.9,ty+e.side*1.5,ty]}}else if(!ok)e.hb_=0;return 0}
 if(!FIGHT_.includes(e.ty))return 0;const big=TY[e.ty].big,B=Math.abs(sideOf(e));
 if(op<.35&&d<4.8&&e.cd<.5&&e.opn_!==TAC.open){e.opn_=TAC.open;e.cd=0}
 if(e.grd_&&!e.grd_.gone&&d>2.6){const w=e.grd_,a=Math.atan2(P.x-w.x,P.z-w.z),x=w.x+Math.sin(a)*1.5,z=w.z+Math.cos(a)*1.5,q=Math.hypot(x-e.x,z-e.z);if(q>.6)return[Math.min(e.spd*1.25,q*4),Math.atan2(x-e.x,z-e.z),ty]}
 /* the blade is already on its way: half a step back, and not every time */
 if(!ok&&!big&&e.slot*3.7%1<.4&&d>2.6&&d<3.1&&e.cd>.5&&swings(e)){if(!(time<(e.bk_||0))){e.bk_=time+3.6;e.bku=time+.30}if(time<e.bku)return[e.spd,ty+Math.PI-e.side*.4,ty]}
 if(ok&&d<5){
  /* two knights do not push through one door */if(big&&B<1.2&&(e.rnd_||0)<1.5){let o=null;for(const v of E)if(v!==e&&alive(v)&&TY[v.ty].big&&!v.boss&&dst(v,P)<d&&Math.abs(sideOf(v))<1.3){o=v;break}if(o){e.rnd_=(e.rnd_||0)+dt;return[e.spd*1.05,ty+e.side*(d<3?1.7:1.25),ty]}}}
 else if(!ok)e.rnd_=0;
 if(e.slA!=null&&d>(ok?4.6:3.3)&&d<15&&P.st!=='eat'){e.fan=0;let R=ok?3.0:3.7;if(d<8.6){if(time>TAC.go&&!((e.hlT||0)>time)){e.hld=(e.hld||0)+dt;R=6.3;if(e.hld>1.8){e.hld=0;e.hlT=time+5}}else if(TAC.go>time){e.hld=0;e.hlT=TAC.go+3}}
  /* round him, never through him */const b=bear_(e),t=b+cl(angd(b,e.slA),-.75,.75),x=P.x+Math.sin(t)*R,z=P.z+Math.cos(t)*R,q=Math.hypot(x-e.x,z-e.z);if(rim(x,z)>.8&&q>.7)return[Math.min(e.spd*(d>7?1.32:d>5?1.1:.95),q*3.5),Math.atan2(x-e.x,z-e.z),ty]}
 return 0}
for(const k of['b','c','g','v','f','k','d','o','a','x','m','lord','w','giant','inq','king','queen','druid']){const w0=WAYS[k];WAYS[k]=(e,dt,d,ty,ok)=>tact(e,dt,d,ty,ok)||(e.st==='move'&&w0?w0(e,dt,d,ty,ok):0)}
