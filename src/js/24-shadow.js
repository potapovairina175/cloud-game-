/* ---------- the god of horror ----------
   two arms carry the scythe, two take what they want. Whoever he reaps leaves a shadow on the floor, and the shadow is his */
let SPINE=[],DROWN=[],WRAP=[],TEN=[],UP=[],SMK=[],LEG=[],HELD=[];const RSH={c:new Map,n:0};
/* arms out of the floor */
function spineDraw(D){for(const q of SPINE){const u=q.t<0?0:q.t<.10?q.t/.10:q.t>q.T-.25?cl((q.T-q.t)/.25,0,1):1;if(u>0)D(MESH.arm,q.x,-.10-(1-ssf(u))*q.s*1.25-(q.dn||0),q.z,q.a+.25*Math.sin(q.t*9+q.a),0,q.l+.10*Math.sin(q.t*7+q.a*3),q.s)}}
function armMesh(tube){const L=[];for(let i=0;i<=7;i++){const u=i/7;L.push([.05*Math.sin(u*4),u,.16*u*u-.07*Math.sin(u*3.1)])}tube(L,[.085,.078,.066,.072,.070,.056,.044,.050],7,34);const w=L[7];
 for(let k=0;k<5;k++){const a=(k-1.8)*.62,x=Math.sin(a),z=Math.cos(a),q=k===4?.7:1;tube([[w[0]+x*.03,w[1],w[2]+z*.02],[w[0]+x*.10*q,w[1]+.11*q,w[2]+z*.05],[w[0]+x*.13*q,w[1]+.20*q,w[2]+z*.13],[w[0]+x*.10*q,w[1]+.23*q,w[2]+z*.24]],[.021,.018,.014,.002],5,34)}}
{const wh=[.205,.210,.226],bk=[.021,.0195,.0225];KD.dr8={...KD.h,gs:.40,open:0,sc:1.24,hd:[0,.280,.018],hc:[0,.100,.012],cloth:[bk,bk,wh,wh,wh]};TY.dr8={sp:3,rad:.4,cost:1,h:2.4}}
const SHB='pel=0,.905,0;pp=0;cp=-.04;hp=.08;fl=-.13,.095,.08;fr=.13,.095,-.08;yl=-.15;yr=.35;bl=.2,.3,.9;';
/* at peace he stands as those stand who are in no hurry: the shaft upright, the blade over his head */
IDLE.dr8=pose(SHB+'py=.10;cy=-.06;hy=-.02;lw=0;gr=.44,1.02,.18;bd=.05,.99,.05;lh=-.335,.84,.20;hr=.54,-.06,-.10;hl=-.54,-.06,-.10');
/* on guard the blade is already drawn back */
const GRD='lw=1;pel=0,.845,-.02;py=.24;cy=.42;cp=.14;hp=-.04;fl=-.17,.095,.26;fr=.20,.095,-.24;yr=.75;gr=.34,1.06,.18;bd=.62,.34,-.70;lh=-.24,1.08,.42;hr=.62,.34,.02;hl=-.62,.38,.06;';
const SHG=pose(SHB+GRD),SW=new Float32Array(NF),SQ=new Float32Array(NF),SP_=new Float32Array(NF);
GAIT.dr8=(o,sp,fw)=>{const p=SP_,g=o.gw||0,T=o.clock,S=Math.sin,C=Math.cos;p.set(IDLE.dr8);lerpP(p,SHG,g);
 const b=S(T*1.5);p[1]+=.006*b;p[7]+=.014*b;p[0]+=.012*S(T*.6);p[9]+=.16*S(T*.43)*(1-g);p[8]+=.03*S(T*.6);p[10]+=.03*S(T*.8);p[22]+=.010*b;p[27]+=.010*S(T*.8+2);p[28]+=.016*S(T*1.0+2.4);
 const a=.035+.020*g;p[35]+=a*S(T*.83);p[36]+=a*1.3*S(T*1.21+.7);p[37]+=a*S(T*.97+1.9);p[38]+=a*S(T*.91+3.1);p[39]+=a*1.3*S(T*1.13+4.2);p[40]+=a*S(T*1.03+5.3);
 if(sp<.12)return p;const t=o.gph,w=TAU,c=C(w*t)*fw,s=S(w*t),c2=C(2*w*(t-.05)),lc=C(w*(t-.04))*fw,q=SQ;
 /* walking he leans on it like on a staff */
 q.set(IDLE.dr8);q[0]=-.020*s;q[1]=.885-.020*c2;q[2]=.03;q[3]=.15*c;q[4]=.07;q[5]=.040*s;q[6]=.02-.10*lc;q[7]=.05;q[8]=-.035*s;q[9]=-.02*c;q[10]=.02;q[19]=-.06;q[20]=.08;
 q.set([.44,1.02+.030*Math.max(0,s),.20+.07*lc],21);q.set([.05,.97,.16-.20*lc],24);q.set([-.33,.85,.12+.10*lc],27);q.set([.53,.02+.03*s,-.14+.10*lc],35);q.set([-.53,.02-.03*s,-.14-.10*lc],38);
 if(g>0){SW.set(SHG);SW[1]=.835-.022*c2;SW[3]=.20+.12*c;SW[6]=.26-.10*lc;SW[22]+=.018*c2;SW[37]+=.05*lc;SW[40]-=.05*lc;lerpP(q,SW,g)}
 lerpP(p,q,ss(.1,1.8,sp));
 /* running he throws it over the shoulder and leans into its weight */
 const rn=ss(3.2,5.0,sp)*(fw>.4?1:0);if(rn>0){const r=C(2*w*(t-.20)),h=C(w*(t-.06))*fw,k=S(w*(t-.06));q.set(IDLE.dr8);q[0]=-.028*s;q[1]=.805-.045*r;q[2]=.08;q[3]=.20*c;q[4]=.24;q[5]=.06*s;q[6]=.10-.17*lc;q[7]=.46+.05*r;q[8]=-.07*s;q[9]=-.08+.04*lc;q[10]=-.34;q[19]=-.05;q[20]=.05;
  q[30]=0;q.set([.27,1.10+.03*r,.26+.03*h],21);q.set([.30,.42-.05*r,-.86],24);q.set([-.40,.92+.03*r,-.02-.26*h],27);q.set([.55+.04*k,.20+.10*k,-.22-.16*h],35);q.set([-.55+.04*k,.20-.10*k,-.22+.16*h],38);lerpP(p,q,rn)}
 return p};
{const T=(n,K)=>TRS[n]=track('dr8',K,0),L='fl=-.18,.095,.42;fr=.21,.13,-.24;tR=.45;',R='fr=.18,.095,.42;fl=-.21,.13,-.24;tl=.45;yl=-.6;yr=.05;',G=GRD,N='cy=0;py=0;',V='lw=0;gr=.50,1.0,.12;bd=.10,.98,.02;lh=-.50,.96,.06;';
 /* every blow begins where the one before it ended: the blade never stops, it only changes its road */
 const E1='lw=1;cy=-1.10;py=-.50;cp=.24;cr=-.10;hy=.45;gr=-.36,1.02,.14;bd=-.80,.02,-.60;pel=-.05,.79,.13;hr=.52,.30,-.22;hl=-.40,.40,.34;',E2='lw=1;cy=1.10;py=.50;cp=.02;cr=.10;hy=-.40;gr=.40,1.36,.04;bd=.62,.52,-.59;pel=.05,.85,.11;hl=-.52,.30,-.22;hr=.40,.40,.34;',E3='lw=1;cy=-.90;py=-.40;cp=.20;cr=-.06;hy=.35;gr=-.34,1.06,.20;bd=-.84,.06,-.54;pel=-.04,.80,.10;hr=.58,.44,-.10;hl=-.46,.46,.26;',E4='lw=1;cy=.30;py=.10;cp=-.32;cr=.05;hp=-.10;gr=.14,1.80,.04;bd=.18,.62,-.76;pel=0,.98,.04;fl=-.17,.095,.24;fr=.20,.16,-.16;tR=.6;hr=.44,.60,-.20;hl=-.50,.50,-.16;';
 /* 1. the reaping: low, from right to left, at the height of the belt */
 const swing=t=>[[0,G],[t[0],G+'cy=1.00;py=.54;cp=.16;cr=.05;hy=-.45;gr=.40,1.00,-.06;bd=.60,-.02,-.80;pel=.06,.78,-.08;hr=.44,.60,-.20;hl=-.56,.20,.16'],[t[1],G+'cy=1.20;py=.64;cp=.18;cr=.07;hy=-.55;gr=.38,.98,-.13;bd=.46,-.08,-.88;pel=.07,.765,-.10;hr=.42,.62,-.24;hl=-.56,.18,.20'],[t[2],G+L+'cy=.45;py=.12;cp=.22;hy=-.1;gr=.36,1.00,.32;bd=.98,-.06,.15;pel=.01,.77,.06;hr=.58,.40,-.18;hl=-.58,.16,.10'],[t[3],G+L+'cy=-.22;py=-.12;cp=.30;gr=.08,1.00,.56;bd=.20,-.08,.97;pel=-.02,.765,.15;hr=.60,.30,-.24;hl=-.56,.24,.0'],[t[4],G+L+'cy=-.78;py=-.34;cp=.28;hy=.2;gr=-.22,1.00,.44;bd=-.92,-.02,.38;pel=-.04,.775,.16;hr=.56,.30,-.24;hl=-.48,.34,.20'],[t[5],G+L+E1],[t[6],G+L+E1],[t[7],G]];
 T('swing',swing([.08,.17,.235,.275,.32,.38,.50,.74]));T('behead',swing([.12,.30,.34,.375,.41,.46,.68,.96]));
 /* 2. back and up, across the throats */
 T('swung',[[0,G+L+E1],[.09,G+R+'cy=-1.28;py=-.64;cp=.20;hy=.5;gr=-.38,.96,.0;bd=-.62,-.28,-.74;pel=-.06,.76,-.03;hl=-.42,.60,-.22;hr=.56,.18,.18'],[.165,G+R+'cy=-1.30;py=-.66;cp=.18;hy=.5;gr=-.38,.96,-.02;bd=-.56,-.30,-.77;pel=-.06,.76,-.04;hl=-.42,.62,-.24;hr=.56,.18,.20'],[.23,G+R+'cy=-.38;py=-.12;cp=.20;gr=-.16,1.04,.50;bd=-.86,-.02,.50;pel=-.01,.79,.07;hl=-.58,.38,-.18;hr=.58,.16,.10'],[.27,G+R+'cy=.20;py=.14;cp=.16;gr=.12,1.16,.56;bd=.04,.14,.99;pel=.02,.81,.14;hl=-.60,.30,-.24;hr=.56,.24,.0'],[.315,G+R+'cy=.78;py=.36;cp=.08;hy=-.2;gr=.38,1.28,.32;bd=.92,.32,.20;pel=.04,.84,.14;hl=-.56,.30,-.24;hr=.48,.34,.20'],[.375,G+R+E2],[.50,G+R+E2],[.74,G]]);
 /* 3. the wheel: he turns once round himself and the blade draws a circle */
 T('whirl',[[0,G+R+E2],[.08,G+N+'lw=1;cy=.95;cp=.20;cr=.06;gr=.42,1.10,.06;bd=.86,.02,-.50;pel=.03,.76,.0;fl=-.21,.095,.18;fr=.22,.095,-.14;hr=.50,.56,-.14;hl=-.60,.30,-.06'],[.14,G+N+'lw=1;cy=.55;cp=.20;gr=.40,1.08,.26;bd=.95,-.04,.30;pel=0,.755,.0;fl=-.21,.095,.18;fr=.22,.095,-.14;hr=.56,.50,-.16;hl=-.62,.36,-.10'],[.38,G+N+'lw=1;cy=.45;cp=.20;gr=.38,1.08,.30;bd=.94,-.04,.34;pel=0,.755,.0;fl=-.21,.095,.18;fr=.22,.11,-.14;tR=.3;hr=.58,.50,-.16;hl=-.62,.36,-.10'],[.45,G+L+E3],[.56,G+L+E3],[.80,G]]);
 /* 4. the hook: from the floor up, and whoever hangs on it leaves the ground */
 T('hook_',[[0,G+L+E3],[.09,G+R+'cy=-.70;py=-.30;cp=.52;gr=-.20,.78,.16;bd=-.42,-.52,-.74;pel=-.03,.68,.02;hr=.54,.20,.10;hl=-.44,.50,-.20'],[.155,G+L+'cy=-.40;py=-.14;cp=.58;hp=-.2;gr=-.06,.74,.30;bd=-.22,-.90,-.36;pel=0,.665,.06;hr=.54,.20,.10;hl=-.46,.50,-.20'],[.215,G+L+'cy=-.05;py=0;cp=.30;hp=-.2;gr=.04,.98,.60;bd=.0,-.35,.94;pel=0,.78,.14;hr=.56,.30,-.16;hl=-.56,.30,-.16'],[.26,G+L+'cy=.12;py=.05;cp=.0;hp=-.15;gr=.08,1.44,.52;bd=.05,.55,.83;pel=0,.92,.11;hr=.54,.40,-.20;hl=-.54,.40,-.20'],[.31,G+E4],[.44,G+E4],[.70,G]]);
 /* 5. the harvest: the whole god goes up and comes down on the point of the blade, and tears it towards himself */
 const crush=t=>[[0,G+E4],[t[0],G+N+'lw=1;pel=0,.92,-.02;cp=-.20;hp=-.10;gr=.10,1.74,.0;bd=.10,.30,-.95;hr=.40,.66,-.16;hl=-.40,.66,-.16'],[t[1],G+N+'lw=1;cp=-.36;hp=-.14;pel=0,1.05,-.05;gr=.05,1.87,-.05;bd=.05,.10,-.99;fl=-.15,.28,.14;fr=.16,.26,-.06;tl=.6;tR=.7;hr=.34,.72,-.18;hl=-.34,.72,-.18'],[t[2],G+L+N+'lw=1;cp=.14;pel=0,.96,.08;gr=.02,1.66,.44;bd=0,.80,.60;hr=.36,.60,.20;hl=-.36,.60,.20'],[t[3],G+L+N+'lw=1;cp=.62;hp=-.20;pel=0,.74,.14;gr=0,1.06,.62;bd=0,.10,.99;hr=.46,.30,.30;hl=-.46,.30,.30'],[t[4],G+L+N+'lw=1;cp=.82;hp=-.36;pel=0,.63,.14;gr=0,.82,.60;bd=0,-.12,.99;hr=.56,.10,.20;hl=-.56,.10,.20'],[t[5],G+L+N+'lw=1;cp=.62;hp=-.30;pel=0,.66,-.02;gr=.06,.84,.24;bd=.05,-.10,.99;hr=.56,.16,.10;hl=-.56,.16,.10'],[t[6],G+L+N+'lw=1;cp=.50;hp=-.24;pel=0,.70,-.04;gr=.10,.88,.18;bd=.10,.0,.99;hr=.56,.20,.06;hl=-.56,.20,.06'],[t[7],G]];
 T('crush',crush([.08,.20,.27,.31,.35,.45,.56,.82]));T('exec',crush([.20,.42,.49,.53,.56,.66,.80,1.06]));T('leap',crush([.14,.50,.59,.63,.66,.76,.90,1.12]));
 /* the hour of horror: he falls on them from above */
 T('pounce',[[0,G],[.10,G+N+'lw=1;cp=-.34;gr=.10,1.70,.10;bd=.05,.60,-.80;hr=.50,.66,.0;hl=-.50,.66,.0'],[.24,G+N+'lw=1;cp=.30;gr=.02,1.10,.62;bd=0,.20,.98;hr=.50,.30,.50;hl=-.50,.30,.50'],[.50,G]]);
 /* out of the smoke: the blade comes first */
 T('ram',[[0,G+N+'lw=1;cy=1.0;py=.4;cp=.26;gr=.40,1.08,-.06;bd=.60,.10,-.79;pel=0,.79,-.02'],[.06,G+L+N+'lw=1;cy=1.1;py=.44;cp=.28;gr=.40,1.04,-.04;bd=.72,.02,-.69;pel=0,.78,.04'],[.12,G+L+N+'lw=1;cy=.30;cp=.32;hp=-.14;gr=.30,1.02,.42;bd=.86,-.04,.50;pel=0,.77,.13;hr=.60,.30,-.26;hl=-.60,.30,-.26'],[.17,G+L+N+'lw=1;cy=-.45;cp=.32;hp=-.14;gr=-.06,1.02,.56;bd=-.45,-.02,.89;pel=0,.77,.17;hr=.60,.30,-.26;hl=-.60,.30,-.26'],[.24,G+L+E1],[.34,G+L+E1],[.56,G]]);
 const F=N+'pel=0,.80,.03;cp=.44;hp=.10;fl=-.13,.095,.20;fr=.14,.095,-.18;lw=1;gr=.10,1.0,.36;bd=.40,.60,-.69;hr=.30,.06,.30;hl=-.30,.06,.30;';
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
/* five blows, each its own, and no rest between them */
const COMBS=['swing','swung','whirl','hook_','crush'];
Object.assign(BLOW,{swing:{from:.03,win:[.20,.35],end:.52,wide:1},swung:{from:.02,win:[.20,.35],end:.52,wide:1},whirl:{from:.02,win:[.13,.42],end:.56,all:1},hook_:{from:.02,win:[.18,.29],end:.48,up:1},crush:{from:.02,win:[.27,.38],end:.62,slam:1,at:.345},ram:{from:0,win:[.10,.24],end:.40,thr:1}});
/* how wide the mouth is: shut and black, until he feeds or rages */
function mawOf(o){const t=o.at,a=o.act;if(o.st==='eat'){const u=o.el||0;return u<.12?.3:u<.485?1.6:u<.54?.35:u<.76?(Math.sin(u*74)>0?1.0:.3):u<.80?0:.6}if(a==='roar')return t>.13&&t<.85?1:.15;if(a==='spin')return t>.2&&t<.66?.95:.1;if(a==='crush')return t>.12&&t<.46?.8:.1;if(a==='pounce')return 1;if(a==='exec'||a==='leap')return t>.3&&t<.8?.9:.2;if(a==='khurt'||a==='khurtb')return .5;return o.wrath>0?.55:0}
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
/* ---------- what the blade does ---------- */
const REAP={swing:['waist','waist','legs','all'],swung:['neck','neck','waist','arm'],whirl:['waist','neck','legs','all'],hook_:['all','waist','none'],crush:['all'],ram:['waist','neck','all']};
function shatter(e,ux,uz){P.hit.add(e);const T=TY[e.ty],W=P.wrath>0,x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z)||1,n=P.bw_;let dx=ux*.6+x/l*.4,dz=uz*.6+z/l*.4;const q=Math.hypot(dx,dz)||1;dx/=q;dz/=q;P.nh++;if(P.nd<2){P.nd++;P.drag=.035}
 if(W&&T.big&&e.st==='kneel'){topple(e,[dx,dz]);return}const L=REAP[n]||REAP.swing,how=L[Math.random()*L.length|0],up_=n==='hook_',g=hitFoe(e,dx,dz,{src:n==='ram'?'thrust':'turn',how,up:up_,kb:up_?5:8.5,n:W?3:n==='crush'?1.8:1.2,hard:W});
 if(!g)return;SFS.reap();hitstop=Math.max(hitstop,.045);if(P.nh===1)hsC=0;shake=Math.max(shake,.45);cam.kx+=dx*.12;cam.kz+=dz*.12;P.im[0]-=P.nh===1?.6:.04;cuts.push({x:e.x,y:up_?1.5:n==='swung'?1.55:1.05,z:e.z,a:ux,b:up_?1.3:n==='swung'?.35:.02,c:uz,l:T.big?1.1:.62,t:0});
 /* what is left of him flies with the blade and takes others with it */
 if(e.gone&&g.on&&g.on[4]&&n!=='crush'){spray(46,e.x,1.2,e.z,dx,dz,8,.45,1.2);g.thr=.34;g.lite=P.live?2:1;g.dir=Math.atan2(dx,dz);g.hits=new Set([e]);const v=up_?4:rnd(8.5,6),y=up_?rnd(8.5,6.5):rnd(3.4,1.6);for(let i=0;i<RN;i++)if(g.on[i])ragPush(g,i,-dx*v,y,dz*v)}}
/* a crack runs from the blow */
function crack_(o){const s=Math.sin(o.ay),c=Math.cos(o.ay);let k=0;for(let i=2;i<10;i++){const x=o.x+s*(i*.95),z=o.z+c*(i*.95);if(rim(x,z)<.2)break;burst(9,x,.1,z,3.2,DST,.12,.7,6);inky(x,z,.55,.7)}for(const e of foes()){const x=e.x-o.x,z=e.z-o.z,f=x*s+z*c,w=Math.abs(x*c-z*s);if(f<1.5||f>8.8||w>.95+TY[e.ty].rad||o.hit.has(e)||TY[e.ty].big)continue;o.hit.add(e);if(k<2){k++;hitFoe(e,s,c,{src:'turn',how:'legs',kb:3})}else stagger(e,1.5,s,c,3)}}
/* ---------- the hour of horror ----------
   Eight arms break out of his back and lift him off the ground; the body hangs under them face down. He runs over the heads, and the arms take whom they please */
const LA=[.42,1.05,1.75,2.55,-2.55,-1.75,-1.05,-.42],LR=[2.45,2.35,2.25,2.35,2.35,2.25,2.35,2.45];
function legsBorn(o){LEG=LA.map((a,i)=>{const b=o.yaw+a;return{i,a,r:LR[i],x:o.x+Math.sin(b)*.3,z:o.z+Math.cos(b)*.3,y:1.5,t:-.03*i,fx:0,fz:0,tx:0,tz:0,on:0,g:null,k:0}})}
const horrorPose=pose(SHB+'pel=0,.90,0;py=0;cy=0;cp=-.30;hp=-.95;rp=1.22;fl=-.13,.16,-.16;fr=.14,.10,-.06;tl=.9;tR=.9;lw=1;gr=.16,1.28,.42;bd=.05,.88,.47;hr=.34,.40,.46;hl=-.34,.40,.46');
function spiderPose(o,p){const k=ssf(o.ecl);for(let i=0;i<NF;i++)if(i!==3&&i!==6&&i!==9||1)p[i]=mix(p[i],horrorPose[i],k*(o.act==='pounce'&&i>=21&&i<=27?.35:1));const s=Math.sin(o.clock*6);p[8]+=.10*s*k;p[10]+=.08*Math.sin(o.clock*4.3)*k;p[13]+=.08*s*k;p[16]-=.08*s*k}
/* a victim on an arm: pierced, lifted, torn */
function impale(q,e){const v=slay(e,'none',0,0,0);if(!v||!v.on){q.g=null;return}v.held=1;v.drip=1.2;v.vt=e.ty;q.g=v;q.k=0;const at=()=>[-q.x,q.y,q.z];v.pin=[[4,()=>{const a=at();return[a[0],a[1]-.05,a[2]]}]];HELD.push(q);SFX.pierce();SFX.agony(e);spray(50,e.x,1.3,e.z,e.x-P.x,e.z-P.z,5,1.0,1.5);shake=Math.max(shake,.4);fallen(v)}
function letFall(q,torn,out){const v=q.g;q.g=null;if(!v)return;v.held=0;v.pin=null;v.dead=1;v.age=0;v.drip=2.4;if(torn){for(const n of['neck','waist','aL','aR','lL','lR'])if(Math.random()<.85)cutRag(v,n);SFX.sever();SFX.gore();spray(120,v.x,v.y,v.z,0,1,5,3.1,1.5);chunks(9,v.x,v.y,v.z,0,1,4);splash(v.x,v.z,0,1,7,1.6);for(let i=0;i<RN;i++)if(v.on[i])ragPush(v,i,rnd(5,-5),rnd(5,0),rnd(5,-5))}
 if(out){const a=toYaw(P,v);v.thr=.7;v.lite=1;v.dir=a;v.hits=new Set;for(let i=0;i<RN;i++)if(v.on[i])ragPush(v,i,-Math.sin(a)*15,2.4,Math.cos(a)*15)}}
function hourTick(o,dt){const W=o.wrath>0&&o.st!=='die',k0=o.ecl||0;if(W&&!LEG.length)legsBorn(o);o.ecl=cl(k0+(W?dt/.38:-dt/.34),0,1);const k=ssf(o.ecl),jump=o.st==='pounce'?o.pj||0:0;o.lift=k*(1.10+.05*Math.sin(o.clock*7))+jump;
 if(W&&o.st!=='exec'){cam.zt=1.22;o.zw=1}else if(o.zw&&!W){o.zw=0;cam.zt=1}
 if(!W&&HELD.length){for(const q of HELD)letFall(q,0,1);HELD=[];SFX.gore()}if(o.ecl<=0){if(LEG.length)LEG=[];return}
 const mv=Math.hypot(o.mvx,o.mvz),lead=.16,cx=o.x+o.mvx*lead,cz=o.z+o.mvz*lead,cap=P.grab5?5:3;let lifted=LEG.filter(q=>q.on&&!q.g).length;
 for(const q of LEG){if(q.t<0){q.t+=dt;q.x+=(o.x-q.x)*Math.min(1,dt*20);q.z+=(o.z-q.z)*Math.min(1,dt*20);continue}
  const b=o.yaw+q.a,hx=cx+Math.sin(b)*q.r*k,hz=cz+Math.cos(b)*q.r*k;
  if(q.g){/* he holds one: up, before the face, and apart */q.k+=dt;const u=q.k,f=o.yaw+q.a*.35,R=mix(q.r*.8,1.25,ssf(u/.42)),e=1-Math.exp(-dt*11);q.x+=(o.x+Math.sin(f)*R-q.x)*e;q.z+=(o.z+Math.cos(f)*R-q.z)*e;q.y+=(2.55+.2*Math.sin(u*9+q.i)-q.y)*e;if(u>.62){letFall(q,1);HELD=HELD.filter(h=>h!==q);q.on=0;q.y=1.8}continue}
  if(q.on){q.s+=dt/q.T;const u=Math.min(1,q.s);if(q.e&&!q.e.gone){q.tx=q.e.x;q.tz=q.e.z}q.x=mix(q.fx,q.tx,ssf(u));q.z=mix(q.fz,q.tz,ssf(u));q.y=(q.e?mix(q.fy||0,1.25,u):0)+Math.sin(Math.PI*u)*(q.e?.5:.62);
   if(u>=1){q.on=0;const e=q.e;q.e=null;if(e&&!e.gone){const dx=e.x-o.x,dz=e.z-o.z,l=Math.hypot(dx,dz)||1;if(TY[e.ty].big){if(e.st==='kneel')topple(e,[dx/l,dz/l]);else hitFoe(e,dx/l,dz/l,{src:'turn',how:'all',hard:1,n:2.2,kb:4});SFX.pierce();q.y=0}else impale(q,e)}
    else{q.y=0;burst(3,q.x,.06,q.z,1.6,DST,.07,.4,3);SFX.step(.7);const v=foes().find(f=>!TY[f.ty].big&&Math.hypot(f.x-q.x,f.z-q.z)<.50+TY[f.ty].rad);if(v){const dx=v.x-o.x,dz=v.z-o.z,l=Math.hypot(dx,dz)||1;hitFoe(v,dx/l,dz/l,{src:'turn',how:Math.random()<.5?'all':'waist',hard:1,n:9,kb:5});SFS.reap();shake=Math.max(shake,.35)}}}continue}
  const d=Math.hypot(hx-q.x,hz-q.z);if(k>.6&&W&&HELD.length<cap&&(o.grT||0)<=0){const e=foes().filter(f=>Math.hypot(f.x-hx,f.z-hz)<2.3&&dst(f,o)<4.6&&!LEG.some(h=>h.e===f)&&!(TY[f.ty].big&&f.lkT>time)).sort((a,b)=>Math.hypot(a.x-hx,a.z-hz)-Math.hypot(b.x-hx,b.z-hz))[0];if(e){if(TY[e.ty].big)e.lkT=time+.55;q.e=e;q.on=1;q.s=0;q.T=.15;q.fx=q.x;q.fz=q.z;q.fy=q.y;o.grT=P.grab5?.17:.25;SFS.chain();continue}}
  if(d>(q.i%2?.62:.85)&&lifted<4||d>1.7){lifted++;const m=Math.min(.75,mv*.10);q.on=1;q.s=0;q.T=mv>4?.115:.15;q.fx=q.x;q.fz=q.z;q.fy=0;q.tx=hx+o.mvx*.05*m;q.tz=hz+o.mvz*.05*m}}
 o.grT=(o.grT||0)-dt}
/* the leap: up, forward, and down on everyone beneath */
function pounce_(){P.buf=0;coached('fury');const e=prey();P.last=e;const a=e?toYaw(P,e):dirIn()??P.yaw,d=e?Math.min(5.2,Math.max(0,dst(e,P)-.4)):3;act(P,'pounce','pounce');P.py_=a;P.pd_=d;P.pcT=0;P.pj=0;P.land=0;SFS.swing(1);if(Math.random()<.5)SFS.effort()}
function pounceTick(o,dt){o.pcT+=dt;o.at=o.pcT;const T=.27,u=Math.min(1,o.pcT/T);o.yaw+=angd(o.yaw,o.py_)*Math.min(1,dt*18);if(u<1){const v=o.pd_/T*dt;o.x+=Math.sin(o.py_)*v;o.z+=Math.cos(o.py_)*v;o.pj=Math.sin(Math.PI*Math.min(1,u*1.12))*.85-(u>.8?(u-.8)*2.6:0);return}
 if(!o.land){o.land=1;o.pj=-.52;let n=0;const R=2.9*o.rc;for(const q of foes()){const d=dst(q,o);if(d<R+TY[q.ty].rad){n++;const x=(q.x-o.x)/(d||1),z=(q.z-o.z)/(d||1);if(TY[q.ty].big&&q.st==='kneel')topple(q,[x,z]);else hitFoe(q,x,z,{src:'turn',how:Math.random()<.6?'all':'waist',hard:1,n:3,kb:7})}}for(const w of shots)if(!w.own&&Math.hypot(w.x-o.x,w.z-o.z)<3.4)w.l=0;hew(null,3.3*o.rc,9,2);SFX.slam();SFS.reap();quake(o.x,o.z,2.8);inky(o.x,o.z,1.8,.6);shake=Math.max(shake,.6+Math.min(.4,n*.1));punch=.6;if(n)hitstop=.04;for(const q of LEG)if(!q.g){q.on=1;q.e=null;q.s=.4;q.T=.12;const b=o.yaw+q.a;q.fx=q.x;q.fz=q.z;q.fy=0;q.tx=o.x+Math.sin(b)*q.r*1.12;q.tz=o.z+Math.cos(b)*q.r*1.12}}
 o.pj*=Math.exp(-dt*7);if(o.pcT>T+.15){if(o.buf>0&&o.wrath>0)pounce_();else if(o.pcT>T+.24){o.pj=0;free(o)}}}
/* the arms are drawn from the shoulder blades over a high elbow down to the hand on the floor */
function spiderDraw(tube){const k=ssf(P.ecl||0);if(k<.02||P.gone||!LEG.length)return;const M=P.M,B=bpt(M,2,0,.06,-.10),rx=sub(bpt(M,2,.10,.06,-.10),B),ry=sub(bpt(M,2,0,.16,-.10),B),G=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
 for(const q of LEG){if(q.t<0)continue;const s=q.a>0?-1:1,n=Math.abs(q.a)<.8?0:Math.abs(q.a)<1.4?1:Math.abs(q.a)<2.2?2:3,H=add(add(B,mul(rx,s*(1.0+.25*(n%2)))),mul(ry,.9-1.0*n)),F=[-q.x,q.y+.05,q.z],dx=F[0]-H[0],dz=F[2]-H[2],L=Math.hypot(dx,dz)||.01,ox=dx/L,oz=dz/L,
  /* the elbow stands high and sharp; the forearm falls almost straight */
  top=Math.max(H[1]+.22,F[1]+.9)+(.50+.10*(n%2))*k+.05*Math.sin(time*5+q.i),out=Math.max(.45,L*.56),K=[H[0]+ox*out,top,H[2]+oz*out],bow=.10*s,up_=t=>{const u=Math.sin(Math.PI*t);return[mix(H[0],K[0],t)+oz*bow*u*.6,mix(H[1],K[1],t)+.10*u,mix(H[2],K[2],t)-ox*bow*u*.6]},lo=t=>{const u=Math.sin(Math.PI*t);return[mix(K[0],F[0],t)+ox*.13*u,mix(K[1],F[1],t)+.06*u,mix(K[2],F[2],t)+oz*.13*u]};
  tube(up_,11,t=>k*(.074+.050*G(t,.02,.16)+.036*G(t,.42,.20)+.020*G(t,1,.09)),q.i,3);
  tube(t=>t<.03?add(K,mul(sub(K,lo(.2)),.10)):lo(t),13,t=>k*(t<.03?.020:.050+.030*G(t,.06,.05)+.036*G(t,.24,.13)-.018*G(t,.9,.16)),q.i+2,3);
  /* the hand: palm, and four long fingers and a thumb that dig in */
  const g=q.g?1:0,w=[oz,0,-ox],pl=g?.10:.17,Q=[F[0]+ox*pl,F[1]+(g?-.02:.03),F[2]+oz*pl];tube(t=>[mix(F[0],Q[0],t*1.1),mix(F[1]+.03,Q[1],t),mix(F[2],Q[2],t*1.1)],5,t=>k*(.040+.030*Math.sin(Math.PI*Math.min(1,t*.8+.1))),q.i,3);
  for(let i=0;i<5;i++){const th=i===4,a=th?s*1.25:(i-1.5)*.36,ca=Math.cos(a),sa=Math.sin(a),fx=ox*ca+w[0]*sa,fz=oz*ca+w[2]*sa,l=(th?.24:.36-.03*Math.abs(i-1.3))*(g?.75:1),o0=th?0:(i-1.5)*.032,S0=[(th?F[0]+ox*.05:Q[0])+w[0]*o0,th?F[1]+.03:Q[1],(th?F[2]+oz*.05:Q[2])+w[2]*o0];tube(t=>[S0[0]+fx*l*t,S0[1]+(g?.05*Math.sin(t*3)-.20*t*t:.10*Math.sin(Math.PI*Math.min(1,t*1.12))-.06*t*t),S0[2]+fz*l*t],7,t=>k*(.024*(1-t*.55)+.007*G(t,.45,.08))*(t>.97?.12:t>.8?.62:1),i,3)}}}
/* the arm itself grows: the forearm with its own hand flies out, and black flesh is drawn out behind it from the elbow */
function longArms(o){const M=o.M;o.hw=null;o.rch=null;const c=o.chn;let T=null,got=0;if(o.st==='die')return;
 if(c&&(c.on||c.ph)){const e=c.ph===1&&c.got.find(v=>!v.gone);got=e?1:0;T=e?[-e.x,(e.hy||0)+1.2*(e.sc||1),e.z]:[-c.x,c.y,c.z]}
 if(!T)return;const w=[hindW(0),hindW(1)],R_=[];
 for(const i of[0,1]){const b=23+i,j=b*12,E=bpos(M,b),D=sub(T,E),L=len(D),l0=len(sub(w[i],E));if(L<l0*1.12)continue;const d=mul(D,1/L),u=nrm([d[2],0,-d[0]]),q=i?1:-1,W=add(T,add(mul(u,-q*(got?.17:.13)),mul(d,got?.02:0))),s=len([M[j+3],M[j+4],M[j+5]]);
  const y=mul(nrm(sub(W,E)),-1);let z=[M[j+6],M[j+7],M[j+8]];z=sub(z,mul(y,dt3(z,y)));z=len(z)>.1*s?nrm(z):u;const x=crs(y,z),A=[x,y,z],o2=add(W,mul(y,l0));for(let a=0;a<3;a++)for(let k=0;k<3;k++)M[j+a*3+k]=A[a][k]*s;for(let k=0;k<3;k++)M[j+9+k]=o2[k];R_.push([E,o2,s,i])}
 if(R_.length){o.hw=w;o.rch=R_}}
function armsDraw(tube){if(!P.rch||P.gone)return;for(const[a,b,s,i]of P.rch){const D=sub(b,a),L=len(D);if(L<.05)continue;const u=nrm([D[2],0,-D[0]]),w=Math.min(.16,L*.035);tube(t=>{const b_=Math.sin(Math.PI*t),y=Math.sin(t*8-time*16+i*2)*w*b_,v=Math.cos(t*6-time*13+i)*w*.6*b_+b_*Math.min(.16,L*.03);return[a[0]+D[0]*t+u[0]*y,a[1]+D[1]*t+v,a[2]+D[2]*t+u[2]*y]},Math.max(6,Math.min(30,L*5|0)),t=>s*(.0385+.004*Math.sin(t*L*5+i)),i*3+1)}}
/* every moment of his */
function shadeTick(o,dt){for(const q of INKY){q.t+=dt;q.r=q.R*Math.min(1,q.t*9,(q.T-q.t)*4)}if(INKY.length)INKY=INKY.filter(q=>q.t<q.T);for(const q of SPINE){q.t+=dt;if(q.g)q.dn=Math.max(0,q.t-.30)*2.2}if(SPINE.length)SPINE=SPINE.filter(q=>q.t<q.T);
 for(const q of SMK){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const f=Math.exp(-dt*3);q.vx*=f;q.vz*=f}if(SMK.length)SMK=SMK.filter(q=>q.t<q.T);
 shadesTick(dt);if(o.st==='die'){o.fade=0;o.dis=0;o.lift=0;o.ecl=0;for(const q of HELD)letFall(q,0,0);HELD=[];LEG=[];return}hourTick(o,dt);o.momT=Math.max(0,(o.momT||0)-dt);o.lipT=Math.max(0,(o.lipT||0)-dt);
 /* he comes apart as he goes, and gathers again while he is already moving on */
 const fly=o.st==='dash'&&o.el<.17||o.zip&&o.chn&&o.chn.ph===1,k0=o.fade||0;o.fade=fly?Math.min(1,k0+dt/.085):Math.max(0,k0-dt/.26);const f=ssf(o.fade);o.dis=f>0?-Math.min(.999,f):0;
 if(fly){const a=o.st==='dash'?o.dy:o.yaw,s=Math.sin(a),c=Math.cos(a);for(let i=0;i<2;i++)smk_(o.x+rnd(.28,-.28)-s*.2,rnd(2.0,.25),o.z+rnd(.28,-.28)-c*.2,rnd(.85,.5),rnd(.75,.45),s*rnd(5,1)+rnd(.8,-.8),rnd(.7,-.1),c*rnd(5,1)+rnd(.8,-.8))}
 else if(o.fade>.25&&Math.random()<dt*40)smk_(o.x+rnd(.4,-.4),rnd(2,.3),o.z+rnd(.4,-.4),rnd(.6,.35),.5,o.mvx*.5,rnd(.6,0),o.mvz*.5);
 /* whoever he goes through is left in the dark for half a breath */
 if(o.st==='dash'&&o.dw&&o.el<.2&&o.dw.size<2)for(const e of foes())if(o.dw.size<2&&!o.dw.has(e)&&!TY[e.ty].big&&dst(e,o)<1.15+TY[e.ty].rad){o.dw.add(e);stagger(e,.45,Math.sin(o.dy),Math.cos(o.dy),1.5);e.shd=.75;WRAP.push({e,t:.5});smk_(e.x,1.2,e.z,.8,.6)}
 for(const w of WRAP){w.t-=dt;w.e.shd=w.t>0?Math.min(.75,w.t*2.5):0}if(WRAP.length)WRAP=WRAP.filter(w=>w.t>0);
 if(o.st==='eat'){cam.zt=.80;o.zm=1}else if(o.zm){o.zm=0;if(o.st!=='exec')cam.zt=1}
 const v=o.vic;if(v&&o.st!=='eat')for(const g of[v,o.v2])if(g){if(Math.random()<dt*9)for(const i of[1,2,9,15,16,17,18,12,14])if(g.on[i])ragPush(g,i,rnd(4,-4),rnd(3,-1),rnd(4,-4));if(room())spray(16*dt,g.x,g.y-.1,g.z,rnd(1,-1),rnd(1,-1),1,3,-.6)}}
/* ---------- gifts of his own ---------- */
const reachOut=(e,dl=0)=>{whips.push({x:P.x,z:P.z,e,t:-dl,s:rnd(9),blk:1});inky(e.x,e.z,.8,.5)};
const small_=(r,not)=>foes().filter(e=>e!==not&&!TY[e.ty].big&&dst(e,P)<r).sort((a,b)=>dst(a,P)-dst(b,P));
/* every second blow that kills sends a hand to someone the claws did not reach, best of all behind him */
function fifth(e){if(P.st!=='atk'||P.xH===P.hit)return;P.xH=P.hit;if((P.xN=(P.xN||0)+1)%2)return;const L=small_(6.5,e).filter(v=>dst(v,P)>2.2),b=L.find(v=>Math.abs(angd(P.yaw,toYaw(P,v)))>1.3)||L[0];if(b){reachOut(b,.04);SFS.chain()}}
/* those who saw the meal */
function dread(){for(const e of small_(5.5)){const d=dst(e,P)||1;stagger(e,1.2,(e.x-P.x)/d,(e.z-P.z)/d,4)}}
function shred(){const L=small_(6.5).slice(0,5);L.forEach((e,i)=>reachOut(e,i*.03))}
/* the strength of the eaten goes over to the eater */
function stolen(t){if('gvkdoc'.includes(t)){if(!P.arm){P.arm=1;burst(30,P.x,1.2,P.z,2.5,COAL,.10,.8,-1)}}else if('axjlp'.includes(t)){const L=small_(12).slice(0,4);if(L.length){SFX.slam();lances(L)}}else P.wh=Math.min(WHEEL,P.wh+4);SFS.ready()}
/* the one overhead takes the blow meant for the god */
function bodyShield(){if(!P.cvr||!P.vic||P.st==='eat')return 0;burstVic(1);P.inv=.7;SFX.gore();shake=Math.max(shake,.5);return 1}
PERKS.push(
 {k:'s',n:'Расколотый пол',d:'Последний удар серии пускает вперёд трещину. Она убивает двоих и валит остальных',f:p=>p.crk=1,max:1,r:1,w:1},
 {k:'s',n:'Живой снаряд',d:'Отлетевшее тело убивает до двух врагов на пути, а не просто сбивает',f:p=>p.live=1,max:1,r:1,w:1},
 {k:'s',n:'Обвал',d:'Последний удар серии накрывает почти в полтора раза больше места',f:p=>p.bigc=1,max:1,w:1},
 {k:'s',n:'Разгон',d:'Убей одним взмахом троих, и следующие удары станут быстрее на треть',f:p=>p.mom=1,max:1,w:1},
 {k:'s',n:'Лишняя рука',d:'Каждый второй смертельный удар выпускает чёрную руку. Она достаёт ещё одного врага, чаще за спиной',f:p=>p.xh=1,max:1,r:1,w:1},
 {k:'s',n:'Великая коса',d:'Коса длиннее на треть, но бьёт медленнее на шестую часть',f:p=>{p.rc*=1.33;p.as*=.84},max:1,r:2,w:1},
 {k:'t',n:'Жадные тени',d:'Каждая поднятая тень хватает двоих вместо одного',f:p=>p.twin=1,max:1,r:1,w:1},
 {k:'t',n:'Кладбище',d:'На полу держится до двенадцати теней вместо семи',f:p=>p.tcap=Math.max(p.tcap||7,12),max:1,w:1},
 {k:'t',n:'Цепкий пол',d:'Кто наступит на тень, на миг застрянет',f:p=>p.trip=1,max:1,w:1},
 {k:'t',n:'Паучья жадность',d:'В Час ужаса бог держит до пяти врагов сразу и хватает быстрее',f:p=>p.grab5=1,max:1,w:1},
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
const SHN={'Длинный клинок':['Длинное древко','Коса достаёт на пятую часть дальше','Коса достаёт на десятую часть дальше'],'Жернова':['Голод теней','Тени можно поднимать в полтора раза чаще','Тени можно поднимать на четверть чаще'],'Широкая пасть':['Широкая пасть','Бог ест вдвое быстрее'],'Вечный голод':['Вечный голод','Сожрать голову можно на 4 убийства раньше'],'Вторая порция':['Вторая порция','Съеденная голова возвращает две жизни вместо одной'],'Обжорство':['Обжорство','Съеденная голова лечит полностью, но врагов намного больше'],'Безумие':['Долгий час','Час ужаса длиннее в полтора раза, но отдыхает тоже дольше'],
 'Кровавая казнь':['Чёрная казнь','Казнь великана взрывает всех вокруг него'],'Второе сердце':['Вторая тень','Один раз смерть отступит, а толпу разорвёт'],'Восставшие':['Слуги тени','Съешь голову врага, и двое мёртвых встанут и будут биться за тебя'],'Сеть щупалец':['Цепкие руки','Верхние руки тянут к тебе ещё двоих рядом с жертвой'],'Кровный долг':['Долг тьмы','Час ужаса приходит в полтора раза чаще, но в каждой волне больше стрелков']};
