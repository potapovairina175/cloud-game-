/* ---------- a mind and a fear of his own ----------
   Nobody commands them. Each man knows his trade, sees what the others of his trade do, and sees the god.
   While they hold, they are dangerous together: shields before the bows, points behind the shields, blades from all sides, the hook when the god has missed.
   Fear is made by the god himself: by how fast he kills, by what he does to the bodies, by the fall of a knight. It breaks men, and with the men it breaks their order.
   e.nrv.fr: fear counted in the man's own nerve. 0 calm, from .35 wary, from .65 afraid, at 1 he breaks and runs */
const NERVE={c:.80,i:.95,j:.95,b:.95,s:.90,f:1.10,g:1.10,v:1.30,a:.75,x:.80,m:.95,p:.95,e:1.0,l:1.05,z:.80,u:1.10,'β':1.0,'μ':1.0,'κ':1.0},
 MN={t:0,op:-9,ps:'',sh:[],sp:[],bow:[],big:[],run:0,arms:0,kt:[],go:0,lb:null,lt:-9,hk:0,vx:0,vz:0,v:0,opn:0,dr:0,lk:0,bmp:0,mw:0,mu:0,ru:-9},
 mnOn=()=>!DU&&!RL(),mnBusy=()=>P.st==='atk'||P.st==='spin'||busy_(),mnOpen=()=>time-MN.op<.45,
 plain_=e=>small(e)&&alive(e),steady=e=>!(e.nrv&&e.nrv.fr>.65),shield_=e=>'gv'.includes(e.ty)&&!e.noSh,FAR_='axmzpeuβκμ';
const nerveOf=e=>e.nv_||(e.nv_=Math.max(.45,(NERVE[e.ty]||.9)*(e.nrv&&e.nrv.k==='brave'?1.35:e.nrv&&e.nrv.k==='froze'?.75:rnd(1.12,.90))));
/* fear is poured in; he who has just come to himself is not frightened again at once */
function scare(e,q){const s=e.nrv;if(!s||!small(e)||e.boss)return;q*=shady(P.ty)?.8:1.5;if(e.dm||e.mad>2)q*=.4;if(time<s.im)q*=.35;s.fr=Math.min(1.25,s.fr+q/nerveOf(e))}
/* once a third of a second: who stands where, and what the god is doing */
function mindTick(dt){if(!mnOn()||mode!=='play')return;/* the field itself remembers: those who come out later have heard the screams *//* while he idles they take heart again */const slack=time-MN.lk>3.5&&time>MN.lk;MN.dr=Math.max(0,MN.dr-dt*(slack?.075:.031));if(MAW)MN.mw=1;else if(MN.mw){MN.mw=0;hourOver()}const s=P.st;MN.vx=P.mvx||0;MN.vz=P.mvz||0;MN.v=Math.hypot(MN.vx,MN.vz);
 /* he struck the air, his dash is spent, somebody has him by the throat: every trade knows this moment */
 if(MN.wv!==wave){MN.wv=wave;MN.dr*=.4}if(s!==MN.ps){if(MN.ps==='dash'||MN.ps==='spin'||MN.ps==='atk'&&s==='move'&&P.hit&&!P.hit.size||s==='hurt'){MN.op=time;MN.opn=0;wc_('открылся')}MN.ps=s}
 packs_(dt);
 if(P.leash&&!MN.hk){/* the hook holds: all who are near fall upon him */MN.hk=1;let n=0;for(const e of foes().sort((a,b)=>dst(a,P)-dst(b,P)))if(plain_(e)&&steady(e)&&!FAR_.includes(e.ty)&&e.ty!=='l'&&dst(e,P)<11&&n<5){n++;e.mad=Math.max(e.mad||0,1.8);e.cd=Math.min(e.cd,.15+n*.16)}if(n){wc_('навалились на крюк');if(OPT.cry)ring('shout',1,1.06,.05)}}else if(!P.leash)MN.hk=0;
 if(P.mute&&!MN.mu){/* the thread holds him: now or never */MN.mu=1;let n=0;for(const e of foes().sort((a,b)=>dst(a,P)-dst(b,P)))if(plain_(e)&&steady(e)&&!FAR_.includes(e.ty)&&dst(e,P)<11&&n<5){n++;e.mad=Math.max(e.mad||0,1.6);e.cd=Math.min(e.cd,.2+n*.17)}if(n)wc_('навалились, пока держит нить')}else if(!P.mute)MN.mu=0;
 /* the wrath of the god: whoever is near feels it every moment */
 if(P.wrath>0&&!MAW)for(const e of E)if(plain_(e)&&dst(e,P)<9)scare(e,dt*.22);
 if((MN.t-=dt)>0)return;MN.t=.33;MN.sh=[];MN.sp=[];MN.bow=[];MN.big=[];MN.run=0;MN.arms=0;const R=[];let hot=0,mean=0,n=0;for(const e of E){if(e.gone||!alive(e)||e.boss)continue;e.wd_=null;e.pt_=null;if(TY[e.ty].big){MN.big.push(e);continue}n++;if(e.nrv)mean+=e.nrv.fr;
  if(!steady(e))continue;if(shield_(e))MN.sh.push(e);else if('ijc'.includes(e.ty))MN.sp.push(e);else if('axm'.includes(e.ty))MN.bow.push(e);const d=dst(e,P);if(!FAR_.includes(e.ty)&&e.ty!=='s'&&e.ty!=='l'&&d<9.5)R.push([Math.atan2(e.x-P.x,e.z-P.z),e]);if(!FAR_.includes(e.ty)&&d<10)hot++}
 mean/=Math.max(1,n);pkMake();
 /* every shield takes one who cannot defend himself, the one the god is nearest to first */
 {const W=E.filter(e=>alive(e)&&!e.gone&&FAR_.includes(e.ty)&&dst(e,P)<17).sort((a,b)=>mnThreat(a)-mnThreat(b)),S=MN.sh.filter(e=>!e.frm);let k=0;for(const w of W){if(k>=3)break;let b=null,m=9;for(const e of S)if(!e.wd_){const q=dst(e,w);if(q<m){m=q;b=e}}if(b){b.wd_=w;k++}}}
 /* and every shield has one point behind it */
 {const S=MN.sp.filter(e=>!e.frm).sort((a,b)=>(a.ty==='c')-(b.ty==='c'));for(const g of MN.sh){let b=null,m=6.5;for(const e of S)if(!e.pt_){const q=dst(e,g)+(e.ty==='c'?1.5:0);if(q<m){m=q;b=e}}if(b)b.pt_=g}}
 /* the rest stand round him, each in a place of his own */
 R.sort((a,b)=>a[0]-b[0]);{const m=R.length,st=TAU/Math.max(m,1);let x=0,z=0;R.forEach((q,i)=>{const o=q[0]-i*st;x+=Math.sin(o);z+=Math.cos(o)});const o=Math.atan2(x,z);R.forEach((q,i)=>{q[1].plc=m>2?q[0]+cl(angd(q[0],o+i*st),-1.3,1.3):null})}
 /* they are many, he is wounded or busy, and they are not afraid: without any word they go all together */
 if(time>MN.go&&hot>=6&&mean<.42&&(P.hp<=2||busy_()&&P.st!=='hurt'||slack&&hot>=7)&&P.wrath<=0&&P.st!=='die'){MN.go=time+rnd(20,13);let k=0;wc_('решились вместе');if(OPT.cry)ring('cheer',.9,1,.05);for(const e of foes())if(plain_(e)&&steady(e)&&!FAR_.includes(e.ty)&&dst(e,P)<11&&k<7){k++;e.mad=Math.max(e.mad||0,2.0);e.cd=Math.min(e.cd,.1+k*.17)}}}
const mnThreat=e=>{const d=dst(e,P);if(MN.v<2)return d;const c=((e.x-P.x)*MN.vx+(e.z-P.z)*MN.vz)/(d*MN.v||1);return d-c*3};
/* he is coming for this one */
const mnHunted=(e,d,r)=>d<r&&MN.v>2.4&&((e.x-P.x)*MN.vx+(e.z-P.z)*MN.vz)/(d*MN.v||1)>.72;
/* behind the nearest who can stand between: a shield, a knight, else the thickest of his own */
function refuge(e,d,ty){if(!(e.rfT>time)||!e.rf||e.rf.gone){e.rfT=time+1.2;let b=null,m=13;for(const v of MN.sh.concat(MN.big))if(v!==e&&!v.gone&&alive(v)){const q=dst(v,e)+(Math.abs(angd(ty,toYaw(e,v)))<.6?6:0)-(TY[v.ty].big?1.5:0);if(q<m){m=q;b=v}}if(!b)for(const v of E)if(v!==e&&plain_(v)&&steady(v)&&!FAR_.includes(v.ty)){const q=dst(v,e)+2+(Math.abs(angd(ty,toYaw(e,v)))<.6?6:0);if(q<m){m=q;b=v}}e.rf=b}
 const b=e.rf;if(!b)return 0;const l=dst(b,P)||1,k=l<4?3.4:2.2,x=b.x+(b.x-P.x)/l*k,z=b.z+(b.z-P.z)/l*k,q=Math.hypot(x-e.x,z-e.z);if(rim(x,z)<.8||q<.5)return 0;return[Math.min(e.spd*1.3,q*4),Math.atan2(x-e.x,z-e.z)]}
/* away from him; along the wall when the wall is near */
const mnAway=(e,ty,k=.35)=>{let b=ty+Math.PI+e.side*k;if(rim(e.x,e.z)<2.2)b=hub(e)+(angd(hub(e),ty)>0?-1.25:1.25);return b};
const mnTo=(e,x,z,v,ty)=>{const q=Math.hypot(x-e.x,z-e.z);return[Math.min(v,q*4),Math.atan2(x-e.x,z-e.z),ty,q]};
/* ---------- fear binds them together ----------
   Nobody leaves the fight. The frightened crowd shoulder to shoulder behind their points, hold their breath, and then all of them go at once: many small storms in place of one queue.
   ph 0 they close up, 1 silence, 2 the rush */
let PKS=[];
const pkPlace=(q,e)=>{const i=q.L.indexOf(e),n=Math.min(3,q.L.length),r=i/3|0,k=(i%3)-(Math.min(n,q.L.length-r*3)-1)/2,s=Math.sin(q.b),c=Math.cos(q.b),R=q.R+r*.72;return[P.x+s*R+c*k*.74,P.z+c*R-s*k*.74]};
function pkLoose(q,cd){for(const e of q.L)if(e.pk===q){e.pk=null;e.pkT=time+cd()}q.L=[]}
function pkRush(q){q.ph=2;q.t=0;MN.ru=time+1.15;wc_('кучка бросилась');q.L.forEach((e,i)=>{e.cd=Math.min(e.cd,.04+i*.05);e.mad=Math.max(e.mad||0,1.7);e.fan=0});if(OPT.cry)ring('shout',1.1,rnd(1.1,.95),0,q.L[0]);
 /* one storm calls the next, from another side */for(const v of PKS)if(v!==q&&v.ph<2&&v.t>.4&&!(v.go>0))v.go=rnd(.55,.25)}
function packs_(dt){const H=HC();for(const q of PKS){q.t+=dt;q.L=q.L.filter(e=>!e.gone&&e.st!=='hless'&&e.pk===q);if(q.L.length<2||MAW||P.st==='die'){pkLoose(q,()=>rnd(.8,.2));continue}
  if(q.ph===2){if(q.t>1.9)pkLoose(q,()=>H?rnd(.7,.1):rnd(1.5,.5));continue}
  let near=9,out=0;for(const e of q.L){near=Math.min(near,dst(e,P));const[x,z]=pkPlace(q,e);if(Math.hypot(x-e.x,z-e.z)>.9)out++}
  if(near<2.3||q.go>0&&(q.go-=dt)<=0){pkRush(q);continue}
  if(q.ph===0){q.R+=(4.3-q.R)*Math.min(1,dt*2.2);if(!out&&q.t>.35||q.t>(H?.8:1.2)){q.ph=1;q.t=0;wc_('кучка сжалась');if(OPT.cry)ring('breath',.7,rnd(1.12,.9),0,q.L[0])}}
  else{q.R+=(3.7-q.R)*Math.min(1,dt*2);if(q.t>(H?.22:.42))pkRush(q)}}
 PKS=PKS.filter(q=>q.L.length)}
/* new ones are made of those who stand near one another */
function pkMake(){if(MAW||P.wrath>0||P.st==='die')return;const F=E.filter(e=>plain_(e)&&!FAR_.includes(e.ty)&&!'sl'.includes(e.ty)&&e.st==='move'&&!e.pk&&!e.frm&&!e.hlp&&!e.cu&&!e.dm&&!(e.mad>0)&&!(e.pkT>time)&&dst(e,P)<12&&(e.nrv&&e.nrv.fr>.5||e.slot%1>(HC()?.30:.40))).sort((a,b)=>dst(a,P)-dst(b,P));
 while(F.length>2&&PKS.length<4){const a=F.shift(),big=E.some(v=>v.ty==='u'&&!v.gone&&dst(v,a)<8),L=[a,...F.filter(v=>dst(v,a)<4.8).sort((x,y)=>dst(x,a)-dst(y,a)).slice(0,(big?5:3)+(Math.random()<.5?1:0))];if(L.length<3)continue;for(const v of L.slice(1))F.splice(F.indexOf(v),1);
  /* each storm from a side of its own, rather from behind */const b=bear_(a);let o=b,m=-9;for(let i=-3;i<=3;i++){const k=b+i*.45;let q=-Math.abs(i)*.16+Math.abs(angd(P.yaw,k))*.18;for(const v of PKS)q-=Math.max(0,1.4-Math.abs(angd(v.b,k)))*.9;if(rim(P.x+Math.sin(k)*4.5,P.z+Math.cos(k)*4.5)<.8)q-=3;if(q>m){m=q;o=k}}
  const q={L,b:o,R:Math.max(4.4,Math.min(7,dst(a,P))),t:0,ph:0,go:0};for(const v of L){v.pk=q;v.fan=0}PKS.push(q)}}
/* his part in it */
function pkStep(e,dt,d,ty){const q=e.pk;if(q.ph===2)return 0;e.cd=Math.max(e.cd,.12);const[x,z]=pkPlace(q,e),r=Math.hypot(x-e.x,z-e.z);
 /* round him, never through him */const b=bear_(e),t=angd(b,Math.atan2(x-P.x,z-P.z));let X=x,Z=z;if(Math.abs(t)>.7){const k=b+Math.sign(t)*.6,R=Math.max(3.6,Math.min(d,5.5));X=P.x+Math.sin(k)*R;Z=P.z+Math.cos(k)*R}
 if(r<.5){const f=e.nrv?e.nrv.fr:0;e.still=wary(e.ty,f>.55?2:1);e.stillN=f>.55?6:5;e.im[1]+=Math.sin(e.clock*31+e.slot)*dt*(2+5*f);return[Math.min(1.5,r*4),Math.atan2(X-e.x,Z-e.z),ty]}
 return[Math.min(e.spd*1.28,Math.max(1.2,r*4)),Math.atan2(X-e.x,Z-e.z),ty]}
/* ---------- the trades ----------
   each returns speed, course and face, or nothing: then he goes on as he is used to */
const TRADE={
 /* the shield: between the god and his bowman; before the falling blade he stands like a post */
 sh(e,dt,d,ty,ok,cool){const w=e.wd_;/* he covers when the god comes for the bowman; else he goes forward himself */if(w&&!w.gone&&d>2.5&&(mnHunted(w,dst(w,P),9)||dst(w,P)<5)){const l=dst(w,P)||1,k=Math.min(l*.5,1.9);const g=mnTo(e,w.x+(P.x-w.x)/l*k,w.z+(P.z-w.z)/l*k,e.spd*1.35,ty);if(g[3]>.55&&!(ok&&d<3.4)){wc_('щит закрывает: кадры');return g}if(!ok)return[0,ty,ty]}
  return 0},
 /* the long point: over the shoulder of the shield */
 pt(e,dt,d,ty,ok,cool){const g=e.pt_;if(g&&!g.gone&&!(ok&&d<(e.ty==='j'?4.6:4.1))){const l=dst(g,P)||1;if(l<8.5){const x=(g.x-P.x)/l,z=(g.z-P.z)/l,o=e.side*.55,q=mnTo(e,g.x+x*1.25+z*o,g.z+z*1.25-x*o,e.spd*1.3,ty);if(q[3]>.4){wc_('копьё за щитом: кадры');return q}return d<2.4?[e.spd,ty+Math.PI,ty]:[0,ty,ty]}}
  return e.ty==='c'?TRADE.bl(e,dt,d,ty,ok,cool):0},
 /* blades: round him, out of the arc of the steel, and in when it has passed */
 bl(e,dt,d,ty,ok,cool){if(e.fan>0&&d>6.5)return 0;
  if(cool&&!e.act&&e.slot*3.7%1<.28&&d>2.6&&d<3.4&&P.st==='atk'&&!P.nh&&swings(e)&&P.at<BLOW[P.bw_].win[1]){if(!(time<(e.dgT||0))){e.dgT=time+2.6;e.dgU=time+.34;wc_('отшатнулся от лезвия')}if(time<e.dgU){e.cd=Math.max(e.cd,.08);return[e.spd*1.15,ty+Math.PI-e.side*.3,ty]}}
  if(ok&&d<5){/* two in a row do not come from one side */const b=Math.atan2(e.x-P.x,e.z-P.z);if(cool&&MN.lb!=null&&time-MN.lt<.7&&Math.abs(angd(MN.lb,b))<.7&&(e.w8||0)<.5&&!mnOpen()){e.w8=(e.w8||0)+dt;return[1.6,ty+e.side*1.45,ty]}return 0}e.w8=0;
  const t=trail_(e,ty,d);if(t)return t;
  if(cool&&e.plc!=null&&d>3.0&&d<9&&!ok&&!(e.mad>0)){const b=Math.atan2(e.x-P.x,e.z-P.z),q=angd(b,e.plc);if(Math.abs(q)>.22){const t=b+cl(q,-.7,.7),R=Math.max(3.3,Math.min(d-.4,4.4)),x=P.x+Math.sin(t)*R,z=P.z+Math.cos(t)*R;if(rim(x,z)>.8){wc_('окружает: кадры');return mnTo(e,x,z,e.spd*(d>5?1.25:1.05),ty)}}}
  return 0},
 /* the bow: a clear line, the moment when the god looks elsewhere, and legs */
 bow(e,dt,d,ty,ok,cool){if(d>2&&mnHunted(e,d,7.2)){const h=refuge(e,d,ty);if(h&&h[0]>1){if(!(e.hnT>time)){e.hnT=time+3;wc_('стрелок бежит за своих')}return[h[0],h[1],h[1]]}}
  /* he is busy with somebody: that is the archer's moment */if(!ok&&e.cd<1.1&&d>3&&d<16&&cool&&(busy_()||P.st==='atk'&&P.drag>0)&&time-lastA>.3&&!(e.qkT>time)){e.qkT=time+(HC()?1.6:2.3);e.cd=0;wc_('выстрел, пока занят')}if(!ok){e.ln_=0;return 0}if(d<3||d>16)return 0;
  if((e.ln_||0)<2.2&&inLane(e)){e.ln_=(e.ln_||0)+dt;if(!(e.lnT>time)){e.lnT=time+3;wc_('ищет чистую линию')}return[e.spd*.95,ty+e.side*1.5,ty]}
  if(cool&&!mnBusy()&&!mnOpen()&&(e.pat||0)<(HC()?.35:.7)){e.pat=(e.pat||0)+dt;return[.8,ty+e.side*1.5,ty]}e.pat=0;return 0},
 /* the hunter: he does not throw at one who is looking */
 hk(e,dt,d,ty,ok,cool){if(!ok||P.leash||d<3||(e.hk&&e.hk.l>0))return 0;if(mnOpen()||P.st==='atk'&&Math.abs(sideOf(e))>.8||busy_()||(e.pat||0)>(HC()?1.6:2.8)){if((e.pat||0)<=(HC()?1.6:2.8))wc_('ловчий дождался');e.pat=0;return 0}e.pat=(e.pat||0)+dt;if(d<5.5)return[e.spd,mnAway(e,ty,.6),ty];return hideBack(e,d,ty)||[1.9,ty+e.side*1.5,ty]},
 /* fire is not thrown into one's own */
 fr(e,dt,d,ty,ok){if(d>2&&mnHunted(e,d,6.5)){const h=refuge(e,d,ty);if(h&&h[0]>1)return[h[0],h[1],h[1]]}if(ok&&(e.pat||0)<3){let n=0;for(const v of E)if(v!==e&&alive(v)&&dst(v,P)<2.3)n++;if(n>1){e.pat=(e.pat||0)+dt;return[1.2,ty+e.side*1.5,ty]}}if(ok)e.pat=0;return 0},
 /* those who help keep behind the living */
 aid(e,dt,d,ty,ok){if('uβ'.includes(e.ty)&&d>4.5&&!(ok&&e.ty==='β')){/* he carries his heart to where theirs has sunk */if((e.ryN=(e.ryN||0)-dt)<=0){e.ryN=.8;let x=0,z=0,n=0;for(const v of E)if(v!==e&&plain_(v)&&v.nrv&&v.nrv.fr>.45&&dst(v,e)<16){x+=v.x;z+=v.z;n++}e.ry=n>1?[x/n,z/n]:null;if(e.ry)wc_('знамя идёт к напуганным')}if(e.ry){const X=e.ry[0]-P.x,Z=e.ry[1]-P.z,l=Math.hypot(X,Z)||1,k=Math.max(l+1.2,6),x=P.x+X/l*k,z=P.z+Z/l*k;if(rim(x,z)>1){const q=mnTo(e,x,z,e.spd*1.25,ty);if(q[3]>.8)return q}}}if(d>2&&mnHunted(e,d,7.5)){const h=refuge(e,d,ty);if(h&&h[0]>1){if(!(e.hnT>time)){e.hnT=time+3;wc_('помощник бежит за своих')}return[h[0],h[1],h[1]]}}return 0}};
const TR_OF={g:'sh',v:'sh',i:'pt',j:'pt',c:'pt',b:'bl',f:'bl',a:'bow',x:'bow',m:'bow',l:'hk',z:'fr',p:'aid',e:'aid',u:'aid','β':'aid','κ':'aid','μ':'aid'};
/* a knight breaks in, and those who are near go in behind his back */
function trail_(e,ty,d){if(!'cb'.includes(e.ty)||d<3.6||d>10||e.slot%1>.55)return 0;let k=null,m=5.5;for(const v of MN.big)if(!v.gone&&alive(v)&&v.st!=='kneel'){const q=dst(v,e);if(q<m&&dst(v,P)<d+1.5){m=q;k=v}}if(!k)return 0;const l=dst(k,P)||1,s=(k.x-P.x)/l,w=(k.z-P.z)/l,o=(((e.slot*4.7)%1)-.5)*2.4;if(k.st==='atk'&&k.wt>k.w*.7)e.cd=Math.min(e.cd,.35);const q=mnTo(e,k.x+s*1.5+w*o,k.z+w*1.5-s*o,e.spd*1.25,ty);return q[3]>.8?q:0}
/* the knight: he comes when the god has missed, and he who is nearly beaten steps behind his men for a breath */
function knightly(e,dt,d,ty,ok){if(mnOpen()&&d<5.4&&e.cd<.8&&e.opM!==MN.op){e.opM=MN.op;e.cd=0;wc_('рыцарь поймал ошибку')}
 if(e.rgU>time)return[e.spd*1.05,mnAway(e,ty,.3),ty];
 if(!e.rgp&&e.pm&&e.pt>e.pm*.62&&d<5&&!ok&&P.st!=='exec'){let n=0;for(const v of E)if(plain_(v)&&steady(v)&&!FAR_.includes(v.ty)&&dst(v,e)<6)n++;if(n>=3){e.rgp=1;e.rgU=time+1.6;e.cd=Math.max(e.cd,1.2);wc_('рыцарь отошёл за своих');for(const v of E)if(plain_(v)&&steady(v)&&dst(v,e)<6)v.cd=Math.min(v.cd,rnd(.7,.1))}}
 return 0}
/* ---------- one man, one moment ---------- */
function mind(e,dt,d,ty,ok){if(e.boss)return 0;const s=e.nrv||(e.nrv=soulOf(e));if(TY[e.ty].big)return knightly(e,dt,d,ty,ok);s.hc-=dt;
 {/* it passes: slowly by itself, faster beside a knight, a banner or a drum, and when the god is wounded */let q=.042;if(time-MN.lk>3.5)q+=.05;if(d>12)q+=.05;if(P.hp<=2)q+=.05;if(e.thk2===undefined||(e.thk2-=dt)<0){e.thk2=rnd(.7,.4);e.sup_=0;for(const v of E)if(v!==e&&!v.gone&&alive(v)&&(TY[v.ty].big||'vuβ'.includes(v.ty))&&v.st!=='kneel'&&dst(v,e)<(v.ty==='u'?8:6.5)){e.sup_=v.ty==='u'?2:1;if(e.sup_>1)break}}if(e.sup_)q+=.04*e.sup_;s.fr=Math.max(0,s.fr-dt*q)}
 if(e.dm)return 0;
 s.fr=Math.min(s.fr,1.0);if(e.pk){if(e.pk.ph<2&&P.st!=='exec'&&!busy_()){const r=pkStep(e,dt,d,ty);if(r)return r}else if(e.pk.ph<2)pkRush(e.pk)}
 if(s.mt>0){s.mt-=dt;s.t0+=dt;if(ok&&s.m!=='hes'&&s.m!=='last'){s.mt=0}else switch(s.m){
  case'awe':return[e.spd*.45,ty,ty];
  case'hes':return s.t0<.38?[.5,ty,ty]:[2.8,ty+Math.PI,ty];
  case'last':if(s.mt<=0){s.k='brave';s.fr=0;s.im=time+99;e.mad=1.6;ring('shout',1,1.12,0,e)}return[0,ty,ty];
  default:return[0,ty,ty]}}
 if(!s.seen&&d<10.5&&d>5){s.seen=1;s.fr=Math.max(s.fr,Math.min(.55,MN.dr*rnd(1,.2)/nerveOf(e)));if(!ok&&!HC()&&s.k!=='brave'&&Math.random()<.4){grip_(e,'awe',rnd(.65,.35));scare(e,.12);return[e.spd*.45,ty,ty]}}
 if(CR.n===1&&!queue.length&&CR.most>6&&!s.last&&d<8&&d>2.4&&!busy_()&&P.wrath<=0){s.last=1;if(Math.random()<.4){grip_(e,'last',1.7);return[0,ty,ty]}}
 if(e.frm&&LINE.L)return 0;
 if(e.wis2===undefined)e.wis2=Math.random()<Math.min(HC()?.96:.88,(HC()?.70:.50)+wave*.03);const f=s.fr,cool=e.wis2&&f<.55;/* he who is not afraid does not rest long: courage is what makes them dangerous, and fear is what saves the god */if(f<.35&&e.cd>0&&d<(FAR_.includes(e.ty)?16:7))e.cd-=dt*(HC()?.55:.65)*(shady(P.ty)?1.35:.8);
 /* the moment: at most three of those who are near use it */
 if(mnOpen()&&f<.65&&d<4.6&&e.cd<.7&&e.opM!==MN.op&&!FAR_.includes(e.ty)&&(cool||Math.random()<.3)){e.opM=MN.op;if(MN.opn++<(HC()?6:4)){e.cd=0;wc_('ударил в ошибку')}}
 /* afraid: he keeps away, he raises his arm and dares not, and when he does strike his hand shakes */
 if(f>.65&&!(e.mad>0)){if(!(e.afT>time)){e.afT=time+4;wc_('испугался')}
  if(FAR_.includes(e.ty)&&d<8&&!ok){const h=refuge(e,d,ty);if(h&&h[0]>.8)return[h[0],h[1],ty]}
  /* nobody of his own is near: he comes all the same, by short steps, and then in a rush */if(!FAR_.includes(e.ty)&&!ok&&d<4.6&&d>3){return[1.0,ty+e.side*1.4,ty]}}
 /* wary: a step back when the god steps at him */
 if(f>.35&&!HC()&&!ok&&d<4.0&&!FAR_.includes(e.ty)&&e.ty!=='s'){const v=MN.vx*Math.sin(ty+Math.PI)+MN.vz*Math.cos(ty+Math.PI);if(v>2&&Math.abs(sideOf(e))<.8&&rim(e.x,e.z)>1.6){return[Math.min(2.6,v*.5),ty+Math.PI-e.side*.4,ty]}}
 if(P.st==='exec')return 0;const T=TRADE[TR_OF[e.ty]];return T?T(e,dt,d,ty,ok,cool):0}
/* who began the last blow, and from where; the hand of a frightened man shakes */
function mnBegan(e){if(!mnOn())return;if(!FAR_.includes(e.ty)){MN.lb=Math.atan2(e.x-P.x,e.z-P.z);MN.lt=time;/* the other blade comes from the other side */if(small(e)&&!e.boss){let b=null,m=4.8;for(const v of E)if(v!==e&&plain_(v)&&v.st==='move'&&!FAR_.includes(v.ty)&&steady(v)&&v.cd<2.4){const q=dst(v,P);if(q<m&&Math.abs(angd(MN.lb,Math.atan2(v.x-P.x,v.z-P.z)))>1.45){m=q;b=v}}if(b){b.cd=Math.min(b.cd,.08);wc_('удар с двух сторон')}}}const f=e.nrv&&small(e)?e.nrv.fr:0;e.shk=f>.55&&Math.random()<(HC()?.35:.6)?(Math.random()<.5?-1:1)*rnd(.24,.08):0;if(e.shk)wc_('рука дрогнула')}
/* ---------- what they see ---------- */
function mnFell(v){if(!mnOn())return;MN.lk=time;if(v.ty==='u'){wc_('знамя пало');for(const e of E)if(e!==v&&e.nrv&&small(e)&&dst(e,v)<11)scare(e,.45)}const big=TY[v.ty].big,pack=1+Math.min(1.1,crowd*.16);if(big)wc_('рыцарь пал');MN.dr=Math.min(.72,MN.dr+(big?.14:.024));
 for(const e of E){if(e===v||e.gone||!e.nrv||!small(e))continue;const d=dst(e,v),s=e.nrv;if(s.mate===v){s.mate=null;s.gr=v;if(d<9)scare(e,.22)}if(big){if(d<13)scare(e,.55)}else if(d<6)scare(e,(v.nrv&&v.nrv.k==='brave'?.22:.15)*pack*(d<3?1.25:.8))}
 if(!big){let n=0;for(const e of E)if(e.nrv&&e.nrv.gr===v){e.nrv.gr=null;if(!e.gone&&e.st==='move'&&!e.act&&!(e.fln>0)&&n++<1){e.fln=.46;e.flY=Math.atan2(v.x-e.x,v.z-e.z)}}}}
function mnSeen(){if(P.wrath<=0&&time>CR.qt){CR.qt=time+7;quiet_(1.0,.3)}MN.dr=Math.min(.72,MN.dr+.10);wc_('казнь на глазах');for(const e of E){const s=e.nrv;if(!s||!small(e)||e.gone)continue;const d=dst(e,P);if(d>10)continue;scare(e,d<5?.46:.32);if(!HC()&&idle_(e)&&!e.pk&&d>3&&s.k!=='brave'&&!(s.mt>0)&&Math.random()<.3)grip_(e,'froz',rnd(.5,.3))}}
/* the god bleeds */
function mnRise(){let n=0;for(const e of E){const s=e.nrv;if(!s||!small(e)||e.gone)continue;s.fr*=.45;if(idle_(e)&&!e.pk&&dst(e,P)>3.6&&dst(e,P)<13&&n<5&&Math.random()<.5){n++;grip_(e,'joy',rnd(.8,.45))}}if(n>1){CR.ri=time+14;if(OPT.cry)ring('cheer',.8,1,.15)}}
/* a shield is iron too: struck with it the god loses no life but his footing, and the points behind it have him */
function shoved_(e){if(!'gv'.includes(e.ty)||e.noSh||DU||MAW||P.wrath>0||TY[e.ty].big||!(P.st==='atk'||P.st==='move')||(e.shv=(e.shv||0)+1)%2===0)return 0;const x=P.x-e.x,z=P.z-e.z,l=Math.hypot(x,z)||1;P.kx=x/l*9;P.kz=z/l*9;P.inv=Math.max(P.inv,.35);jolt(P,x/l,z/l,1.5,rnd(.8,-.8));SFX.thud(1);SFX.oak&&SFX.oak();shake=Math.max(shake,.5);burst(10,P.x-x/l*.5,1.3,P.z-z/l*.5,3.5,SPK,.05,.4,6);if(P.st==='atk'){P.cut=0;P.buf=0;P.combo=0;free(P)}for(const v of foes())if(plain_(v)&&v!==e&&dst(v,P)<4.8)v.cd=Math.min(v.cd,'ijc'.includes(v.ty)?.2:.4);wc_('толчок щитом');return 1}
/* fire where it hurts: across the way to those he hunts, else where he is going to be */
function fireAt_(T){for(const w of E)if(alive(w)&&!w.gone&&'axmpeu'.includes(w.ty)){const d=dst(w,P);if(d>4&&d<10&&mnHunted(w,d,10)){const k=Math.min(d*.55,3.6);wc_('огонь поперёк дороги');return[P.x+(w.x-P.x)/d*k,P.z+(w.z-P.z)/d*k]}}return ahead(T)}
