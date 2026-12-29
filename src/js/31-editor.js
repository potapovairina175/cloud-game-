/* ---------- the battle of one's own ----------
   Up to ten waves put together by hand. The laws of the field stay as they are: sixteen at once, six in heavy mail, two masters, and they strike in turn.
   SB is the battle that is being fought: b the plan, i how many waves have come, hurt the wounds taken. ED is what lies on the table. */
const UNITS_=[
 ['b','Мечник','Лёгкая пехота. Бьёт быстро, иногда бросается с разбега.','Умирает с одного удара.'],
 ['a','Лучник','Держится вдали и стреляет.','Стрелу можно разрубить. Достань броском или рукой.'],
 ['g','Щитоносец','Закрывает щитом тех, кто стреляет.','Первый удар ломает щит, второй убивает.'],
 ['s','Тень','Прячется за чужими спинами. Нападает, когда ты занят или отвернулся.','Повернись и встреть ударом.'],
 ['f','Танцующий','Уходит от первого удара и сразу отвечает.','Дождись ответа или поймай рывком.'],
 ['j','Копейщица','Бьёт издалека и отскакивает.','Догони рывком или подтяни.'],
 ['m','Колдунья','Кидает медленные шары света.','Шар можно разрубить.'],
 ['p','Жрец света','Накрывает своих светом: он держит один удар.','Убей его, и свет погаснет у всех.'],
 ['κ','Хранительница','Держит нить на самом сильном. Пока нить цела, его не ранить.','Сначала сруби её.'],
 ['μ','Метательница','Бросает стальной круг за спину владыки и сама летит к нему по золотой линии.','Отбей круг ударом: он убьёт её. Или уйди рывком с линии.'],
 ['k','Рыцарь эльфов','Тяжёлые доспехи и сильные удары.','Бей, пока не встанет на колени, потом добей.'],
 ['c','Алебардщик','Обычный солдат крепости с длинным древком.','Умирает с одного удара.'],
 ['x','Арбалетчик','Редкий, но быстрый выстрел по прямой.','Уйди в сторону или разруби болт.'],
 ['v','Щитник','Прикрывает стрелков и бьёт булавой.','Сломай щит, потом убей.'],
 ['i','Копейщик','Выставляет копьё против рывка.','Зайди сбоку.'],
 ['l','Ловчий','Первый удар уводит кувырком. Крюк тащит владыку под его клинок.','Рывок или круговой рвут цепь. Или ударь раньше него.'],
 ['e','Жрец','Нить света: пока держится, нет ни броска, ни хватки, ни кругового, ни гнева. Рывок один.','Убей его, и сразу придёт ярость или голод.'],
 ['z','Алхимик','Кидает огонь туда, куда ты бежишь. Пол потом горит.','Убей среди своих: его склянки взорвутся.'],
 ['u','Знаменосец','Рядом с ним все бегут и бьют быстрее.','Сруби его, и войско растеряется.'],
 ['β','Барабанщик','Бьёт в барабан три раза. На третий удар все рядом с ним бьют разом.','Рывок точно на третий удар, и все промахнутся. Убей его, и ритм собьётся.'],
 ['d','Рыцарь с мечом','Широкие удары, их не прервать.','Уйди рывком и бей после удара.'],
 ['o','Рыцарь со щитом','Огромный щит закрывает его спереди.','Зайди за спину или разбей круговым.'],
 ['LORD','Военачальник','Отбивает удары, пока стоит в защите. Зовёт войско в атаку.','Третий удар подряд ломает защиту. Или бей, когда он промахнулся.'],
 ['DRUID','Верховный друид','Пускает по полу корни. Они хлещут всех, кто рядом.','Руби корни: каждый срубленный ранит его самого.'],
 ['W','Король эльфов','Втыкает в пол мечи из света. Потом зовёт, и они летят к нему по прямой.','Сойди с линии или разбей меч. Пока он зовёт, бей его.'],
 ['GIANT','Последний великан','Бежит напролом и бьёт цепью.','Замани его в стену.'],
 ['INQ','Инквизитор','Пускает огонь по полу и вешает на тебя золотой круг.','Встань с кругом рядом с ним: приговор упадёт на него самого.'],
 ['KING','Король людей','Колет пол, и трещина бежит вперёд. Зовёт стражу.','Шаг в сторону от трещины и бей.'],
 ['QUEEN','Королева эльфов','Бросает свет и дождь огней, накрывает короля щитом.','Подойди вплотную, она слаба рядом.']],
 UN_=new Map(UNITS_.map((u,i)=>[u[0],{t:u[0],n:u[1],d:u[2],h:u[3],i,boss:u[0]<'a'}])),
 TABS_=[['Эльфы',UNITS_.slice(0,11)],['Люди',UNITS_.slice(11,22)],['Боссы',UNITS_.slice(22)],['Наборы']],
 EDW=10,EDN=150,EDB=2,HEAVY_=6,heavy_=t=>'kdo'.includes(t),LVL_=[1,10,20,30];
/* ---------- the fight itself ---------- */
/* who steps out next: anybody, only no more than six in heavy mail */
function sbNext(){const h=E.filter(e=>heavy_(e.ty)&&!e.gone).length;return queue.findIndex(t=>!heavy_(t)||h<HEAVY_)}
function sbWords(){document.body.classList.toggle('own',!!SB);$('out').textContent=SB?'В редактор':'Выйти в меню';$('mm').textContent=SB?'В редактор':'В меню'}
const sbName=(n=SB.i)=>$('wv').textContent='Волна '+n+' из '+SB.b.w.length;
function sbWave(){const w=SB.b.w[SB.i++],S=[],B=[];for(const[t,n]of Object.entries(w))for(let i=0;i<n;i++)(t<'a'?B:S).push(t);for(let i=S.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[S[i],S[j]]=[S[j],S[i]]}
 queue=[...B,...S];nextIn=0;moon=0;SFX.horn();sbName();pump()}
function sbFlow(){if(SB.i>=SB.b.w.length){sbEnd(1);return}if(SB.b.gifts&&SB.i>0&&perkAt!==SB.i){perkAt=SB.i;perkMenu();return}sbWave();nextWave=.6}
/* from the i-th wave again: the gifts taken before stay with him */
function sbGo(i){const S=SB,had=i?perkN:{};start(-1);SB=S;rlReset();if(S.b.real&&ac)rlVoices();S.i=i;S.hurt=0;S.over=0;wave=S.b.lvl;perkAt=i;for(const k in had)for(let n=0;n<had[k];n++)PERKS[k].f[n](P);perkN={...had};P.hp=P.mx;sbWords();sbName(i+1)}
function sbAgain(){sbGo(SB.over===2?0:Math.max(0,SB.i-1))}
function sbEnd(won){SB.over=won?2:1;mode='dead';freeMouse();letGo();const T=tot|0;if(won)SFX.horn();$('ttl').textContent=won?'Битва выиграна':'Владыка повержен';$('sub').innerHTML='Волна '+SB.i+' из '+SB.b.w.length+'<br>Убито '+kills+'<br>Ран '+SB.hurt+'<br>Время '+(T/60|0)+':'+String(T%60).padStart(2,'0');$('go').textContent=won?'Ещё раз':'Повторить волну';$('menu').className='dead'}
/* every body the plan asks for must be here before the first horn */
let edB=0;async function sbPlay(){if(edB||toB||whoB)return;const b=ED.L[ED.c],w=b.w.map(v=>({...v})).filter(v=>Object.keys(v).length);if(!w.length)return toast_('Сначала добавь врагов');edB=1;const go=$('ego');try{go.textContent='Загрузка';const need=t=>BD[t<'a'?t.toLowerCase():t];town().catch(()=>{});for(let k=0;k<1200&&!w.every(v=>Object.keys(v).every(need));k++)await wait(100);await setWho(b.who);if(!edOn)return;edit_(0);duelW=0;SB={b:{...b,w},i:0,hurt:0,over:0};toPlace(b.map,-1)}catch(e){toast_('Нужен интернет, чтобы докачать врагов')}finally{edB=0;go.textContent='В бой'}}
/* ---------- the table ---------- */
let edOn=0,edT=1,edS='c',edP=0;
const blank_=i=>({n:'Битва '+(i+1),map:1,who:0,lvl:10,inv:0,gifts:0,real:0,w:[i?{}:{c:8,b:4,l:1}]}),
ED=(()=>{let D=null;try{D=JSON.parse(localStorage.getItem('godEd')||'null')}catch(e){}const L=[];for(let i=0;i<5;i++){const q=D&&D.L&&D.L[i],b=blank_(i);if(q&&Array.isArray(q.w)){b.n=String(q.n||b.n).slice(0,18);b.map=[0,1,2,3].includes(q.map)?q.map:1;b.who=q.who?1:0;b.lvl=LVL_.includes(q.lvl)?q.lvl:10;b.inv=q.inv?1:0;b.gifts=q.gifts?1:0;b.real=q.real?1:0;b.w=q.w.slice(0,EDW).map(v=>{const o={};for(const t in v)if(UN_.has(t)&&v[t]>0)o[t]=Math.min(EDN,v[t]|0);return o});if(!b.w.length)b.w=[{}]}L.push(b)}return{c:D?cl(D.c|0,0,4):0,s:0,L}})();
const edSave=()=>save_('godEd',JSON.stringify({c:ED.c,L:ED.L})),bt_=()=>ED.L[ED.c],wv_e=()=>bt_().w[ED.s],sum_=w=>Object.values(w).reduce((a,b)=>a+b,0),
face_=t=>{const i=UN_.get(t).i,s=document.createElement('i');s.className='un';s.style.backgroundPosition=(i%6)*20+'% '+(i/6|0)*25+'%';return s};
let toT=0;function toast_(s){$('eto').textContent=s;$('eto').className='on';clearTimeout(toT);toT=setTimeout(()=>$('eto').className='',1700)}
/* one more or one fewer. Says 0 when the law forbids */
function put_(t,d){const w=wv_e(),u=UN_.get(t),n=w[t]||0;edS=t;if(d>0){if(u.boss){if(n){toast_('Каждый босс только один');edDraw();return 0}if(Object.keys(w).filter(k=>k<'a').length>=EDB){toast_('Не больше двух боссов в волне');edDraw();return 0}}if(sum_(w)>=EDN){toast_('Не больше '+EDN+' врагов в волне');return 0}}
 const v=Math.max(0,n+d);if(v)w[t]=v;else delete w[t];edSave();edDraw();return v!==n}
/* a tap is one; a finger that stays goes on counting, faster and faster */
function hold_(el,f){let T=0,did=0;const stop=()=>{clearTimeout(T);T=0};el.addEventListener('pointerdown',e=>{if(e.button)return;did=0;stop();const go=()=>{did++;if(f()===0)return;T=setTimeout(go,Math.max(38,150-did*9))};T=setTimeout(go,380)});for(const n of['pointerup','pointercancel','pointerleave'])el.addEventListener(n,stop);el.addEventListener('click',()=>{if(!did)f();did=0})}
const SETS_=[['Один враг','Тот, кто выбран справа',()=>({[edS]:1})],['Все эльфы','По одному каждого',()=>Object.fromEntries(TABS_[0][1].map(u=>[u[0],1]))],['Все люди','По одному каждого',()=>Object.fromEntries(TABS_[1][1].map(u=>[u[0],1]))],['Два босса','Великан и Инквизитор',()=>({GIANT:1,INQ:1})],['Толпа','60 простых солдат',()=>({c:35,b:25})],['Живой отряд','Сержант, рыцарь и солдаты',()=>({v:3,d:1,c:15,i:3,x:3,b:7})],['Стальная стена','8 рыцарей',()=>({k:2,d:3,o:3})]];
let edG=null;const cells_=new Map;
function edGrid(){const g=$('egl');g.innerHTML='';cells_.clear();g.className=edT===3?'sets':'';g.scrollTop=0;if(edT===3){for(const[n,d,f]of SETS_){const b=document.createElement('button');b.textContent=n;const s=document.createElement('small');s.textContent=d;b.append(s);b.addEventListener('click',()=>{bt_().w[ED.s]=f();edSave();edDraw();toast_('Волна '+(ED.s+1)+': '+n.toLowerCase())});g.append(b)}return}
 for(const[t,n]of TABS_[edT][1]){const b=document.createElement('button');b.className='uf';b.setAttribute('aria-label',n);b.append(face_(t));hold_(b,()=>put_(t,1));g.append(b);cells_.set(t,b)}}
const strip_=new Map;
function edDraw(){const b=bt_(),w=wv_e(),u=UN_.get(edS);if(edG!==edT){edG=edT;edGrid();$('et').innerHTML='';TABS_.forEach(([n],i)=>{const q=document.createElement('button');q.textContent=n;q.className=i===edT?'on':'';q.addEventListener('click',()=>{edT=i;edDraw()});$('et').append(q)})}
 for(const[t,q]of cells_){const n=w[t]||0;if(n)q.dataset.n=n;else delete q.dataset.n;q.classList.toggle('on',t===edS)}
 if(document.activeElement!==$('ena'))$('ena').value=b.n;$('enn').textContent=(ED.c+1)+' из 5';
 $('er').innerHTML='';for(const[k,v,f]of[['Карта',['Храм','Крепость','Перевал','Осада'][b.map],()=>b.map=(b.map+1)%4],['Владыка',b.who?'Ужаса':'Крови',()=>b.who^=1],['Враги',b.lvl===1?'обычные':'как на '+b.lvl+' волне',()=>b.lvl=LVL_[(LVL_.indexOf(b.lvl)+1)%4]],['Бессмертие',b.inv?'Да':'Нет',()=>b.inv^=1],['Дары',b.gifts?'Да':'Нет',()=>b.gifts^=1],['Реализм',b.real?'Да':'Нет',()=>{if(b.real^=1)toast_('Проба: у врагов есть страх, характер и командир')}]]){const q=document.createElement('button'),s=document.createElement('span'),t=document.createElement('b');s.textContent=k+' ';t.textContent=v;q.append(s,t);q.addEventListener('click',()=>{f();edSave();edDraw()});$('er').append(q)}
 const W=$('ewl'),y=W.scrollTop,x=W.scrollLeft;W.innerHTML='';b.w.forEach((v,i)=>{const q=document.createElement('button'),n=document.createElement('i');q.textContent='Волна '+(i+1);n.textContent=sum_(v);q.append(n);q.className=i===ED.s?'on':'';q.addEventListener('click',()=>{ED.s=i;edDraw()});W.append(q)});W.scrollTop=y;W.scrollLeft=x;
 $('ewa').disabled=$('ewc').disabled=b.w.length>=EDW;
 /* what the wave is made of. The faces are kept, so that a finger that holds one is not left with nothing */
 const S=$('es');for(const[t,q]of strip_)if(!w[t]){q.remove();strip_.delete(t)}S.querySelector('p')?.remove();for(const v of UNITS_){const t=v[0];if(!w[t])continue;let q=strip_.get(t);if(!q){q=document.createElement('button');q.className='uf';q.setAttribute('aria-label',v[1]+', убрать одного');q.append(face_(t));hold_(q,()=>put_(t,-1));strip_.set(t,q)}q.dataset.n=w[t];S.append(q)}
 if(!sum_(w)){const p=document.createElement('p');p.textContent='Нажми на врага, чтобы добавить. Удержи, чтобы добавить много. Здесь нажатие убирает одного.';S.append(p)}
 const I=$('eit');I.innerHTML='';const nm=document.createElement('b');nm.textContent=u.n;I.append(face_(edS),nm);$('eid').textContent=u.d;const em=document.createElement('em');em.textContent=u.h;$('eid').append(em);$('ein').textContent=w[edS]||0;$('eim').disabled=!w[edS]}
function edit_(on){edOn=on?1:0;wakeFrame();$('ed').className=on?'':'off';if(!on){$('ena').blur();if(mode==='menu')placeName();return}pick_(0);ED.s=Math.min(ED.s,bt_().w.length-1);edG=null;strip_.clear();$('es').innerHTML='';edDraw();
 if(!edP){edP=1;grab('units.webp').then(d=>$('ed').style.setProperty('--un','url('+URL.createObjectURL(new Blob([d],{type:'image/webp'}))+')')).catch(()=>edP=0)}}
$('own').addEventListener('click',()=>edit_(1));$('eb').addEventListener('click',()=>edit_(0));$('ego').addEventListener('click',sbPlay);$('again').addEventListener('click',()=>{if(!SB)return;pause(0);sbGo(Math.max(0,SB.i-1))});
const slot_=d=>{ED.c=(ED.c+d+5)%5;ED.s=0;$('ena').blur();edSave();edG=null;edDraw()};$('ep').addEventListener('click',()=>slot_(-1));$('ex').addEventListener('click',()=>slot_(1));
$('ena').addEventListener('input',()=>{bt_().n=$('ena').value.slice(0,18);edSave()});$('ena').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'||e.key==='Escape')$('ena').blur()});$('ena').addEventListener('blur',()=>{if(!bt_().n.trim()){bt_().n='Битва '+(ED.c+1);edSave()}$('ena').value=bt_().n});
$('ewa').addEventListener('click',()=>{const w=bt_().w;if(w.length>=EDW)return;w.push({});ED.s=w.length-1;edSave();edDraw();$('ewl').scrollTop=1e4;$('ewl').scrollLeft=1e4});
$('ewc').addEventListener('click',()=>{const w=bt_().w;if(w.length>=EDW)return;w.splice(ED.s+1,0,{...w[ED.s]});ED.s++;edSave();edDraw()});
$('ewd').addEventListener('click',()=>{const w=bt_().w;if(w.length>1)w.splice(ED.s,1);else w[0]={};ED.s=Math.min(ED.s,w.length-1);edSave();edDraw()});
eacH(['eim',-1],['eia',1]);function eacH(...L){for(const[i,d]of L)hold_($(i),()=>put_(edS,d))}
