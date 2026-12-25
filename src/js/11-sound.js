/* ---------- sound ----------
   Nothing is downloaded: flesh, iron, stone and throats are built from physics on the phone, once, at the first touch. */
const SR=24000,SND={},RAW=[],R_=Math.random,ri=(a,b)=>a+(b-a)*Math.random();
function workshop(){
const SR=24000,TAU=Math.PI*2;
const sbuf=t=>new Float32Array(Math.ceil(t*SR)),R_=Math.random,ri=(a,b)=>a+(b-a)*R_();
/* state-variable filter driven through noise or any source. ctl(t) gives [frequency, resonance, gain] */
function sift(b,t0,dur,ctl,src,mode=1){let lo=0,bd=0,f=0,q=1,g=0;const i0=t0*SR|0,n=Math.min(b.length-i0,dur*SR|0);for(let i=0;i<n;i++){if((i&15)===0){const c=ctl(i/SR);f=2*Math.sin(Math.PI*Math.min(.24,c[0]/SR));q=Math.min(1/c[1],1.85-f);g=c[2]}const x=src?src(i/SR,i):R_()*2-1;lo+=f*bd;const hi=x-lo-q*bd;bd+=f*hi;b[i0+i]+=(mode===1?bd*q:mode===0?lo:hi)*g}return b}
/* struck body: many inharmonic partials that die at their own speed */
function strike_(b,t0,modes,g=1,bend=0){const i0=t0*SR|0;for(const[f,a,d]of modes){const n=Math.min(b.length-i0,d*7*SR|0),w=TAU*f/SR,k=Math.exp(-1/(d*SR));let e=a*g,p=R_()*TAU;for(let i=0;i<n;i++){b[i0+i]+=Math.sin(p)*e*Math.min(1,i/14);p+=w*(1+bend*e);e*=k}}return b}
const iron=(f,n,d,spread=1)=>Array.from({length:n},(_,i)=>{const r=[1,1.47,2.09,2.56,3.14,3.93,4.72,5.43,6.36,7.21][i]*(1+ri(-.03,.03)*spread);return[f*r,ri(.5,1)/(1+i*.38),d*ri(.6,1.2)/(1+i*.42)]});
function thump(b,t0,f0,f1,d,g){const i0=t0*SR|0,n=Math.min(b.length-i0,d*6*SR|0);let p=0;for(let i=0;i<n;i++){const t=i/SR;p+=TAU*(f1+(f0-f1)*Math.exp(-t*34))/SR;b[i0+i]+=Math.sin(p)*Math.exp(-t/d)*g*Math.min(1,i/20)}return b}
/* wet matter: bubbles, slaps and strings of slime */
function wet(b,t0,dur,n,g,lo=260,hi=1500){for(let k=0;k<n;k++){const u=Math.pow(R_(),1.6),s=t0+u*dur,f=lo*Math.pow(hi/lo,R_()),d=ri(.006,.034),i0=s*SR|0,m=Math.min(b.length-i0,d*SR|0),a=g*ri(.25,1)*(1-u*.7);let p=0;for(let i=0;i<m;i++){const x=i/m;p+=TAU*f*(1+x*x*ri(.6,.62)*2.2)/SR;b[i0+i]+=Math.sin(p)*Math.sin(Math.PI*x)*a}}let lf=0,tg=0;return sift(b,t0,dur*1.1,t=>{if(R_()<.22)tg=R_();lf+=(tg-lf)*.35;return[ri(500,900)*(1.4-t/dur*.7),1.6,g*1.5*lf*Math.max(0,1-t/dur/1.1)]})}
function crack(b,t0,n,span,g){for(let k=0;k<n;k++){const s=t0+Math.pow(R_(),1.5)*span,f=ri(620,1500);strike_(b,s,[[f,1,.007],[f*1.83,.8,.005],[f*2.9,.6,.004],[ri(180,300),.8,.012]],g*ri(.35,1));sift(b,s,.012,()=>[2600,.8,g*.7])}return b}
function rubble(b,t0,dur,n,g){for(let k=0;k<n;k++){const u=Math.pow(R_(),2),f=ri(500,2600);strike_(b,t0+u*dur,[[f,1,ri(.005,.016)],[f*1.6,.6,.006]],g*(1-u*.8)*ri(.2,1))}return b}
/* a throat: rough pulses pushed through a moving mouth */
const MOUTH={a:[700,1150,2500],o:[430,800,2350],u:[320,680,2200],e:[520,1750,2450],i:[300,2100,2900],r:[480,1000,1500]};
function throat(b,t0,dur,o){const i0=t0*SR|0,n=Math.min(b.length-i0,dur*SR|0),L=[0,0,0],B=[0,0,0],F=[0,0,0],sz=o.size||1,air=o.lp||.62;let q1=0,q2=0,ph=0,jit=0,sub=1,g=0,f0=100,br=0,lp=0;for(let i=0;i<n;i++){const t=i/SR,u=t/dur;if((i&15)===0){f0=o.f(u,t)*(1+jit);g=o.g(u,t);const m=o.m(u);for(let k=0;k<3;k++)F[k]=2*Math.sin(Math.PI*Math.min(.24,m[k]*sz/SR));br=typeof o.br==='function'?o.br(u):o.br||.1}ph+=f0/SR;if(ph>=1){ph-=1;jit=(R_()-.5)*(o.jit||.03)*2;sub=1-(o.sub||0)*(sub>.99?1:0)-R_()*(o.rough||0)}const x=(ph<.6?Math.sin(Math.PI*ph/.6)**2*(1-ph):-.35*(ph-.6))*2.4*sub+(R_()*2-1)*br*(.35+.65*(ph<.6?1:.3));lp+=(x-lp)*.62;let y=0;for(let k=0;k<3;k++){L[k]+=F[k]*B[k];const h=lp-L[k]-(k?.09:.12)*B[k];B[k]+=F[k]*h;y+=B[k]*[1,.75,.38][k]*.34}y=Math.tanh(y*(o.dr||1.2));q1+=(y-q1)*air;q2+=(q1-q2)*air;b[i0+i]+=q2*g}return b}
const lerpM=(...ms)=>u=>{const x=u*(ms.length-1),i=Math.min(ms.length-2,x|0),k=x-i,a=MOUTH[ms[i]],c=MOUTH[ms[i+1]];return a.map((v,j)=>v+(c[j]-v)*k)};
const hill=(a,r,p=1)=>u=>Math.min(1,u/a)*Math.pow(Math.max(0,1-Math.max(0,u-r)/(1-r)),p);
/* ex: overtones of the deepest sounds, because a phone cannot move the deep itself */
function done(b,k=1,peak=.92,ex=0){let m=0,dc=0,h1=0,h2=0;for(let i=0;i<b.length;i++){dc+=(b[i]-dc)*.004;const x=b[i]-dc;b[i]=Math.tanh(x*k);if(ex){const y=Math.tanh(x*7)+.6*Math.abs(Math.tanh(x*3));h1+=(y-h1)*.062;const z=y-h1;h2+=(z-h2)*.24;b[i]=b[i]*.8+h2*ex}m=Math.max(m,Math.abs(b[i]))}m=m>0?peak/m:0;const e=Math.min(b.length,SR*.03|0);for(let i=0;i<b.length;i++)b[i]*=m*(i>b.length-e?(b.length-i)/e:1);return b}
const back=b=>b.reverse(),echo_=(b,d,g)=>{const n=d*SR|0;for(let i=n;i<b.length;i++)b[i]+=b[i-n]*g;return b};
/* a plucked string kept in a loop of its own echo, three at once, then far too much gain */
function riff(b,dur,fs,bright,keep){for(const f0 of fs){const f=f0*ri(.9975,1.0025),N=SR/f|0,L=new Float32Array(N);let l=0;for(let i=0;i<N;i++){l+=((R_()*2-1)-l)*(bright/10);L[i]=l}let p=0,z=0;const n=Math.min(b.length,dur*SR|0),d=keep<.9?.965:keep;for(let i=0;i<n;i++){const q=(p+1)%N,y=(L[p]+L[q])*.5*d;b[i]+=L[p]*(keep<.9?Math.exp(-i/SR*13):1);L[p]=y;p=q}}return b}
function amp(b,cab,peak){let h=0,a=0,c=0,e=0,m=0;const k=1-Math.exp(-2*Math.PI*cab/SR),kh=1-Math.exp(-2*Math.PI*85/SR);for(let i=0;i<b.length;i++){h+=(b[i]-h)*kh;let x=Math.tanh((b[i]-h)*9);x=Math.tanh(x*2.4+.18);a+=(x-a)*k;c+=(a-c)*k;b[i]=c;}for(let i=0;i<b.length;i++){e+=(b[i]-e)*kh;b[i]-=e;m=Math.max(m,Math.abs(b[i]))}const f=Math.min(b.length,SR*.02|0);for(let i=0;i<b.length;i++)b[i]*=peak/m*(i>b.length-f?(b.length-i)/f:1);return b}
function saw(b,t0,dur,f,g,env){let p=R_();const i0=t0*SR|0,n=Math.min(b.length-i0,dur*SR|0);for(let i=0;i<n;i++){p+=f/SR;p-=p|0;b[i0+i]+=(2*p-1)*g*env(i/n)}return b}
/* what is built: name: [variants, maker] */
const MAKE={
 swing:[4,()=>{const b=sbuf(.42),c=ri(.12,.17);sift(b,0,.40,t=>{const e=Math.exp(-(((t-c)/.062)**2));return[260+1050*e,1.7,1.7*e]});sift(b,0,.40,t=>{const e=Math.exp(-(((t-c-.02)/.10)**2));return[170,1,1.8*e]});strike_(b,c,iron(ri(830,960),6,.05),.05);return done(b,1.2)}],
 heavy:[3,()=>{const b=sbuf(.72),c=.24;sift(b,0,.7,t=>{const e=Math.exp(-(((t-c)/.105)**2));return[130+620*e,1.9,2.1*e]});sift(b,0,.7,t=>{const e=Math.exp(-(((t-c)/.17)**2));return[95,1.2,2.6*e]});return done(b,1.4)}],
 hit:[5,()=>{const b=sbuf(.5);sift(b,0,.02,t=>[3400,.7,2.0*Math.exp(-t*190)]);thump(b,0,290,62,.060,1.5);thump(b,.004,520,150,.030,.9);sift(b,.002,.16,t=>[900*Math.exp(-t*9)+160,1,2.3*Math.exp(-t*26)]);crack(b,.010,6,.045,.62);strike_(b,.002,iron(ri(300,390),5,.035),.22);wet(b,.03,.12,4,.10);return done(b,2.4,.95,.25)}],
 gore:[5,()=>{const b=sbuf(.95);sift(b,0,.03,t=>[2800,.7,2.0*Math.exp(-t*130)]);thump(b,0,230,44,.12,1.6);thump(b,.006,430,120,.045,1.0);crack(b,.008,16,.12,.95);sift(b,.01,.30,t=>[700*Math.exp(-t*7)+120,1.1,2.2*Math.exp(-t*13)]);sift(b,.05,.22,t=>[1500-3200*t,1.7,.7*Math.exp(-t*12)]);wet(b,.09,.35,9,.14,210,900);return done(b,2.6,.95,.25)}],
 bones:[4,()=>{const b=sbuf(.42);crack(b,0,18,.16,1.1);thump(b,.004,240,88,.045,1.0);sift(b,0,.10,t=>[1300,1.1,1.3*Math.exp(-t*40)]);return done(b,2.0)}],
 sever:[4,()=>{const b=sbuf(1.0);sift(b,0,.05,t=>[1800+26000*t,2.2,1.5*Math.exp(-t*40)]);strike_(b,0,iron(ri(420,520),8,.10),.40);thump(b,.030,260,40,.15,1.9);thump(b,.034,600,140,.035,1.1);crack(b,.032,20,.07,1.2);sift(b,.032,.35,t=>[620*Math.exp(-t*6)+100,1,2.6*Math.exp(-t*11)]);wet(b,.16,.30,7,.12,220,800);return done(b,2.8,.96,.25)}],
 clang:[4,()=>{const f=ri(178,226),b=sbuf(1.25);sift(b,0,.02,t=>[3600,.7,1.6*Math.exp(-t*190)]);strike_(b,0,iron(f,10,.34),.62);strike_(b,.004,iron(f*1.066,8,.27),.42);thump(b,0,190,85,.05,.8);return done(b,1.7,.92,0.2)}],
 parry:[3,()=>{const f=ri(131,152),b=sbuf(2.1);sift(b,0,.03,t=>[4200,.6,1.9*Math.exp(-t*140)]);strike_(b,0,iron(f,10,.72),.72);strike_(b,.003,iron(f*1.059,10,.66),.62);strike_(b,.012,iron(f*2.83,8,.36),.36);thump(b,0,150,55,.12,1.1);return done(b,1.9,.92,0.25)}],
 dull:[2,()=>{const b=sbuf(.42);thump(b,0,130,58,.07,1);sift(b,0,.2,t=>[340,1.1,1.6*Math.exp(-t*24)]);strike_(b,0,iron(118,5,.06),.4);return done(b,1.8,.92,0.8)}],
 tick:[3,()=>{const b=sbuf(.24);strike_(b,0,[[1890,1,.030],[2760,.8,.022],[3910,.55,.016],[1240,.5,.012]],.8);sift(b,0,.10,t=>[3100+7000*t,2.4,.8*Math.exp(-t*34)]);return done(b,1.1)}],
 shing:[3,()=>{const b=sbuf(.75),f=ri(1180,1320);sift(b,0,.34,t=>[1700+8200*t,4.5,1.1*Math.sin(Math.min(1,t/.34)*Math.PI)]);strike_(b,.15,[[f,1,.13],[f*1.51,.8,.11],[f*2.24,.6,.08],[f*1.06,.7,.12]],.42);return done(b,1.2)}],
 omen:[3,()=>{const b=sbuf(.95);for(const f of[233,247,349])strike_(b,.01,[[f,.8,.30],[f*2,.5,.2],[f*3,.3,.12]],.5);thump(b,0,140,58,.10,1);return done(b,1.9)}],
 slam:[3,()=>{const b=sbuf(1.35);thump(b,0,150,38,.17,1.5);thump(b,.006,310,95,.06,.9);sift(b,0,.6,t=>[260*Math.exp(-t*3)+80,1,2.4*Math.exp(-t*8)]);sift(b,0,.05,t=>[1600,.7,1.4*Math.exp(-t*70)]);rubble(b,.05,1.15,46,.34);return done(b,2.2,.92,0.7)}],
 hurt:[4,()=>{const b=sbuf(.75);thump(b,0,170,60,.06,.9);sift(b,0,.10,t=>[1100,.9,1.1*Math.exp(-t*38)]);const f=ri(66,80);return done(b,1.9)}],
 scream:[7,()=>{const b=sbuf(1.35),hi=R_()<.5,f=hi?ri(330,430):ri(190,255),d=ri(.65,1.2),w=ri(5,8);throat(b,0,d,{f:(u,t)=>f*((u<.22?.72+.70*Math.sin(u/.22*1.571):1.42-.72*((u-.22)/.78)**1.4)+.045*Math.sin(t*TAU*w)*Math.min(1,u*3)),g:hill(.05,.42,1.4),m:lerpM(R_()<.5?'a':'e','a','o'),sub:.25,rough:.45,jit:.05,br:u=>.25+.5*u,dr:2.8,size:hi?1.12:1});return done(b,1.7)}],
 rise:[4,()=>{const T=1.25,b=sbuf(T);sift(b,0,T,t=>[240+900*(t/T)**2,3.2,1.5*(t/T)**2]);return done(b,1.4)}],
 orb:[3,()=>{const T=1.15,b=sbuf(T),f=ri(300,350);for(const k of[1,1.055,1.498,2.12]){let p=0;for(let i=0;i<b.length;i++){const t=i/SR;p+=TAU*f*k*(1+.02*Math.sin(t*(29+k*5))+.10*t)/SR;b[i]+=Math.sin(p)*.35/k*Math.sin(Math.PI*Math.min(1,t/T))**.7}}sift(b,0,T,t=>[1100+900*t,5,.9*Math.sin(Math.PI*t/T)]);return done(b,1.3)}],
 pop:[3,()=>{const b=sbuf(.8);thump(b,0,260,60,.09,1);strike_(b,0,iron(ri(560,680),9,.10),.5);rubble(b,.01,.5,26,.4);sift(b,0,.3,t=>[1500-3000*t,1.4,1.3*Math.exp(-t*14)]);return done(b,1.5,.92,0.25)}],
 bow:[3,()=>{const b=sbuf(.55);for(let k=0;k<9;k++)strike_(b,k*.013+ri(0,.004),[[ri(500,900),1,.006]],.16);thump(b,.13,210,120,.035,1);strike_(b,.13,[[172,1,.06],[347,.7,.04],[523,.4,.03]],.6);sift(b,.13,.38,t=>[1900-2600*t,2.2,1.1*Math.exp(-t*8)]);return done(b,1.3)}],
 pierce:[4,()=>{const b=sbuf(.55);sift(b,0,.06,t=>[1700+18000*t,3,1.6*Math.exp(-t*34)]);strike_(b,0,iron(ri(520,640),6,.07),.3);thump(b,.028,230,56,.08,1.4);crack(b,.03,8,.05,.8);wet(b,.07,.18,6,.14,220,800);return done(b,2.3)}],
 tear:[4,()=>{const b=sbuf(.45);let g=0;sift(b,0,.30,t=>{if(R_()<.35)g=R_()<.55?ri(.4,1):.05;return[800+2600*t,1.4,2.0*g*Math.exp(-t*7)]});crack(b,.02,10,.14,.8);thump(b,0,180,70,.05,.7);return done(b,2)}],
 sizzle:[2,()=>{const T=2.1,b=sbuf(T);sift(b,0,T,t=>[3600,.7,.9*Math.exp(-t*1.5)*(.5+.5*R_())]);sift(b,0,.7,t=>[230,1,2*Math.exp(-t*4)]);return done(b,1.5)}],
 chain:[4,()=>{const b=sbuf(.85);let t=0;for(let k=0;k<17&&t<.6;k++){const f=ri(620,1150);strike_(b,t,[[f,1,.032],[f*1.52,.9,.026],[f*2.41,.6,.018],[f*3.3,.4,.012]],ri(.2,.6));t+=ri(.012,.052)}sift(b,0,.5,t=>[500+1300*t,1.8,.8*Math.exp(-t*4)]);return done(b,1.4)}],
 heart:[1,()=>{const b=sbuf(.62);thump(b,0,105,46,.07,1.2);sift(b,0,.1,t=>[190,1.4,1.5*Math.exp(-t*30)]);thump(b,.21,88,42,.06,.85);sift(b,.21,.1,t=>[160,1.4,1*Math.exp(-t*30)]);return done(b,2.6,.92,1)}],
 sip:[5,()=>{const T=.30,b=sbuf(T);wet(b,.02,.22,9,.5,240,800);sift(b,0,T,t=>[300+1900*(t/T)**2,3.4,1.0*(t/T)*(1-t/T)*3]);return done(b,1.2)}],
 dash:[3,()=>{const T=.62,b=sbuf(T);sift(b,0,T,t=>{const e=Math.exp(-(((t-.12)/.10)**2));return[180+700*e,1.4,2.1*e]});for(let k=0;k<4;k++)sift(b,.05+k*.07,.06,t=>[420,1.2,.9*Math.exp(-t*60)]);return done(b,1.5)}],
 step:[5,()=>{const b=sbuf(.32);thump(b,0,125,56,.034,1);sift(b,0,.12,t=>[520,1,1.1*Math.exp(-t*42)]);rubble(b,.01,.18,6,.13);strike_(b,.03,iron(ri(700,900),4,.02),.06);return done(b,1.6,.92,0.6)}],
 thud:[4,()=>{const b=sbuf(.6);thump(b,0,120,46,.075,1.2);sift(b,0,.2,t=>[330,1,1.7*Math.exp(-t*26)]);wet(b,.02,.25,10,.32,200,700);strike_(b,.03,iron(ri(300,420),5,.045),.22);return done(b,1.8,.92,0.7)}],
 tink:[4,()=>{const b=sbuf(.5),f=ri(880,1500);for(let k=0,t=0;k<4;k++){strike_(b,t,iron(f*ri(.96,1.04),6,.055),.5*.55**k);t+=ri(.05,.11)}return done(b,1.1)}],
 spear:[4,()=>{const b=sbuf(.6);thump(b,0,240,55,.08,1.4);rubble(b,0,.35,24,.45);crack(b,0,6,.04,.6);sift(b,0,.16,t=>[700+6000*t,2.2,1.5*Math.exp(-t*14)]);return done(b,2.1)}],
 toll:[2,()=>{const b=sbuf(4.6),f=ri(94,102);strike_(b,0,[[f*.5,.7,2.2],[f,1,1.7],[f*1.19,.9,1.4],[f*1.5,.5,1.1],[f*2,.85,1.0],[f*2.52,.5,.7],[f*2.67,.4,.6],[f*4.1,.35,.35],[f*5.3,.25,.2]],.7);thump(b,0,200,90,.03,.5);return done(b,1.5,.92,0.5)}],
 horn:[1,()=>{const T=3.4,b=sbuf(T);for(const k of[1,1.006,.5,1.498])throat(b,0,T-.1,{f:(u,t)=>87*k*(.90+.10*Math.min(1,u*7)-.05*Math.max(0,u-.8)*5+.004*Math.sin(t*31)),g:u=>.7*hill(.10,.62,1.6)(u),m:u=>[330+260*Math.sin(Math.min(1,u*1.5)*Math.PI),760,1500],rough:.12,sub:.15,jit:.01,br:.18,lp:0.36,dr:4});return done(b,2)}],
 choir:[2,()=>{const T=6.2,b=sbuf(T);for(const f of[110,110.9,164.8,174.6,220.6,82.4]){const d=ri(0,.4);throat(b,d,T-d-.05,{f:(u,t)=>f*(1+.009*Math.sin(t*TAU*ri(4.6,4.7)+f)),g:u=>.5*Math.sin(Math.PI*u)**1.3,m:lerpM('u','o','a','o','u'),jit:.012,br:.35,lp:0.4,dr:1.1,size:.93})}return done(b,1.1)}],
 stab:[4,()=>{const b=sbuf(1.1);for(const f of[110,130.8,164.8,220])strike_(b,ri(0,.012),[[f,.8,.26],[f*2,.5,.17],[f*3.01,.25,.10],[f*4.2,.12,.06]],.5);thump(b,0,130,58,.09,1);return done(b,1.5)}],
 drum:[3,()=>{const b=sbuf(1.25);thump(b,0,118,49,.24,1.2);strike_(b,0,[[98,.8,.16],[151,.6,.10],[214,.42,.07],[297,.28,.05]],.8);sift(b,0,.08,t=>[420,1,1.7*Math.exp(-t*46)]);return done(b,2.3,.92,0.9)}],
 tom:[3,()=>{const b=sbuf(.6);thump(b,0,185,92,.10,1);strike_(b,0,[[176,.7,.06],[262,.5,.045],[371,.3,.03]],.8);sift(b,0,.05,t=>[800,1,1.2*Math.exp(-t*70)]);return done(b,1.9,.92,0.5)}],
 anvil:[2,()=>{const b=sbuf(.8);strike_(b,0,iron(ri(296,320),9,.13),.8);sift(b,0,.02,t=>[2600,.7,1.8*Math.exp(-t*190)]);thump(b,0,190,80,.05,1);return done(b,2)}],
 chug:[6,()=>{const b=sbuf(.24);riff(b,.15,[73.42,110,146.83],9,.55);return amp(b,3300,.92)}],
 power:[4,()=>{const b=sbuf(1.5);riff(b,1.45,[73.42,110,146.83,220],7,.9965);return amp(b,3900,.85)}],
 kick:[3,()=>{const b=sbuf(.42);thump(b,0,240,47,.085,1.7);sift(b,0,.014,t=>[3200,.7,2.2*Math.exp(-t*260)]);thump(b,0,900,180,.010,.8);return done(b,2.4,.96,.35)}],
 snare:[3,()=>{const b=sbuf(.5);strike_(b,0,[[186,1,.055],[331,.7,.035],[512,.4,.02]],.9);sift(b,0,.40,t=>[2300,.55,1.9*Math.exp(-t*15)]);sift(b,0,.03,t=>[4200,.7,1.6*Math.exp(-t*110)]);thump(b,0,230,110,.05,.9);return done(b,2.2)}],
 hat:[3,()=>{const b=sbuf(.12);strike_(b,0,[[5310,.6,.012],[7130,.5,.010],[8270,.4,.009],[3970,.4,.014]],.6);sift(b,0,.10,t=>[5200,.6,1.1*Math.exp(-t*60)]);return done(b,1.2)}],
 crash:[2,()=>{const b=sbuf(2.4);strike_(b,0,Array.from({length:22},()=>[ri(900,7600),ri(.1,.4),ri(.15,.6)]),.35);sift(b,0,2.3,t=>[4600-900*t,.5,1.3*Math.exp(-t*2.6)]);thump(b,0,130,50,.10,.8);return done(b,1.6)}],
 brass:[3,()=>{const T=1.9,b=sbuf(T);for(const[f,a]of[[36.7,.9],[73.4,1],[73.9,.8],[110,.6],[146.8,.55],[147.9,.45]])saw(b,0,T,f,a*.30,u=>Math.min(1,u*22)*Math.pow(1-u,.9));const c=new Float32Array(b);b.fill(0);sift(b,0,T,t=>[240+2300*Math.min(1,t*9)*Math.exp(-t*1.9),1.3,1.6],(t,i)=>c[i],0);return done(b,3.0,.92,.2)}],
 stac:[4,()=>{const b=sbuf(.20);for(const d of[-.006,-.002,.003,.007])saw(b,0,.19,293.66*(1+d),.30,u=>Math.min(1,u*14)*Math.pow(1-u,1.7));sift(b,0,.02,()=>[2600,1,.25]);const c=new Float32Array(b);b.fill(0);sift(b,0,.2,t=>[3000-6000*t,.8,1.5],(t,i)=>c[i],0);return done(b,1.6)}],
 /* the forest band: hollow logs, a frame drum, seeds, a bowed string with a wooden belly, a bone flute, a throat that sings two notes, old wood that groans */
 log:[4,()=>{const b=sbuf(.42),f=233;strike_(b,0,[[f,1,.050],[f*2.41,.55,.026],[f*4.07,.30,.014],[f*.5,.35,.07]],1);sift(b,0,.02,()=>[1900,.8,.9]);return done(b,1.5,.92,.2)}],
 frame:[3,()=>{const b=sbuf(1.6);thump(b,0,96,41,.34,1.3);strike_(b,0,[[73,.8,.26],[112,.5,.14],[171,.35,.08],[239,.2,.05]],.8);sift(b,0,.10,t=>[260,1,1.5*Math.exp(-t*34)]);sift(b,0,.5,t=>[1500,.7,.16*Math.exp(-t*9)]);return done(b,2.1,.94,.8)}],
 seeds:[4,()=>{const b=sbuf(.22);for(let k=0;k<16;k++)sift(b,R_()*.11,.010,()=>[ri(3600,6200),1.2,ri(.2,.8)]);return done(b,1.1,.8)}],
 fiddle:[4,()=>{const T=1.5,b=sbuf(T),f=146.83,c=sbuf(T);for(const[k,a]of[[1,.5],[1.0035,.4],[.9968,.4],[2.001,.16]]){let p=R_();for(let i=0;i<c.length;i++){const t=i/SR,v=1+.0055*Math.sin(TAU*5.1*t+k)*Math.min(1,t*2.2)-.020*Math.exp(-t*26);p+=f*k*v/SR;p-=p|0;c[i]+=(2*p-1)*a*(1+.10*(R_()*2-1))}}const env=t=>Math.min(1,t*16)*Math.pow(Math.max(0,1-t/T),.8);for(const[F,q,g]of[[290,3,.9],[560,4,.75],[1150,3.4,.55],[2300,2.4,.30]])sift(b,0,T,t=>[F,q,g*env(t)],(t,i)=>c[i]);sift(b,0,.06,()=>[2100,1,.20]);return done(b,1.9,.9)}],
 flute:[3,()=>{const T=2.1,b=sbuf(T),f=293.66;let p=0;for(let i=0;i<b.length;i++){const t=i/SR,e=Math.min(1,t*7)*Math.pow(Math.max(0,1-t/T),.9);p+=TAU*f*(1+.008*Math.sin(TAU*4.7*t)*Math.min(1,t*1.4)-.030*Math.exp(-t*15))/SR;b[i]=(Math.sin(p)+.22*Math.sin(2*p+.4)+.07*Math.sin(3*p))*e*.6}sift(b,0,T,t=>[f*2.05,5,.34*Math.min(1,t*9)*Math.pow(Math.max(0,1-t/T),.7)]);sift(b,0,.09,()=>[1700,1,.35]);return done(b,1.1,.8)}],
 khoomei:[2,()=>{const T=4.9,b=sbuf(T);for(const k of[1,1.004,.5])throat(b,0,T-.05,{f:(u,t)=>73.42*k*(1+.004*Math.sin(t*9)),g:u=>.6*Math.sin(Math.PI*Math.min(1,u*1.02))**.7,m:u=>[300+90*Math.sin(u*9),[1175,1322,1175,881][Math.min(3,u*4|0)],2300],rough:.10,sub:.35,jit:.008,br:.10,lp:.5,dr:2.4});return done(b,1.6,.9,.25)}],
 groan:[3,()=>{const T=1.9,b=sbuf(T);let p=0,q=0;const c=sbuf(T);for(let i=0;i<c.length;i++){const t=i/SR,f=ri(.7,1.3)*(26+34*Math.sin(t*2.1)**2+10*Math.sin(t*7.3));p+=f/SR;if(p>=1){p-=1;q=ri(.5,1)}c[i]=q;q*=.86}const F=ri(330,460);sift(b,0,T,t=>[F*(1+.35*Math.sin(t*1.9)),9,2.2*Math.sin(Math.PI*t/T)],(t,i)=>c[i]);sift(b,0,T,t=>[F*2.3,7,.9*Math.sin(Math.PI*t/T)],(t,i)=>c[i]);return done(b,1.7,.85)}],
 /* the voice of the god of shadows: four claws through the air, the floor that closes over him, a breath drawn out of another's breast, a skull between the teeth */
 zclaw:[5,()=>{const b=sbuf(.62),c=ri(.15,.19);sift(b,0,.6,t=>{const e=Math.exp(-(((t-c)/.075)**2));return[150+760*e,1.7,2.3*e]});sift(b,0,.6,t=>{const e=Math.exp(-(((t-c-.01)/.10)**2));return[84,1.2,2.4*e]});sift(b,0,.6,t=>{const e=Math.exp(-(((t-c)/.036)**2));return[2100+1500*e,3.2,.75*e]});strike_(b,c,iron(ri(610,700),8,.13),.085);return done(b,1.4,.92,.3)}],
 zreap:[6,()=>{const b=sbuf(.80);sift(b,0,.07,t=>[1500+22000*t,2.0,1.6*Math.exp(-t*34)]);strike_(b,0,iron(ri(480,560),7,.12),.26);thump(b,.018,250,42,.13,1.8);crack(b,.02,16,.06,1.1);sift(b,.02,.26,t=>[760*Math.exp(-t*8)+110,1.1,2.4*Math.exp(-t*13)]);wet(b,.08,.40,11,.20,190,860);return done(b,2.6,.96,.3)}],
 zcrush:[5,()=>{const b=sbuf(.85);thump(b,0,190,40,.15,2.0);thump(b,.004,420,95,.045,1.2);crack(b,.004,24,.10,1.25);strike_(b,0,iron(ri(150,190),6,.10),.30);sift(b,0,.20,t=>[620*Math.exp(-t*9)+110,1.1,2.6*Math.exp(-t*15)]);wet(b,.05,.40,12,.20,170,760);return done(b,2.8,.96,.35)}],
 zdash:[3,()=>{const T=.85,b=sbuf(T);sift(b,0,T,t=>{const e=Math.sin(Math.PI*Math.min(1,t/T))**1.4;return[240+420*e*Math.exp(-t*2),1.8,1.7*e]});sift(b,0,T,t=>[1500-900*t,1.1,.30*Math.sin(Math.PI*Math.min(1,t/T))]);thump(b,.02,90,38,.12,.8);return done(b,1.4,.88,.4)}],
 zomut:[2,()=>{const T=1.9,b=sbuf(T);thump(b,0,130,36,.22,1.5);for(const k of[1,1.06,1.5])throat(b,.04,T-.1,{f:(u,t)=>92*k*(1.1-.35*u+.05*Math.sin(t*23+k)),g:hill(.12,.4,1.3),m:lerpM('u','o','u'),rough:.35,sub:.3,jit:.05,br:.5,lp:.5,dr:2.4,size:.9});wet(b,.05,1.3,34,.26,150,620);sift(b,0,.5,t=>[240,1.2,1.5*Math.exp(-t*8)]);return done(b,2.0,.92,.5)}],
 zthorn:[3,()=>{const b=sbuf(1.0);thump(b,0,150,44,.12,1.2);for(let k=0;k<11;k++){const s=.02+k*.017+ri(0,.012),f=ri(700,1500);sift(b,s,.09,t=>[f+f*22*t,4,1.1*Math.exp(-t*34)]);strike_(b,s+.03,[[ri(900,1900),1,.012],[ri(2100,3300),.5,.007]],.24)}rubble(b,.06,.7,24,.26);return done(b,1.7,.92,.4)}],
 zrope:[3,()=>{const T=.62,b=sbuf(T);let w=0;sift(b,0,T,t=>{w+=(R_()-w)*.4;const e=Math.sin(Math.PI*Math.min(1,t/T))**.7;return[330+520*w+500*t,5,1.7*e*(.5+w)]});sift(b,0,.3,t=>[2600-4000*t,1.2,.5*Math.exp(-t*9)]);return done(b,1.4)}],
 zsoul:[2,()=>{const T=1.15,b=sbuf(T);for(const k of[1,1.012,.5])throat(b,0,T-.03,{f:(u,t)=>98*k*(1.12-.34*u*u+.02*Math.sin(t*21)),g:u=>.6*Math.min(1,u*2.2)*Math.min(1,(1-u)*12),m:lerpM('u','o','a','o'),jit:.04,rough:.30,sub:.3,br:u=>.25+.35*u,lp:.36,dr:1.8,size:.62});sift(b,0,T,t=>[380+900*(t/T)**2,2.4,.9*(t/T)**1.5]);return done(b,1.5,.9,.3)}],
 zbite:[3,()=>{const b=sbuf(.75);crack(b,0,26,.13,1.3);thump(b,0,210,58,.08,1.5);sift(b,0,.12,t=>[1500-6000*t,1.2,1.7*Math.exp(-t*26)]);wet(b,.07,.42,13,.24,200,900);crack(b,.16,9,.20,.6);return done(b,2.5,.95,.25)}],
 zroar:[2,()=>{const T=2.3,b=sbuf(T);for(const[k,q]of[[1,'o'],[1.018,'a'],[.5,'u'],[1.5,'o']])throat(b,ri(0,.06),T-.12,{f:(u,t)=>62*k*(u<.16?.82+1.3*u:1.03-.30*((u-.16)/.84)**1.5+.015*Math.sin(t*17+k*9)),g:hill(.12,.55,1.4),m:lerpM(q,'a','o','u'),rough:.55,sub:.5,jit:.05,br:u=>.10+.16*u,lp:.26,dr:3.4,size:.56});sift(b,0,T,t=>[170,1.1,1.0*Math.min(1,t*7)*Math.exp(-t*1.7)]);thump(b,0,84,33,.26,1.0);return done(b,2.2,.92,.45)}],
 zhurt:[3,()=>{const T=.70,b=sbuf(T);thump(b,0,150,50,.07,1);for(const k of[1,.5])throat(b,.01,T-.04,{f:u=>ri(80,83)*k*(1.14-.40*u),g:hill(.05,.3,1.5),m:lerpM('a','o','u'),rough:.5,sub:.4,jit:.05,br:.18,lp:.30,dr:3,size:.60});return done(b,2,.92,.4)}],
 /* his instruments: a deep skin, dry bones, claws that keep time, a bowed string, a plucked one, a voice without a mouth, glass */
 zsub:[2,()=>{const b=sbuf(.9);thump(b,0,132,41,.17,1.6);sift(b,0,.05,t=>[700,1,1.3*Math.exp(-t*70)]);return done(b,2.2,.95,.55)}],
 zrim:[3,()=>{const b=sbuf(.55);strike_(b,0,[[208,1,.075],[317,.7,.05],[843,.6,.018],[1290,.4,.012]],1);sift(b,0,.42,t=>[1500,.6,1.1*Math.exp(-t*13)]);return done(b,1.9)}],
 ztick:[4,()=>{const b=sbuf(.10);strike_(b,0,[[ri(2500,2900),1,.006],[ri(4100,4700),.7,.004],[ri(1500,1700),.5,.007]],.8);sift(b,0,.05,t=>[4300,1.2,.7*Math.exp(-t*110)]);return done(b,1.1)}],
 zbass:[3,()=>{const T=.24,b=sbuf(T);for(const d of[-.004,.004])saw(b,0,T,73.42*(1+d),.42,u=>Math.min(1,u*30)*Math.pow(1-u,.8));saw(b,0,T,146.83,.20,u=>Math.pow(1-u,2));const c=new Float32Array(b);b.fill(0);sift(b,0,T,t=>[340+2600*Math.exp(-t*18),2.0,1.5],(t,i)=>c[i],0);return done(b,2.0,.92,.2)}],
 zcello:[4,()=>{const T=1.75,b=sbuf(T),f=146.83,c=sbuf(T);for(const[k,a]of[[1,.5],[1.0028,.42],[.9974,.42],[.5,.22]]){let p=R_();for(let i=0;i<c.length;i++){const t=i/SR,v=1+.0062*Math.sin(TAU*5.4*t+k)*Math.min(1,t*1.8);p+=f*k*v/SR;p-=p|0;c[i]+=(2*p-1)*a}}const env=t=>Math.min(1,t*9)*Math.pow(Math.max(0,1-t/T),.6);for(const[F,q,g]of[[210,2.6,1.0],[430,3.4,.75],[820,3,.42],[1900,2,.16]])sift(b,0,T,t=>[F,q,g*env(t)],(t,i)=>c[i]);return done(b,1.7,.9)}],
 zharp:[4,()=>{const b=sbuf(1.35);riff(b,1.3,[293.66],7,.9945);strike_(b,0,[[293.66,.10,.3],[587.3,.06,.2]],1);return done(b,1.1,.85)}],
 zvoice:[3,()=>{const T=2.3,b=sbuf(T);for(const k of[1,1.004,.9965]){const w=ri(5.0,5.7);throat(b,0,T-.03,{f:(u,t)=>73.42*k*(1+.009*Math.sin(t*TAU*w)*Math.min(1,t*1.5)-.035*Math.exp(-t*14)),g:u=>.5*Math.min(1,u*7)*Math.pow(1-u,.7),m:lerpM('u','a','o'),jit:.010,br:.20,rough:.10,lp:.5,dr:1.8,size:.86})}return done(b,1.4,.85,.3)}],
 zpad:[2,()=>{const T=3.9,b=sbuf(T);for(const f of[146.83,147.6,220.2,73.42]){const d=ri(0,.15);throat(b,d,T-d-.05,{f:(u,t)=>f*(1+.007*Math.sin(t*TAU*4.4+f)),g:u=>.5*Math.sin(Math.PI*u)**.8,m:lerpM('u','o','u'),jit:.01,br:.45,lp:.36,dr:1.1,size:.95})}return done(b,1.1,.85)}],
 zglass:[2,()=>{const b=sbuf(2.2);strike_(b,0,[[587.33,1,.62],[589.6,.7,.55],[1618,.38,.28],[3170,.18,.13],[293.66,.3,.5]],.7);return done(b,1.0,.8)}]};
return{MAKE,SR}}
let built=0;const ORDER=['kick','drum','chug','hit','swing','step','snare','gore','sever','stac','hat','power','bones','horn','brass','crash','stab','clang','parry','scream','thud','shing','rise'];
if(who)ORDER.unshift('zsub','zbass','ztick','zrim','zharp','zclaw','zdash','zcello','hit','gore','sever','zbite','zreap','zcrush','zpad','zvoice','zomut');
/* sounds are made in a helper thread as soon as the page opens, so the fight never stumbles */
const arrive=(k,d)=>{if(ac)store(k,d);else RAW.push([k,d])};
{const job=W=>{const all=[...new Set([...W.O,...Object.keys(W.M)])];for(const k of all)for(let i=0;i<W.M[k][0];i++){let d=null;try{d=W.M[k][1]()}catch(e){}if(d)W.out(k,d)}W.out(null)};
 const code='const O='+JSON.stringify(ORDER)+';const M=('+workshop+')().MAKE;('+job+')({O,M,out:(k,d)=>k?postMessage([k,d],[d.buffer]):postMessage(null)})';
 try{const w=new Worker(URL.createObjectURL(new Blob([code],{type:'text/javascript'})));w.onmessage=e=>{if(e.data)arrive(...e.data);else{built=1;w.terminate()}};w.onerror=()=>{w.terminate();if(!built)slowly()}}catch(e){slowly()}}
function slowly(){const M=workshop().MAKE,Q=[];for(const k of new Set([...ORDER,...Object.keys(M)]))for(let i=(SND[k]||[]).length;i<M[k][0];i++)Q.push(k);const next=()=>{const k=Q.shift();if(!k){built=1;return}arrive(k,M[k][1]());setTimeout(next,40)};next()}
function store(k,d){const B=ac.createBuffer(1,d.length,SR);B.getChannelData(0).set(d);(SND[k]||(SND[k]=[])).push(B)}
/* how it is played: [loudness, share sent to the hall, shortest gap, pitch spread] */
const MIX={groan:[.62,.40,.6,.06],log:[.50,.20,.05,.06],frame:[.80,.35,.2,.05],swing:[.34,.10,.05,.09],heavy:[.62,.25,.1,.06],hit:[.86,.06,.03,.08],gore:[.80,.10,.06,.09],bones:[.56,.08,.07,.10],clang:[.52,.16,.05,.07],parry:[.80,.50,.1,.04],dull:[.60,.10,.1,.05],tick:[.46,.10,.05,.02],shing:[.26,.30,.10,.06],omen:[.62,.40,.2,.06],slam:[1.0,.20,.08,.06],hurt:[.80,.22,.15,.05],effort:[.42,.10,.35,.06],roar:[1.0,.55,.5,.03],beast:[.80,.45,.3,.07],scream:[.34,.24,.40,.09],choke:[.26,.12,.35,.09],rise:[.10,.25,.20,.10],orb:[.34,.50,.12,.06],pop:[.52,.35,.06,.08],bow:[.42,.12,.06,.07],pierce:[.80,.08,.06,.08],tear:[.40,.08,.12,.09],sizzle:[.55,.2,.2,.06],chain:[.52,.25,.10,.07],charge:[.55,.25,.3,.03],heart:[.80,.05,.3,0],sip:[.05,.10,.07,.18],dash:[.60,.22,.1,.05],step:[.30,.12,.06,.09],thud:[.50,.14,.05,.11],tink:[.22,.30,.08,.12],spear:[.40,.20,.06,.12],toll:[.62,.75,1,.03],horn:[.80,.70,1,0],choir:[.30,.60,.5,0],stab:[.46,.45,.08,0],drum:[.74,.30,.05,.02],tom:[.40,.24,.05,.04],anvil:[.24,.45,.05,.03],laugh:[.72,.55,2,.03],sever:[1.0,.14,.07,.07]};
let ac=null,mst,fin,hall,muf,live=0,mufV=0;const lastP={},lastV={},SV=.62;let MUSV=.46;const sounds=()=>{MUSV=.46*OPT.mus/Math.max(.02,OPT.snd)/1;if(MUSV>1.6)MUSV=1.6;if(mst)mst.gain.value=SV*Math.max(.02,OPT.snd);if(mus)mus.gain.value=MUSV};
function audio(){if(ac){ac.resume&&ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){ac=null;return}
 const C=ac.createDynamicsCompressor();C.threshold.value=-17;C.knee.value=14;C.ratio.value=5;C.attack.value=.004;C.release.value=.20;muf=ac.createBiquadFilter();muf.type='lowpass';muf.frequency.value=11000;muf.Q.value=.5;const out=ac.createGain();out.gain.value=1.05;mst=ac.createGain();mst.gain.value=SV*Math.max(.02,OPT.snd);mst.connect(muf).connect(C).connect(out).connect(ac.destination);fin=out;
 // a stone hall: the echo loses its brightness as it dies
 const n=ac.sampleRate*2.7|0,I=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=I.getChannelData(c);let l=0;for(let i=0;i<n;i++){const t=i/ac.sampleRate,k=.55*Math.exp(-t*1.5)+.035;l+=((R_()*2-1)-l)*k;d[i]=l*Math.exp(-t*2.35)*(t<.012?0:1)}for(let e=0;e<9;e++)d[(.014+R_()*.085)*ac.sampleRate|0]+=(R_()<.5?-1:1)*.5*(1-e*.08)}
 const v=ac.createConvolver();v.buffer=I;hall=ac.createGain();hall.gain.value=.36;hall.connect(v).connect(mst);
 mus=ac.createGain();sounds();mus.connect(mst);{const w=ac.createGain();w.gain.value=.10;mus.connect(w).connect(hall)}setInterval(band,50);
 for(const[k,d]of RAW)store(k,d);RAW.length=0}
/* play one sound. v loudness, r pitch, d delay, at: something with x and z to hear from its side */
const SMALL=new Set(['step','tink','sip','thud','rise','bones']);
function ring(k,v=1,r=1,d=0,at=null,w=1){const L=SND[k];if(!ac||!L||!L.length||live>32||live>18&&SMALL.has(k))return;const M=MIX[k],n=ac.currentTime;if(n+d-(lastP[k]??-9)<M[2])return;lastP[k]=n+d;let i=R_()*L.length|0;if(L.length>1&&i===lastV[k])i=(i+1)%L.length;lastV[k]=i;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=L[i];s.playbackRate.value=r*(1+ri(-M[3],M[3]))*(slow>.12?.86:1);let a=M[0]*v,o=g;if(at&&at.x!=null){const x=at.x-eye[0],z=at.z-eye[2],l=Math.hypot(x,z)||1;a/=1+Math.max(0,l-5)*.10;if(ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=cl((x*rt[0]+z*rt[2])/l*.8,-.8,.8)||0;g.connect(o)}}g.gain.value=isFinite(a)?a:0;s.connect(g);o.connect(mst);const h=ac.createGain();h.gain.value=M[1]*w;o.connect(h).connect(hall);live++;s.onended=()=>{live--;s.disconnect();g.disconnect();h.disconnect();if(o!==g)o.disconnect()};s.start(n+d)}
const SFX={
 swing:h=>{ring('swing');if(h){ring('heavy')}},hit:()=>{ring('hit');duck(.22)},gore:()=>{ring('gore');duck(.35)},bones:()=>ring('bones'),clang:()=>ring('clang'),parry:()=>ring('parry'),dull:()=>ring('dull'),tick:k=>ring('tick',1,1+k*.05),
 note:k=>{if(k)ring('stab',.45+.17*k,[1,.8909,1,1.0595,1.1892][k])},glint:r=>r?ring('omen'):ring('shing'),slam:()=>{ring('slam');duck(.45)},hurt:()=>ring('hurt'),roar:()=>ring('drum',1.1),beast:()=>{},
 rise:()=>ring('rise'),orb:()=>ring('orb'),pop:()=>ring('pop'),bow:()=>ring('bow'),pierce:()=>ring('pierce'),tear:()=>ring('tear'),sizzle:()=>ring('sizzle'),chain:()=>ring('chain'),charge:()=>ring('drum',.8),heart:()=>{ring('heart',.6+.5*low)},
 sip:()=>ring('sip'),dash:()=>ring('dash'),step:(k=1)=>ring('step',k),thud:b=>ring('thud',b?1:.45,b?1:1.35),tink:()=>ring('tink'),spear:()=>ring('spear'),ward:()=>{ring('stab',.7,1.4983)},
 ready:()=>{ring('stab',1,.7492);ring('anvil',.8)},perk:()=>{ring('toll',.9);ring('choir',1.2,.8909)},horn:()=>{ring('horn',.8);ring('drum',1.1)},laugh:()=>{},effort:()=>{},
 // dying: now and then one screams, the rest go silent
 die:(e,how)=>{if(e.ty==='r'||e.ty==='t'){ring('thud',1.4,.7,0,e);return}const q=e.ty==='w'||TY[e.ty].kin?.72:e.ty==='k'?.82:1;if(how!=='neck'&&R_()<.22)ring('scream',.7,q,0,e)},agony:e=>ring('scream',.75,TY[e.ty]&&TY[e.ty].kin?.74:1.06,0,e),sever:()=>{ring('sever');duck(.45)}};
/* near death the world goes deaf for a moment */
function mood(){if(!ac||ac.state!=='running')return;const f=mode==='play'?12000-7000*low:mode==='dead'?1300:9000;if(Math.abs(f-mufV)>150){mufV=f;muf.frequency.setTargetAtTime(f,ac.currentTime,.3)}}
/* ---------- the war music ----------
   Written bar by bar against the audio clock, so it never limps when a frame is late.
   0 menu, 1 a breath between waves, 2 the fight, 3 a big fight, 4 wrath or a master of the arena */
const S16=60/150/4,_=null,RIFF=[[0,_,0,0,_,0,0,_,1,_,0,0,3,_,1,_],[0,_,0,0,0,_,0,0,0,_,0,0,0,_,0,0],[0,_,0,0,_,0,0,_,6,_,5,_,3,_,1,_],[0,0,_,0,0,_,0,0,_,0,0,_,1,_,3,_]],
 WAY=[0,1,0,2,0,1,3,2,1,1,0,2,3,3,0,2],ROOT=[0,0,0,0,0,0,-2,1,3,3,1,1,5,5,3,1],OST=[0,1,3,1,7,8,7,3],KICK=[[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],[1,0,1,1,0,0,1,1,1,0,1,1,0,0,1,1]];
let mI=0,mT=0,mLv=0,mus=null,mPrev=0;
function hitM(k,t,v,r=1,pan=0){const L=SND[k];if(!L||!L.length)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=L[R_()*L.length|0];s.playbackRate.value=r;g.gain.value=v;s.connect(g);let o=g;if(pan&&ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(mus);s.onended=()=>{s.disconnect();g.disconnect();if(o!==g)o.disconnect()};s.start(t)}
const semi=n=>Math.pow(2,n/12);
function heat(){if(mode==='menu'||mode==='dead')return 0;if(mode==='perk')return 1;if(story)return story.cut?0:2;if(P.wrath>0||boss&&!boss.gone)return 4;const n=E.length;return !n?1:n>9||cmb>=12||wave>5?3:2}
function bar16(i,t){const s=i&15,B=i>>4&15;if(s===0){mPrev=mLv;mLv=heat();if(mLv>mPrev&&mLv>1){hitM('crash',t,.42);hitM('drum',t,1)}}
 const L=mLv,root=ROOT[B],fill=L>1&&(B&3)===3&&s>11,h=()=>ri(.92,1);
 if(!L){if(s===0)hitM('drum',t,.75);if(s===10&&B&1)hitM('drum',t,.45,1.1);if(s===0&&!(B&3))hitM('brass',t,.30,semi([0,0,-2,1][B>>2]));if(s%4===0)hitM('chug',t,.20,semi(ROOT[B]));return}
 // drums
 if(L===1){if(s===0||s===6||s===10)hitM('drum',t,s?.6:.9,s===10?1.12:1);if(s===4||s===12)hitM('anvil',t,.16)}
 else{if(L===4?!(s&1)||R_()<.7:KICK[L-2][s])hitM('kick',t,(s%4===0?.95:.70)*h());if(s===4||s===12)hitM('snare',t,.72*h());if(!(s&1))hitM('hat',t,(s%4===2?.26:.15)*h(),1,.25);if(L>2&&(s===0||s===6||s===10))hitM('drum',t,.75,s===10?1.12:1);if(fill)hitM(s&1?'drum':'snare',t,.55,1.35-.08*(s-12));if(s===0&&!(B&7))hitM('crash',t,.38);if(L>2&&s===8&&B&1)hitM('anvil',t,.26,.9)}
 // strings of iron
 const n=RIFF[WAY[B]][s];if(n!==_){const r=semi(root+n),long=L>2&&(s===0&&!(B&1)||n>2&&s>7);if(L===1){if(s%4===0)hitM('chug',t,.42,r)}else if(long){hitM('power',t,.34,r,-.6);hitM('power',t,.34,r*1.002,.6)}else{hitM('chug',t,.52*h(),r,-.55);hitM('chug',t,.52*h(),r*1.002,.55)}}
 if(L>1&&(L>2||!(s&1)))hitM('stac',t,(L===4?.34:.27)*(s%4?.8:1.15),semi(root+OST[(i>>(L>2?0:1))&7])*(B>7?1:.5)*(L===4?1:1),s&1?.35:-.35);
 // brass and throats
 if(L>2&&s===0&&(L===4||!(B&1)))hitM('brass',t,L===4?.55:.36,semi(root));if(L===4&&(s===0||s===6||s===12&&B&1))hitM('stab',t,.40,semi(root+(s===12?1:0))*.667*1.0)}
/* ---------- the song of the forest ----------
   Slower than war and in threes, like a dance round something buried. 12 small steps in a bar, 16 bars.
   Logs keep the circle, the drum walks, the string leads; the throat opens under every fourth bar; before a master the iron comes back. */
const F12=60/116/3,FR_=[[0,_,_,3,_,1,0,_,_,-2,_,0],[0,_,_,3,_,5,6,_,5,3,_,1],[7,_,_,6,_,3,5,_,3,1,_,3],[0,_,_,1,_,0,-2,_,-4,-5,_,_],[12,_,10,_,7,_,8,_,7,5,_,3]],
 FW=[0,1,0,3,0,1,2,3,0,1,4,2,4,2,1,3],FD=[0,0,0,0,0,0,-2,-2,0,0,-4,-4,-5,-5,-2,1],FL=[1,0,1,1,0,1,1,0,1,0,1,1],FK=[[1,0,0,0,0,1,1,0,0,0,0,0],[1,0,0,1,0,1,1,0,0,1,0,1]],FT=[12,null,15,13,null,12,10,null,7,null,8,7,null,3,1,null];
function forestBar(i,t){const s=i%12,B=(i/12|0)%16,root=FD[B],h=()=>ri(.9,1);if(s===0){mPrev=mLv;mLv=heat();if(mLv>mPrev&&mLv>1){hitM('frame',t,1.1);hitM('groan',t,.30,.8)}}const L=mLv;
 if(s===0&&!(B&1))hitM('khoomei',t,L>2?.30:.38,semi(root));
 if(R_()<.006)hitM('groan',t,.20,ri(.7,1.2),ri(-.7,.7));
 if(L<2){if(s===0||s===5&&B&1)hitM('frame',t,s?.45:.75);if(s===0||s===4||s===8)hitM('log',t,.20*h(),semi(s===8?-2:0),s===4?.4:-.3);if(s===0&&FT[B]!=null)hitM('flute',t,.30,semi(FT[B]-(FT[B]>12?0:0)),.2);return}
 // the circle of logs, high and low hands
 if(FL[s])hitM('log',t,(s%3?.26:.40)*h(),semi([0,0,3,-2][(i*5+B)%4]),s&1?.45:-.45);if(L>2&&!(s%3))hitM('log',t+F12*.5,.17,semi(7),.6);
 if(s%3===1||L>2&&s%3===2)hitM('seeds',t,.20*h(),1,-.3);
 if(FK[L>2?1:0][s])hitM('frame',t,(s?.72:1.05)*h(),s===5||s===11?1.18:1);if(L>2&&(s===3||s===9))hitM('tom',t,.55,s===9?.8:1);if(L>2&&s===0)hitM('kick',t,.7);
 if((B&3)===3&&s>7)hitM(s&1?'tom':'frame',t,.6,1.3-.07*(s-8));
 // the string, and under it the same string an octave down
 const n=FR_[FW[B]][s];if(n!==_&&n!=null){hitM('fiddle',t,(L>2?.46:.40)*h(),semi(n+root*0),-.15);if(L>2||B>7)hitM('fiddle',t,.26,semi(n-12),.35)}
 if(s===0&&B>7&&FT[B]!=null)hitM('flute',t,.22,semi(FT[B]),.45);
 // the masters bring iron with them
 if(L>2&&(s===0||s===6))hitM('chug',t,.30,semi(root));if(L===4){if(s===0){hitM('power',t,.30,semi(root),-.5);hitM('power',t,.30,semi(root)*1.002,.5);if(!(B&1))hitM('brass',t,.42,semi(root))}else if(s%3===0||s%3===2)hitM('chug',t,.34*h(),semi(root))}}
function band(){if(!ac||ac.state!=='running')return;const n=ac.currentTime;if(mT<n-.05)mT=n+.08;while(mT<n+.26){if(P&&shady(P.ty)){mI&=255;nightBar(mI,mT);mT+=N16;mI=mI+1&255}else if(wd){mI%=192;forestBar(mI,mT);mT+=F12;mI=(mI+1)%192}else{mI&=255;bar16(mI,mT);mT+=S16;mI=mI+1&255}}}
/* a heavy blow pushes the music aside for a blink, so it lands harder */
function duck(k){if(!mus)return;const n=ac.currentTime,g=mus.gain;g.cancelScheduledValues(n);g.setTargetAtTime(MUSV*(1-k),n,.006);g.setTargetAtTime(MUSV,n+.07,.09)}
