/* ---------- too near for the axe ----------
   The blow decides who dies, as it always did. Here it is only decided how: whoever stands against his breast gets no room for a blade,
   he gets the free pair of hands, the knee, the foot or the butt of the shaft. All of it happens inside the swing: nothing waits for it.
   Hands are led to the very head of the man, wherever it is, so that they touch what they break */
let GRP_=1;try{GRP_=localStorage.getItem('godGrip')!=='0'?1:0}catch(e){}
/* he is on his knees or on his hands */const LOW_=e=>1.36*(e.sc||1)+floorY(e.x,e.z);const GK=[],GL={last:[],t:-9};let GN={};
const gk_at=(a,r,y)=>[-(P.x+Math.sin(a)*r),y,P.z+Math.cos(a)*r],skullOf=e=>bpt(e.M,3,0,.05,0),ragAt=(g,i)=>[g.p[i*3],g.p[i*3+1],g.p[i*3+2]],e01=u=>{u=cl(u,0,1);return u*u*(3-2*u)};
/* from the world into the body of the lord, in his own measure */
const gk_inBody=(o,T)=>{const c=Math.cos(o.yaw),s=Math.sin(o.yaw),x=(T[0]+o.x)/o.sc,z=(T[2]-o.z)/o.sc;return[c*x+s*z,(T[1]-(o.hy||0)-(o.lift||0))/o.sc,-s*x+c*z]};
const freeHand=i=>!GK.some(k=>k.h===i||k.h2===i),gripped=e=>GK.some(k=>k.ph===0&&(k.e===e||k.e2===e));
const pickK=L=>{const F=L.filter(k=>!GL.last.includes(k)),A=F.length?F:L,k=A[Math.random()*A.length|0];GL.last.push(k);if(GL.last.length>3)GL.last.shift();return k};
function gripPlan(n){const o=P,B=BLOW[n];o.xt=0;if(!GRP_||DU||!shady(o.ty)||o.wrath>0||o.vic||o.chn||o.st!=='atk'||!B||B.all||B.thr||GK.length>1)return;/* a blow from above or from below has only one line. Whoever it would kill beside that line is not left to the wind of it: the free hands go out to both sides */if(upright_(n,B))for(const h of[0,1]){if(!freeHand(h))continue;const e=foes().filter(e=>!TY[e.ty].big&&!e.boss&&e.M&&e.st!=='sky'&&!e.fly&&!o.hit.has(e)&&dst(e,o)<2.65&&inArc(o,e,B,2.75*o.rc*1.04,1)&&Math.abs(angd(o.ay,toYaw(o,e)))>.40&&skullOf(e)[1]>LOW_(e)&&(gk_inBody(o,skullOf(e))[0]>=0?1:0)===h).sort((a,b)=>dst(a,o)-dst(b,o))[0];if(e)gripNew(pickK(dst(e,o)<1.5?['fist','fling','claw','skull']:['fist','claw','fling']),e,h,n)}
 if(GK.length>1)return; const R=2.75*o.rc*1.12,L=foes().filter(e=>!TY[e.ty].big&&!e.hero&&!e.boss&&e.M&&e.st!=='sky'&&!e.fly&&!o.hit.has(e)&&dst(e,o)<2.15&&inArc(o,e,B,R,1)).sort((a,b)=>dst(a,o)-dst(b,o));
 if(!L.length)return;const e=L[0],d=dst(e,o),q=angd(o.ay,toYaw(o,e)),aq=Math.abs(q),low=skullOf(e)[1]<LOW_(e),slow_=B.win[0]>.25;/* the axe stays the first of his weapons: the hands take one man in every second blow */if(!low&&(time-GL.t<.85||GK.length))return;
 const side=gk_inBody(o,skullOf(e))[0]>=0?1:0,h=freeHand(side)?side:freeHand(1-side)?1-side:-1,K=[];
 const two=h>=0&&freeHand(0)&&freeHand(1)&&L.find(v=>v!==e&&dst(v,e)<1.9&&Math.abs(angd(toYaw(o,v),toYaw(o,e)))>.35&&skullOf(v)[1]>LOW_(v));
 if(low){if(aq<1.3&&d<1.75)K.push('stomp');else return}
 else{if(two&&Math.random()<.6&&!GL.last.includes('heads'))K.push('heads');
  else if(aq>1.25){if(h>=0)K.push('fist','fling');if(slow_&&aq>1.75)K.push('spike')}
  else{if(h>=0){K.push('skull','claw','fling');if(d<1.6)K.push('knee')}if(slow_)K.push('butt')}}
 if(!K.length&&!GL.f)return;gripNew(GL.f||pickK(K),e,h,n,two,side)}
function gripNew(k,e,h,n,two,side=1){const o=P,q=angd(o.ay,toYaw(o,e)),G={k,e,h:'stomp butt spike'.includes(k)?-1:h,h2:-1,t:0,ph:0,q,a:toYaw(o,e),n,s:h===1?1:-1};
 if(k==='heads'){G.e2=two;const x1=gk_inBody(o,skullOf(e))[0],x2=gk_inBody(o,skullOf(two))[0];G.h=x1>x2?1:0;G.h2=1-G.h;o.hit.add(two)}
 if(k==='butt'||k==='spike')o.jb={t:0,a:G.a,w:0,fc:k==='butt'?1:0,bk:k==='spike'?1:0};
 if(k==='stomp')G.ft=side;
 /* the hand waits for the axe: they strike in one moment, and it is one blow */if(o.at<.06&&!o.jb&&BLOW[n])G.t=-Math.max(0,BLOW[n].win[0]+.03-o.at-HIT_[k]);G.hit=o.hit;o.hit.add(e);o.nh++;if(G.h>=0)G.s0=hindW(G.h);if(G.h2>=0)G.s1=hindW(G.h2);GK.push(G);GL.t=time}
/* he lets the shaft run through his hands as far as the farthest of them stands: then it is the iron that reaches him, not the wind */
function farGrip(o){let m=0;const B=BLOW[o.bw_];if(GRP_&&o.st==='atk'&&B&&!DU&&o.at<B.win[1]+.02)for(const e of foes())if(!TY[e.ty].big&&!o.hit.has(e)){const d=dst(e,o);if(d>m&&inArc(o,e,B,2.75*o.rc*1.12,1))m=d}const t=m?cl(m-.15-2.75*o.rc,0,.5):o.at<(B&&B.win[1]||0)+.06&&o.st==='atk'?o.xt||0:0;o.xt=(o.xt||0)+cl(t-(o.xt||0),-.05,.09)}
/* the axe has come for him. If he stands so near that it would only pass through him with the shaft, or so far aside that there is nothing but wind, he gets the hand */
function gripInstead(e){const o=P,B=BLOW[o.bw_];if(!GRP_||DU||o.st!=='atk'||!B||B.all&&o.at<B.win[1]-.03||B.thr||o.wrath>0||o.vic||o.chn||TY[e.ty].big||e.boss||!e.M||e.st==='sky'||e.fly||!alive(e)||GK.length>1)return 0;const d=dst(e,o);if(d>3.1)return 0;const q=Math.abs(angd(o.yaw,toYaw(o,e))),low=skullOf(e)[1]<LOW_(e),air=bladeGap(o,e)>.32;if(low?d>1.75||q>1.3:!(air||d<1.75&&time-GL.t>.85))return 0;const side=gk_inBody(o,skullOf(e))[0]>=0?1:0,h=freeHand(side)?side:freeHand(1-side)&&q<1.1?1-side:-1;if(low){gripNew('stomp',e,-1,o.bw_,null,side);return 1}if(h<0)return 0;
 const K=q>1.25?['fist','fling','claw']:d<1.75?['skull','claw','fling','knee','skull']:['claw','fist','fling','skull'],v=d<1.9&&freeHand(0)&&freeHand(1)&&!GL.last.includes('heads')&&foes().find(v=>v!==e&&!o.hit.has(v)&&!TY[v.ty].big&&!v.boss&&v.M&&dst(v,e)<1.9&&dst(v,o)<2.2&&Math.abs(angd(toYaw(o,v),toYaw(o,e)))>.30&&skullOf(v)[1]>LOW_(v)&&inArc(o,v,B,2.75*o.rc*1.04,1));gripNew(v?pickK(['heads']):pickK(K),e,h,o.bw_,v);return 1}
/* from the drawn iron, shaft and wake together, to his body */
function bladeGap(o,e){const z=WPN(o),A=bpt(o.M,18,0,.05,0),C=bpt(o.M,18,0,1.32*z,0),y1=(TY[e.ty].h||1.8)+.1;let m=9;for(let i=0;i<=8;i++){const t=i/8,Y=mix(A[1],C[1],t),v=Math.hypot(-mix(A[0],C[0],t)-e.x,mix(A[2],C[2],t)-e.z,Math.max(0,Y-y1))-.28;if(v<m)m=v}return m}
/* the death itself: the same law as under the blade, a shield is still a shield */
function gripKill(G,e){const o=P;if(!e||e.gone||!alive(e)||dst(e,o)>3.3)return null;const x=e.x-o.x,z=e.z-o.z,l=Math.hypot(x,z)||1,g=hitFoe(e,x/l,z/l,{src:'turn',how:'none',kb:0,n:G.n==='crush'?1.8:1.2});
 if(!g)return null;if(o.nh===1)hsC=0;hitstop=Math.max(hitstop,.03);if(!e.gone||!g.on||!g.on[4]){SFX.thud(1);return null}/* flesh holds the hand as it holds the iron: the blow keeps its weight */o.drag=Math.max(o.drag,o.nh>1?.036:.070);o.dk=.18;GN[G.k]=(GN[G.k]||0)+1;g.drip=1.6;return g}
const holdBy=(g,i,h)=>{g.held=1;g.by=P;g.pin=[[i,()=>{const w=hindW(h),b=bpos(P.M,23+h),d=nrm(sub(w,b));return add(w,mul(d,.05))}]]},letGo_=g=>{if(!g)return;g.pin=null;g.held=0;g.dead=1;g.age=0;g.rest=g.still=0};
const flash_=(g,vx,vy,vz,k=()=>1)=>{for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,-vx*k(i),vy*k(i),vz*k(i))};
const gk_bits=(X,Y,Z,n,v=4)=>{for(let i=0;i<n;i++)if(room())parts.push({x:X,y:Y,z:Z,vx:rnd(v,-v),vz:rnd(v,-v),vy:rnd(v+1,.5),c:[.36,.33,.27],s:rnd(.036,.016),l:rnd(4,2),g:13,m:1})};
/* the skull gives way */
function burstHead(g,f,n=1){if(!g||!g.on[9]||g.cut.neck||g.hid[3])return;const h=ragAt(g,9),X=-h[0],Y=h[1],Z=h[2];cutRag(g,'neck');g.hid[3]=g.hid[22]=1;if(g.cl)g.cl=g.cl.filter(c=>!c.d.hair);spray(110*n|0,X,Y,Z,f[0],f[1],4.6,3.1,2.4);spray(46,X,Y,Z,f[0],f[1],6.5,.6,1.4);chunks(9,X,Y,Z,f[0],f[1],3.8);gk_bits(X,Y,Z,11);SFX.sever();SFX.bones();SFX.chew();splash(X,Z,f[0],f[1],7,1.4);hitstop=Math.max(hitstop,.045);shake=Math.max(shake,.55);punch=Math.max(punch,.35);soakH(.5,[2,3,1,23,24])}
const FT_={skull:.44,claw:.34,fist:.34,fling:.42,knee:.48,heads:.42,stomp:.42,butt:.20,spike:.20},HIT_={skull:.085,claw:.095,fist:.085,fling:.085,knee:.080,heads:.095,stomp:.115,butt:.050,spike:.055};
function gripDrop(){for(const G of GK){if(!G.ph){G.hit.delete(G.e);G.e2&&G.hit.delete(G.e2)}for(const g of[G.g,G.g2])if(g&&g.pin)letGo_(g)}GK.length=0;P.hT=null}
function gripTick(o,dt){farGrip(o);if(!GK.length){if(o.hT)o.hT=null;return}if(['die','hurt','dash','eat','spin','exec','cast','skewer','pounce'].includes(o.st)||o.wrath>0||MAW){gripDrop();return}
 for(const G of GK){G.t+=dt;if(G.t<0){if(G.h>=0)G.s0=hindW(G.h);if(G.h2>=0)G.s1=hindW(G.h2)}const t=G.t,T=HIT_[G.k],f=[Math.sin(G.a),Math.cos(G.a)],u=[Math.cos(G.a)*-G.s,Math.sin(G.a)*G.s];
  if(!G.ph){if(G.e.gone){G.ph=9;continue}G.a=toYaw(o,G.e);
   if(G.k==='stomp'&&t>0){const h=skullOf(G.e),x=-h[0]-o.x,z=h[2]-o.z,l=Math.hypot(x,z)||1;if(l>.72){const v=Math.min(l-.72,5.5*dt);o.x+=x/l*v;o.z+=z/l*v}}
   if(t<T)continue;G.ph=1;const h=skullOf(G.e);G.g=gripKill(G,G.e);if(G.e2)G.g2=gripKill(G,G.e2);const g=G.g;if(!g&&!G.g2){G.ph=9;continue}const X=-h[0],Y=h[1],Z=h[2];cam.kx+=f[0]*.12;cam.kz+=f[1]*.12;o.tb=2;o.im[1]+=2.2;
   if(G.k==='skull'){holdBy(g,9,G.h);SFX.thud(1);SFX.bones();spray(16,X,Y,Z,f[0],f[1],2,3.1,.8)}
   else if(G.k==='knee'){holdBy(g,9,G.h);SFX.thud(1)}
   else if(G.k==='fling'){holdBy(g,7,G.h);SFX.thud(1);/* where they stand thickest */let b=null,s=9;for(const v of foes()){const d=dst(v,o);if(d<7&&d>1.6&&d<s){s=d;b=v}}G.ta=b?toYaw(o,b):o.ay;let w=angd(G.a,G.ta);if(Math.abs(w)<.5)G.ta=G.a-G.s*.5;G.w=angd(G.a,G.ta)}
   else if(G.k==='heads'){if(g)holdBy(g,9,G.h);if(G.g2)holdBy(G.g2,9,G.h2);SFX.thud(1)}
   else if(G.k==='claw'){/* four nails through the throat and across the breast */const v=[-u[0],-u[1]];for(let i=0;i<4;i++)for(let j=0;j<7&&room();j++){const k=j/6-.5;parts.push({x:X-u[0]*k*.5-f[0]*.12,y:Y-.10-i*.10-k*.14,z:Z-u[1]*k*.5-f[1]*.12,vx:v[0]*rnd(5.5,3)-f[0]*rnd(1.2),vy:rnd(1.2,-.4),vz:v[1]*rnd(5.5,3)-f[1]*rnd(1.2),c:BLD[j%3],s:rnd(.060,.030),l:2,g:11,b:1})}spray(80,X,Y-.18,Z,v[0]*.9-f[0]*.3,v[1]*.9-f[1]*.3,7,.40,1.4);chunks(5,X,Y-.2,Z,v[0],v[1],4);SFX.tear();SFX.gore();const q=Math.random();if(q<.45){cutRag(g,'neck');for(const i of[9,10])ragPush(g,i,-v[0]*5,4.6,v[1]*5)}else if(q<.75)cutRag(g,G.s>0?'aL':'aR');flash_(g,v[0]*4.2+f[0]*1.8,1.0,v[1]*4.2+f[1]*1.8,i=>i>3&&i<15?1:.15);soakH(.5,[23,24,2]);shake=Math.max(shake,.42);hitstop=Math.max(hitstop,.04)}
   else if(G.k==='fist'){const v=[u[0]*.55+f[0]*.45,u[1]*.55+f[1]*.45];SFX.thud(1);SFX.bones();spray(50,X,Y,Z,v[0],v[1],7,.5,1.2);gk_bits(X,Y,Z,6);if(Math.random()<.5){cutRag(g,'neck');for(const i of[9,10])ragPush(g,i,-v[0]*11,2.6,v[1]*11);flash_(g,v[0]*2.5,.6,v[1]*2.5,i=>i>3&&i<9?1:.3)}else{for(const i of[9,7])ragPush(g,i,-v[0]*9,1.4,v[1]*9);flash_(g,v[0]*6,1.8,v[1]*6,i=>i>3&&i<15?1:.45);thrown_(g,G,Math.atan2(v[0],v[1]))}shake=Math.max(shake,.45);hitstop=Math.max(hitstop,.04)}
   else if(G.k==='butt'){/* iron into the teeth: the head goes back first and the legs fly up after it */SFX.thud(1);SFX.bones();SFS.stab();spray(54,X-f[0]*.1,Y-.03,Z-f[1]*.1,-f[0]*.5,-f[1]*.5,3.6,1.2,2.2);spray(24,X,Y,Z,f[0],f[1],5.5,.5,1.4);gk_bits(X,Y,Z,9,3);g.hid[3]=0;for(const i of[9,7])ragPush(g,i,-f[0]*8.5,.6,f[1]*8.5);flash_(g,f[0]*4.6,1.2,f[1]*4.6,i=>i>3&&i<15?1:0);for(const i of[15,16,17,18])if(g.on[i])ragPush(g,i,f[0]*1.8,2.4,-f[1]*1.8);shake=Math.max(shake,.4);hitstop=Math.max(hitstop,.045)}
   else if(G.k==='spike'){SFS.stab();SFX.gore();spray(46,X+f[0]*.2,1.30,Z+f[1]*.2,f[0],f[1],6.5,.35,.5);spray(12,X-f[0]*.2,1.3,Z-f[1]*.2,-f[0],-f[1],2.2,.8,.3);for(const i of[3,4,8])if(g.on[i])ragPush(g,i,-f[0]*4.4,.3,f[1]*4.4);for(const i of[9,12,14])if(g.on[i])ragPush(g,i,f[0]*1.6,-.4,-f[1]*1.6);shake=Math.max(shake,.36);hitstop=Math.max(hitstop,.045)}
   else if(G.k==='stomp'){/* the sole takes the head and drives it into the ground */SFX.thud(1);SFX.bones();g.held=1;g.by=P;g.pin=[[9,()=>{const b=bpos(P.M,16+G.ft);return[b[0],Math.max(.09,b[1]-.17),b[2]]}]]}
   continue}
  if(G.ph===1){const g=G.g;
   if(G.k==='skull'&&t>=.235){G.ph=2;letGo_(g);burstHead(g,f,1.15);/* what is under it simply drops */flash_(g,-f[0]*.4,-.6,-f[1]*.4)}
   else if(G.k==='knee'&&t>=.190){G.ph=2;const h=ragAt(g,9);letGo_(g);SFX.bones();SFX.thud(1);SFX.gore();spray(70,-h[0],h[1],h[2],f[0],f[1],4.8,1.4,3.0);gk_bits(-h[0],h[1],h[2],8);chunks(3,-h[0],h[1],h[2],f[0],f[1],3);for(const i of[9,7])ragPush(g,i,-f[0]*6.5,8.2,f[1]*6.5);flash_(g,f[0]*4.4,4.2,f[1]*4.4,i=>i>3&&i<15?1:.35);if(Math.random()<.35)g.hid[3]||burstHead(g,f,.7);shake=Math.max(shake,.5);hitstop=Math.max(hitstop,.045);soakH(.3,[1,2,15,14])}
   else if(G.k==='stomp'&&t>=.195){G.ph=2;const h=ragAt(g,9),X=-h[0],Z=h[2];letGo_(g);burstHead(g,f,.9);spray(60,X,.12,Z,0,1,5,3.1,.5);splash(X,Z,f[0],f[1],11,1.9);burst(12,X,.1,Z,3.2,DST,.10,.6,6);SFX.thud(1);shake=Math.max(shake,.6);o.im[7]-=1.6}
   else if(G.k==='fling'&&t>=.255){G.ph=2;const a=G.ta,x=Math.sin(a),z=Math.cos(a);letGo_(g);for(let i=0;i<RN;i++)if(g.on[i])g.q.set([g.p[i*3],g.p[i*3+1],g.p[i*3+2]],i*3);flash_(g,x*13,2.4,z*13);thrown_(g,G,a);my().swing(0);SFX.gore();shake=Math.max(shake,.4)}
   else if(G.k==='heads'&&t>=.195){G.ph=2;const A=[g,G.g2].filter(Boolean),h=ragAt(A[0],9);for(const v of A)letGo_(v);if(A.length>1){burstHead(A[0],[u[0],u[1]],1);burstHead(A[1],[-u[0],-u[1]],1)}else burstHead(A[0],f,1);A.forEach((v,i)=>{const s=i?-1:1;flash_(v,u[0]*s*.8+f[0]*.8,.2,u[1]*s*.8+f[1]*.8)});shake=Math.max(shake,.7);punch=.55}}}
 for(let i=GK.length-1;i>=0;i--){const G=GK[i];if(G.t>FT_[G.k]||G.ph===9){for(const g of[G.g,G.g2])if(g&&g.pin)letGo_(g);if(G.ph===9&&G.t<FT_[G.k]&&!G.g){G.ph=8}else if(G.ph!==8||G.t>FT_[G.k])GK.splice(i,1)}}
 gripLead(o)}
const thrown_=(g,G,a)=>{g.thr=.45;g.lite=1;g.dir=a;g.hits=new Set([G.e])};
/* where the hands go. Each frame anew, from where the man really is */
function gripLead(o){const S=o.hT||(o.hT=[null,null]);S[0]=S[1]=null;for(const G of GK){const t=G.t,f=[Math.sin(G.a),Math.cos(G.a)],T0=HIT_[G.k],end=FT_[G.k];if(G.h<0||t<0)continue;
  const go=(h,s0,e,g,w,fg)=>{S[h]={T:s0,w,fg}},live=(e,g)=>g?ragAt(g,9):e.gone?gk_at(G.a,1.3,1.5):skullOf(e),out=1-e01((t-(end-.16))/.16),ux=Math.cos(G.a)*G.s,uz=Math.sin(G.a)*G.s;/* render space: x is turned round */
  if(G.k==='claw'||G.k==='fist'){const h=G.ph?G.h_||live(G.e,G.g):live(G.e);if(!G.ph)G.h_=h.slice();const c=G.h_||h,k=(t-T0)/.055,far=G.k==='claw'?1:-1;/* the claw comes from outside inwards, the fist from the breast outwards */const w=[c[0]+ux*(-k*.42*far),c[1]+(far>0?-.16-k*.16:-.02+k*.05),c[2]+uz*(-k*.42*far)];const q=e01(t/.045);S[G.h]={T:mx3(G.s0,w,q),w:q*out,fg:far>0?.12:.95};continue}
  const hand=(h,s0,e,g,x)=>{let T,fg=-.20;if(!G.ph||!g)T=mx3(s0,live(e),e01(t/T0));else{const v=e01((t-T0)/x.d);if(!x.c)x.c=1;T=mx3(G['c'+h]||(G['c'+h]=live(e,g)),x.T,v);fg=.62+.35*v}S[h]={T,w:e01(t/.04)*out,fg}};
  if(G.k==='skull'){const j=.012*Math.sin(t*170);hand(G.h,G.s0,G.e,G.g,{T:G.ph>1?gk_at(G.a+G.s*.3,1.05,1.15):gk_at(G.a,1.02+j,2.02+j),d:.10});if(G.ph>1&&S[G.h]){const v=e01((t-.235)/.14);S[G.h].T=mx3(gk_at(G.a,1.02,2.02),gk_at(G.a-G.s*-.45,1.0,1.25),v);S[G.h].fg=1.0-.5*v}}
  else if(G.k==='knee')hand(G.h,G.s0,G.e,G.g,{T:gk_at(G.a,.60,1.12),d:.10});
  else if(G.k==='fling'){if(!G.ph)hand(G.h,G.s0,G.e,G.g,{});else{const v=e01((t-T0)/.17),a=G.a+(G.w||0)*v;S[G.h]={T:gk_at(a,1.12+.25*v,1.62+.42*Math.sin(v*3.0)),w:out,fg:t<.25?.9:-.2}}}
  else if(G.k==='heads'){const mid=(s)=>{const m=gk_at(G.a,1.0,1.72);return[m[0]+Math.cos(o.yaw)*s*.085,m[1],m[2]+Math.sin(o.yaw)*s*.085]};hand(G.h,G.s0,G.e,G.g,{T:mid(G.h?1:-1),d:.095});hand(G.h2,G.s1,G.e2,G.g2,{T:mid(G.h2?1:-1),d:.095})}}}
/* the body goes with the hand */
function gripPose(o,p){for(const G of GK){const t=G.t,q=angd(o.yaw,G.a),w=e01(t/.05)*(1-e01((t-FT_[G.k]+.16)/.16));if(G.k==='butt'||G.k==='spike'||G.ph>=8||t<0)continue;if(G.k==='stomp'){p[7]+=.16*w;p[10]+=.22*w;continue}p[6]+=cl(-q*.38,-.55,.55)*w;p[9]+=cl(-q*.45,-.6,.6)*w;p[7]+=(G.k==='knee'?.20:.13)*w;if(G.k==='skull'&&G.ph)p[10]-=.16*w}}
/* the knee and the heel */
function gripFeet(o,p){for(const G of GK){if(G.k!=='knee'&&G.k!=='stomp'||G.ph>=8||G.t<0)continue;const t=G.t,r=G.k==='knee'?G.h:G.ft,j=r?14:11,e=r?1:-1;let T,w;
  if(G.k==='knee'){w=e01((t-.06)/.11)*(1-e01((t-.25)/.16));const a=angd(o.yaw,G.a),X=-Math.sin(a),Z=Math.cos(a);T=[e*.06+X*.30,.56,Z*.30];p[1]+=.05*w}
  else{const h=G.ph?G.h_:(G.h_=skullOf(G.e).slice()),b=gk_inBody(o,h),u=e01(t/.080),v=e01((t-.080)/.035),d=e01((t-.115)/.075);w=u*(1-e01((t-.27)/.14));T=[b[0]*.8,mix(b[1]+.14+.26*(1-v),.115,d),mix(b[2]-.08,Math.min(b[2]-.08,.50),d)]}
  for(let i=0;i<3;i++)p[j+i]=mix(p[j+i],T[i],w);p[r?18:17]=mix(p[r?18:17],G.k==='knee'?.75:0,w)}}
{const b=$('blw'),T=()=>b.textContent='Новые смерти: '+(GRP_?'да':'нет');b.onclick=()=>{GRP_=GRP_?0:1;try{localStorage.setItem('godGrip',GRP_);localStorage.removeItem('godBlow')}catch(e){}if(!GRP_)gripDrop();SFX.tick&&SFX.tick(1);T()};T()}
