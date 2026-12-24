/* ---------- the beast folk ----------
   n goat-legged: a pack fighter with a cleaver. Now and then one lowers his horns and runs; a tree or a stone stops him cold.
   t bull: a great axe, and a charge that nothing turns. Whoever slips aside before a tree sees the bull break his head on it, and the tree falls.
   y shaman: beats his staff and the pack goes mad: quicker feet, quicker blows. When he dies, all he drove stand stunned. */
const HIDE=[[.17,.12,.09],[.10,.07,.055],[.26,.20,.15]],WDC=[[.34,.24,.15],[.20,.14,.09],[.52,.40,.27]],SPR=[[.42,1,.60],[.20,.62,.36],[.75,1,.78]];
function hint_(k,s){if((known['n_'+k]||0)>1||window.TEST)return 0;known['n_'+k]=(known['n_'+k]||0)+1;try{localStorage.setItem('godKnows4',JSON.stringify(known))}catch(e){}msg(s,2.4);return 1}
const NEWS={n:'Козлоноги!',t:'Бык! Замани его в дерево',y:'Шаман бесит стаю! Убей его'};
function frenzy(e){SFX.beast();ring('drum',1.2,.8,0,e);ring('tom',.9,.7,.16,e);ring('drum',1.2,.8,.32,e);rings.push({x:e.x,y:1.4,z:e.z,t:0,big:1});let n=0;for(const v of foes().sort((a,b)=>dst(a,e)-dst(b,e)))if(v!==e&&!v.boss&&v.ty!=='y'&&dst(v,e)<11&&n++<6){v.mad=6;burst(8,v.x,1.2,v.z,1.6,TEAL2,.06,.7,-1)}}
function woodTick(dt){if(ct)for(const e of E)if('cxvzulieod'.includes(e.ty)&&!e.met&&e.st==='move'&&dst(e,P)<11&&seen(e)){e.met=1;hint_(e.ty,NEWS[e.ty])}if(!wd)return;groveTick(dt);
 for(const e of E){if(TY[e.ty].kin&&!e.met&&e.st==='move'&&dst(e,P)<11&&seen(e)){e.met=1;hint_(e.ty,NEWS[e.ty])}
  if(e.mad>0){e.mad-=dt;e.cd-=dt*.7;if(Math.random()<dt*11&&room(300))parts.push({x:e.x+rnd(.25,-.25),y:rnd(1.9,.9),z:e.z+rnd(.25,-.25),vx:0,vz:0,vy:.8,c:TEAL2[Math.random()*2|0],s:.05,l:.5,g:-1})}
  /* the shield of a wild one is living bark: it grows again */
  if(e.ty==='g'&&e.noSh&&e.st==='move'&&(e.sht=(e.sht||0)+dt)>5.5){e.sht=0;e.noSh=0;e.hid[19]=0;SFX.tear();burst(18,e.x,1.1,e.z,2.4,WDC,.07,.6,6)}}}
/* the drum falls silent */
function felled(e){if(e.ty!=='y')return;SFX.pop();rings.push({x:e.x,y:1.3,z:e.z,t:0,big:1});for(const v of foes())if(v!==e&&!TY[v.ty].big&&(v.mad>0||dst(v,e)<4.5)){const x=v.x-e.x,z=v.z-e.z,l=Math.hypot(x,z)||1;v.mad=0;stagger(v,rnd(2.0,1.5),x/l,z/l,2)}}
/* the wild elves fight in their own way: the blade leaps from afar, the archer looses a fan of thorns, the knight shakes the ground */
{const pb=PICK.b;PICK.b=(e,d)=>wd&&d>4.2&&d<8.5&&Math.random()<.07&&!E.some(q=>q!==e&&q.an==='b3'&&q.st==='atk')?'b3':pb(e,d)}
/* who comes in the forest */
const WOODS={ev:{7:['Стадо','nnnnnnnnbbb'],9:['Бубны войны','yyynnnbbb'],12:['Бычья ярость','ttnnnnyb'],14:['Дикая охота','kkggbbbbynn']},intro:{1:'nn',2:'nnn',3:'y',4:'t',6:'yg',8:'tk',11:'ty'},mix:()=>({n:3.6,b:2.6,y:wave>3?.6:0,t:wave>5?.42:0,a:wave>4?.7:0,g:wave>4?.9:0,k:wave>7?.25:0,s:wave>7?.45:0,f:wave>9?.45:0,m:0})};
