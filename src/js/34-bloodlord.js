/* ---------- the lord of blood ----------
   He does not hunt and does not eat: he cannot stop. Ire grows while he kills and cools while he stands. The blade drinks every death;
   when it is full he may let it devour, wherever he stands and whatever he does: for a few breaths each death is a piece of a life. Against the great his arm weighs what it weighed. */
const lordB=()=>P&&P.ty==='h'&&!DU&&!story;
const IRE1=.42,IRE2=.88,FEASTT=8,FGAP=1.5,BCN=25,DVT=6,DVL=12,DVW=1,DVR=3.2;
/* how hot he is: 0 cold, 1 warm, 2 raging */
const ireL=()=>lordB()?P.wrath>0||P.ire>=IRE2?2:P.ire>=IRE1?1:0:0,ireS=()=>(.94+.09*ireL())*(1+.2*(P.egS||0)),ireR=()=>(1+.03*ireL())*(1+.15*(P.egS||0));
/* on the edge: the last life, or the last two with the gift */const edgeOn=()=>lordB()&&P.st!=='die'&&P.mx>1&&P.hp<=(P.edge?2:1);
function ireUp(n){P.ire=Math.min(1,(P.ire||0)+n);P.ireT=2.1}
/* ---------- the devourer ----------
   bch: what the blade has drunk. dvt: how long it still devours. hpz: the piece of a life already won; it stays where it stopped */
function drink(n,x,y,z){const dv=P.dvt>0;if(dv){if(P.hp<P.mx){/* he who waited for his wrath is fed better, but a knight may reach him there */P.hpz=(P.hpz||0)+n/DVL*(P.wrath>0?DVW:1);if(P.hpz>=1){P.hpz=P.hp+1<P.mx?P.hpz-1:0;P.hp++;P.glow=1;P.fl=.6;window.VGX=(window.VGX||0)+1;SFX.ready();SFX.beast();SFX.roar();shake=Math.max(shake,.5);punch=.5;burst(26,P.x,1.3,P.z,2.6,BLD,.09,.6,3)}}}
 else{const b=P.bch||0;P.bch=Math.min(BCN,b+n);if(b<BCN&&P.bch>=BCN){SFX.ready();SFX.beast();shake=Math.max(shake,.25)}}
 /* the blood of the dead goes to the blade */if(x!==undefined){let m=0;for(const p of parts)if(p.hm)m++;for(let i=0,k=dv?7:4;i<k&&m<44&&room(320);i++,m++){const a=rnd(TAU),v=rnd(2.6,.8);parts.push({x:x+rnd(.3,-.3),y:y+rnd(.4,-.4),z:z+rnd(.3,-.3),vx:Math.sin(a)*v,vy:rnd(3,.6),vz:Math.cos(a)*v,c:BLD[Math.random()*BLD.length|0],s:rnd(.085,.045),l:1.3,g:0,hm:1,u:rnd(1,.25),t:0})}}}
function drawn(o,dt){let b=null;for(const p of parts)if(p.hm){b=b||bladeLine(o);p.t+=dt;const x=mix(b[0],b[3],p.u)-p.x,y=mix(b[1],b[4],p.u)-p.y,z=mix(b[2],b[5],p.u)-p.z,d=Math.hypot(x,y,z)||1;if(d<.30){p.l=0;continue}const v=5+34*Math.max(0,p.t-.12),k=1-Math.exp(-dt*(3+22*p.t));p.vx+=(x/d*v-p.vx)*k;p.vy+=(y/d*v-p.vy)*k;p.vz+=(z/d*v-p.vz)*k}}
function bloodKill(e,x,z){if(!lordB()||P.st==='die')return;const big=TY[e.ty].big;P.blT=time;ireUp(big?1:.06);drink(big?3:1,x,1.15,z);
 /* at the feast the torn bodies knock their neighbours off their feet */if(!big&&P.wrath>0&&!(time<(P.knT||0))){P.knT=time+.4;const a=Math.atan2(x-P.x,z-P.z);let n=0;for(const v of foes()){if(n)break;if(v===e||TY[v.ty].big)continue;const X=v.x-x,Z=v.z-z,d=Math.hypot(X,Z);if(d<2&&X*Math.sin(a)+Z*Math.cos(a)>-.3){n++;stagger(v,.5,Math.sin(a),Math.cos(a),6);trip(v,Math.sin(a),Math.cos(a))}}}}
const bloodBig=n=>{if(!lordB())return;P.blT=time;ireUp(.045*n);/* a wound feeds nobody: only a death gives life. It fills the blade, at half the pace */if(!(P.dvt>0))drink(.3*n)};
/* the blade wakes: a wreath of blood bursts from him over the floor and throws the small ones back. It kills nobody */
function bloodBlast(x,z){spray(120,x,1.15,z,0,1,5.2,3.1,1.3);for(let i=0;i<16;i++){const a=(i+rnd(.5))/16*TAU;gout(x+Math.sin(a)*.5,rnd(1.3,.5),z+Math.cos(a)*.5,a,rnd(7.5,5.2),rnd(2.4,1.2),rnd(.17,.09))}splash(x,z,0,1,12,DVR);splash(x,z,0,-1,12,DVR);
 for(const v of foes())if(!TY[v.ty].big){const X=v.x-x,Z=v.z-z,d=Math.hypot(X,Z)||1;if(d<DVR+TY[v.ty].rad){stagger(v,.5,X/d,Z/d,7);trip(v,X/d,Z/d)}}}
/* it falls asleep: what it did not drink runs off it, and it is black again at once */
function bladeOut(o){o.thb=time;const b=bladeLine(o);for(let i=0;i<14&&room(330);i++){const u=rnd(1,.1);gout(mix(b[0],b[3],u),mix(b[1],b[4],u),mix(b[2],b[5],u),rnd(TAU),rnd(.9,.2),rnd(.5),rnd(.09,.05))}o.dvb=o.dvf=0;SFX.thud(1);SFX.dull();SFX.sip&&SFX.sip();shake=Math.max(shake,.22)}
/* he does not stop for it: the blade wakes in the middle of a blow, in the middle of his wrath */
function wakeBlade(){if((P.bch||0)<BCN||P.dvt>0||P.st==='die'){SFX.dull();return}P.bch=0;P.dvt=DVT+WKB;P.dvb=1.2;SFX.beast();
 /* he feeds it with his own hand, as soon as the hands are free; where they are not, it wakes at once */if(P.wrath<=0&&(P.st==='move'||P.st==='atk')){P.wkq=.42;if(P.st==='move')feedOn()}else wakeUp()}
function feedOn(){P.wkq=0;P.wkg={t:0,c:0,b:0};P.inv=Math.max(P.inv,.30)}
function wakeUp(){P.wkq=0;if(P.wkg)P.wkg.b=1;P.dvb=1.6;P.glow=1;P.fl=Math.max(P.fl,.35);SFX.roar();SFX.sever();shake=Math.max(shake,.55);punch=Math.max(punch,.45);bloodBlast(P.x,P.z);
 /* all that is spilled round him rises to the blade */for(let i=0;i<22&&room(320);i++){const a=rnd(TAU),d=rnd(3.2,1.2);parts.push({x:P.x+Math.sin(a)*d,y:rnd(.5,.05),z:P.z+Math.cos(a)*d,vx:-Math.cos(a)*2,vy:rnd(2.4,.8),vz:Math.sin(a)*2,c:BLD[Math.random()*BLD.length|0],s:rnd(.09,.05),l:1.4,g:0,hm:1,u:rnd(1,.2),t:-rnd(.15)})}msg('Пожиратель',.7)}
/* ---------- his own hand ----------
   The edge goes through the palm, the blade drinks, he throws it up and roars. The legs know nothing of it: he runs as he ran */
const WKB=.24,WKT=.56,wkHold=()=>P.wkg&&P.wkg.t<.30&&P.st==='move';
function feedTick(o,dt){if(o.wkq>0){o.wkq-=dt;if(o.st==='move')feedOn();else if(o.wkq<=0||o.st!=='atk')wakeUp()}
 const g=o.wkg;if(!g)return;g.t+=dt;if(o.st!=='move'){if(!g.b)wakeUp();g.out=(g.out||0)+dt;if(g.out>.09)o.wkg=null;return}
 if(o.buf>0&&g.t<.30)o.buf=.26;
 if(!g.c&&g.t>=.10){g.c=1;const h=handL(),f=[Math.sin(o.yaw),Math.cos(o.yaw)];SFX.sever();SFX.gore();spray(34,h[0],h[1],h[2],f[1],-f[0],2.8,.7,1.0);o.wet[10]=1.2;o.wet[18]=Math.max(o.wet[18],1);shake=Math.max(shake,.28);hitstop=Math.max(hitstop,.03)}
 if(!g.b&&g.t>=WKB)wakeUp();if(g.t>=WKT)o.wkg=null}
/* seconds; ribs, head, grip, edge, the other hand */
const WKP=[[0,null],[.085,[.10,.16,-.05,.20,.30,1.20,.48,-.90,.36,.16,-.26,1.34,.57]],[.185,[.46,.02,.10,.04,.56,1.10,.32,-.80,.42,.32,-.27,1.36,.60]],[.27,[.06,-.32,-.05,-.46,.48,1.66,.14,.10,.99,-.10,-.66,.98,.16]],[.40,[.10,-.27,-.05,-.40,.50,1.61,.16,.14,.97,-.04,-.68,.94,.14]],[WKT,null]],WKI=[6,7,9,10,21,22,23,24,25,26,27,28,29],wkV=new Float32Array(13);
function wakePose(o,p,dt){const g=o.wkg;if(o.dvt>0&&o.st==='move'&&!g){/* while it drinks he goes lower, like a beast on a trail */const k=.8*Math.min(1,o.dvt*2);p[7]+=.12*k;p[10]-=.13*k;p[1]-=.028*k}
 if(!g)return;const t=Math.min(g.t,WKT-.001);let i=1;while(WKP[i][0]<=t)i++;const A=WKP[i-1],B=WKP[i],u=ssf((t-A[0])/(B[0]-A[0])),a=A[1]||B[1],b=B[1]||A[1];for(let q=0;q<13;q++)wkV[q]=mix(a[q],b[q],u);
 const w=(A[1]?1:u)*(B[1]?1:1-u)*(g.out?Math.max(0,1-g.out/.09):1);for(let q=0;q<13;q++)p[WKI[q]]+=(wkV[q]-p[WKI[q]])*w;p[30]*=1-w;const d=nrm([p[24],p[25],p[26]]);p[24]=d[0];p[25]=d[1];p[26]=d[2];
 /* the whole of him rises with the blade */p[1]+=.035*w*(t>.2?1:-.6);p[5]*=1-.5*w}
/* the thread: from the open palm to the edge, as long as it drinks. When it snaps, the hour of the blade is over */
let pThr=null,vThr=null;function thrMake(){if(pThr)return;
 pThr=prog(VH+`in vec2 a0;uniform vec4 uA;uniform vec4 uB;uniform vec4 uM;out vec3 p;out vec3 n;out vec2 g;/* ends; torn; time, out */vec3 bz(float t,float q){float u=1.-t,T=uM.w;vec3 c=uA.xyz*u*u+uM.xyz*2.*u*t+uB.xyz*t*t;float e=sin(t*3.14159);return c+vec3(sin(t*9.-T*7.+q*2.1),cos(t*7.-T*6.+q*2.1)*.8,cos(t*8.-T*8.+q*2.1))*.036*e*(.6+.4*q);}
 void main(){float q=float(gl_InstanceID),t=a0.x,an=a0.y,to=uA.w;/* it tears in the middle, both ends draw back */t=t<.5?t*(1.-to):1.-(1.-t)*(1.-to);vec3 c=bz(t,q),d=normalize(bz(min(t+.02,1.),q)-bz(max(t-.02,0.),q)),X=normalize(cross(d,vec3(.1,.9,.3))),Y=cross(d,X);float T=uM.w,be=pow(.5+.5*sin(t*22.-T*15.+q*2.4),6.);float r=(.0085+.017*be+.012*pow(abs(t-.5)*2.,4.))*(q<.5?1.:.55)*uB.w*(1.-smoothstep(.9,1.,to)*1.);n=X*cos(an)+Y*sin(an);p=c+n*r;g=vec2(t,be);gl_Position=uVP*vec4(p,1);}`,
 LIB+`in vec3 p;in vec3 n;in vec2 g;out vec4 o;void main(){vec3 N=normalize(n),V=normalize(uEye-p),L=lights(p,N,.3);float s=pow(max(dot(N,normalize(normalize(vec3(-.35,.62,.70))+V)),0.),26.);vec3 c=mix(vec3(.105,.0035,.0045),vec3(.23,.010,.010),g.x)*(L*1.5+.55)+vec3(.55,.30,.30)*s*.7+vec3(.30,.030,.015)*g.y*.35*g.x;o=vec4(fin(mix(c,fogc(c,p),.5),.5),1);}`);
 const A=[],R=26,U=5;const v=(i,j)=>A.push(i/R,j/U*TAU);for(let i=0;i<R;i++)for(let j=0;j<U;j++){v(i,j);v(i+1,j);v(i,j+1);v(i,j+1);v(i+1,j);v(i+1,j+1)}vThr=mkVao(new Float32Array(A),[2],2);vThr.n=A.length/2;gl.bindVertexArray(null)}
function thrDraw(){const o=P;if(!lordB()||mode==='menu'||o.st==='die')return;const on=o.dvt>0&&!(o.wkg&&!o.wkg.c)&&!(o.wkq>0),to=on?0:Math.min(1,o.thb==null?1:(time-o.thb)/.20);if(to>=1)return;thrMake();const a=handL(),b=bladeLine(o),e=[mix(b[0],b[3],.34),mix(b[1],b[4],.34),mix(b[2],b[5],.34)],d=Math.hypot(e[0]-a[0],e[1]-a[1],e[2]-a[2]);
 const u=use(pThr);gl.uniform4f(u.uA,a[0],a[1],a[2],to);gl.uniform4f(u.uB,e[0],e[1],e[2],1);gl.uniform4f(u.uM,(a[0]+e[0])/2,(a[1]+e[1])/2-.20-.10*Math.min(1.6,d),(a[2]+e[2])/2,time%100);gl.disable(gl.CULL_FACE);gl.bindVertexArray(vThr.v);gl.drawArraysInstanced(gl.TRIANGLES,0,vThr.n,3);gl.bindVertexArray(null)}
const boundTick=(o,dt)=>raveTick(o,dt);
/* a ring of dust and whoever stands in it off his feet */
function wave_(x,z,R,t,not,kb=5){for(let i=0,n=10+R*5|0;i<n&&room(330);i++){const a=i/n*TAU+rnd(.2,-.1),v=R*(2.6+rnd(.8));parts.push({x:x+Math.sin(a)*.5,y:.12,z:z+Math.cos(a)*.5,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:rnd(.9),c:DST[Math.random()*DST.length|0],s:.13,l:.45,g:2})}for(const v of foes())if(v!==not&&!TY[v.ty].big){const X=v.x-x,Z=v.z-z,d=Math.hypot(X,Z)||1;if(d<R+TY[v.ty].rad){stagger(v,t,X/d,Z/d,kb);trip(v,X/d,Z/d)}}}
/* ---------- the dash ----------
   Nobody dies of a shoulder: the small ones are thrown out of his way. With the gift the blade goes out before him and cuts as he passes, two at the most, then all */
function dashCut(o,dt,f){if(!o.dcut){o.at+=dt;if(o.el<.22)for(const e of foes())if(!o.dh.has(e)&&!TY[e.ty].big&&e.st!=='sky'&&dst(e,o)<.95+TY[e.ty].rad){o.dh.add(e);const s=(e.x-o.x)*f[1]-(e.z-o.z)*f[0]>=0?1:-1,x=f[0]*.55+f[1]*.84*s,z=f[1]*.55-f[0]*.84*s;stagger(e,.38,x,z,5);trip(e,x,z);SFX.thud(.6);shake=Math.max(shake,.18)}return}
 const own=o.dcut>1,R=e=>1.55+TY[e.ty].rad;if(!o.dsl){const e=foes().find(e=>{const X=e.x-o.x,Z=e.z-o.z,a=X*f[0]+Z*f[1],b=Math.abs(X*f[1]-Z*f[0]);return a>-.2&&a<2.6+TY[e.ty].rad&&b<1.05+TY[e.ty].rad&&e.st!=='sky'});if(e&&o.el<.19){o.dsn=!o.dsn;o.dsl=o.dsn?1:2;o.act=o.dsn?'slash':'back';o.at=o.dsn?.235:.115;o.tp=null;o.bw_=o.dsn?'slash':'back';SFX.swing(1);SFX.effort()}else{o.at+=dt;return}}
 const h=o.dsl===1?.30:.18;o.at+=dt*1.3;if(o.at<h+.17)sweep(o,()=>{});if(o.at>=h&&o.at<h+.15)for(const e of foes())if(!o.dh.has(e)&&(own||o.dh.size<2)&&dst(e,o)<R(e)&&Math.abs(angd(o.dy,toYaw(o,e)))<1.7){o.dh.add(e);hitFoe(e,f[0],f[1],{src:o.bw_,kb:5,n:own?1:.6});hitstop=Math.max(hitstop,.03);shake=Math.max(shake,.4)}}
/* ---------- the feast of blood ----------
   Nothing stops him while it lasts. Every press throws him at the next one, and each time he kills in another way: he falls from above, he goes through, he tears upward.
   The feast lives while blood flows; it gives no life back. */
T_('open','h',[[0,''],[.16,'lw=0;cy=-.10;cp=.02;hp=-.10;gr=.20,1.30,.50;bd=-.97,.12,.10;lh=-.42,1.30,.46;bl=0,.4,.9'],[.30,'lw=0;cy=.05;cp=-.10;hp=-.24;gr=.34,1.34,.46;bd=-.95,.20,.08;lh=-.40,1.34,.44;bl=0,.4,.9'],[.48,'lw=0;cy=.62;py=.30;cp=-.22;hp=-.42;pel=0,.93,-.04;gr=.72,1.28,.18;bd=.20,.80,.36;lh=-.62,1.10,.06;bl=-.4,.3,.6'],[.70,'lw=0;cy=.50;py=.24;cp=-.18;hp=-.36;pel=0,.92,-.03;gr=.74,1.26,.14;bd=.24,.86,.20;lh=-.62,1.10,.04;bl=-.4,.3,.6'],[.95,'']]);
function feastOn(){P.vd=0;P.ire=1;P.fs=0;P.fw=0;P.blT=time+1;P.wr0=P.wrath=Math.min(FEASTT*1.2,FEASTT*P.furyk);P.inv=Math.max(P.inv,.4);act(P,'open','open');P.opd=0;P.mvx=P.mvz=0}
function openTick(o,t0,dt){o.at+=dt*1.3;if(!o.opd&&o.at>=.36){o.opd=1;const f=[Math.sin(o.yaw),Math.cos(o.yaw)];SFX.sever();SFX.gore();spray(70,o.x+f[0]*.35,1.75,o.z+f[1]*.35,f[0],f[1],3.4,1,.6);o.wet[18]=1;o.wet[2]=Math.min(1.2,o.wet[2]+.4);shake=Math.max(shake,.4)}if(o.at>.54&&(o.buf>0||dirIn()!=null)||o.at>.80){if(o.buf>0)startAtk();else free(o)}}
const RAVE=[{tr:'leap',a:.16,b:.61,hit:.668,go:.76,end:.90,v:30},{tr:'slash',a:.20,b:.40,hit:.42,go:.46,end:.62,v:31},{tr:'rise',a:.04,b:.17,hit:.20,go:.34,end:.50,v:30}];
/* k: 0 the fall, 1 through them, 2 the tearing. fin: the last fall, when the blood runs dry */
function rave(fin){const e=prey();P.buf=0;if(!e){if(fin)return 0;return 0}const w=P.fw||fin,k=w?0:P.fs%3,R=RAVE[k],d=dst(e,P),a=toYaw(P,e);if(!w)P.fs++;P.fw=0;P.tg=P.last=e;P.yaw=P.dy=P.ay=a;P.cut=0;P.drag=0;P.hit=new Set;P.tp=null;P.mvx=P.mvz=P.kx=P.kz=0;P.bdn=0;P.bw_=k===1?'slash':k===2?'rise':'smash';
 const L=k===1?Math.min(d+2.4,reach_(P.x,P.z,Math.sin(a),Math.cos(a),d+2.4)):d;P.lp={k,t:0,T:cl(L/R.v,.13,.38),L,a,h:new Set,g:0,w,fin};act(P,R.tr,'bound');P.at=R.a;SFX.swing(1);if(k!==2||w)SFX.effort();if(w)SFX.roar();punch=.4;return 1}
function raveCut(o,e,a,how,n,up){if(o.lp.h.has(e))return 0;o.lp.h.add(e);const x=Math.sin(a),z=Math.cos(a);if(TY[e.ty].big&&e.st==='kneel'){topple(e,[x,z]);return 1}hitFoe(e,x,z,{src:up?'rise':how?'smash':'turn',how:TY[e.ty].big?undefined:how,up,hard:1,n,kb:up?4:7});return 1}
function raveTick(o,dt){const L=o.lp,R=RAVE[L.k];let e=o.tg;if(!o.bdn){L.t+=dt;const u=Math.min(1,L.t/L.T);if(!e||e.gone||!alive(e)||e.st==='sky')e=o.tg=smalls(o.x,o.z,3.6)[0]||null;o.at=mix(R.a,R.b,u);o.hy=L.k?0:(L.fin?1.1:.66)*Math.sin(Math.PI*Math.min(1,u*1.05));
  let a=L.a,v=0;if(L.k===1)v=L.L/L.T*dt;else if(e){a=toYaw(o,e);const d=Math.max(0,dst(e,o)-1.25-TY[e.ty].rad*.7);v=Math.min(d,d*dt/Math.max(dt,L.T-L.t+dt))}else v=dt*8;o.yaw+=angd(o.yaw,a)*Math.min(1,dt*30);o.x+=Math.sin(a)*v;o.z+=Math.cos(a)*v;
  if(L.k===1){sweep(o,()=>{});for(const q of foes())if(dst(q,o)<1.45*o.rc+TY[q.ty].rad&&raveCut(o,q,a+(angd(a,toYaw(o,q))>0?.7:-.7),TY[q.ty].big?undefined:'waist',.8)){hitstop=Math.max(hitstop,.022);shake=Math.max(shake,.4);streak(q.x,q.z,Math.sin(a),Math.cos(a),1.6)}}
  if((L.g-=dt)<=0){L.g=.04;ghosts.push({ty:o.ty,M:o.M.slice(),hid:o.hid.slice(),dis:.52})}if(u<1)return;
  o.bdn=1;o.at=R.hit;o.hy=0;const s=Math.sin(o.yaw),c=Math.cos(o.yaw),x=o.x+s*1.2,z=o.z+c*1.2;hsC=0;
  if(L.k===0){const r=L.fin?2.6:L.w?2.2:1.55;SFX.slam();if(L.w)SFX.sever();quake(x,z,L.w?3.4:2,.8);shake=L.w?1:Math.max(shake,.7);punch=L.w?1:.7;for(const q of foes())if(Math.hypot(q.x-x,q.z-z)<r+TY[q.ty].rad*.6)raveCut(o,q,Math.atan2(q.x-o.x,q.z-o.z),'all',L.fin?3:L.w?2:1.5);wave_(x,z,L.fin?5:L.w?3.6:2.4,L.fin?1:.55);hew(null,3,9,2);hitstop=.05}
  else if(L.k===2){SFX.sever();let n=0;for(const q of foes().sort((a,b)=>dst(a,o)-dst(b,o)))if(n<3&&dst(q,o)<2.15*o.rc+TY[q.ty].rad&&Math.abs(angd(o.yaw,toYaw(o,q)))<1.1)n+=raveCut(o,q,toYaw(o,q),n?'waist':'all',1.2,1);for(let i=0;i<5;i++)spray(16,x,.6+i*.35,z,s*.2,c*.2,3,.6,1.6);shake=Math.max(shake,.55);punch=.6;hew(o.yaw,2.6,1.2,2);hitstop=.045}return}
 o.at+=dt*1.35;if(o.at<R.go)sweep(o,()=>{});if(o.at>=R.go&&o.buf>0)startAtk();else if(o.at>=R.end||o.at>R.go+.04&&dirIn()!=null)free(o)}
/* the last fall. Nobody near: it simply ends */
function verdict(){P.vd=1;if(!rave(1))P.wrath=0}
/* ---------- every frame ---------- */
function bloodTick(o,dt){if(DU)return;feedTick(o,dt);o.ire=o.ire||0;if((o.ireT=(o.ireT||0)-dt)<=0&&o.wrath<=0)o.ire=Math.max(0,o.ire-.42*dt);if(o.dvt>0){const a=o.dvt;o.dvt-=dt;if(o.dvt<=0){o.dvt=0;bladeOut(o)}else if((a*2.2|0)!==(o.dvt*2.2|0))SFX.beast&&foes().length&&Math.random()<.4&&SFX.gore()}drawn(o,dt);/* the light in the blade */{const f=o.dvt>0?.25+.75*o.dvt/DVT:(o.bch||0)/BCN;o.dvf=(o.dvf||0)+(f-(o.dvf||0))*(1-Math.exp(-dt*7));o.dvb=(o.dvb||0)+((o.dvt>1.5?1:o.dvt>0?/* it gutters before it goes out */.45+.55*Math.sin(o.dvt*21):o.bch>=BCN?.45:0)-(o.dvb||0))*(1-Math.exp(-dt*(o.dvt>0&&o.dvt<1.5?20:6)))}
 if(o.wrath>.01&&!o.vd&&time-(o.blT||0)>FGAP&&o.st!=='exec'&&o.st!=='open')o.wrath=.001;
 /* the last life: the fuller the blade, the faster the heart */
 const E_=edgeOn();if(E_!==!!o.egd){o.egd=E_;o.egT0=time}o.egS=(o.egS||0)+((E_?1:0)-(o.egS||0))*(1-Math.exp(-dt*5));if(o.egS<.004)o.egS=0;o.egP=E_?o.dvt>0?BCN*(.5+.5*(o.hpz||0)):o.bch||0:0;o.egN=BCN
 const n=ireL();if(n!==o.irl){if(n>(o.irl||0)&&o.wrath<=0){SFX.beast();burst(10+10*n,o.x,1.6,o.z,2.4,SPK,.05,.5,1);shake=Math.max(shake,.2)}o.irl=n}
 if(n&&Math.random()<dt*10*n&&room(320)){const b=bladeLine(o),u=rnd(1,.3);parts.push({x:mix(b[0],b[3],u),y:mix(b[1],b[4],u),z:mix(b[2],b[5],u),vx:0,vz:0,vy:-.4,c:SPK[Math.random()*3|0],s:.035,l:.45,g:3})}}
