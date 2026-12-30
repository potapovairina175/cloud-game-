/* ---------- the weight of a blow, second part ----------
   Who dies and when is decided elsewhere. Here is what it looks like: the lord puts his whole body into it, iron holds the blade, the last blow of a row is heavier, blood follows the steel, and those who stood beside feel it */
const wc_=k=>{if(window.TEST){const W=window.WC||(window.WC={});W[k]=(W[k]||0)+1}};let FRAME_=0;let hsF=0;/* real seconds for which everything stands still; once in a row, never twice */
function felt_(o,e,g,n){const s=o.pws||1,k=shady(o.ty)?1:.7,big=TY[e.ty].big;
 if(!n){o.im[1]+=4.2*k;o.im[7]-=3.0*k;o.im[5]-=s*3.4*k}else o.im[5]-=s*1.1*k;
 o.arc_=.13;o.arS=e.ti?1:1;
 if(big&&!e.gone){/* iron: sparks, and the blade has to be torn out */const y=1.35*(e.sc||1);burst(16,e.x-(e.x-o.x)*.25,y,e.z-(e.z-o.z)*.25,4.5,SPK,.05,.45,6);if(!shady(o.ty)){o.drag=Math.max(o.drag,.085);o.dk=.18;o.pull={e,t:.10,s}}else o.pull={e,t:.13,s}}
 if(!n&&o.last_&&(e.gone||e.st==='hless'||big)&&mode==='play'){o.last_=0;hsF=.052;wc_('последний удар');cam.zk=Math.min(cam.zk,.90);punch=Math.max(punch,.5);shake=Math.max(shake,.55);o.drag=Math.max(o.drag,.10)}
 if(e.gone)beside_(o,e)}
/* the two who stood nearest: his blood is on them, they are pushed and lose half a breath */
function beside_(o,e){if(o.bsH!==o.hit){o.bsH=o.hit;o.bsN=0}for(const v of foes()){if(o.bsN>3)return;if(v===e||o.hit.has(v)||v.st!=='move')continue;const x=v.x-e.x,z=v.z-e.z,l=Math.hypot(x,z)||1;if(l>1.7)continue;o.bsN++;wc_('соседа забрызгало');for(const i of[1,2,3])v.wet[i]=Math.min(1.2,v.wet[i]+(i===3?.25:.42));if(TY[v.ty].big)continue;jolt(v,x/l,z/l,1.1,rnd(.6,-.6));v.kx+=x/l*2.0;v.kz+=z/l*2.0;v.cd=Math.max(v.cd,.26);if(!(v.fln>0)){v.fln=.40;v.flY=Math.atan2(-x,-z)}}}
/* every frame of the lord */
function heft_(o,dt){if(o.pull&&(o.pull.t-=dt)<=0){const q=o.pull;o.pull=null;o.im[5]-=q.s*4.2;o.im[1]-=2.2;cam.kx-=(q.e.x-o.x)*.05;cam.kz-=(q.e.z-o.z)*.05;if(!q.e.gone){const x=o.x-q.e.x,z=o.z-q.e.z,l=Math.hypot(x,z)||1;jolt(q.e,x/l,z/l,.9,rnd(.7,-.7));spray(26,q.e.x,1.4*q.e.sc,q.e.z,x/l,z/l,4,.8,1)}}
 /* the blood hangs on the edge and flies off it in an arc */
 if(o.arc_>0&&o.st==='atk'&&o.M){o.arc_-=dt;const l=bladeLine(o),q=o.arP;if(q&&dt>0){const vx=(l[3]-q[0])/dt,vy=(l[4]-q[1])/dt,vz=(l[5]-q[2])/dt,v=Math.hypot(vx,vy,vz)||1,m=Math.min(7,v*.42)/v;for(let i=0;i<3&&room();i++){const u=i/3;parts.push({x:q[0]+(l[3]-q[0])*u,y:q[1]+(l[4]-q[1])*u,z:q[2]+(l[5]-q[2])*u,vx:vx*m+rnd(.5,-.5),vy:vy*m*.6+rnd(1.5,.3),vz:vz*m+rnd(.5,-.5),c:BLD[i],s:rnd(.062,.030),l:2,g:11,b:1})}}o.arP=[l[3],l[4],l[5]]}else o.arP=null}
/* ---------- the world under their feet ----------
   They see what lies on the floor, they feel who is thrown at them, they try to ward off the last blow, they hold a line and they drag their own away */
const LINE={L:null,t:0,cd:0,R:0,b:0,was:0},HELP={t:0,cd:0};
/* the fallen are walked round or stepped over; whoever runs without looking may fall over them */
function afoot(e,dt,mv,a,ty,d){if(e.ovr>0){e.ovr-=dt;mv*=.80}
 if(e.hlp){const h=e.hlp,v=h.v;h.t-=dt;if(h.t<=0||v.gone||v.st!=='stag'){e.hlp=null;e.rea=0}else{const b=Math.atan2(v.x-P.x,v.z-P.z),x=v.x+Math.sin(b)*.95,z=v.z+Math.cos(b)*.95,q=Math.hypot(x-e.x,z-e.z);if(q<.6){e.rea=1;v.x+=Math.sin(b)*1.9*dt;v.z+=Math.cos(b)*1.9*dt;v.ht-=dt*.5;return[1.9,b]}return[Math.min(e.spd*1.4,q*6),Math.atan2(x-e.x,z-e.z)]}}
 if(e.frm&&LINE.L){const[x,z]=place_(e),q=Math.hypot(x-e.x,z-e.z);if(rim(x,z)>.7)return[q<.12?0:Math.min(e.spd*1.35,q*4.5),Math.atan2(x-e.x,z-e.z)]}
 if(mv>1.2)for(const g of rags){if(!g.rest||g.dp||g.hero||g.y>.7||!g.on[4])continue;const x=g.x-e.x,z=g.z-e.z,l=Math.hypot(x,z);if(l>1.5)continue;
  if(l<.50){if(e.ovG!==g){e.ovG=g;e.ovr=.34;wc_('перешагнул');if(mv>4.2&&d>3.2&&!e.frm&&time>TRP.t&&Math.random()<.30){TRP.t=time+rnd(5,2.5);wc_('споткнулся о тело');const s=Math.sin(a),c=Math.cos(a);stagger(e,1.0,s,c,2.6);trip(e,s,c,1);for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,-s*.7,.5,c*.7);SFX.thud(1);return[0,a]}}break}
  const q=angd(a,Math.atan2(x,z));if(e.ovG!==g&&Math.abs(q)<.7){a-=(q>=0?1:-1)*.55*(1.5-l);break}}
 return[mv,a]}
const TRP={t:0};
/* where he stands in the line: shields and the first four in front, the rest behind them and looking through the gaps */
const place_=e=>{const F=LINE,n=F.L.length,f=F.n1||n,k=e.frm-1,r=k<f?0:1,m=r?n-f:f,i=(r?k-f:k)-(m-1)/2,R=F.R+r*1.25,s=Math.sin(F.b),c=Math.cos(F.b);return[P.x+s*R+c*i*1.02,P.z+c*R-s*i*1.02]};
/* a man thrown at his neighbour takes him along: that one keeps his feet, but not his guard */
function shoved(e){const v=Math.hypot(e.kx,e.kz);if(v<2.3||e.dm_)return;for(const q of foes()){if(q===e||q.st!=='move'||TY[q.ty].big||time<(q.dmT||0))continue;const x=q.x-e.x,z=q.z-e.z,l=Math.hypot(x,z)||1;if(l>TY[e.ty].rad+TY[q.ty].rad+.42||(x*e.kx+z*e.kz)/l/v<.35)continue;q.dmT=time+2.6;wc_('сбил соседа');const k=Math.min(2.8,v*.7);q.dm_=1;stagger(q,.46,x/l,z/l,k);if(q.st==='stag'){reel(q,x/l,z/l);q.dm_=1}e.kx*=.45;e.kz*=.45;e.dm_=1;SFX.thud(1);return}}
/* the blade is raised: the nearest throw up what they hold */
function wardOff(o){let n=0;for(const e of foes()){if(n>2)break;if(e.st!=='move'||TY[e.ty].big||e.act||e.fln>0||e.pr_>0||'amqzx'.includes(e.ty)||dst(e,o)>3.4||Math.abs(angd(o.ay,toYaw(o,e)))>1.2||Math.random()>.62)continue;n++;wc_('вскинул оружие');e.prD=rnd(.11,.03);e.pr_=.42}}
function warded(e,ux,uz){if(!(e.pr_>0)||e.prD>0)return;e.pr_=0;wc_('оружие прорублено');const x=e.x-ux*.3,z=e.z-uz*.3;if(SHAFT.has(e.ty)){burst(13,x,1.45,z,4.2,WDC,.085,.8,9);SFX.oak&&SFX.oak()}else{burst(12,x,1.45,z,4.5,SPK,.05,.4,6);SFX.clang()}}
/* what the body shows of it */
function footPose(o,p,dt){if(o.pr_>0){if(o.prD>0)o.prD-=dt;else{o.pr_-=dt;const q=Math.min(1,(.42-o.pr_)/.09,o.pr_/.10),m=(i,v,k=1)=>{p[i]+=(v-p[i])*q*k};if(!o.act&&!o.still){m(21,.26,.9);m(22,1.50,.9);m(23,.40,.9);if(SHAFT.has(o.ty)){m(24,-.96);m(25,.22);m(26,.12)}else{m(24,-.80);m(25,.55);m(26,.22)}if(p[30]<.5){m(27,-.24,.8);m(28,1.42,.8);m(29,.34,.8)}p[1]-=.07*q;p[7]-=.10*q;p[10]+=.10*q}}}
 if(o.frm&&!o.act&&!o.still&&o.st==='move'){o.lv=Math.min(1,(o.lv||0)+dt*5)}else o.lv=Math.max(0,(o.lv||0)-dt*7);if(o.lv>0&&!o.act&&!o.still){const q=ssf(o.lv);p[21]+=(.20-p[21])*q;p[22]+=(1.06-p[22])*q;p[23]+=(.16-p[23])*q;p[24]+=(-.04-p[24])*q;p[25]+=(.10-p[25])*q;p[26]+=(.99-p[26])*q;p[1]-=.05*q;p[7]+=.10*q}
 if(o.rea&&!o.act&&!o.still){p[27]=mix(p[27],-.10,.8);p[28]=mix(p[28],.92,.8);p[29]=mix(p[29],.62,.8);p[7]+=.22}}
/* he struck the floor instead of the god: the iron rings, and he has to heave it up again */
function rang(e){if(!SHAFT.has(e.ty)||TY[e.ty].big||e.boss||Math.random()>.75)return 0;const h=bpt(e.M,18,0,BD[e.ty].blade[1]*.9,0),x=-h[0],z=h[2],y=floorY(x,z);wc_('промах в пол');burst(9,x,y+.08,z,3.2,SPK,.045,.4,7);burst(5,x,y+.08,z,1.8,DST,.08,.5,4);if(dst(e,P)<6)SFX.clang();lurch(e);e.ht=.72;return 1}
/* once in a while over all of them: a line is formed or broken, a friend is helped */
function ranks_(dt){const F=LINE;if(mode!=='play'||P.st==='die')return;/* a new game begins its own time */if(time<F.was){F.L=null;F.cd=time+6;HELP.cd=TRP.t=time}F.was=time;
 if(F.L){F.t-=dt;let bad=0;if(F.wall){/* the gap is closed by him who stands behind; with a third of them gone the wall is no more */const G=F.L.filter(e=>!e.gone&&e.st!=='hless');if(G.length!==F.L.length){F.L=G;F.n1=Math.min(F.n1,Math.ceil(G.length*.55));G.forEach((e,i)=>e.frm=i+1)}bad=G.length<F.n0*.62?1:0}else for(const e of F.L)if(e.gone||e.st==='hless'||e.st==='stag'||e.st==='kneel')bad=1;if(bad)wc_('строй сломан');if(bad||F.t<=0||MAW||P.wrath>0){for(const e of F.L){e.frm=0;if(bad&&!e.gone&&e.st==='move'){const d=dst(e,P)||1;stagger(e,.40,(e.x-P.x)/d,(e.z-P.z)/d,2.0);e.fln=.4;e.flY=ty_(e)}}F.L=null;F.cd=time+rnd(16,10);if(F.wall)F.wcd=time+6;F.wall=0;return}
  let x=0,z=0;for(const e of F.L){x+=e.x-P.x;z+=e.z-P.z}F.b+=cl(angd(F.b,Math.atan2(x,z)),-dt*.9,dt*.9);const all=F.L.filter(e=>{const[x,z]=place_(e);return Math.hypot(x-e.x,z-e.z)<.8||e.st==='atk'||e.st==='stag'}).length>=F.L.length*(F.wall?.7:1);const m=dst(F.L[F.L.length>>1],P);if(all)F.R=Math.max(3.0,Math.min(F.R,m+.4)-1.7*dt);else F.R=Math.max(F.R,Math.min(6.5,m-.3));return}
 if((F.k=(F.k||0)-dt)>0)return;F.k=.45;if(MAW||P.wrath>0||DU)return;if(ARM.plan==='old'&&ARM.cmd&&time>(F.wcd||0)){if(wall_())return;if(ARM.t<14)return}
 if(time>F.cd&&wave>2){const L=foes().filter(e=>(e.ty==='c'||e.ty==='i')&&e.st==='move'&&!e.boss&&!e.hlp&&!e.cu&&dst(e,P)>4&&dst(e,P)<12&&!(e.nrv>.5&&Math.random()<.5));for(const e of L){const N=L.filter(v=>v!==e&&dst(v,e)<4.6).sort((a,b)=>dst(a,e)-dst(b,e)).slice(0,2);if(N.length<2)continue;const G=[e,...N];let x=0,z=0;for(const v of G){x+=v.x-P.x;z+=v.z-P.z}F.b=Math.atan2(x,z);const c=Math.cos(F.b),s=Math.sin(F.b);G.sort((a,b)=>(a.x*c-a.z*s)-(b.x*c-b.z*s));G.forEach((v,i)=>{v.frm=i+1});F.wall=0;F.n1=0;F.L=G;wc_('строй');F.R=Math.max(4.4,Math.hypot(x,z)/3);F.t=rnd(9,6.5);break}}
 if(time>HELP.cd)for(const v of foes())if(v.st==='stag'&&v.ht>.55&&!TY[v.ty].big&&dst(v,P)<5){const h=foes().find(e=>e!==v&&e.st==='move'&&!TY[e.ty].big&&!e.frm&&!e.act&&dst(e,v)<2.8&&dst(e,P)>dst(v,P)-.2);if(h){h.hlp={v,t:.95};wc_('тащит своего');h.cd=Math.max(h.cd,.6);HELP.cd=time+rnd(8,5);break}}}
/* the wall of the old knight: up to four shields and spears abreast, up to four behind */
function wall_(){const F=LINE,L=foes().filter(e=>small(e)&&'gvcij'.includes(e.ty)&&e.st==='move'&&!e.ldr&&!e.hlp&&!e.cu&&!(e.rst_>0)&&dst(e,P)>2.6&&dst(e,P)<16);if(L.length<4)return 0;const o=ARM.cmd,b=Math.atan2(o.x-P.x,o.z-P.z),N=L.filter(e=>Math.abs(angd(b,Math.atan2(e.x-P.x,e.z-P.z)))<1.75).sort((x,y)=>dst(x,o)-dst(y,o)).slice(0,8);if(N.length<4)return 0;
 let x=0,z=0;for(const v of N){x+=v.x-P.x;z+=v.z-P.z}F.b=Math.atan2(x,z);const c=Math.cos(F.b),s=Math.sin(F.b),W=e=>'gv'.includes(e.ty)&&!e.noSh?0:e.ty==='c'?1:2,G=N.slice().sort((p,q)=>W(p)-W(q)),n1=Math.min(4,Math.ceil(G.length*.55)),bx=(p,q)=>(p.x*c-p.z*s)-(q.x*c-q.z*s),A=G.slice(0,n1).sort(bx),B=G.slice(n1).sort(bx);F.L=[...A,...B];F.n1=n1;F.n0=G.length;F.wall=1;F.L.forEach((v,i)=>{v.frm=i+1;v.fan=0});F.R=Math.max(4.6,Math.min(8,Math.hypot(x,z)/N.length));F.t=rnd(16,12);F.wcd=time+20;wc_('стена');return 1}
const ty_=e=>toYaw(e,P);
