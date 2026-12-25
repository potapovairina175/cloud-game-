/* ---------- the sounds of the god of shadows ---------- */
Object.assign(MIX,{zreap:[.92,.12,.045,.09],zstab:[.84,.10,.05,.08],zcrush:[.95,.12,.05,.08],zclaw:[.66,.14,.05,.08],zdash:[.62,.28,.1,.05],zthorn:[.80,.25,.08,.06],zomut:[.95,.30,.2,.04],zrope:[.60,.25,.10,.07],zsoul:[.70,.45,.4,.04],zbite:[.90,.10,.08,.07],zroar:[.95,.55,.5,.04],zhurt:[.85,.28,.15,.06],zglass:[.30,.55,.08,.01],zvoice:[.34,.6,.3,.01],zsub:[.80,.2,.05,.02]});
/* what is his own is his own; the rest he shares with the first */
const SFS=Object.assign(Object.create(SFX),{swing:h=>{ring('zclaw')},crush:()=>{ring('zcrush');duck(.45)},reap:()=>{ring('zreap');duck(.35)},stab:()=>{ring('zstab');duck(.25)},chain:()=>ring('zrope'),dash:()=>ring('zdash'),roar:()=>{ring('zroar');ring('zsub',.9)},hurt:()=>ring('zhurt'),sip:()=>ring('sip',.8,.8),soul:()=>ring('zsoul'),bite:()=>{ring('zbite');duck(.5)},omut:()=>{ring('zomut');duck(.35)},
 ready:()=>{ring('zglass',1);ring('zglass',.8,1.4983,.09)},perk:()=>{ring('zvoice',1,.8909);ring('zglass',1,.7492)}});
const my=()=>P&&shady(P.ty)?SFS:SFX;
/* ---------- his song ----------
   No iron. A pulse under the floor, claws that count, a plucked string that never stops, a bowed one that leads, and over them a voice.
   Sixteen bars in the minor, with the sharp seventh of old laments. Levels as in the war music */
const N16=60/138/4,NC=[0,0,-4,-5,0,5,1,-5],NQ=[[0,3,7,12],[0,4,7,12],[0,4,7,12],[0,4,7,12]],NM=[0,0,1,1,0,0,1,1],
 NT=[[7,null],[8,7],[5,3],[2,-1],[0,3],[5,8],[7,5],[4,2],[12,null],[10,7],[8,12],[14,11],[12,7],[8,5],[7,1],[2,-1]],NP=[0,2,1,3,2,1,3,2,0,3,1,2,3,1,2,1];
function nightBar(i,t){const s=i&15,B=i>>4&15,c=NC[B&7],q=NQ[NM[B&7]],h=()=>ri(.9,1);if(s===0){mPrev=mLv;mLv=heat();if(mLv>mPrev&&mLv>1){hitM('zsub',t,1);hitM('zglass',t,.45);hitM('crash',t,.18,.7)}}
 const L=mLv,n=NT[B],k=s===0?n[0]:s===8?n[1]:null,fill=(B&3)===3&&s>11;
 if(s===0&&(L<2||L>2||!(B&1)))hitM('zpad',t,L<2?.34:L===4?.36:.24,semi(c>3?c-12:c));
 if(L<2){if(s===0||s===3&&L)hitM('zsub',t,s?.4:.65);if(s===0&&!(B&1))hitM('zglass',t,.26,semi(c+q[2]-12));if(!(s&(L?1:3)))hitM('zharp',t,(L?.26:.24)*h(),semi(c+q[NP[s]]),s&4?.4:-.4);if(L&&!(s%4))hitM('ztick',t,.18,1,.3);if(k!=null&&(L||B>7))hitM(L?'zcello':'zvoice',t,L?.32:.34,semi(k));return}
 /* the pulse */
 if(s%4===0||L>2&&(s===6||s===14)||L===4&&!(s&1))hitM('zsub',t,(s%4===0?.74:.48)*h(),s%4===0?1:1.12);if(s===4||s===12)hitM('zrim',t,.80*h());if(fill&&L>2)hitM('zrim',t,.42,1.3-.09*(s-12),s&1?.4:-.4);
 if(s&1||L>2)hitM('ztick',t,(s%4===2?.50:.34)*h(),1,s&1?.4:-.35);
 if(s%4||L===4)hitM('zbass',t,(s%4===2?.56:.45)*h(),semi(c>3?c-12:c)*(s===14&&B&1?1.4983:1));
 hitM('zharp',t,(L===4?.36:.42)*h()*(s%4?.8:1.1),semi(c+q[NP[s]]+(B>7&&s&1?12:0)),s&1?.5:-.5);
 /* the bowed string leads, the voice comes when there are many of them */
 if(k!=null){hitM('zcello',t,L>2?.56:.58,semi(k),-.15);if(L>2)hitM('zvoice',t,L===4?.60:.48,semi(k),.15)}
 if(L===4){if(!(s&1))hitM('stac',t,.34*(s%4?.8:1.1),semi(c+q[(s>>1)&3]),.35);if(s===0){hitM('brass',t,.40,semi(c>3?c-12:c));hitM('zglass',t,.24,semi(c+q[2]))}if(s===0||s===6||s===12)hitM('drum',t,.5)}}
