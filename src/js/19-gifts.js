/* ---------- gifts that change the slaughter itself ----------
   Each one adds something that can be seen: whips of blood, skulls, the risen. They feed one another. */
const SKR=2.35,skA=i=>time*3.4+i*TAU/Math.max(1,P.skl);
PERKS.push(
 {k:'s',n:'Мясорубка',d:'Чем длиннее серия убийств без раны, тем быстрее меч',f:p=>p.mill=1,max:1},
 {k:'s',n:'Кровавая плеть',d:'Удар с полным оборотом хлещет кровью ещё двоих врагов подальше',f:p=>p.whip=1,max:1,r:1,w:0},
 {k:'t',n:'Гейзер',d:'Удар сверху выбивает из земли волну копий',f:p=>p.gey=1,max:1},
 {k:'s',n:'Кровавая казнь',d:'Казнь великана взрывает всех вокруг него',f:p=>p.mass=1,max:1,r:1},
 {k:'l',n:'Корка из крови',d:'Казнь или съеденный враг покрывает бога коркой. Она держит один удар',f:p=>p.crust=1,max:1,hd:'Съеденный враг покрывает бога коркой. Она держит один удар',h:p=>p.crust=1},
 {k:'l',n:'Кровавый пот',d:'Четыре рывка из-под удара возвращают жизнь',f:p=>p.sweat=1,max:1,nh:1},
 {k:'l',n:'Второе сердце',d:'Один раз смерть отступит, а толпу разорвёт',f:p=>p.again=1,max:1,r:1,nh:1},
 {k:'t',n:'Восставшие',d:'Съешь врага, и двое мёртвых встанут и будут биться за тебя',f:p=>p.risen=1,max:1,r:1},
 {k:'t',n:'Хоровод черепов',d:'После кругового удара три черепа шесть секунд летают вокруг и рвут врагов',f:p=>p.skl=3,max:1,r:1,w:0},
 {k:'t',n:'Дождь копий',d:'Рывок из-под удара поднимает копья под тремя врагами',f:p=>p.rainy=1,max:1,w:0},
 {k:'t',n:'Кипящая кровь',d:'Круговой удар варит заживо тех, кто стоит в лужах крови неподалёку',f:p=>p.boil=1,max:1,w:0},
 {k:'t',n:'Сеть щупалец',d:'Щупальце тянет к тебе ещё двоих рядом с жертвой',f:p=>p.net=1,max:1},
 {k:'t',n:'Набат',d:'Круговой удар оглушает всех вокруг',f:p=>p.toll=1,max:1},
 {k:'s',n:'Исполин',d:'Ты выше, меч длиннее и ломает рыцарей быстрее, но на один рывок меньше',f:p=>{p.sc*=1.16;p.rc*=1.12;p.hang+=1;p.mch=Math.max(1,p.mch-1);p.ch=Math.min(p.ch,p.mch)},max:1,r:2},
 {k:'s',n:'На грани',d:'С двумя жизнями и меньше меч быстрее на треть. Но всего жизней станет на одну меньше',f:p=>{p.edge=1;p.mx--;p.hp=Math.min(p.hp,p.mx)},max:1,r:2,ok:p=>p.mx>3},
 {k:'t',n:'Кровный долг',d:'Гнев приходит в полтора раза чаще, но в каждой волне больше стрелков',f:p=>{p.rgk=1.5;p.debt=1},max:1,r:2});
/* how fast the blade is just now */
const haste=()=>(P.mill?1+Math.min(.25,cmb*.006):1)*(P.edge&&P.hp<=2?1.33:1)*(P.momT>0?1.34:1)*(P.lipT>0?1.2:1);
let whips=[],risen=[];
const clearGifts=()=>{whips=[];risen=[];pots=[];fuses=[];clearNuis()};
function onKill(e,x,z){lastWord(e);if(shady(P.ty)&&!TY[e.ty].big&&!RSH.c.has(e))leaveShade(x,z);if(P.xh)fifth(e);if(P.whip&&P.st==='atk'&&P.bw_==='turn'&&P.whH!==P.hit){P.whH=P.hit;const L=foes().filter(v=>v!==e&&!TY[v.ty].big&&dst(v,P)>2.6&&Math.hypot(v.x-x,v.z-z)<7).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z)).slice(0,2);L.forEach((v,i)=>whips.push({x,z,e:v,t:-.05-i*.05,s:rnd(9)}));if(L.length)SFX.chain()}}
/* every gift answers something the player did: a slip from under a blow, a wheel, a meal, an execution */
const armour=()=>{if(P.crust&&!P.arm){P.arm=1;SFX.ready();burst(30,P.x,1.2,P.z,2.5,shady(P.ty)?COAL:BLD,.10,.8,-1)}};
function lances(L){for(const e of L)for(let i=0;i<3;i++){const a=rnd(TAU);spears.push({x:e.x+(e.mvx||0)*.15+Math.sin(a)*.3*i,z:e.z+(e.mvz||0)*.15+Math.cos(a)*.3*i,t:-.10-i*.04,h:rnd(2.4,1.6),lx:Math.sin(a)*.25,lz:Math.cos(a)*.25,w:1.5,s:rnd(9)})}}
function slipped(){if(P.late){P.wh=Math.min(WHEEL,P.wh+3);SFX.ready()}if(P.rainy&&!(time<P.rnT)){P.rnT=time+3;const L=foes().filter(e=>dst(e,P)<11).sort((a,b)=>dst(a,P)-dst(b,P)).slice(0,3);if(L.length){SFX.slam();lances(L)}}if(P.sweat&&P.hp<P.mx&&(P.swN=(P.swN||0)+1)>=4){P.swN=0;P.hp++;P.glow=1;SFX.sip();SFX.ready()}}
function wheeled(){if(P.skl)P.skT=6;if(P.boil){const L=foes().filter(e=>!TY[e.ty].big&&dst(e,P)<9&&bloodAt(e.x,e.z)>70).sort((a,b)=>dst(b,P)-dst(a,P)).slice(0,4);for(const e of L){burst(30,e.x,.4,e.z,3.4,BLD,.12,.8,-2);spray(60,e.x,.2,e.z,0,1,5,3.1);SFX.sizzle();hitFoe(e,rnd(1,-1),rnd(1,-1),{src:'boom',hard:1,kb:1})}}}
function fedOn(){armour();if(shady(P.ty))dread();if(P.risen){const L=fallen_(P).filter(g=>'bcgvxsfa'.includes(g.ty)).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,Math.max(0,3-risen.length)).slice(0,2);for(const g of L){wakeDead(g.ty,g.x,g.z);g.gone_=1}rags=rags.filter(g=>!g.gone_)}}
const executed=()=>{if(!H_())armour()};
/* one who fell gets up on his side. He is dead for good in ten seconds */
function wakeDead(ty,x,z){if(!BD[ty]||!IDLE[ty])return;const e=newBody(ty,x,z,rnd(TAU));Object.assign(e,{st:'ally',t:0,dis:1,ti:shady(P.ty)?[.10,.10,.14]:[1.25,.30,.24],cd:.3,tg:null,mvx:0,mvz:0,kx:0,kz:0,step:foeStep,bl0:22});for(let i=0;i<20;i++)e.wet[i]=shady(P.ty)?.1:.9;risen.push(e);burst(24,x,.3,z,3,BLD,.10,.8,-1);SFX.rise();SFX.beast()}
const ALB={b:'b1',c:'c2',g:'g1',v:'v1',u:'v1',s:'s1',f:'f1',a:'b1',x:'c2'};
function risenTick(dt){for(const e of risen){e.t+=dt;e.dis=e.t<.4?1-e.t/.4:0;e.cd-=dt;let b=e.tg;if(!b||b.gone||!alive(b)){b=null;let m=16;for(const v of foes()){const d=dst(v,e);if(d<m){m=d;b=v}}e.tg=b}let mv=0,a=e.yaw;const n=ALB[e.ty],A=n&&TR[AT[n].tr].b===e.ty?AT[n]:null;
  if(e.act){e.at+=dt*1.5;const T=TR[e.act],h=A?A.hit:.4;if(!e.dn&&e.at>=h){e.dn=1;SFX.swing(0);if(b&&dst(b,e)<2.9+TY[b.ty].rad){const x=b.x-e.x,z=b.z-e.z,l=Math.hypot(x,z)||1;hitFoe(b,x/l,z/l,{src:'slash',hard:1,kb:5})}}if(e.at>(A?A.end:.9)){e.act=null;e.cd=.25}}
  else if(b){a=toYaw(e,b);const d=dst(b,e);if(d>1.9+TY[b.ty].rad)mv=6.4;else if(e.cd<=0){act(e,A?A.tr:'v'===e.ty?'vmace':null,'ally');e.dn=0;if(!e.act){hitFoe(b,Math.sin(a),Math.cos(a),{src:'slash',hard:1,kb:5});e.cd=.8}}}else{const d=dst(P,e);a=toYaw(e,P);if(d>3.5)mv=5}
  e.yaw+=angd(e.yaw,a)*Math.min(1,dt*12);e.x+=Math.sin(e.yaw)*mv*dt;e.z+=Math.cos(e.yaw)*mv*dt;collide(e,.32);for(const q of risen)if(q!==e){const x=e.x-q.x,z=e.z-q.z,l=Math.hypot(x,z);if(l<.8&&l>0){e.x+=x/l*(.8-l)*.5;e.z+=z/l*(.8-l)*.5}}animate(e,dt);if(Math.random()<dt*9&&room(300))parts.push({x:e.x+rnd(.2,-.2),y:rnd(1.6,.4),z:e.z+rnd(.2,-.2),vx:0,vz:0,vy:.2,c:shady(P.ty)?COAL[1]:BLD[0],s:.06,l:.8,g:6,b:shady(P.ty)?0:1});
  if(e.t>10){e.end=1;e.gone=1;const g=mkRag(e,0,.5,0);g.dead=1;for(const c of['neck','aL','aR'])if(Math.random()<.6)cutRag(g,c);SFX.bones()}}risen=risen.filter(e=>!e.end)}
function giftTick(dt){for(const w of whips){w.t+=dt;const e=w.e;if(w.t>=.09&&!w.h){w.h=1;if(!e.gone&&alive(e)){const x=e.x-w.x,z=e.z-w.z,l=Math.hypot(x,z)||1;hitFoe(e,x/l,z/l,{src:'slash',hard:1,kb:6})}}}whips=whips.filter(w=>w.t<.26);
 if(risen.length)risenTick(dt);if(P.st==='die')return;
 if(P.skT>0&&(P.skT-=dt)>0)for(let i=0;i<P.skl;i++){const a=skA(i),x=P.x+Math.sin(a)*SKR,z=P.z+Math.cos(a)*SKR;for(const e of foes())if(Math.hypot(e.x-x,e.z-z)<.55+TY[e.ty].rad&&(e.skT||0)<time){e.skT=time+(TY[e.ty].big?.9:.6);SFX.bones();if(TY[e.ty].big)hitFoe(e,Math.cos(a),-Math.sin(a),{quiet:1,n:.6});else if('gv'.includes(e.ty)&&!e.noSh)tearShield(e,Math.cos(a),-Math.sin(a));else if(Math.random()<.45)hitFoe(e,Math.cos(a),-Math.sin(a),{src:'slash',hard:1,kb:4});else stagger(e,.5,(e.x-P.x)/dst(e,P),(e.z-P.z)/dst(e,P),5)}}}
/* death steps back once */
function rebirth(){if(!P.again)return 0;P.again=0;P.hp=Math.min(3,P.mx);P.inv=2.2;flash=1;slow=.9;SFX.roar();SFX.laugh();SFX.slam();msg(shady(P.ty)?'Тень встаёт снова':'Сердце бьётся снова',1.6);quake(P.x,P.z,7,2);spray(300,P.x,1,P.z,0,1,9,3.1);for(const e of foes())if(dst(e,P)<8){const d=dst(e,P)||1;hitFoe(e,(e.x-P.x)/d,(e.z-P.z)/d,{src:'boom',hard:1,n:6,kb:9})}P.st='move';P.act=null;return 1}
/* the crust breaks instead of him */
function crusted(){if(bodyShield())return 1;if(!P.arm)return 0;P.arm=0;P.inv=.7;SFX.clang();SFX.tear();shake=Math.max(shake,.5);burst(40,P.x,1.2,P.z,5,BLD,.12,.8,6);chunks(10,P.x,1.2,P.z,0,1,5);shock(3,.7,6);return 1}
/* two more are dragged along with the victim */
function netted(e){const L=foes().filter(v=>v!==e&&!TY[v.ty].big&&dst(v,e)<5).sort((a,b)=>dst(a,e)-dst(b,e)).slice(0,2);for(const v of L){const x=P.x-v.x,z=P.z-v.z,d=Math.hypot(x,z)||1;if('gv'.includes(v.ty)&&!v.noSh)tearShield(v,x/d,z/d);stagger(v,1.7,x/d,z/d,Math.min(13,2.5+d*3.6));whips.push({x:P.x,z:P.z,e:v,t:0,s:rnd(9),h:1})}}
/* the whips and the crust are drawn with sparks of blood */
function giftMarks(pt){for(const w of whips)if(w.t>0){const e=w.e,k=Math.min(1,w.t/.08),f=1-Math.max(0,(w.t-.12)/.14),dx=e.x-w.x,dz=e.z-w.z,l=Math.hypot(dx,dz)||1,n=Math.max(8,l*5|0);for(let i=0;i<=n;i++){const u=i/n;if(u>k)break;const s=Math.sin(u*Math.PI),q=s*(Math.sin(u*9+w.s+w.t*40)*.32);pt(w.x+dx*u-dz/l*q,1.1+s*.7+Math.cos(u*7+w.s)*.16*s,w.z+dz*u+dx/l*q,(.10-.05*u)*f,w.blk?i%4?[.014,.014,.020]:[.34,.38,.56]:i%4?[.42,.012,.016]:[.9,.10,.06],dx/n*1.1,0,dz/n*1.1)}}
 if(P.arm&&P.st!=='die')for(let i=0;i<18;i++){const a=i*2.4+time*.9,h=.25+(i%9)*.21;pt(P.x+Math.sin(a)*.62,h,P.z+Math.cos(a)*.62,.075,shady(P.ty)?i%3?[.016,.016,.024]:[.30,.34,.50]:i%3?[.34,.010,.014]:[.62,.05,.03])}}
/* a gift after the second wave, a great one after a master */
const giftWave=()=>wave>0&&[0,2].includes(wave%5);
/* ---------- signs: one tongue for every enemy, in gold and never in blood ----------
   a circle that fills: a blow falls here. A road with running arrows: a shot flies here. A thin arc: so far reaches the steel.
   All of them turn white at the last moment, when it is time to slip away. */
const pSig=prog(VH+`uniform vec4 uA;uniform vec4 uS;in vec2 a0;out vec2 q;void main(){vec2 d=uA.zw,n=vec2(d.y,-d.x),p;if(uS.x<.5){q=(a0*2.-1.)*(uS.y+.45);p=uA.xy+q;}else if(uS.x<1.5){q=vec2((a0.x*2.-1.)*uS.y,a0.y*uS.z);p=uA.xy+n*q.x+d*q.y;}else{q=vec2((a0.x*2.-1.)*(uS.y+.2),a0.y*(uS.y+.2));p=uA.xy+n*q.x+d*q.y;}gl_Position=uVP*vec4(p.x,.055,p.y,1);}`,
`#version 300 es
precision highp float;in vec2 q;uniform vec4 uS;uniform vec4 uP;out vec4 o;void main(){float t=uP.x,al=0.,dk=0.,hot=smoothstep(.80,.92,t);vec3 c=mix(vec3(1.,.66,.10),vec3(1.,.96,.84),hot);
 if(uS.x<.5){float R=uS.y,d=length(q),w=fwidth(d),a=atan(q.y,q.x);float rim_=smoothstep(.045+w,.045,abs(d-R));float tick=smoothstep(.05+w,.05,abs(d-R+.19))*smoothstep(.40,.46,abs(fract(a*16./6.28318+uP.y*.35)-.5)+.12);al=max(rim_,tick*.55);float f=R*t;al=max(al,smoothstep(w,-w,d-f)*(.10+.42*smoothstep(f-.45,f,d)*smoothstep(0.,.5,d))*(1.+hot));al=max(al,step(d,R)*.07);dk=smoothstep(.20,.04,abs(d-R))*.40;al*=step(d,R+.12);}
 else if(uS.x<1.5){float W=uS.y,x=abs(q.x)/W,w=fwidth(q.x)/W,u=q.y/uS.z,fd=smoothstep(1.,.55,u)*smoothstep(0.,.35,q.y);al=smoothstep(.88-w,.88,x)*smoothstep(1.,1.-w,x)*.75;float ch=fract(q.y*.85-x*.30-uP.y*2.6);al=max(al,smoothstep(.74,.66,x)*smoothstep(.0,.08,ch)*smoothstep(.26,.18,ch)*(.18+.50*step(u,t*1.15)));al=max(al,step(x,.8)*(.10+.25*hot));al*=fd;dk=step(x,1.)*.22*fd;}
 else{float R=uS.y,d=length(q),w=fwidth(d),a=abs(atan(q.x,q.y)),h=uS.z,in_=smoothstep(h+.02,h-.03,a);al=smoothstep(.030+w,.030,abs(d-R))*in_*.8;al=max(al,smoothstep(.05,.0,abs(a-h)*d)*step(d,R)*.30*smoothstep(R*.45,R,d));al=max(al,in_*step(d,R)*smoothstep(R*.25,R,d)*(.05+.30*t*t));dk=smoothstep(.20,.04,abs(d-R))*in_*.35;}
 al=clamp(al,0.,1.)*uP.z;dk*=uP.z*(1.-al);float A=al+dk;if(A<.01)discard;o=vec4(c*al/A,A);}`);
function signs(){const u=use(pSig),D=(x,z,dx,dz,k,a,b,t,al)=>{gl.uniform4f(u.uA,x,z,dx,dz);gl.uniform4f(u.uS,k,a,b,0);gl.uniform4f(u.uP,cl(t,.02,1),time,al,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};gl.bindVertexArray(vQ.v);
 for(const t of tele)D(t.x,t.z,0,1,0,t.r,0,t.t/t.T,1);if(brand)D(brand.x,brand.z,0,1,0,brand.r,0,cl(brand.t/3.35,.02,1),1);for(const b of pools_)D(b.x,b.z,0,1,0,b.r,0,.03,.75*Math.min(1,(b.T-b.t)*2));
 for(const e of E){if(e.ld)continue;if(e.br)D(e.x,e.z,Math.sin(e.yaw),Math.cos(e.yaw),2,3.6,.17,.45,.75);if(e.st==='rush'&&e.ht<.75){const gi=e.ty==='giant';D(e.x,e.z,Math.sin(e.yaw),Math.cos(e.yaw),1,gi?1.35:.95,gi?reach_(e.x,e.z,Math.sin(e.yaw),Math.cos(e.yaw),20):13,gi?Math.max(0,(e.ht+.35)/1.1):e.ht/.75,1);continue}if(e.st!=='atk'||e.dn)continue;const f=FANS[e.an],v=e.wt/e.w;if(f){if(v<.22)continue;const n=f[0]+(e.an==='w7'?deep(e)*2:0),k=Math.min(1,(v-.22)*6);for(let i=0;i<n;i++){const a=e.yaw+(n>1?(i/(n-1)-.5)*f[1]:0);D(e.x+Math.sin(a)*.7,e.z+Math.cos(a)*.7,Math.sin(a),Math.cos(a),1,n>1?.26:.34,reach_(e.x,e.z,Math.sin(a),Math.cos(a),n>1?11:15),v,k)}continue}
  const A=AT[e.an];if(!A||A.x||A.r||!A.reach)continue;const left=e.w-e.wt;if(left>.62)continue;const big=TY[e.ty].big;D(e.x,e.z,Math.sin(e.yaw),Math.cos(e.yaw),2,A.reach+(e.boss?.15:0),Math.min(1.5,A.arc),1-left/.62,(big?1:.62)*Math.min(1,(.62-left)*7))}}
const FANS={bow:[1,0],xb:[1,0],w7:[5,1.6],q4:[14,TAU*13/14]};
