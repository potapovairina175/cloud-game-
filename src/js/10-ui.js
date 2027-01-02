const inp={x:0,y:0,keys:{},cx:0};
/* ---------- keys: every deed has one key of the player's choice; the old spare keys work until they are given away ---------- */
const DEEDS=[['atk','Удар','M0'],['sac','Щупальце и еда','M2'],['dash','Рывок','ShiftLeft'],['spin','Круговой','KeyE'],['up','Вперёд','KeyW'],['down','Назад','KeyS'],['left','Влево','KeyA'],['right','Вправо','KeyD'],['pause','Пауза','KeyP']],SPARE={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Space:'dash',ShiftRight:'dash',KeyK:'dash',KeyF:'spin',KeyI:'spin',KeyQ:'sac',KeyL:'sac',KeyJ:'atk'};
let binds={},sens=1,wait_=null;const std=()=>{binds={};for(const d of DEEDS)binds[d[0]]=d[2]};std();try{const q=JSON.parse(localStorage.getItem('godKeys')||'null');if(q){for(const k in binds)if(typeof q.b[k]==='string')binds[k]=q.b[k];sens=cl(+q.s||1,.2,3)}}catch(e){}
const deed=c=>{for(const k in binds)if(binds[k]===c)return k;return SPARE[c]||null},held=k=>{for(const c in inp.keys)if(inp.keys[c]&&deed(c)===k)return 1;return 0};
const NAME={M0:'ЛКМ',M1:'Колесо',M2:'ПКМ',M3:'Мышь 4',M4:'Мышь 5',Space:'Пробел',ShiftLeft:'Shift',ShiftRight:'Shift правый',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Enter:'Enter',Tab:'Tab',CapsLock:'Caps',Backquote:'Ё',Comma:'Б',Period:'Ю',Semicolon:'Ж',Quote:'Э',BracketLeft:'Х',BracketRight:'Ъ',Slash:'/',Minus:'-',Equal:'='},label=c=>!c?'нет':NAME[c]||c.replace(/^(Key|Digit)/,'').replace('Numpad','Num ');
const keep=()=>{try{localStorage.setItem('godKeys',JSON.stringify({b:binds,s:sens}))}catch(e){}};
function shown(){for(const[k,i]of[['atk','atk'],['sac','ans'],['dash','dsh'],['spin','par']])$(i).querySelector('small').textContent=label(binds[k]);const w=['up','left','down','right'].map(k=>label(binds[k]));$('keys').textContent=(w.every(x=>x.length<2)?w.join(''):w.join(' '))+' ход, мышь обзор, '+['atk','sac','dash','spin'].map(k=>label(binds[k])+' '+(!who&&k==='sac'?'пожиратель':DEEDS.find(d=>d[0]===k)[1].toLowerCase())).join(', ');
 $('rows').innerHTML='';for(const[k,n]of DEEDS){const b=document.createElement('button');b.className=wait_===k?'wait':'';b.dataset.k=k;b.innerHTML='<span></span><b></b>';b.firstChild.textContent=who&&k==='spin'?'Поднять тени':!who&&k==='sac'?'Пожиратель':n;b.lastChild.textContent=wait_===k?'Нажми':label(binds[k]);b.addEventListener('click',()=>{if(performance.now()-setT<250)return;wait_=k;shown()});$('rows').append(b)}$('sns').value=Math.round(sens*100);$('snv').textContent=Math.round(sens*100)+'%'}
let setT=0;function give(c){const k=wait_;if(!k)return;wait_=null;setT=performance.now();if(c!=='Escape'){const o=Object.keys(binds).find(q=>binds[q]===c);if(o&&o!==k)binds[o]=binds[k];binds[k]=c;keep()}shown()}
function setup(on){wait_=null;$('set').className=on?'':'off';$('opt').scrollTop=0;shown();opts()}
$('sns').addEventListener('input',()=>{sens=$('sns').value/100;$('snv').textContent=$('sns').value+'%';keep()});$('std').addEventListener('click',()=>{std();sens=1;wait_=null;keep();reset_();shown()});$('back').addEventListener('click',()=>setup(0));for(const i of['ks','ks2'])$(i).addEventListener('click',()=>setup(1));
/* while a key is being chosen, whatever is pressed becomes that key */
addEventListener('mousedown',e=>{if(wait_){e.preventDefault();e.stopPropagation();give('M'+e.button)}},true);
/* ---------- the player's own order: picture, sound, buttons ---------- */
/* the meter: every frame of the fight is written down as it was, nothing is smoothed. It shows the last second, and how many frames were lost in the last five */
let meter=0,gI=0,gT_=0;const gR=new Float32Array(1200);try{meter=+(localStorage.getItem('godFps')||0)}catch(e){}
const frames_=ms=>{let n=0,t=0,lost=0,worst=0,sn=0,st=0;while(n<gR.length&&t<ms){const r=gR[(gI-1-n+gR.length*2)%gR.length];if(!r)break;n++;t+=r;if(r>25)lost+=Math.round(r/16.67)-1;sn++;st+=r;if(st>=1000){const f=sn*1000/st;if(!worst||f<worst)worst=f;sn=st=0}}return{fps:t?Math.round(n*1000/t):0,lost,worst:Math.round(worst)}},
gauge=raw=>{if(!(raw>0)||raw>1500)return;gR[gI]=raw;gI=(gI+1)%gR.length;if(!meter||(gT_+=raw)<250)return;gT_=0;/* what it is this very moment, nothing of what was */$('mtr').textContent=Math.min(frames_(250).fps,120)+' к/с'},
gaugeSum=()=>{const a=frames_(10000);return a.fps?'Последние 10 секунд боя: '+a.fps+' к/с, в худшую секунду '+(a.worst||a.fps)+'\nЧёткость '+Math.round(rs/RS()*100)+'%':''};
try{localStorage.removeItem('godEco')}catch(e){}
const OPT={deep:1,blr:1,cry:1,lum:1,mus:1,snd:1,size:1,vis:1,left:0,pos:{}};try{Object.assign(OPT,JSON.parse(localStorage.getItem('godSet')||'{}'))}catch(e){}
const save_=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},optS=()=>save_('godSet',JSON.stringify(OPT)),side_=()=>(innerWidth>innerHeight?'w':'h')+(OPT.left?'l':'r'),BT_=['atk','ans','par','dsh','stick'];
/* buttons keep their shift as a share of the screen, one set for each way of holding the phone */
function place(){const r=document.documentElement.style;r.setProperty('--ks',OPT.size);r.setProperty('--ka',Math.min(1,OPT.vis));r.setProperty('--kb',Math.max(1,OPT.vis));document.body.classList.toggle('lefty',!!OPT.left);const q=OPT.pos[side_()]||{};for(const i of BT_){const p=q[i]||[0,0];$(i).style.setProperty('--dx',(p[0]*innerWidth).toFixed(1)+'px');$(i).style.setProperty('--dy',(p[1]*innerHeight).toFixed(1)+'px')}}
const seg=(id,L,v,f)=>{const n=$(id);n.innerHTML='';for(const[k,t]of L){const b=document.createElement('button');b.textContent=t;b.className=k===v?'on':'';b.addEventListener('click',()=>{f(k);opts()});n.append(b)}};
const NOTE=PHONE?{auto:'Средняя. Если телефон не успевает, игра сама себя облегчит',low:'Телефон холоднее всего. Картинка чуть мягче, кровь быстро сохнет',mid:'Почти та же картинка, но телефону намного легче',high:'Самые чёткие края, больше крови и тел. Телефон греется сильнее'}:{auto:'Высокая. Если компьютер не успевает, игра сама себя облегчит',low:'Для старых компьютеров',mid:'Чёткая картинка без лишней нагрузки',high:'Самая чёткая картинка, лучшие тени, больше крови и тел'};
let peekT=0;
function opts(){seg('oq',[['auto','Авто'],['low','Низкая'],['mid','Средняя'],['high','Высокая']],gset,k=>{gset=k;save_('godGraph',k);tune()});$('oqn').textContent=NOTE[gset];seg('ocr',[[1,'Да'],[0,'Нет']],OPT.cry,k=>{OPT.cry=k;optS()});seg('ob',[[0,'Нет'],[1,'Да']],OPT.blr,k=>{OPT.blr=k;optS();wakeFrame()});seg('oa',[[0,'Нет'],[1,'Да']],OPT.deep,k=>{OPT.deep=k;optS();wakeFrame()});seg('of',[[0,'Нет'],[1,'Да']],meter,k=>{meter=k;save_('godFps',k);$('mtr').textContent=''});seg('oh',[[0,'Справа'],[1,'Слева']],OPT.left,k=>{OPT.left=k;optS();place()});
 for(const[i,k,f]of[['olu','lum',()=>{if(paused||mode!=='play')draw();$('set').className='peek';clearTimeout(peekT);peekT=setTimeout(()=>{if($('set').className==='peek')$('set').className=''},1400)}],['omu','mus',sounds],['osn','snd',sounds],['osz','size',place],['oal','vis',place]]){const e=$(i);e.value=OPT[k]*100;e.nextElementSibling.textContent=e.value+'%';e.oninput=()=>{OPT[k]=e.value/100;e.nextElementSibling.textContent=e.value+'%';optS();f()}}}
const tune=()=>{const G=QG();shadowSize(G.sm);resize();wakeFrame();lock=0;rs=RS();gfx=G.fx;load=G.load;strain=probe=good=0;roof=1;roofT=0;fpsA=16.7};
function reset_(){Object.assign(OPT,{deep:1,blr:1,cry:1,lum:1,mus:1,snd:1,size:1,vis:1,left:0,pos:{}});optS();gset='auto';save_('godGraph','auto');tune();place();sounds();opts()}
/* the hand itself puts every button where it wants it */
let layB=null;function layout(on){document.body.classList.toggle('lay',!!on);$('lay').className=on?'':'off';layB=null}
addEventListener('pointerdown',e=>{if(!document.body.classList.contains('lay'))return;const b=e.target.closest&&e.target.closest('.k,#stick');if(!b)return;e.preventDefault();e.stopPropagation();const q=OPT.pos[side_()]||(OPT.pos[side_()]={}),p=q[b.id]||[0,0];layB={i:b.id,q,x:e.clientX,y:e.clientY,p:[...p],r:b.getBoundingClientRect()}},true);
addEventListener('pointermove',e=>{if(!layB)return;e.stopPropagation();const r=layB.r,dx=cl(e.clientX-layB.x,-r.left+4,innerWidth-r.right-4),dy=cl(e.clientY-layB.y,-r.top+4,innerHeight-r.bottom-4);layB.q[layB.i]=[layB.p[0]+dx/innerWidth,layB.p[1]+dy/innerHeight];place()},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(layB){layB=null;optS();e.stopPropagation()}},true);
$('mv').addEventListener('click',()=>layout(1));$('lay1').addEventListener('click',()=>layout(0));$('lay0').addEventListener('click',()=>{delete OPT.pos[side_()];optS();place()});addEventListener('resize',()=>place());place();
/* ---------- controls ---------- */
/* the stick has one place and never leaves it. A finger that comes down near it takes it; a finger that comes down anywhere else turns the eye and never touches the stick, even when it slides across */
let sx_=0,sy_=0,sid=null,cid=null,far_=0,bx=0,by=0,br=72,lx=0;const st=$('stick'),nub=$('nub');
const stickAt=(x,y)=>{let dx=x-bx,dy=y-by,l=Math.hypot(dx,dy),m=br*.72;if(l>m){dx*=m/l;dy*=m/l}nub.style.transform=`translate(${dx/OPT.size}px,${dy/OPT.size}px)`;/* a third of the way is already a full run: the thumb never has to reach the edge */l=Math.min(l,m);const f=l<m*.10?0:Math.min(1,(l/m-.10)/.24+.35)/Math.max(l/m,.001);inp.x=dx/m*f;inp.y=-dy/m*f};
const grab_=e=>{const r=st.getBoundingClientRect();bx=r.left+r.width/2;by=r.top+r.height/2;br=r.width/2;if(Math.hypot(e.clientX-bx,e.clientY-by)>Math.max(br*1.4,92))return 0;sid=e.pointerId;sx_=e.clientX;sy_=e.clientY;st.className='on';inp.touch=1;stickAt(sx_,sy_);return 1};
const home=()=>{st.className='';nub.style.transform='';inp.x=inp.y=0;inp.touch=0};
/* a drag turns the eye; on the half of the buttons a tap is a blow */
let cx0=0,cy0=0,tapT=0,heldC=0;const tapOff=()=>{clearTimeout(tapT);tapT=0};
const locked=()=>document.pointerLockElement===cv,dropMouse=()=>{arrow(0);if(locked())document.exitPointerLock()},
/* the browser hangs a notice at the top each time the mouse is caught. So it is caught once and not let go: over the cards the game draws an arrow of its own */
freeMouse=()=>{if(locked())arrow(1)},takeMouse=()=>{arrow(0);if(locked())return;if(MAC&&!window.TEST&&cv.requestPointerLock)try{const q=cv.requestPointerLock();q&&q.catch&&q.catch(()=>{})}catch(e){}};
let arOn=0,arX=0,arY=0,arB=null;function arrow(on){if(on&&!arOn){arX=innerWidth/2;arY=innerHeight*.9}arOn=on;$('arw').style.display=on?'block':'none';arPut()}
function arPut(){$('arw').style.transform='translate('+arX+'px,'+arY+'px)';const q=arOn?document.elementFromPoint(arX,arY):null,b=q&&q.closest('button');if(b!==arB){arB&&arB.classList.remove('hov');arB=b;b&&b.classList.add('hov')}}
addEventListener('mousemove',e=>{if(arOn&&locked()){arX=cl(arX+e.movementX,2,innerWidth-4);arY=cl(arY+e.movementY,2,innerHeight-4);arPut()}});
addEventListener('mousedown',e=>{if(arOn&&locked()&&e.button===0){e.preventDefault();e.stopImmediatePropagation();arPut();const b=arB;if(b)setTimeout(()=>b.click())}},true);
addEventListener('mousemove',e=>{if(locked()&&mode==='play'&&!paused){cam.yaw-=cl(e.movementX,-120,120)*.0026*sens;cam.free=1.4}});
document.addEventListener('pointerlockchange',()=>{if(!locked())arrow(0);if(!locked()&&mode==='play'&&!paused)pause(1)});
let paused=0;function pause(on){if(on&&mode!=='play')return;paused=on;wakeFrame();letGo();$('pause').className=on?'':'off';if(on)$('fps').textContent=gaugeSum();soundState();on?dropMouse():takeMouse()}
$('cont').addEventListener('click',()=>pause(0));$('pz').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pause(1)});
cv.addEventListener('pointerdown',e=>{if(mode==='menu'||e.pointerType==='mouse')return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}
 if(sid===null&&grab_(e))return;const w=e.clientX<innerWidth*.5!==!!OPT.left;if(cid===null||far_&&!w){cid=e.pointerId;far_=w;lx=cx0=e.clientX;cy0=e.clientY;heldC=0;tapOff();if(!w)tapT=setTimeout(()=>{tapT=0},260)}else if(!w){attack();release()}});
/* each mouse button is a key of its own, even when several are down together */
addEventListener('mousedown',e=>{if(!MAC&&!window.TEST||e.target!==cv||mode!=='play'||paused)return;e.preventDefault();if(!locked())takeMouse();press('M'+e.button,0,e)});addEventListener('mouseup',e=>{if(e.button>2)e.preventDefault();lift('M'+e.button)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===sid){sx_=e.clientX;sy_=e.clientY;stickAt(sx_,sy_)}else if(e.pointerId===cid){if(e.pointerType==='mouse')return;if(tapT&&Math.hypot(e.clientX-cx0,e.clientY-cy0)>14)tapOff();if(tapT)return;cam.push-=(e.clientX-lx)*.0075*sens;lx=e.clientX;cam.free=1.6}});
const end=e=>{if(e.pointerId===sid){sid=null;home()}if(e.pointerId===cid){cid=null;if(heldC)release();else if(tapT){tapOff();if(e.type==='pointerup'){attack();release()}}heldC=0}};for(const n of['pointerup','pointercancel'])addEventListener(n,end,true);
/* nothing may stay pressed: the phone sometimes swallows the end of a touch, and a Mac swallows the end of a key while Cmd is down */
function letGo(){sid=cid=null;tapOff();heldC=0;home();inp.keys={};release();$('atk').classList.remove('on')}
const checkTouch=e=>{const T=[...e.touches];if(!T.length){letGo();return}if(sid!==null&&!T.some(t=>t.target===cv&&(window.IN||Math.hypot(t.clientX-sx_,t.clientY-sy_)<130))){sid=null;home()}if(!T.some(t=>$('atk').contains(t.target))&&P&&P.held){release();$('atk').classList.remove('on')}};
for(const n of['touchstart','touchend','touchcancel'])addEventListener(n,checkTouch,{capture:true,passive:true});
for(const n of['blur','pagehide','orientationchange'])addEventListener(n,letGo);document.addEventListener('visibilitychange',()=>{if(document.hidden){letGo();if(mode==='play'&&!window.TEST)pause(1)}});
for(const[i,f]of[['dsh',dash],['par',spin],['ans',seize]])$(i).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()});
$('atk').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{$('atk').setPointerCapture(e.pointerId)}catch(x){}$('atk').classList.add('on');attack()});for(const n of['pointerup','pointercancel','pointerleave'])$('atk').addEventListener(n,()=>{$('atk').classList.remove('on');release()});
function press(c,rep,e){const k=deed(c);inp.keys[c]=1;if(rep)return;if((c==='Escape'||k==='pause')&&mode==='play'){pause(paused?0:1);return}if(paused||mode!=='play')return;if(k==='dash')dash();else if(k==='spin')spin();else if(k==='sac')seize();else if(k==='atk')attack()}
function lift(c){inp.keys[c]=0;if(deed(c)==='atk'&&!held('atk'))release()}
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey){inp.keys={};return}if(wait_){e.preventDefault();if(!e.repeat)give(e.code);return}if($('set').className!=='off'){if(e.code==='Escape')setup(0);return}if(mode==='play'&&(e.code==='Space'||e.code==='Tab'||/^Arrow/.test(e.code)||deed(e.code)&&!paused))e.preventDefault();press(e.code,e.repeat,e)});addEventListener('keyup',e=>{if(/^(Meta|Control|Alt|OS)/.test(e.code)){inp.keys={};return}lift(e.code)});
for(const n of['touchmove','gesturestart','dblclick','contextmenu'])document.addEventListener(n,e=>{if(n==='touchmove'&&e.touches.length<2&&e.target.closest&&e.target.closest('#opt,#perk,#ed'))return;e.preventDefault()},{passive:false});
let duelW=0;function start(tut){rlReset();if(bio>=4)treadNew();duEnd();readBest();if(wd)dawn();if(ct)cityStart();if(who)mawWarm();else thrMake();redK=0;audio();takeMouse();endLesson();document.body.classList.remove('wrath','moon');P=newP();if(hc===1&&!duelW&&!SB&&tut!==1)P.hp=P.mx=3;E=[];parts=[];shots=[];burn=[];rags=[];ghosts=[];pools=[];tele=[];waves_=[];falls=[];cuts.length=0;trail=[];spears=[];INKY=[];SPINE=[];DROWN=[];WRAP=[];TEN=[];UP=[];SMK=[];mawClear();glints.length=rings.length=0;queue=[];boss=null;clearGifts();cmb=cmbBest=tot=perkAt=0;perkN={};slow=hitstop=moon=low=0;sk={x:0,z:0,t:1,r:2.8};bMap.fill(0);bWet.clear();dryT=0;for(let i=0;i<BG*BG;i++)bDirty.add(i);lx2.clearRect(0,0,lens.width,lens.height);kills=0;wave=0;nextWave=.9;story=null;lastT=lastA=0;mode='play';cam.yaw=bio===6?CITY_:0;if(bio===6)P.yaw=CITY_;cam.push=cam.w=cam.ax=cam.az=0;cam.zt=1;cam.zk=.7;cam.x=P.x;cam.z=P.z;$('kl').textContent=0;$('cmb').className='';$('perk').className='off';$('menu').className='off';document.body.className='play'+(OPT.left?' lefty':'');$('wv').textContent='Волна 1';if(ct)cityBegin();if(tut===1)begin_()}
/* which place to fight in. The forest grows at the first visit */
/* the two gods. The second is fetched when he is wanted, or quietly after everything else */
const GODN=['Владыка крови','Владыка ужаса'],GODS_=['Меч, резня и пожиратель','Секира, тени и страх'];
function whoName(){document.documentElement.className=who?'shade':'';[...$('god').children].forEach((b,i)=>b.className=who===i?'on':'');$('ttl').textContent=GODN[who];tagline();shown()}
/* what he fights with, and how far he has come in the chosen place */
function tagline(){const b=bio;bio=PLK[pl_];readBest();bio=b;$('sub').innerHTML=GODS_[who]+(best>1?'<br><b>Рекорд: волна '+best+'</b>':'')}
let whoB=0;function setWho(i){if(whoB||mode==='play'||who===i&&(!i||BD.dr8))return Promise.resolve();const done=()=>{who=i;try{localStorage.setItem('godWho',i)}catch(e){}whoName();if(mode==='menu'){P=newP();P.yaw=0;if(!window.TEST)P.dis=-.97}if(i)setTimeout(mawWarm,60)};if(!i||BD.dr8){done();return Promise.resolve()}whoB=1;const n=$('sub');n.textContent=GODN[i]+' пробуждается';return shade(k=>{n.textContent=GODN[i]+' пробуждается '+(k*100|0)+'%'}).then(()=>{whoB=0;done()}).catch(()=>{whoB=0;whoName()})}
/* a finger is never still. The page forbids sliding, and Safari then drops the click of any finger that slid a little: so the menus judge a tap themselves. It counts while the finger is lifted on the same button, with a margin */
{let tb=null,ti=0,tx=0,ty=0;const lift_=()=>{if(tb)tb.classList.remove('dn');tb=null},on_=(t,m)=>{const r=tb.getBoundingClientRect();return t.clientX>r.left-m&&t.clientX<r.right+m&&t.clientY>r.top-m&&t.clientY<r.bottom+m},far_=t=>tb.closest('#set,#perk')?Math.hypot(t.clientX-tx,t.clientY-ty)>18:!on_(t,16),mine=e=>[...e.changedTouches].find(t=>t.identifier===ti);
addEventListener('touchstart',e=>{if(tb||e.touches.length>1||!e.target.closest)return;let b=e.target.closest('#menu button,#sel button,#pause button,#set button,#perk button,#perk .card');if(!b&&e.target===$('sel'))b=$('sel');if(!b||b.disabled)return;const t=e.changedTouches[0];tb=b;ti=t.identifier;tx=t.clientX;ty=t.clientY;if(b!==$('sel'))b.classList.add('dn')},{passive:true});
addEventListener('touchmove',e=>{if(!tb)return;const t=mine(e);if(t)tb.classList.toggle('dn',tb!==$('sel')&&!far_(t))},{passive:true});
addEventListener('touchend',e=>{if(!tb)return;const t=mine(e);if(!t){if(!e.touches.length)lift_();return}const b=tb,ok=!far_(t);lift_();if(e.cancelable)e.preventDefault();if(ok&&!b.disabled&&b.isConnected)b.click()},{passive:false});
addEventListener('touchcancel',lift_)}
const turn_=d=>{if(mode==='menu'&&!$('go').disabled&&!toB)setWho((who+d+GODN.length)%GODN.length)};$('gl').addEventListener('click',()=>turn_(-1));$('gr').addEventListener('click',()=>turn_(1));
{let x=null,y=0;$('menu').addEventListener('pointerdown',e=>{x=e.target.closest('button')?null:e.clientX;y=e.clientY});$('menu').addEventListener('pointerup',e=>{if(x==null)return;const d=e.clientX-x;x=null;if(Math.abs(d)>44&&Math.abs(d)>Math.abs(e.clientY-y)*1.3)turn_(d<0?1:-1)})}
addEventListener('keydown',e=>{if(mode!=='menu'||$('set').className!=='off')return;if(edOn){if(e.code==='Escape')edit_(0);return}if($('sel').className===''){if(e.code==='Escape')pick_(0);return}if(e.code==='ArrowLeft')turn_(-1);else if(e.code==='ArrowRight')turn_(1);else if(e.code==='Enter'&&document.activeElement===document.body)$('go').click()});
/* a finished skin comes as four pictures in one file: colour, gloss, two of relief. The chip folds them into two sheets with all their smaller copies */
// A skin has four or five WebP planes. Decode one bitmap at a time,
// pack each finished pair/group immediately, then release its scratch textures.
let skP=null;
async function skin_(file,up){
 const T=gl.TEXTURE_2D,d=new Uint8Array(await grab(file,up)),H=new DataView(d.buffer,d.byteOffset,16);
 const sizes=[0,4,8,12].map(i=>H.getUint32(i,true));
 const last=d.length-16-sizes.reduce((a,b)=>a+b,0);
 if(last>=9)sizes.push(last);
 const vs=`#version 300 es
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(q,0,1);}`,fs=c=>`#version 300 es
precision highp float;uniform sampler2D a,b,c;uniform float uH;out vec4 o;vec4 F(sampler2D s){ivec2 q=ivec2(gl_FragCoord.xy);if(uH<.5)return texelFetch(s,q,0);q*=2;return(texelFetch(s,q,0)+texelFetch(s,q+ivec2(1,0),0)+texelFetch(s,q+ivec2(0,1),0)+texelFetch(s,q+1,0))*.25;}void main(){o=${c};}`;
 skP=skP||{f:gl.createFramebuffer(),v:gl.createVertexArray(),p:['vec4(F(a).rgb,F(b).r)','vec4(F(a).r,F(b).r,0,1)','vec4(F(a).r,F(b).r,F(c).r,1)'].map(c=>prog(vs,fs(c)))};
 const out=[],src=[],x=gl.getExtension('EXT_texture_filter_anisotropic');
 let o=16,M,hf;
 try{
  for(let i=0;i<sizes.length;i++){
   const n=sizes[i],b=new Blob([d.subarray(o,o+n)],{type:'image/webp'});o+=n;
   const m=await createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(b));
   try{
    if(!i){hf=PHONE&&m.width<2000;M=hf?m.width>>1:m.width}
    const t=gl.createTexture();src.push(t);
    gl.activeTexture(gl.TEXTURE13);gl.bindTexture(T,t);
    gl.texImage2D(T,0,i?gl.R8:gl.RGBA8,i?gl.RED:gl.RGBA,gl.UNSIGNED_BYTE,m);
    for(const f of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(T,f,gl.NEAREST);
   }finally{if(m.close)m.close()}
   if(i!==1&&i!==sizes.length-1)continue;

   // No await while the framebuffer, viewport or samplers are set for packing.
   const k=i===1?0:1,p=skP.p[src.length>2?2:k],t=gl.createTexture();out.push(t);
   gl.activeTexture(gl.TEXTURE14);gl.bindTexture(T,t);
   gl.texStorage2D(T,Math.floor(Math.log2(M))-2,k&&src.length<3?gl.RG8:gl.RGBA8,M,M);
   gl.bindFramebuffer(gl.FRAMEBUFFER,skP.f);
   try{
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,T,t,0);gl.useProgram(p.p);
    gl.uniform1f(p.u.uH,hf?1:0);
    for(let j=0;j<src.length;j++){
     const unit=11+j*2;
     gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(T,src[j]);gl.uniform1i(p.u['abc'[j]],unit);
    }
    gl.viewport(0,0,M,M);
    for(const c of[gl.DEPTH_TEST,gl.BLEND,gl.CULL_FACE,gl.STENCIL_TEST])gl.disable(c);
    gl.bindVertexArray(skP.v);gl.drawArrays(gl.TRIANGLES,0,3);
   }finally{
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,T,null,0);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);
   }
   for(const a of src)gl.deleteTexture(a);
   src.length=0;
   gl.activeTexture(gl.TEXTURE14);gl.bindTexture(T,t);gl.generateMipmap(T);
   gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(T,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   if(x&&!PHONE)gl.texParameterf(T,x.TEXTURE_MAX_ANISOTROPY_EXT,4);
  }
  return out;
 }catch(e){
  for(const t of src)gl.deleteTexture(t);
  for(const t of out)gl.deleteTexture(t);
  throw e;
 }
}
/* mortals put their skins on when they are needed. Those not seen for long give the memory back once the wardrobe is full. Twins of one body share one skin */
const wardL=new Set;let wardQ=Promise.resolve();function wearing(k,up){const S=(BD[k]||{}).sk;if(!S||S.tx||k==='dr8')return Promise.resolve();if(!S.p)S.p=wardQ=wardQ.then(()=>skin_(S[0],up)).then(t=>{S.tx=t;S.t=time;S.p=null;wakeFrame();if(k==='h'){pMap();ct&&twin(pMap());return}wardL.add(S);pFoeM();pFoeN();if(ct){twin(pFoeM());twin(pFoeN())}
  trimSkins()}).catch(e=>{if(window.TEST)console.log("skin",S[0],e.message);setTimeout(()=>S.p=null,4000)});return S.p}
let nextTrim=0;
function trimSkins(){
 if(wardL.size<=20)return;
 nextTrim=time+5;
 const old=[...wardL].filter(b=>time-b.t>25).sort((a,b)=>a.t-b.t);
 for(const b of old){
  for(const t of b.tx)gl.deleteTexture(t);
  b.tx=null;wardL.delete(b);
  if(wardL.size<=20)break;
 }
}
function clad(k){const S=BD[k].sk;if(!S)return 0;if(S.tx){S.t=time;return 1}wearing(k);return 0}
let shadeP=null;function shade(on){return shadeP||(shadeP=(async()=>{const A=(await artIndex())['8'];let g=0;const S=A.skin||{},all=A.bytes+(S[1]||0),up=d=>{g+=d;on&&on(Math.min(.99,g/all))};const raw=await unpack(await grab(A.file,up),A.raw),tx=A.skin?await skin_(S[0],up).catch(()=>null):null;mkBody('dr8',A,raw);if(tx)BD.dr8.sk.tx=tx;if(tx){pMap();if(ct)twin(pMap())}window.shadeReady=1})().catch(e=>{shadeP=null;throw e}))}
var PLN,HCS=[0,1],HCN=['5 жизней, враги думают и бьют в полную силу','3 жизни, враги быстрее, паузы между ударами короче'];/* the field of the siege rests for now: 4 brings it back everywhere */const PLS_=3;let toB=0,pl_=0;try{pl_=+localStorage.getItem('godPlace')|0;if(pl_<0||pl_>=PLS_)pl_=0}catch(e){}
function placeName(){[...$('pls').children].forEach((b,i)=>{b.textContent=PLN[i];b.hidden=i>=PLS_;b.className=pl_===i?'on':''});$('pkp').textContent=PLN[pl_]+['',', хардкор'][hc];[...$('dif').children].forEach((b,i)=>b.className=hc===HCS[i]?'on':'');$('hcn').textContent=HCN[hc];if(!$('go').disabled&&!toB)$('go').textContent='В бой';if(mode==='menu')tagline()}
function pick_(on){$('sel').className=on?'':'off'}
PLN=['Храм эльфов','Крепость','Снежный перевал','Поле осады'];$('pick').addEventListener('click',()=>pick_(1));$('ok').addEventListener('click',()=>pick_(0));$('sel').addEventListener('click',e=>{if(e.target===$('sel'))pick_(0)});
/* the forest needs its elves, the city its guard: they are fetched while the first fights go on */
function toPlace(k,tut){if(toB)return;const st_=()=>SB?sbGo(0):duelW?startDuel():start(tut);if(bio===PLK[k])return st_();toB=1;const b=$('go'),sh_=setInterval(()=>{const n=townN,m=16;if(k&&n<m)b.textContent='Загрузка '+Math.min(99,n/m*100|0)+'%'},200);b.textContent='Загрузка';(k?town():Promise.resolve()).then(()=>setTimeout(()=>{clearInterval(sh_);toB=0;if(mode!=='menu'&&mode!=='dead')return placeName();goPlace(k);windTick();placeName();st_()},40)).catch(()=>{clearInterval(sh_);toB=0;placeName()})}
function toMenu(){const back=!!SB;SB=null;pause(0);start(-1);msgT=0;$('msg').className='';mode='menu';dropMouse();P=newP();document.body.className='';whoName();$('menu').className='';pick_(0);placeName();sbWords();if(back)edit_(1)}
whoName();placeName();[...$('dif').children].forEach((b,i)=>b.addEventListener('click',()=>{hc=HCS[i];try{localStorage.setItem('godHc',hc)}catch(e){}placeName()}));[...$('pls').children].forEach((b,i)=>b.addEventListener('click',()=>{pl_=i;try{localStorage.setItem('godPlace',i)}catch(e){}placeName()}));$('mm').addEventListener('click',toMenu);$('out').addEventListener('click',toMenu);
$('go').addEventListener('click',()=>{if(mode==='won')return goOn();if(mode==='dead')return SB?sbAgain():duelW?startDuel():start(0);duelW=0;toPlace(pl_,0)});
$('duel').addEventListener('click',()=>{if(toB||whoB)return;const b=$('duel');b.textContent='Ждите';shade().then(()=>{b.textContent='Дуэль';if(mode!=='menu')return;duelW=1;toPlace(pl_,0)}).catch(()=>{b.textContent='Дуэль'})});$('tut').addEventListener('click',()=>{duelW=0;setWho(0).then(()=>toPlace(0,1))});$('skip').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(story)story.cut&&story.k==='call'?teachAll():finale()});
// sound sleeps with the app and wakes with it
document.addEventListener('visibilitychange',soundState);/* iPhone lets sound begin only when a finger lifts, others at the touch */
for(const k of['pointerdown','pointerup','touchend'])addEventListener(k,audio,true);
// signs on the buttons
/* they are forged beforehand (src/ui/plates.py) and hung on the keys by the page itself */
/* ---------- art: every file is downloaded once and kept on the phone ---------- */
const KEEP='living-god',art=n=>new URL('art/'+n+'?h='+FILES['art/'+n],document.baseURI).href,wait=ms=>new Promise(f=>setTimeout(f,ms));
let catalog=null,assetStore=null;
function artIndex(){
 return catalog||(catalog=grab('art.json').then(b=>JSON.parse(new TextDecoder().decode(b)))
  .catch(e=>{catalog=null;throw e}));
}
async function grab(name,on){
 const u=art(name);
 let c=null;
 try{c=await(assetStore||(assetStore=caches.open(KEEP)))}catch(e){assetStore=null}
 const hit=c&&await c.match(u);if(hit){const b=await hit.arrayBuffer();on&&on(b.byteLength,1);return b}
 for(let k=0;;k++){let got=0;try{const r=await fetch(u);if(!r.ok)throw Error(r.status);let b;if(on&&r.body&&r.body.getReader){const R=r.body.getReader(),L=[];for(;;){const{done,value}=await R.read();if(done)break;L.push(value);got+=value.length;on&&on(value.length,0)}b=await new Blob(L).arrayBuffer()}else{b=await r.arrayBuffer();got=b.byteLength;on&&on(got,0)}
   if(c)try{await c.put(u,new Response(b,{headers:{'Content-Type':'application/octet-stream'}}))}catch(e){}return b}
  catch(e){on&&on(-got,0);if(k>40)throw e;$('go').textContent='Жду интернет';await wait(Math.min(8000,700*(k+1)))}}}
// small raw-deflate reader for phones without DecompressionStream
function inflateJS(src,size){const out=new Uint8Array(size);let p=0,o=0,bb=0,bn=0;const bits=n=>{while(bn<n){bb|=src[p++]<<bn;bn+=8}const v=bb&((1<<n)-1);bb>>>=n;bn-=n;return v};
 const tree=L=>{const cnt=new Uint16Array(16),off=new Uint16Array(16),sym=new Uint16Array(L.length);for(const l of L)cnt[l]++;cnt[0]=0;for(let i=1;i<16;i++)off[i]=off[i-1]+cnt[i-1];L.forEach((l,i)=>{if(l)sym[off[l]++]=i});return{cnt,sym}};
 const dec=t=>{let c=0,f=0,x=0;for(let l=1;l<16;l++){c|=bits(1);const n=t.cnt[l];if(c-n<f)return t.sym[x+(c-f)];x+=n;f=(f+n)<<1;c<<=1}throw Error('deflate')};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],OR=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
 for(let last=0;!last;){last=bits(1);const ty=bits(2);if(ty===0){bb=bn=0;const n=src[p]|src[p+1]<<8;p+=4;out.set(src.subarray(p,p+n),o);p+=n;o+=n;continue}let a,b;if(ty===1){a=tree([...Array(144).fill(8),...Array(112).fill(9),...Array(24).fill(7),...Array(8).fill(8)]);b=tree(Array(30).fill(5))}else{const nl=bits(5)+257,nd=bits(5)+1,nc=bits(4)+4,C=Array(19).fill(0);for(let i=0;i<nc;i++)C[OR[i]]=bits(3);const t=tree(C),L=[];while(L.length<nl+nd){const y=dec(t);if(y<16)L.push(y);else{const v=y===16?L[L.length-1]:0;let n=y===16?3+bits(2):y===17?3+bits(3):11+bits(7);while(n--)L.push(v)}}a=tree(L.slice(0,nl));b=tree(L.slice(nl))}
  for(;;){const y=dec(a);if(y<256)out[o++]=y;else if(y===256)break;else{const n=LB[y-257]+bits(LX[y-257]),q=dec(b),d=DB[q]+bits(DX[q]);for(let i=0;i<n;i++,o++)out[o]=out[o-d]}}}return out}
async function unpack(buf,size){if(typeof DecompressionStream==='function'&&!window.NO_DS)try{const b=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();if(b.byteLength===size)return new Uint8Array(b)}catch(e){}return inflateJS(new Uint8Array(buf),size)}
/* The picture breathes. When a crowd weighs the frame down, what the eye does not notice gives way first (load: shadows every second frame,
   far limbs, then a thinner crowd); only then the inner resolution, in small steps, and only if the trouble lasts. It all comes back when there is room. */
let fpsA=16.7,frameID=null,loopReady=false,last=0,pN=0,pS=0,pBad=0,p30=0,good=0,calmN=0,strain=0,roof=1,roofT=0,lock=0,probe=0,fails=0,upT_=99;/* it remembers: a picture that was made full again and stumbled at once is not tried again so soon, or he would feel it every ten seconds */
const easeIn=()=>{fails=0;upT_=99;if(PHONE&&bio>=4){const top=RS();rs=Math.min(rs,top*.93);roof=top*.94;roofT=30}};
function breathe(raw){if(!(raw>0)||raw>200)return;const G=QG(),base=G.load,top=RS(),lo=top*.72;roofT-=raw/1000;upT_+=raw/1000;fpsA+=(raw-fpsA)*.01;pN++;pS+=raw;if(raw>(lock?40:21.5))pBad++;if(raw>30.5&&raw<36.5)p30++;if(pN<36)return;
 const m=pS/pN,bad=pBad,flat=p30>=33;pN=pS=pBad=p30=0;if(load<base)load=base;
 if(lock&&m<25)lock=0;
 /* a phone saving its battery shows 30 whatever we do. One short trial tells it from real weight, then the picture stays full */
 if(!lock&&flat&&probe<2){if(probe===0){probe=1;rs=lo;return}probe=0;lock=1;rs=top;gfx=G.fx;load=base;strain=good=0;roof=1;roofT=0;return}
 if(probe===1){probe=2;roof=.95;roofT=8;rs=top*.92;load=2;return}
 if(m>(lock?37:19.4)||bad>13){good=calmN=0;strain++;if(load<3){load++;if(m<24)return}if(strain>1||m>26){if(rs>lo){if(upT_<20&&fails<6)fails++;roof=Math.max(lo,rs-.02);roofT=9*(1+fails*2);upT_=99;rs=Math.max(lo,rs*(m>28?.84:.93))}else if(gfx>.6)gfx-=.15}}
 else{strain=0;if(probe===2&&++calmN>20)probe=0;if(++good>=3&&rs<top){if(rs+.05<roof||roofT<=0){rs=Math.min(top,rs+.05);upT_=0;if(roofT<=0)roof=1}good=1}else if(rs>=top&&good>14){if(gfx<G.fx)gfx=Math.min(G.fx,gfx+.19);else if(load>base)load--;good=4}}}
/* half the frames, half the heat: the player's own choice for long evenings */

/* 30 by the clock, not by counting: a phone that is late already must never be made to wait once more */
// A still canvas remains composited. Wake it on resume, resize, a new
// texture, or tab restoration instead of polling it at display frequency.
function wakeFrame(){
 if(!loopReady||frameID!==null||document.hidden)return;
 frameID=requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&frameID!==null){
  cancelAnimationFrame(frameID);frameID=null;
 }
 last=0;wakeFrame();
});
addEventListener('pageshow',wakeFrame);
addEventListener('resize',wakeFrame);
/* a phone rounds its clock: 16, 17, 16. The step is laid on the true beat of the screen, or all would tremble a little */
const even_=r=>{for(const h of[8.333,11.111,16.667,33.333])if(Math.abs(r-h)<1.9)return h;return r};
function loop(t){
 frameID=null;
 if(document.hidden)return;
 if(paused||edOn){last=0;draw();return}
 wakeFrame();
 const last_=last,raw_=last?t-last:16.67,dt=Math.min(.045,even_(raw_)/1000||.016);
 last=t;
 breathe(mode==='menu'?0:raw_);
 try{update(dt)}catch(e){console.error(e)}
 draw();
 if(wardL.size>20&&time>=nextTrim)trimSkins();
 if(mode==='play'&&last_)gauge(raw_);
}
/* the elves of the forest are fetched after the game has begun, so the first start is no longer than before */
let wildP=null,wildN=0;const WILD={},TAME={};function wild(k=1){if(!k)return Promise.resolve();return wildP||(wildP=(async()=>{const A=await artIndex();for(const c of'BAGFSK'){const a=A[c],l=c.toLowerCase(),d=await unpack(await grab(a.file),a.raw);TAME[l]=BD[l];const was=KD[l].cloth;KD[l].cloth=MOSSY[l];mkBody(l,a,d);KD[l].cloth=was;WILD[l]=BD[l];BD[l]=TAME[l];wildN++;await wait(0)}window.wildReady=1;wearWild(wd)})())}
/* the people of the city come after the forest, one by one */
let townP=null,townN=0;function town(){return townP||(townP=(async()=>{const A=await artIndex();for(const c of'cxvlieod12367z0'){const a=A[c];mkBody({1:'giant',2:'inq',3:'king',z:'β',0:'z',6:'u',7:'queen'}[c]||c,a,await unpack(await grab(a.file),a.raw));townN++;await wait(0)}window.townReady=1})().catch(e=>{townP=null;throw e}))}
function wearWild(k){if(window.wildReady)for(const l in WILD)BD[l]=(k?WILD:TAME)[l]};
const MOSSY={b:[[.150,.215,.095],[.150,.215,.095],[.30,.36,.18]],a:[[.150,.215,.100],[.120,.175,.085],[.32,.38,.20]],g:[[.140,.190,.090],[.120,.165,.080],[.26,.30,.15]],f:[[.250,.235,.095],[.220,.205,.085],[.34,.36,.18]],s:[[.115,.155,.085],[.105,.145,.080],[.19,.24,.13]],k:[[.165,.200,.090],[.180,.215,.095],[.24,.28,.14]]};
async function loadArt(){const A=await artIndex(),jobs='hbagsmfpjkw'.split('');let sum=0,got=0;for(const k of jobs)sum+=A[k].bytes+(A[k].skin?A[k].skin[1]:0);
 let shownPct=-1;
 const show=()=>{
  const pct=Math.min(99,got/sum*100|0);
  if(pct!==shownPct){shownPct=pct;$('go').textContent='Загрузка '+pct+'%'}
 },run=async()=>{for(let k;k=jobs.shift();){const a=A[k],buf=await grab(a.file,d=>{got+=d;show()});mkBody(k,a,await unpack(buf,a.raw));await wait(0);if(k!=='w')await wearing(k,d=>{got+=d;show()});else if(a.skin)got+=a.skin[1]}};await Promise.all([run(),run(),run()]);if(wantsAudio()){setTimeout(hallOf,300);allSounds()}(async()=>{for(const[k,n]of[['4','lord'],['5','druid'],['n','n'],['q','κ'],['u','μ']])mkBody(n,A[k],await unpack(await grab(A[k].file),A[k].raw));window.lordsReady=1;setTimeout(()=>rlVoices(1),1500)})().catch(()=>{}).then(()=>town()).catch(()=>{}).then(()=>shade()).catch(()=>{});window.artReady=1;window.dispatchEvent(new Event('art-ready'))}
loadArt().then(()=>who?shade().catch(()=>{who=0;whoName()}):0).then(()=>{KD.q=KD.m;BD.q={...BD.m,k:'q'};IDLE.q=IDLE.m;forge();P=newP();cam.yaw=2.55;shown();tune();$('go').disabled=$('tut').disabled=$('pick').disabled=$('duel').disabled=false;placeName();
 if(window.TEST)window.G={strikeT:e=>strike(e),TCH,TOUCH,BDY:BD,BPT:bpt,fell:e=>{stagger(e,3,0,0,0);trip(e,0,1,1);e.wary=0},aam:n=>{AAM=n;target()},BLADE:bladeLine,get MN(){return MN},scare,BOLT,LIE:(a,r)=>(bio===6?mud_:lie_)(a,r),pn:q=>{for(const[n,p]of Object.entries({pWorld,pWorldS,pDepth,pDepthC,pLay,pLayC,pCloth,pClothF,pFoeN:pFoeN.p||0,pFoeM:pFoeM.p||0,pMap:pMap.p||0,pSky,pPt,pFoe,pFoeS,pFar}))if(p&&(p.p===q||p.c&&p.c.p===q))return n;return'?'},get fires(){return fires},floorAt:(x,z)=>floorY(x,z),onScr,bpos,get SB(){return SB},ED:()=>ED,edit_,sbGo,sbPlay,placeE,get FURY_(){return FURY},kl_:()=>kills,OPT,get drill(){return drill_},get time(){return time},get discs(){return discs},atHand,feast,ring,SND,MSND,SFX,/* the band played without ears, to be measured */tune:async(w,L,sec,i0=0)=>{const A=ac,U=mus,m=mode,q=heat,w0=P.wrath,O=new OfflineAudioContext(2,sec*32000,32000);ac=O;mus=O.createGain();voiced(O,mus).connect(O.destination);HEAT=L;let t=.05,i=i0;const st=w?N16:S16;while(t<sec-.1){w?nightBar(i++%192,t):bar16(i++&255,t);t+=st}ac=A;mus=U;HEAT=-1;const b=await O.startRendering();return[b.getChannelData(0),b.getChannelData(1)]},get who(){return who},setWho,shade,get hard(){return hard},set hard(v){hard=v},get bestW(){return best},wound,died,get roots(){return roots},plant,hew,get redK(){return redK},get tm(){return tm},setWave:v=>{wave=v},toCity,strike,get strikeT(){return strike},whole,raise_,detour,PERKS,get TEN(){return TEN},get SMK(){return SMK},get MAW(){return MAW},get trail(){return trail},set trail(v){trail=v},AXK,get rags_(){return rags},get DU(){return DU},perkMenu,perkPick,perkFace,get perkN(){return perkN},get LANES(){return LANES},get BLADES(){return BLADES},get LASH(){return LASH},get TORN(){return TORN},victory,spawnWave,AT,get risenN(){return risen.length},startDuel,asGod,duHit,set hp(v){P.hp=v},my,SFS,heat,wakeDead,blind,get pools(){return pools_},leash,unleash,WAYS,fits,masters,special2,get brand(){return brand},get sinks(){return sinks},get boss(){return boss},hookOn:()=>shots.some(w=>w.k==='hook'),blast,get risen(){return risen},get whips(){return whips},get pots(){return pots},cityWave,get CT(){return CT},get W3(){return W3},get ghosts(){return ghosts},town,get land(){return land},THINGS,GLADE,WAYS_IN,rim,chop,notch,puff,spill,LAMPG,fires,wild,get burn(){return burn},enter:goPlace,get bio(){return bio},get ct(){return ct},WORLD,get eye(){return eye},steer,settle,get clock(){return time},get lesson(){return lesson},get thr(){return thr},get bossT(){return bossT},get waves(){return waves_},get falls(){return falls},SEE,WHEEL,pause,get paused(){return paused},update,draw,start,attack,release,dash,grab:seize,eat,skewer,hurl,spin,wake,bloodAt,get story(){return story},teachAll,placeE,perkMenu,stagger,kneel,rlVoices,get SND(){return SND},get CR(){return CR},setSB:b=>{SB={b,i:0,hurt:0,over:0};sbGo(0)},finish,bladeLine,trip,reel,atLoss,hitFoe,slay,mkRag,cutRag,foes,seen,get lastT(){return lastT},get snd(){return{mI,mLv,mus,ac,SND,mst,fin,live,bandTimer}},SFX,ring,animate,act,begin,BLOW,get spears(){return spears},cam,inp,resize,died,newBody,loop,cloth,skel,cols,get binds(){return binds},get rs(){return rs},get load(){return load},set load(v){load=v},set rs(v){rs=v},set sharp(v){sharp=v;resize()},breathe,AT,TR,TY,BD,get tele(){return tele},get shots(){return shots},get wave(){return wave},set wave(v){wave=v},get queue(){return queue},set queue(v){queue=v},get rags(){return rags},set rags(v){rags=v},get parts(){return parts},get P(){return P},get E(){return E},set E(v){E=v},get mode(){return mode},set mode(v){mode=v},set nextWave(v){nextWave=v},get best(){return cmbBest},get gfx(){return gfx},adv:(n,d=1/60)=>{for(let i=0;i<n;i++)update(d)}};else{loopReady=true;wakeFrame()}}).catch(e=>{console.error(e);$('sub').textContent='Не удалось загрузить графику. Обновите страницу.'});
