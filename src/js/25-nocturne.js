/* ---------- the sounds of the god of shadows ---------- */
Object.assign(MIX,{zreap:[.92,.12,.045,.09],zstab:[.84,.10,.05,.08],zcrush:[.95,.12,.05,.08],zclaw:[.66,.14,.05,.08],zdash:[.62,.28,.1,.05],zthorn:[.80,.25,.08,.06],zomut:[.95,.30,.2,.04],zrope:[.60,.25,.10,.07],zsoul:[.70,.45,.4,.04],zbite:[.90,.10,.08,.07],zroar:[.95,.55,.5,.04],zhurt:[.85,.28,.15,.06],zglass:[.30,.55,.08,.01],zvoice:[.34,.6,.3,.01],zsub:[.80,.2,.05,.02]});
/* what is his own is his own; the rest he shares with the first */
const SFS=Object.assign(Object.create(SFX),{swing:h=>{ring('zclaw')},crush:()=>{ring('zcrush');duck(.45)},reap:()=>{ring('zreap');duck(.35)},stab:()=>{ring('zstab');duck(.25)},lash:()=>ring('zrope'),dash:()=>ring('zdash'),roar:()=>{ring('zroar');ring('zsub',.9)},hurt:()=>ring('zhurt'),sip:()=>ring('sip',.8,.8),soul:()=>ring('zsoul'),bite:()=>{ring('zbite');duck(.5)},omut:()=>{ring('zomut');duck(.35)},
 ready:()=>{ring('zglass',1);ring('zglass',.8,1.4983,.09)},perk:()=>{ring('zvoice',1,.8909);ring('zglass',1,.7492)}});
const my=()=>P&&shady(P.ty)?SFS:SFX;
/* ---------- his song ----------
   A heart under the floor, dry wood that counts, one plucked string that never stops, a lonely bowed one that leads, and men who hum in the dark.
   Sixteen bars in the minor, with the sharp seventh of old laments. Levels as in the war */
const N16=60/116/4,NC=[0,0,-4,-5,0,5,1,-5],NM=[0,0,1,1,0,0,1,1],
 NT=[[7,null],[8,7],[5,3],[2,-1],[0,3],[5,8],[7,5],[4,2],[12,null],[10,7],[8,12],[14,11],[12,7],[8,5],[7,1],[2,-1]],NP=[0,2,1,3,2,1,3,2,0,3,1,2,3,1,2,1];
function nightBar(i,t){const s=i&15,B=i>>4&15,c=NC[B&7],q=[0,NM[B&7]?4:3,7,12],lo=near_(38+c,31),h=()=>ri(.9,1);if(s===0){mPrev=mLv;mLv=heat();if(mLv>mPrev&&mLv>1){hitN('gra',0,t,1);hitN('tam',0,t,.42);hitM('zglass',t,.16)}}
 const L=mLv,n=NT[B],k=s===0?n[0]:s===8?n[1]:null,fill=(B&3)===3&&s>11;
 if(s===0&&!(B&1)){hitN('hum',near_(50+c,45),t,L<2?.40:.30,-.3,.06);hitN('hum',near_(50+c+q[1],50),t,L<2?.32:.24,.3,.06)}
 if(s===0)hitN('lon',lo,t,L<2?.24:.36,0,.02);
 if(L<2){if(s===0||s===3&&L)hitN('gra',0,t,s?.34:.55);if(!(s&(L?1:3)))hitN('plu',near_(50+c+q[NP[s]],50),t,(L?.40:.34)*h(),s&4?.4:-.4,.012);if(L&&!(s%4))hitN('stk',0,t,.12,.3);if(k!=null&&(L||B>7))hitN('cel',50+k,t,L?.42:.36,-.1,.02);return}
 /* the pulse */
 if(s===0||s===3||s===8||L>2&&(s===6||s===11||s===14))hitN(s===0||s===8?'gra':'tai',0,t,(s===0?.85:s===8?.7:.42)*h());if(s===4||s===12)hitN('war',-2,t,.62*h(),-.15);if(s===4&&L>2)hitN('sid',-4,t,.24,.1);if(fill&&L>2)hitN('war',3-(s-12),t,.36+.05*(s-12),s&1?.4:-.4);
 if(L>2?s%2===0||s%4===3:s%4===2)hitN('stk',0,t,(s%4===2?.26:.15)*h(),s&2?.4:-.35);
 if(s%4||L===4)hitN('spi',lo+(s===14&&B&1?7:s===7?12:0),t,(s%4===2?.58:.44)*h(),-.3);
 hitN('plu',62+c+q[NP[s]]-(c>0?12:0)+(B>7&&s&1?12:0),t,(L===4?.40:.46)*h()*(s%4?.75:1.05),s&1?.5:-.5,.008);
 /* the bowed string leads, throats answer when there are many of them */
 if(k!=null){hitN('cel',50+k,t,.66,-.1,.012);if(L>2)hitN('cel',38+k<45?50+k:38+k,t,.34,.25,.02);if(L===4)hitN('cho',50+k>62?38+k:50+k,t,.52,.15,.02)}
 if(L===4){if(!(s&1))hitN('spv',near_(62+c+q[(s>>1)&3],57),t,.34*(s%4?.75:1.1),.4);if(s===0){hitN('bra',lo<36?lo+12:lo,t,.44,-.2,.01);hitN('bra',near_(38+c+7,43),t,.30,.2,.01)}if(s===0||s===6||s===12)hitN('tai',0,t,.62)}}
