/* ---------- the sounds of the god of shadows ---------- */
Object.assign(MIX,{zreap:[.92,.12,.045,.09],zstab:[.84,.10,.05,.08],zcrush:[.95,.12,.05,.08],zclaw:[.66,.14,.05,.08],zdash:[.62,.28,.1,.05],zthorn:[.80,.25,.08,.06],zomut:[.95,.30,.2,.04],zrope:[.60,.25,.10,.07],zsoul:[.70,.45,.4,.04],zbite:[.90,.10,.08,.07],zroar:[.95,.55,.5,.04],zhurt:[.85,.28,.15,.06],zglass:[.30,.55,.08,.01],zvoice:[.34,.6,.3,.01],zsub:[.80,.2,.05,.02]});
/* what is his own is his own; the rest he shares with the first */
const SFS=Object.assign(Object.create(SFX),{swing:h=>{ring('zclaw')},crush:()=>{ring('zcrush');duck(.45)},reap:()=>{ring('zreap');duck(.35)},stab:()=>{ring('zstab');duck(.25)},lash:()=>ring('zrope'),dash:()=>ring('zdash'),roar:()=>{ring('zroar');ring('zsub',.9)},hurt:()=>ring('zhurt'),sip:()=>{},soul:()=>ring('zsoul'),bite:()=>{ring('zbite');duck(.5)},omut:()=>{ring('zomut');duck(.35)},
 ready:()=>{ring('zglass',1);ring('zglass',.8,1.4983,.09)},perk:()=>{ring('zvoice',1,.8909);ring('zglass',1,.7492)}});
const my=()=>P&&shady(P.ty)?SFS:SFX;
/* ---------- his song ----------
   The same hide and oak, but it limps: three and three, slow, with holes where one waits for the blow. Men hum on one low note; seldom a bow is drawn once or twice across a cold string.
   Levels as in the war */
const N16=60/88/3,NRO=[38,38,38,38,39,38,38,36],NBW=[[50,51,_],[57,_,56],[53,_,51],[50,_,45],[56,57,_]];let nbw=null,nbT=5;
function nightBar(i,t){const s=i%12,B=(i/12|0)&15;if(s===0){mPrev=mLv;mLv=heat();if(mLv>mPrev&&mLv>1){hitN('gra',-2,t,1);hitM('zglass',t,.10)}if(--nbT<=0&&mLv!==2){nbT=mLv===4?4:7+R_()*5|0;nbw=NBW[R_()*NBW.length|0]}else nbw=null;barOf(NKIT,B,mLv)}
 const L=mLv,c=NRO[B>>1&7],D=NOWB;
 if(s===0&&!(B&1)){hitN('gur',c,t,L<2?.26:.30,.15,.02);hitN('hum',near_(c,45),t,L<2?.34:.26,-.3,.06)}if(s===0&&(B&3)===2)hitN('lon',near_(c,33),t,.24,.2,.03);
 if(nbw){const h=s===0?nbw[0]:s===4?nbw[1]:s===8?nbw[2]:_;if(h)hitN('cel',h,t,L===4?.40:.26,-.25,.015)}
 if(L<2){if(s===0)hitN('gra',-2,t,L?.55:.42);if(s===(B&1?8:3))hitN('tas',-1,t,L?.42:.26,-.2);if(L&&s%6===3)man('stk',-3,'x',t,.16,.4);return}
 const q=L===2?.80:1;man('tai',-2,D.tai[s],t,1.0*q,-.06);if(s===0&&(L>2||!(B&1)))hitN('gra',-2,t,L===4?.75:.55);if(s===6&&L>2&&!D.fill)hitN('tas',-2,t,.46,.1);
 man('war',-3,D.war[s],t,(D.fill?.78:.60)*q,s&1?.34:-.30,.003);if(L===4&&!D.fill)man('war',-7,D.war[(s+6)%12],t,.44,.55,.010);
 man('stk',-3,D.stk&&D.stk[s],t,.27,.45);man('sid',-2,D.sid&&D.sid[s],t,L===4?.36:.24,-.42,.004);
 if(L>2&&s===0&&(B&7)===7)hitN('rol',-2,t+N16*12-1.55,.40,-.1);
 if(L===4&&s===0&&!(B&3))hitN('cho',near_(c,45),t,.36,.2,.02)}
