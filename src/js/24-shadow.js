/* ---------- the god of shadows ----------
   two arms carry the mace, two take what they want. He does not cut: he breaks. And whoever he breaks leaves a shadow on the floor, and the shadow is his */
let SPINE=[],DROWN=[],WRAP=[],TEN=[],UP=[],SMK=[],SNAT=null;const RSH={c:new Map,n:0};
/* arms out of the floor */
function spineDraw(D){for(const q of SPINE){const u=q.t<0?0:q.t<.10?q.t/.10:q.t>q.T-.25?cl((q.T-q.t)/.25,0,1):1;if(u>0)D(MESH.arm,q.x,-.10-(1-ssf(u))*q.s*1.25-(q.dn||0),q.z,q.a+.25*Math.sin(q.t*9+q.a),0,q.l+.10*Math.sin(q.t*7+q.a*3),q.s)}}
function armMesh(tube){const L=[];for(let i=0;i<=7;i++){const u=i/7;L.push([.05*Math.sin(u*4),u,.16*u*u-.07*Math.sin(u*3.1)])}tube(L,[.085,.078,.066,.072,.070,.056,.044,.050],7,30);const w=L[7];
 for(let k=0;k<5;k++){const a=(k-1.8)*.62,x=Math.sin(a),z=Math.cos(a),q=k===4?.7:1;tube([[w[0]+x*.03,w[1],w[2]+z*.02],[w[0]+x*.10*q,w[1]+.11*q,w[2]+z*.05],[w[0]+x*.13*q,w[1]+.20*q,w[2]+z*.13],[w[0]+x*.10*q,w[1]+.23*q,w[2]+z*.24]],[.021,.018,.014,.002],5,30)}}
{const wh=[.205,.210,.226],bk=[.021,.0195,.0225];KD.dr8={...KD.h,open:0,sc:1.24,hd:[0,.280,.018],hc:[0,.100,.012],cloth:[bk,bk,wh,wh,wh]};TY.dr8={sp:3,rad:.4,cost:1,h:2.4}}
const SHB='pel=0,.905,0;pp=0;cp=-.04;hp=.08;fl=-.13,.095,.08;fr=.13,.095,-.08;yl=-.15;yr=.35;bl=.2,.3,.9;';
/* at peace the head of the mace rests on the stones and his hand upon it */
IDLE.dr8=pose(SHB+'py=.10;cy=-.06;hy=-.02;lw=0;gr=.46,.99,.14;bd=.16,-.97,.14;lh=-.335,.84,.20;hr=.54,-.06,-.10;hl=-.54,-.06,-.10');
/* on guard it lies on the shoulder, ready to fall */
const GRD='lw=1;pel=0,.845,-.02;py=.24;cy=.30;cp=.12;hp=-.04;fl=-.17,.095,.26;fr=.20,.095,-.24;yr=.75;gr=.30,1.10,.26;bd=.34,.72,-.60;lh=-.24,1.08,.42;hr=.62,.34,.02;hl=-.62,.38,.06;';
const SHG=pose(SHB+GRD),SW=new Float32Array(NF),SQ=new Float32Array(NF),SP_=new Float32Array(NF);
GAIT.dr8=(o,sp,fw)=>{const p=SP_,g=o.gw||0,T=o.clock,S=Math.sin,C=Math.cos;p.set(IDLE.dr8);lerpP(p,SHG,g);
 const b=S(T*1.5);p[1]+=.006*b;p[7]+=.014*b;p[0]+=.012*S(T*.6);p[9]+=.16*S(T*.43)*(1-g);p[8]+=.03*S(T*.6);p[10]+=.03*S(T*.8);p[22]+=.010*b;p[27]+=.010*S(T*.8+2);p[28]+=.016*S(T*1.0+2.4);
 const a=.035+.020*g;p[35]+=a*S(T*.83);p[36]+=a*1.3*S(T*1.21+.7);p[37]+=a*S(T*.97+1.9);p[38]+=a*S(T*.91+3.1);p[39]+=a*1.3*S(T*1.13+4.2);p[40]+=a*S(T*1.03+5.3);
 if(sp<.12)return p;const t=o.gph,w=TAU,c=C(w*t)*fw,s=S(w*t),c2=C(2*w*(t-.05)),lc=C(w*(t-.04))*fw,q=SQ;
 /* walking he drags it behind him */
 q.set(IDLE.dr8);q[0]=-.020*s;q[1]=.885-.020*c2;q[2]=.03;q[3]=.15*c;q[4]=.07;q[5]=.040*s;q[6]=.14-.10*lc;q[7]=.06;q[8]=-.035*s;q[9]=-.12;q[10]=.02;q[19]=-.06;q[20]=.08;
 q.set([.38,.90-.012*c2,-.16-.05*lc],21);q.set([.24,-.80,-.62],24);q.set([-.33,.85,.12+.10*lc],27);q.set([.53,.02+.03*s,-.14+.10*lc],35);q.set([-.53,.02-.03*s,-.14-.10*lc],38);
 if(g>0){SW.set(SHG);SW[1]=.835-.022*c2;SW[3]=.20+.12*c;SW[6]=.26-.10*lc;SW[22]+=.018*c2;SW[37]+=.05*lc;SW[40]-=.05*lc;lerpP(q,SW,g)}
 lerpP(p,q,ss(.1,1.8,sp));
 /* running he throws it over the shoulder and leans into its weight */
 const rn=ss(3.2,5.0,sp)*(fw>.4?1:0);if(rn>0){const r=C(2*w*(t-.20)),h=C(w*(t-.06))*fw,k=S(w*(t-.06));q.set(IDLE.dr8);q[0]=-.028*s;q[1]=.805-.045*r;q[2]=.08;q[3]=.20*c;q[4]=.24;q[5]=.06*s;q[6]=.10-.17*lc;q[7]=.46+.05*r;q[8]=-.07*s;q[9]=-.08+.04*lc;q[10]=-.34;q[19]=-.05;q[20]=.05;
  q[30]=0;q.set([.27,1.10+.03*r,.30+.03*h],21);q.set([.16,.56-.05*r,-.81],24);q.set([-.40,.92+.03*r,-.02-.26*h],27);q.set([.55+.04*k,.20+.10*k,-.22-.16*h],35);q.set([-.55+.04*k,.20-.10*k,-.22+.16*h],38);lerpP(p,q,rn)}
 return p};
{const T=(n,K)=>TRS[n]=track('dr8',K,0),L='fl=-.18,.095,.42;fr=.21,.13,-.24;tR=.45;',R='fr=.18,.095,.42;fl=-.21,.13,-.24;tl=.45;yl=-.6;yr=.05;',G=GRD,N='cy=0;py=0;',V='lw=0;gr=.50,.97,.10;bd=.20,-.96,.06;lh=-.50,.96,.06;';
 /* from the right at the height of the belt, with the whole body behind it. u stretches the time */
 const E1='lw=1;cy=-1.05;py=-.48;cp=.20;cr=-.08;hy=.35;gr=-.36,1.06,.16;bd=-.76,.10,-.64;pel=-.05,.81,.14;hr=.52,.30,-.22;hl=-.40,.40,.34;',E2='lw=1;cy=1.05;py=.48;cp=.08;cr=.08;hy=-.35;gr=.40,1.34,.08;bd=.60,.56,-.57;pel=.05,.83,.13;hl=-.52,.30,-.22;hr=.40,.40,.34;';
 const swing=t=>[[0,G],[t[0],G+'cy=.95;py=.50;cp=.12;cr=.05;hy=-.4;gr=.38,1.04,-.04;bd=.55,.02,-.83;pel=.05,.79,-.07;hr=.44,.60,-.20;hl=-.56,.20,.16'],[t[1],G+'cy=1.12;py=.60;cp=.14;cr=.06;hy=-.5;gr=.36,1.02,-.11;bd=.42,-.05,-.90;pel=.06,.775,-.09;hr=.42,.62,-.24;hl=-.56,.18,.20'],[t[2],G+L+'cy=.40;py=.10;cp=.18;hy=-.1;gr=.34,1.06,.34;bd=.98,.0,.15;pel=.01,.79,.05;hr=.58,.40,-.18;hl=-.58,.16,.10'],[t[3],G+L+'cy=-.22;py=-.12;cp=.26;gr=.08,1.04,.56;bd=.22,.0,.97;pel=-.02,.79,.14;hr=.60,.30,-.24;hl=-.56,.24,.0'],[t[4],G+L+'cy=-.75;py=-.32;cp=.24;hy=.2;gr=-.22,1.03,.44;bd=-.92,.04,.38;pel=-.04,.80,.15;hr=.56,.30,-.24;hl=-.48,.34,.20'],[t[5],G+L+E1],[t[6],G+L+E1],[t[7],G]];
 T('swing',swing([.11,.24,.315,.36,.405,.46,.58,.80]));T('behead',swing([.12,.30,.34,.375,.41,.46,.68,.96]));
 /* and back, rising */
 T('swung',[[0,G+L+E1],[.12,G+R+'cy=-1.22;py=-.62;cp=.16;hy=.45;gr=-.37,.99,.02;bd=-.60,-.24,-.76;pel=-.06,.77,-.03;hl=-.42,.60,-.22;hr=.56,.18,.18'],[.24,G+R+'cy=-1.28;py=-.66;cp=.17;hy=.48;gr=-.37,.97,-.02;bd=-.54,-.28,-.79;pel=-.06,.765,-.05;hl=-.42,.62,-.24;hr=.56,.18,.20'],[.315,G+R+'cy=-.35;py=-.10;cp=.20;gr=-.16,1.02,.50;bd=-.86,-.08,.50;pel=-.01,.79,.07;hl=-.58,.38,-.18;hr=.58,.16,.10'],[.36,G+R+'cy=.20;py=.14;cp=.20;gr=.12,1.10,.56;bd=.04,.05,1;pel=.02,.80,.15;hl=-.60,.30,-.24;hr=.56,.24,.0'],[.405,G+R+'cy=.75;py=.34;cp=.14;hy=-.2;gr=.38,1.20,.34;bd=.93,.28,.22;pel=.04,.82,.15;hl=-.56,.30,-.24;hr=.48,.34,.20'],[.46,G+R+E2],[.58,G+R+E2],[.80,G]]);
 /* down: he leaves the ground, and the floor pays for it */
 const crush=t=>[[0,G],[t[0],G+N+'lw=1;pel=0,.70,-.02;cp=.36;hp=-.20;gr=.16,.98,.30;bd=.22,.74,-.63;hr=.46,.10,-.10;hl=-.46,.10,-.10'],[t[1],G+N+'lw=1;cp=-.28;hp=-.14;pel=0,1.02,-.06;gr=.05,1.84,.02;bd=.06,.22,-.97;fl=-.15,.26,.12;fr=.16,.24,-.06;tl=.6;tR=.7;hr=.34,.70,-.14;hl=-.34,.70,-.14'],[t[2],G+N+'lw=1;cp=-.34;hp=-.16;pel=0,1.05,-.05;gr=.05,1.86,-.04;bd=.06,.05,-1;fl=-.15,.28,.14;fr=.16,.26,-.06;tl=.6;tR=.7;hr=.34,.72,-.18;hl=-.34,.72,-.18'],[t[3],G+L+N+'lw=1;cp=.18;pel=0,.95,.08;gr=.02,1.64,.46;bd=0,.78,.62;hr=.36,.60,.20;hl=-.36,.60,.20'],[t[4],G+L+N+'lw=1;cp=.66;hp=-.20;pel=0,.73,.14;gr=0,1.0,.62;bd=0,-.12,.99;hr=.46,.30,.30;hl=-.46,.30,.30'],[t[5],G+L+N+'lw=1;cp=.86;hp=-.40;pel=0,.62,.14;gr=0,.68,.58;bd=0,-.50,.87;hr=.56,.10,.20;hl=-.56,.10,.20'],[t[6],G+L+N+'lw=1;cp=.82;hp=-.38;pel=0,.63,.13;gr=0,.69,.57;bd=0,-.49,.87;hr=.54,.12,.16;hl=-.54,.12,.16'],[t[7],G]];
 T('crush',crush([.13,.27,.38,.435,.475,.515,.70,.96]));T('exec',crush([.20,.34,.46,.50,.53,.56,.76,1.02]));T('leap',crush([.12,.32,.57,.605,.635,.66,.84,1.08]));
 /* out of the smoke, head first */
 T('ram',[[0,G+N+'lw=1;cy=.55;cp=.26;gr=.26,1.08,-.06;bd=.06,.04,1;pel=0,.80,-.02'],[.07,G+L+N+'lw=1;cy=.55;cp=.28;gr=.26,1.08,-.08;bd=.06,.04,1;pel=0,.79,.04'],[.15,G+L+N+'lw=1;cy=-.22;cp=.36;hp=-.14;gr=.04,1.10,.66;bd=.0,.02,1;pel=0,.78,.17;hr=.60,.30,-.26;hl=-.60,.30,-.26'],[.27,G+L+N+'lw=1;cy=-.20;cp=.34;hp=-.14;gr=.05,1.09,.62;bd=.0,.02,1;pel=0,.79,.16;hr=.60,.30,-.24;hl=-.60,.30,-.24'],[.50,G]]);
 const F=N+'pel=0,.80,.03;cp=.44;hp=.10;fl=-.13,.095,.20;fr=.14,.095,-.18;lw=1;gr=.10,1.0,.36;bd=.30,.62,-.72;hr=.30,.06,.30;hl=-.30,.06,.30;';
 T('dash',[[0,G],[.07,F],[.18,F],[.34,G+N+'pel=0,.85,.02;cp=.02;hr=.58,.42,.02;hl=-.58,.42,.02'],[.50,G]]);
 /* he calls the shadows: both hind hands go down to the floor and lift what lies there */
 T('spin',[[0,G],[.10,V+N+'pel=0,.72,.05;cp=.56;hp=-.34;fl=-.20,.095,.18;fr=.21,.095,-.12;hr=.34,-.26,.50;hl=-.34,-.26,.50'],[.17,V+N+'pel=0,.71,.05;cp=.56;hp=-.36;fl=-.20,.095,.18;fr=.21,.095,-.12;hr=.36,-.28,.48;hl=-.36,-.28,.48'],[.32,V+N+'pel=0,.95,-.02;cp=-.30;hp=-.36;fl=-.20,.095,.18;fr=.21,.095,-.12;hr=.46,.66,.12;hl=-.46,.66,.12'],[.56,V+N+'pel=0,.96,-.03;cp=-.36;hp=-.42;fl=-.20,.095,.18;fr=.21,.095,-.12;hr=.50,.68,.0;hl=-.50,.68,.0'],[.82,G]]);
 T('cast',[[0,G],[.07,G+V+N+'cp=-.12;hp=-.05;pel=0,.84,-.05;hr=.46,.50,-.22;hl=-.46,.50,-.22'],[.14,G+L+V+N+'cp=.36;hp=-.30;pel=0,.78,.12;hr=.14,.22,.66;hl=-.14,.22,.66'],[9,G+L+V+N+'cp=.36;hp=-.30;pel=0,.78,.12;hr=.14,.22,.66;hl=-.14,.22,.66']]);
 T('yank',[[0,G+L+V+N+'cp=.32;hp=-.28;pel=0,.79,.11;hr=.14,.22,.66;hl=-.14,.22,.66'],[.12,G+V+N+'cp=-.20;hp=.05;pel=0,.80,-.12;hr=.40,.36,.10;hl=-.40,.36,.10;fl=-.17,.095,.34;fr=.20,.095,-.30'],[.30,G+V+N+'cp=-.16;hp=.02;pel=0,.82,-.10;hr=.36,.36,.20;hl=-.36,.36,.20;fl=-.17,.095,.30;fr=.20,.095,-.28'],[.54,G]]);
 const C='cy=0;py=.10;cp=-.06;hp=-.10;hr=.32,.70,.04;hl=-.32,.70,.04;';
 T('skewer',[[0,G+V+N+'cp=.06;pel=0,.82,-.04;hr=.34,.24,.42;hl=-.34,.24,.42'],[.06,G+L+V+N+'cp=.28;pel=0,.77,.12;hr=.20,.16,.58;hl=-.20,.16,.58'],[.14,G+L+V+N+'cp=.22;pel=0,.75,.10;hr=.20,.18,.56;hl=-.20,.18,.56'],[.30,G+V+C+'cp=-.20;hp=-.28;pel=0,.92,.0'],[.46,G+C]]);
 T('carry',[[0,G+C],[9,G+C]]);
 T('heave',[[0,G+V+N+'cp=-.24;hp=-.16;pel=0,.88,-.06;hr=.28,.68,-.16;hl=-.28,.68,-.16'],[.10,G+L+V+N+'cp=.44;hp=-.24;pel=0,.79,.14;hr=.18,.30,.60;hl=-.18,.30,.60'],[.26,G+L+V+N+'cp=.42;hp=-.24;pel=0,.79,.14;hr=.22,.10,.58;hl=-.22,.10,.58'],[.48,G]]);
 {const E=V+N+'fl=-.17,.095,.20;fr=.19,.095,-.18;lh=-.56,.98,-.04;',H='pel=0,.90,.0;cp=-.34;hp=-.86;hr=.21,.70,.10;hl=-.21,.70,.10;';
 /* he holds the prey over himself, head down, throws his own head back and takes it from above */
 T('eat',[[0,G+C],[.20,E+H],[.60,E+H+'pel=0,.92,-.01;hr=.21,.72,.10;hl=-.21,.72,.10'],[.70,E+'pel=0,.93,-.02;cp=-.40;hp=-.95;hr=.21,.73,.09;hl=-.21,.73,.09'],[.76,E+'pel=0,.84,.0;cp=-.22;hp=-.70;hr=.20,.56,.14;hl=-.20,.56,.14'],[.86,E+'pel=0,.85,.0;cp=-.24;hp=-.74;cy=.16;cr=.08;hy=-.24;hr=.22,.58,.12;hl=-.20,.62,.10'],[.95,E+'pel=0,.85,.0;cp=-.24;hp=-.74;cy=-.16;cr=-.08;hy=.24;hr=.20,.62,.10;hl=-.22,.58,.12'],[1.06,E+'pel=0,.82,.0;cp=-.22;hp=-.72;cy=.06;hr=.20,.56,.12;hl=-.20,.56,.12'],[1.17,E+'pel=0,.95,-.02;cp=-.12;hp=-.30;hr=.28,.74,-.02;hl=-.28,.74,-.02'],[1.27,E+'pel=0,.90,.02;cp=.18;hp=.12;hy=.18;hr=.32,.72,-.06;hl=-.32,.72,-.06'],[1.38,E+'pel=0,.89,.02;cp=.14;hp=-.06;hy=-.16;hr=.32,.72,-.06;hl=-.32,.72,-.06'],[1.6,E+'pel=0,.93,-.03;cp=-.30;hp=-.50;hr=.44,.56,-.12;hl=-.44,.56,-.12']])}
 T('khurtb',[[0,G],[.07,G+'cp=.46;hp=-.35;pel=0,.83,.12;hr=.56,.10,.20;hl=-.56,.10,.20'],[.20,G+'cp=.36;hp=-.15;pel=0,.80,.08'],[.42,G]]);
 T('khurt',[[0,G],[.07,G+'cp=-.26;cy=-.30;cr=-.10;hp=-.18;pel=-.02,.85,-.12;hr=.58,.52,-.10;hl=-.58,.44,-.06'],[.20,G+'cp=.28;cy=.0;hp=.10;pel=0,.81,-.06;hr=.52,.20,.0;hl=-.52,.16,.02'],[.40,G]]);
 T('roar',[[0,G],[.12,F],[.28,V+N+'cp=-.36;hp=-.44;pel=0,.92,-.03;fl=-.20,.095,.16;fr=.21,.095,-.14;hr=.48,.62,-.12;hl=-.48,.62,-.12'],[.75,V+N+'cp=-.40;hp=-.48;pel=0,.93,-.03;fl=-.20,.095,.16;fr=.21,.095,-.14;hr=.47,.66,-.14;hl=-.47,.66,-.14'],[1.02,G]])}
/* three blows instead of five; each opens late and takes a whole row */
const COMBS=['swing','swung','crush'];
Object.assign(BLOW,{swing:{from:.02,win:[.29,.43],end:.64,wide:1},swung:{from:.04,win:[.29,.43],end:.64,wide:1},crush:{from:.02,win:[.45,.53],end:.80,slam:1,at:.505},ram:{from:0,win:[.10,.24],end:.42,thr:1}});
/* how wide the mouth is: shut and black, until he feeds or rages */
function mawOf(o){const t=o.at,a=o.act;if(o.st==='eat'){const u=o.el||0;return u<.12?.3:u<.485?1.6:u<.54?.35:u<.76?(Math.sin(u*74)>0?1.0:.3):u<.80?0:.6}if(a==='roar')return t>.13&&t<.85?1:.15;if(a==='spin')return t>.2&&t<.66?.95:.1;if(a==='crush')return t>.28&&t<.62?.8:.1;if(a==='exec'||a==='leap')return t>.3&&t<.8?.9:.2;if(a==='khurt'||a==='khurtb')return .5;return o.wrath>0?.55:0}
const COAL=[[.012,.012,.018],[.03,.03,.042],[.006,.006,.01]];
/* a pool of darkness on the floor */
const inky=(x,z,r,T)=>{INKY.push({x,z,R:r,r:0,t:0,T});if(INKY.length>9)INKY.shift();burst(18,x,.25,z,2.6,COAL,.15,.6,3)};
const SOUL=[.62,.70,.92];
const hindW=i=>P.hw?P.hw[i]:bpt(P.M,23+i,0,-.375,0);
/* while the hind pair holds a body overhead, the fore pair is free to fight; two bodies hang one from each hand */
function uphold(o,p){if(['eat','skewer','heave','exec'].includes(o.st))return;const s=Math.sin(o.clock*5)*.012,w=P.v2?.50:.32,y=P.v2?.56:.70;p.set([w,y+s,.04],35);p.set([-w,y-s,.04],38)}
/* where the prey hangs: across the two hands, and for the meal head down over the mouth */
function aloft(v){const one=()=>{const a=hindW(0);return P.v2&&P.st!=='eat'?a:null},mouth=()=>{const m=bpt(P.M,3,0,-.052,.085);return[m,nrm(sub(bpt(P.M,3,0,-.052,.185),m))]},at=k=>{const h=one();if(h)return[h[0],h[1]-(k?.62:.12)*v.sc,h[2]];const a=hindW(0),b=hindW(1),d=nrm(sub(b,a)),s=v.sc,A=add(mx3(a,b,.5),mul(d,(k-.5)*.42*s)),e=P.st==='eat'?P.ek||0:0;A[1]+=.10;if(e<=0)return A;const[w,n]=mouth(),u=nrm(add(mul(n,.55),[0,.8,0]));return mx3(A,add(w,mul(u,((k?.80:.46)-(P.bk||0)*.22)*s)),e)};
 return[[4,()=>at(0)],[0,()=>at(1)],[9,()=>{if(v.cut.neck||P.st!=='eat'||!(P.ek>.4))return null;const[w,n]=mouth();return add(w,mul(nrm(add(mul(n,.7),[0,.6,0])),.24*(1-(P.bk||0))*v.sc))}]]}
/* the second one, in the other hand */
function second(e0){if(!P.duo||P.v2)return;const e=foes().filter(q=>q!==e0&&!TY[q.ty].big&&dst(q,P)<4.2).sort((a,b)=>dst(a,P)-dst(b,P))[0];if(!e)return;const v=slay(e,'none',0,0,0);if(!v||!v.on)return;v.held=1;v.drip=.8;v.vt=e.ty;P.v2=v;v.pin=[[4,()=>{const h=hindW(1);return[h[0],h[1]-.12*v.sc,h[2]]}],[0,()=>{const h=hindW(1);return[h[0],h[1]-.62*v.sc,h[2]]}]];SFX.bones();SFX.agony(e)}
function drop2(how,a){const v=P.v2;if(!v)return;P.v2=null;v.held=0;v.pin=null;v.dead=1;v.age=0;if(how==='throw'){v.drip=2.4;v.thr=.8;v.dir=a+.30;v.hits=new Set;for(let i=0;i<RN;i++)if(v.on[i]){v.q.set([v.p[i*3],v.p[i*3+1],v.p[i*3+2]],i*3);ragPush(v,i,-Math.sin(a+.30)*17,1.4,Math.cos(a+.30)*17)}}else if(how==='torn')for(const n of['neck','waist','aL','aR'])cutRag(v,n);fallen(v)}
/* the meal: the soul runs down into the open mouth, then the jaws take the head, chew, and it bursts between them */
function devour(o,v,dt,F){const u=o.el;o.ek=ssf(u/.16);o.bk=u<.80?ssf((u-.455)/.045):0;const m=bpt(o.M,3,0,-.052,.10),X=-m[0],Y=m[1],Z=m[2];
 if(u<.46){v.shd=Math.min(.42,u);if(Math.random()<dt*90){const q=Math.random()<.7,a=rnd(TAU),r=rnd(.34,.08),y=v.y+rnd(.35,-.1);parts.push({x:v.x+Math.sin(a)*r,y,z:v.z+Math.cos(a)*r,vx:(X-v.x)*2.4,vz:(Z-v.z)*2.4,vy:(Y-y)*2.4,c:q?SOUL:COAL[Math.random()*3|0],s:q?rnd(.05,.025):rnd(.09,.05),l:.40,g:0})}
  if(Math.random()<dt*16)for(const i of[1,2,15,16,17,18,11,12,13,14])if(v.on[i])ragPush(v,i,rnd(5,-5),rnd(3,-2),rnd(5,-5));if(u-(o.sp0||0)>.2||u<(o.sp0||0)){o.sp0=u;SFS.sip()}return}
 if(o.bt===0){if(u<.495)return;o.bt=1;SFS.bite();SFX.gore();hitstop=.05;hsC=0;spray(80,X,Y,Z,F[0],F[1],2.6,3.1,2.2);chunks(5,X,Y,Z,F[0],F[1],2.6);soakH(.45,[3,2,1]);lensHit(1);shake=Math.max(shake,.6);punch=.5;for(let i=11;i<RN;i++)if(v.on[i])ragPush(v,i,rnd(7,-7),rnd(5,0),rnd(7,-7))}
 else if(o.bt===1&&u<.76){if(Math.random()<dt*46)spray(7,X,Y,Z,rnd(1,-1),rnd(1,-1),1.5,3.1,1.0);const c=(u-.50)/.085|0;if(c!==o.chw){o.chw=c;SFX.bones();shake=Math.max(shake,.32);soakH(.18,[3,2,1]);for(let i=11;i<19;i++)if(v.on[i])ragPush(v,i,rnd(4,-4),rnd(4,-1),rnd(4,-4))}}
 else if(o.bt===1){o.bt=2;cutRag(v,'neck');v.hid[3]=v.hid[22]=1;if(v.cl)v.cl=v.cl.filter(c=>!c.d.hair);v.shd=.25;SFX.sever();SFS.bite();SFX.gore();hitstop=.06;hsC=0;spray(190,X,Y,Z,F[0],F[1],5.5,3.1,2.6);spray(70,X,Y,Z,F[0],F[1],2,3.1,4);chunks(18,X,Y,Z,F[0],F[1],4.6);for(let i=0;i<16;i++)if(room())parts.push({x:X,y:Y,z:Z,vx:rnd(4,-4),vz:rnd(4,-4),vy:rnd(5,1),c:[.52,.48,.40],s:rnd(.06,.03),l:rnd(5,3),g:13,m:1});soakH(1,[3,2,1,0,4,5]);lensHit(4);splash(o.x,o.z,F[0],F[1],9,1.6);shake=Math.max(shake,.85);punch=.8;if(o.shred)shred()}
 else if(Math.random()<dt*70)spray(7,X+rnd(.1,-.1),Y+.45,Z+rnd(.1,-.1),rnd(1,-1),rnd(1,-1),.9,3.1,-1.2)}
/* ---------- smoke: soft, black, and it knows where it is going ---------- */
const pSmk=prog(VH+`in vec2 a0;uniform vec4 uA;uniform vec3 uR;out vec2 q;void main(){q=a0*2.-1.;vec3 p=uA.xyz+uR*q.x*uA.w+vec3(0,1,0)*q.y*uA.w;gl_Position=uVP*vec4(p,1);}`,`#version 300 es
precision mediump float;in vec2 q;uniform vec3 uK;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*4375.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(q);if(r>1.)discard;vec2 p=q*2.2+uK.y;p+=.6*vec2(n(p+uK.z),n(p*1.3-uK.z));float d=n(p*1.2)*.6+n(p*2.7+uK.z)*.4;float a=smoothstep(1.,.15,r+(.5-d)*.95)*uK.x;o=vec4(mix(vec3(.010,.009,.016),vec3(.055,.052,.085),d*d),a);}`);
const smk_=(x,y,z,s,T,vx=0,vy=0,vz=0)=>{if(SMK.length>40)SMK.shift();SMK.push({x,y,z,s,T,t:0,vx,vy,vz,k:rnd(40)})};
function smokeDraw(){const f=P.fade||0;if(!SMK.length&&f<.03)return;const u=use(pSmk);gl.bindVertexArray(vQ.v);gl.uniform3fv(u.uR,rt);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);const D=(x,y,z,s,a,k,v)=>{gl.uniform4f(u.uA,x,y,z,s);gl.uniform3f(u.uK,a,k,v);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
 for(const q of SMK){const v=q.t/q.T;D(q.x,q.y,q.z,q.s*(.55+.75*Math.sqrt(v)),.86*Math.min(1,v*8)*(1-v)*(1-v*.4),q.k,time*.9)}
 /* where he stood the smoke still has his height */
 if(f>.03&&!P.gone){const g=P.sc/KD.dr8.sc;for(let i=0;i<4;i++)D(P.x+Math.sin(time*7+i*2)*.10,(.45+i*.52)*g,P.z+Math.cos(time*6+i)*.10,(.80-.06*i)*g,.92*Math.min(1,f*1.3),i*7.3,time*2.2)}
 gl.depthMask(true);gl.disable(gl.BLEND)}
/* ---------- the shadows of the slain ----------
   each lies where its owner fell. They wait for his hands */
const pTen=prog(VH+`in vec2 a0;uniform vec4 uA;uniform float uZ;out vec2 q;void main(){q=(a0*2.-1.)*1.25;float s=sin(uA.z),c=cos(uA.z);vec2 p=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*uZ;gl_Position=uVP*vec4(uA.x+p.x,.035,uA.y+p.y,1);}`,`#version 300 es
precision mediump float;in vec2 q;uniform vec3 uK;out vec4 o;float g(vec2 p,vec2 a,vec2 b,float r){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.))-r;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*4375.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float m_(float a,float b){float k=.10,h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
void main(){float w=uK.y;vec2 p=q+.11*(vec2(n(q*3.+w),n(q*3.-w+7.))-.5);float d=length(p-vec2(.03,.80))-.135;d=m_(d,g(p,vec2(0.,.50),vec2(0.,.02),.20));d=m_(d,g(p,vec2(.15,.52),vec2(.60,.26+.12*sin(w)),.070));d=m_(d,g(p,vec2(-.15,.52),vec2(-.54,.80+.12*sin(w*1.3)),.070));d=m_(d,g(p,vec2(.09,.0),vec2(.26,-.90),.095));d=m_(d,g(p,vec2(-.09,.0),vec2(-.36,-.76),.095));
 float a=smoothstep(.07,-.05,d+.05*(n(q*9.+w*2.)-.5))*.93,e=smoothstep(.10,.0,abs(d-.02))*(.20+.60*uK.z);o=vec4(mix(vec3(.002,.002,.007),vec3(.36,.42,.80),e/(e+a+.001)*.85),max(a,e)*uK.x);}`);
function tenDraw(){if(!TEN.length)return;const u=use(pTen);gl.bindVertexArray(vQ.v);const rd=P.wh>=WHEEL?1:0;for(const q of TEN){const k=Math.min(1,q.t*2.5,(q.T-q.t)*1.2);if(k<=0)continue;gl.uniform4f(u.uA,q.x,q.z,q.a,0);gl.uniform1f(u.uZ,1.12+.03*Math.sin(q.t*2+q.a));gl.uniform3f(u.uK,k,q.t*1.4+q.a,rd*(.6+.4*Math.sin(time*5+q.a)));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}
function leaveShade(x,z){const m=P.tcap||7;if(rim(x,z)<.3)return;const n=TEN.find(q=>Math.hypot(q.x-x,q.z-z)<.75);if(n){n.t=Math.min(n.t,.5);return}TEN.push({x,z,a:rnd(TAU),t:0,T:18});while(TEN.length>m)TEN.shift()}
/* he lifts them. Each takes whoever stands near; his own shadow makes up for those that are missing */
function omut(){RSH.c=new Map;RSH.n=0;const L=TEN.slice().sort((a,b)=>dst(a,P)-dst(b,P));UP=[{x:P.x,z:P.z,t:-.16,r:2.9,left:Math.max(2,6-L.length),me:1,n:0}];L.forEach((q,i)=>UP.push({x:q.x,z:q.z,t:-.20-dst(q,P)*.022,r:2.3,left:P.twin?2:1,n:0}));TEN=[];SFS.omut()}
function drown(e,L){const big=TY[e.ty].big,d=dst(e,L)||1,ux=(L.x-e.x)/d,uz=(L.z-e.z)/d,x=e.x,z=e.z;RSH.c.set(e,(RSH.c.get(e)||0)+1);RSH.n++;if('gv'.includes(e.ty)&&!e.noSh&&!big)tearShield(e,ux,uz);
 const g=hitFoe(e,ux,uz,{src:'spin',how:'none',kb:0,hard:1,n:big?1.2:9}),dead=e.gone&&g&&g.on&&g.on[4],s=big?1.5:1.15;if(!dead&&!big)return;
 for(let i=0;i<3;i++){const a=i*2.1+rnd(.6);SPINE.push({x:x+Math.sin(a)*.34*s,z:z+Math.cos(a)*.34*s,a:a+Math.PI,l:.16,s:rnd(1.25,1.0)*s,t:-.02*i,T:dead?.80:.45,g:dead?1:0})}
 SFX.tear();spray(22,x,.5,z,ux,uz,2.4,3.1,2.4);shake=Math.max(shake,.35);if(dead){g.drip=2;g.age=0;g.sunk=1;const q={g,x,z,t:0};g.pin=[[4,()=>{const u=q.t/.75;return[-x,1.05+.12*Math.sin(u*9)*(1-u)-3.0*u*u*u,z]}],[0,()=>{const u=q.t/.75;return[-x,.72-3.0*u*u*u,z+.05]}]];DROWN.push(q)}}
function shadesTick(dt){if(DROWN.length){let end=0;for(const q of DROWN){q.t+=dt;if(q.t>.75){end=1;q.g.pin=null;q.g.gone_=1;spray(26,q.x,.08,q.z,0,1,2.2,3.1,3);splash(q.x,q.z,0,1,3,.8)}}if(end){DROWN=DROWN.filter(q=>q.t<=.75);rags=rags.filter(g=>!g.sunk||!g.gone_)}}
 for(const q of TEN){q.t+=dt;if(P.trip&&!q.u)for(const e of foes())if(!TY[e.ty].big&&e.st!=='stag'&&Math.hypot(e.x-q.x,e.z-q.z)<.75){q.u=1;stagger(e,1.1,0,0,0);SPINE.push({x:q.x,z:q.z,a:rnd(TAU),l:.12,s:.75,t:0,T:1.0});SFX.tear();break}}if(TEN.length)TEN=TEN.filter(q=>q.t<q.T);
 if(!UP.length)return;for(const q of UP){const t0=q.t;q.t+=dt;if(t0<0&&q.t>=0){inky(q.x,q.z,q.me?2.8:1.5,.9);shake=Math.max(shake,q.me?.6:.3);SFX.spear();smk_(q.x,.5,q.z,q.me?1.5:1.0,.8,0,.8,0);for(let i=0;i<(q.me?6:2)&&SPINE.length<44;i++){const a=rnd(TAU),r=rnd(q.me?2.2:.6,.2);SPINE.push({x:q.x+Math.sin(a)*r,z:q.z+Math.cos(a)*r,a:rnd(TAU),l:rnd(.35,-.35),s:rnd(1.15,.75),t:-rnd(.08),T:rnd(.9,.6)})}}
  if(q.t<0||q.left<=0||(q.n-=dt)>0)continue;q.n=.05;const e=foes().filter(v=>dst(v,q)<q.r+TY[v.ty].rad&&v.st!=='sky'&&(RSH.c.get(v)||0)<(TY[v.ty].big?3:1)&&!(TY[v.ty].big&&v.lkT>time)).sort((a,b)=>dst(a,q)-dst(b,q))[0];if(!e)continue;q.left--;if(TY[e.ty].big)e.lkT=time+.14;drown(e,q)}
 for(const w of shots)if(!w.own&&UP[0].t<.6&&Math.hypot(w.x-P.x,w.z-P.z)<3)w.l=0;UP=UP.filter(q=>q.t<.65);if(!UP.length&&P.fest&&RSH.n>=6&&P.hp<P.mx){P.hp++;P.glow=1;SFS.ready()}}
/* ---------- what iron does ---------- */
function shatter(e,ux,uz){P.hit.add(e);const T=TY[e.ty],W=P.wrath>0,x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z)||1;let dx=ux*.55+x/l*.45,dz=uz*.55+z/l*.45;const q=Math.hypot(dx,dz)||1;dx/=q;dz/=q;P.nh++;if(P.nd<3){P.nd++;P.drag=.060}
 if(W&&T.big&&e.st==='kneel'){topple(e,[dx,dz]);return}const cr=P.bw_==='crush',how=cr?'all':['none','none','none','arm','waist','neck'][Math.random()*6|0],g=hitFoe(e,dx,dz,{src:P.bw_==='ram'?'thrust':'turn',how,kb:cr?5:12,n:W?3:cr?2.6:2,hard:W});
 if(!g)return;SFS.crush();hitstop=Math.max(hitstop,.06);if(P.nh===1)hsC=0;shake=Math.max(shake,.55);cam.kx+=dx*.16;cam.kz+=dz*.16;P.im[0]-=P.nh===1?.9:.06;
 /* the body goes where the iron went, and takes others with it */
 if(e.gone&&g.on&&g.on[4]&&!cr&&!g.cut.waist){g.thr=.42;g.lite=P.live?2:1;g.dir=Math.atan2(dx,dz);g.hits=new Set([e]);for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,-dx*rnd(11,8),rnd(3.6,1.6),dz*rnd(11,8))}}
/* a crack runs from the blow */
function crack_(o){const s=Math.sin(o.ay),c=Math.cos(o.ay);let k=0;for(let i=2;i<10;i++){const x=o.x+s*(i*.95),z=o.z+c*(i*.95);if(rim(x,z)<.2)break;burst(9,x,.1,z,3.2,DST,.12,.7,6);inky(x,z,.55,.7)}for(const e of foes()){const x=e.x-o.x,z=e.z-o.z,f=x*s+z*c,w=Math.abs(x*c-z*s);if(f<1.5||f>8.8||w>.95+TY[e.ty].rad||o.hit.has(e)||TY[e.ty].big)continue;o.hit.add(e);if(k<2){k++;hitFoe(e,s,c,{src:'turn',how:'legs',kb:3})}else stagger(e,1.5,s,c,3)}}
/* ---------- the eclipse: the light goes out and he is as tall as his shadow ---------- */
function eclTick(o,dt){const W=o.wrath>0,k0=o.ecl||0;o.ecl=k0+((W?1:0)-k0)*(1-Math.exp(-dt*(W?5:4)));if(o.ecl<.004)o.ecl=0;o.sc=KD.dr8.sc*(1+.72*o.ecl);if(W&&o.st!=='exec'&&o.st!=='eat'){cam.zt=1.24;o.zw=1}else if(o.zw&&!W){o.zw=0;cam.zt=1}
 if(!W||o.ecl<.35)return;if(room()&&Math.random()<dt*8)smk_(o.x+rnd(1,-1),rnd(.9,.2),o.z+rnd(1,-1),rnd(.9,.6),.8,0,.5,0);
 /* under his feet */
 if((o.stT=(o.stT||0)-dt)<=0){o.stT=.11;const e=foes().find(q=>dst(q,o)<1.25+TY[q.ty].rad&&!(q.lkT>time));if(e){const d=dst(e,o)||1,x=(e.x-o.x)/d,z=(e.z-o.z)/d,b=TY[e.ty].big;if(b)e.lkT=time+.7;if(b&&e.st==='kneel')topple(e,[x,z]);else hitFoe(e,x,z,{src:'turn',how:'all',hard:1,n:b?2.4:9,kb:3});SFS.crush();shake=Math.max(shake,.5);quake(e.x,e.z,1.4,.4)}}
 /* the hind pair hunts by itself */
 const q=SNAT;if(q){q.t+=dt;if(q.e.gone){SNAT=null;return}if(q.t>.17&&!q.h){q.h=1;stagger(q.e,.6,(o.x-q.e.x)/3,(o.z-q.e.z)/3,3);SFX.pierce()}if(q.t>.34){SNAT=null;const d=dst(q.e,o)||1;hitFoe(q.e,(o.x-q.e.x)/d,(o.z-q.e.z)/d,{src:'boom',how:'all',hard:1,n:9,kb:5});SFX.tear();shake=Math.max(shake,.4)}}
 else if((o.snT=(o.snT||0)-dt)<=0){o.snT=.62;const e=foes().filter(v=>!TY[v.ty].big&&dst(v,o)>2.2&&dst(v,o)<8&&seen(v)).sort((a,b)=>dst(a,o)-dst(b,o))[0];if(e){SNAT={e,t:0};my().chain()}}}
/* the arm itself grows: the forearm with its own hand flies out, and black flesh is drawn out behind it from the elbow */
function longArms(o){const M=o.M;o.hw=null;o.rch=null;const c=o.chn;let T=null,got=0;if(o.st==='die')return;
 if(c&&(c.on||c.ph)){const e=c.ph===1&&c.got.find(v=>!v.gone);got=e?1:0;T=e?[-e.x,(e.hy||0)+1.2*(e.sc||1),e.z]:[-c.x,c.y,c.z]}
 else if(SNAT&&!SNAT.e.gone){const e=SNAT.e,k=ssf(SNAT.t/.17),h=mx3(hindW(0),hindW(1),.5);got=SNAT.t>.17?1:0;T=[mix(h[0],-e.x,k),mix(h[1],1.2,k),mix(h[2],e.z,k)]}
 if(!T)return;const w=[hindW(0),hindW(1)],R_=[];
 for(const i of[0,1]){const b=23+i,j=b*12,E=bpos(M,b),D=sub(T,E),L=len(D),l0=len(sub(w[i],E));if(L<l0*1.12)continue;const d=mul(D,1/L),u=nrm([d[2],0,-d[0]]),q=i?1:-1,W=add(T,add(mul(u,-q*(got?.17:.13)),mul(d,got?.02:0))),s=len([M[j+3],M[j+4],M[j+5]]);
  const y=mul(nrm(sub(W,E)),-1);let z=[M[j+6],M[j+7],M[j+8]];z=sub(z,mul(y,dt3(z,y)));z=len(z)>.1*s?nrm(z):u;const x=crs(y,z),A=[x,y,z],o2=add(W,mul(y,l0));for(let a=0;a<3;a++)for(let k=0;k<3;k++)M[j+a*3+k]=A[a][k]*s;for(let k=0;k<3;k++)M[j+9+k]=o2[k];R_.push([E,o2,s,i])}
 if(R_.length){o.hw=w;o.rch=R_}}
function armsDraw(tube){if(!P.rch||P.gone)return;for(const[a,b,s,i]of P.rch){const D=sub(b,a),L=len(D);if(L<.05)continue;const u=nrm([D[2],0,-D[0]]),w=Math.min(.16,L*.035);tube(t=>{const b_=Math.sin(Math.PI*t),y=Math.sin(t*8-time*16+i*2)*w*b_,v=Math.cos(t*6-time*13+i)*w*.6*b_+b_*Math.min(.16,L*.03);return[a[0]+D[0]*t+u[0]*y,a[1]+D[1]*t+v,a[2]+D[2]*t+u[2]*y]},Math.max(6,Math.min(30,L*5|0)),t=>s*(.0385+.004*Math.sin(t*L*5+i)),i*3+1)}}
/* every moment of his */
function shadeTick(o,dt){for(const q of INKY){q.t+=dt;q.r=q.R*Math.min(1,q.t*9,(q.T-q.t)*4)}if(INKY.length)INKY=INKY.filter(q=>q.t<q.T);for(const q of SPINE){q.t+=dt;if(q.g)q.dn=Math.max(0,q.t-.30)*2.2}if(SPINE.length)SPINE=SPINE.filter(q=>q.t<q.T);
 for(const q of SMK){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const f=Math.exp(-dt*3);q.vx*=f;q.vz*=f}if(SMK.length)SMK=SMK.filter(q=>q.t<q.T);
 shadesTick(dt);if(o.st==='die'){o.fade=0;o.dis=0;SNAT=null;return}eclTick(o,dt);if(o.wrath<=0)SNAT=null;o.momT=Math.max(0,(o.momT||0)-dt);o.lipT=Math.max(0,(o.lipT||0)-dt);
 /* he comes apart as he goes, and gathers again while he is already moving on */
 const fly=o.st==='dash'&&o.el<.17||o.zip&&o.chn&&o.chn.ph===1,k0=o.fade||0;o.fade=fly?Math.min(1,k0+dt/.085):Math.max(0,k0-dt/.26);const f=ssf(o.fade);o.dis=f>0?-Math.min(.999,f):0;
 if(fly){const a=o.st==='dash'?o.dy:o.yaw,s=Math.sin(a),c=Math.cos(a);for(let i=0;i<2;i++)smk_(o.x+rnd(.28,-.28)-s*.2,rnd(2.0,.25),o.z+rnd(.28,-.28)-c*.2,rnd(.85,.5),rnd(.75,.45),s*rnd(5,1)+rnd(.8,-.8),rnd(.7,-.1),c*rnd(5,1)+rnd(.8,-.8))}
 else if(o.fade>.25&&Math.random()<dt*40)smk_(o.x+rnd(.4,-.4),rnd(2,.3),o.z+rnd(.4,-.4),rnd(.6,.35),.5,o.mvx*.5,rnd(.6,0),o.mvz*.5);
 /* whoever he goes through is left in the dark for half a breath */
 if(o.st==='dash'&&o.dw&&o.el<.2&&o.dw.size<2)for(const e of foes())if(o.dw.size<2&&!o.dw.has(e)&&!TY[e.ty].big&&dst(e,o)<1.15+TY[e.ty].rad){o.dw.add(e);stagger(e,.45,Math.sin(o.dy),Math.cos(o.dy),1.5);e.shd=.75;WRAP.push({e,t:.5});smk_(e.x,1.2,e.z,.8,.6)}
 for(const w of WRAP){w.t-=dt;w.e.shd=w.t>0?Math.min(.75,w.t*2.5):0}if(WRAP.length)WRAP=WRAP.filter(w=>w.t>0);
 if(o.st==='eat'){cam.zt=.80;o.zm=1}else if(o.zm){o.zm=0;if(o.st!=='exec')cam.zt=1}
 /* the head of the mace ploughs the stones when he walks */
 if(!o.act&&o.sp>.6&&o.sp<3.4&&(o.gw||0)<.4){const h=bpt(o.M,18,0,.98,0);if(h[1]<.45&&Math.random()<dt*22){burst(2,-h[0],.06,h[2],1.4,Math.random()<.4?SPK:DST,.04,.3,3)}}
 const v=o.vic;if(v&&o.st!=='eat')for(const g of[v,o.v2])if(g){if(Math.random()<dt*9)for(const i of[1,2,9,15,16,17,18,12,14])if(g.on[i])ragPush(g,i,rnd(4,-4),rnd(3,-1),rnd(4,-4));if(room())spray(16*dt,g.x,g.y-.1,g.z,rnd(1,-1),rnd(1,-1),1,3,-.6)}}
/* ---------- gifts of his own ---------- */
const reachOut=(e,dl=0)=>{whips.push({x:P.x,z:P.z,e,t:-dl,s:rnd(9),blk:1});inky(e.x,e.z,.8,.5)};
const small_=(r,not)=>foes().filter(e=>e!==not&&!TY[e.ty].big&&dst(e,P)<r).sort((a,b)=>dst(a,P)-dst(b,P));
/* every second blow that kills sends a hand to someone the claws did not reach, best of all behind him */
function fifth(e){if(P.st!=='atk'||P.xH===P.hit)return;P.xH=P.hit;if((P.xN=(P.xN||0)+1)%2)return;const L=small_(6.5,e).filter(v=>dst(v,P)>2.2),b=L.find(v=>Math.abs(angd(P.yaw,toYaw(P,v)))>1.3)||L[0];if(b){reachOut(b,.04);SFS.chain()}}
/* those who saw the meal */
function dread(){for(const e of small_(7.5)){const d=dst(e,P)||1;stagger(e,2,(e.x-P.x)/d,(e.z-P.z)/d,4)}}
function shred(){const L=small_(6.5).slice(0,5);L.forEach((e,i)=>reachOut(e,i*.03))}
/* the strength of the eaten goes over to the eater */
function stolen(t){if('gvkdoc'.includes(t)){if(!P.arm){P.arm=1;burst(30,P.x,1.2,P.z,2.5,COAL,.10,.8,-1)}}else if('axjlp'.includes(t)){const L=small_(12).slice(0,4);if(L.length){SFX.slam();lances(L)}}else P.wh=Math.min(WHEEL,P.wh+4);SFS.ready()}
/* the one overhead takes the blow meant for the god */
function bodyShield(){if(!P.cvr||!P.vic||P.st==='eat')return 0;burstVic(1);P.inv=.7;SFX.gore();shake=Math.max(shake,.5);return 1}
PERKS.push(
 {k:'s',n:'Расколотый пол',d:'Удар в пол пускает вперёд трещину. Она убивает двоих и валит остальных',f:p=>p.crk=1,max:1,r:1,w:1},
 {k:'s',n:'Живой снаряд',d:'Отброшенное тело убивает до двух врагов на пути, а не просто сбивает',f:p=>p.live=1,max:1,r:1,w:1},
 {k:'s',n:'Обвал',d:'Удар в пол накрывает почти в полтора раза больше места',f:p=>p.bigc=1,max:1,w:1},
 {k:'s',n:'Разгон',d:'Убей одним взмахом троих, и следующие удары станут быстрее на треть',f:p=>p.mom=1,max:1,w:1},
 {k:'s',n:'Лишняя рука',d:'Каждый второй смертельный удар выпускает чёрную руку. Она достаёт ещё одного врага, чаще за спиной',f:p=>p.xh=1,max:1,r:1,w:1},
 {k:'s',n:'Неподъёмная',d:'Булава бьёт на треть дальше, но медленнее на шестую часть',f:p=>{p.rc*=1.33;p.as*=.84},max:1,r:2,w:1},
 {k:'t',n:'Жадные тени',d:'Каждая поднятая тень хватает двоих вместо одного',f:p=>p.twin=1,max:1,r:1,w:1},
 {k:'t',n:'Кладбище',d:'На полу держится до двенадцати теней вместо семи',f:p=>p.tcap=Math.max(p.tcap||7,12),max:1,w:1},
 {k:'t',n:'Цепкий пол',d:'Кто наступит на тень, на миг застрянет',f:p=>p.trip=1,max:1,w:1},
 {k:'t',n:'Ужас',d:'Когда бог сожрёт голову, все рядом цепенеют на две секунды',f:p=>p.dread=1,max:1,w:1},
 {k:'t',n:'Голова в клочья',d:'Голова в пасти разлетается и убивает до пяти врагов рядом',f:p=>p.shred=1,max:1,w:1},
 {k:'t',n:'Вторая жертва',d:'Верхние руки хватают сразу двоих и бросают обоих',f:p=>p.duo=1,max:1,r:1,w:1},
 {k:'t',n:'Полная тьма',d:'Теней вдвое больше, но одной жизнью меньше',f:p=>{p.tcap=14;p.mx--;p.hp=Math.min(p.hp,p.mx)},max:1,r:2,w:1,ok:p=>p.mx>3},
 {k:'l',n:'Чужая сила',d:'Голова щитника даёт броню на один удар, голова стрелка поднимает копья под врагами, любая другая заряжает тени',f:p=>p.stl=1,max:1,r:1,w:1},
 {k:'l',n:'Живой щит',d:'Враг над головой принимает один удар вместо бога',f:p=>p.cvr=1,max:1,r:1,w:1},
 {k:'l',n:'Кровь на губах',d:'После еды удары восемь секунд быстрее на пятую часть',f:p=>p.lips=1,max:1,w:1},
 {k:'l',n:'Пир теней',d:'Утащи шестерых за один подъём теней, и вернётся жизнь',f:p=>p.fest=1,max:1,w:1,nh:1});
/* what does not suit him stays with the first god */
for(const n of['Гейзер','Последний миг','Кровавый пот','Мясорубка','Волна клинка','Терновник','Голодный круг','Набат','Дурная кровь','Исполин','На грани','Корка из крови','Мясной снаряд','Сделка'])PERKS.find(p=>p.n===n).w=0;
/* the same gifts under other names */
const SHN={'Длинный клинок':['Длинная рукоять','Булава достаёт на пятую часть дальше','Булава достаёт на десятую часть дальше'],'Жернова':['Голод теней','Тени можно поднимать в полтора раза чаще','Тени можно поднимать на четверть чаще'],'Палач':['Дробильщик','Рыцари и боссы ломаются в полтора раза быстрее','Рыцари и боссы ломаются на четверть быстрее'],'Широкая пасть':['Широкая пасть','Бог ест вдвое быстрее'],'Вечный голод':['Вечный голод','Сожрать голову можно на 4 убийства раньше'],'Вторая порция':['Вторая порция','Съеденная голова возвращает две жизни вместо одной'],'Обжорство':['Обжорство','Съеденная голова лечит полностью, но врагов намного больше'],'Безумие':['Долгая ночь','Затмение длиннее в полтора раза, но отдыхает тоже дольше'],
 'Кровавая казнь':['Чёрная казнь','Казнь великана взрывает всех вокруг него'],'Второе сердце':['Вторая тень','Один раз смерть отступит, а толпу разорвёт'],'Восставшие':['Слуги тени','Съешь голову врага, и двое мёртвых встанут и будут биться за тебя'],'Сеть щупалец':['Цепкие руки','Верхние руки тянут к тебе ещё двоих рядом с жертвой'],'Кровный долг':['Долг тьмы','Затмение приходит в полтора раза чаще, но в каждой волне больше стрелков']};
