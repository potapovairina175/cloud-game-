/* ---------- sound ----------
   Iron, oak, bone, flesh, throats and the band are worked out beforehand in src/sound and come in two small files.
   Until they are here the game is simply silent; nothing waits for them */
const SND={},MSND={},R_=Math.random,ri=(a,b)=>a+(b-a)*Math.random();
const unpk=(b,OC)=>new Promise((ok,no)=>{const p=OC.decodeAudioData(b,ok,no);p&&p.then&&p.then(ok,no)});
/* the packing adds a little silence of unknown length before each sound: it is cut off, and what silence belongs there is put back */
function lead(b,o,OC){const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.004)i++;const z=Math.round(o*b.sampleRate/1000),n=Math.max(1,d.length-i+z),q=OC.createBuffer(1,n,b.sampleRate);q.getChannelData(0).set(d.subarray(i),z);return q}
async function sounds_(file,into,first){const C=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!C)return;const O=new C(1,1,into===SND?44100:32000);const buf=await grab(file),u8=new Uint8Array(buf.buffer||buf,buf.byteOffset||0,buf.byteLength),h=new DataView(u8.buffer,u8.byteOffset).getUint32(0,true),L=JSON.parse(new TextDecoder().decode(u8.subarray(4,4+h)));let at=4+h;const Q=L.map(q=>{const a=at;at+=q[2];return[q,a]});if(first)Q.sort((a,b)=>first.includes(b[0][0])-first.includes(a[0][0]));
 const run=async()=>{for(let q;q=Q.shift();){const[[k,m,n,o],a]=q;try{const b=lead(await unpk(u8.slice(a,a+n).buffer,O),o,O);(into[k]||(into[k]=[])).push(into===MSND?{m,b}:b)}catch(e){}}};await Promise.all([run(),run(),run()])}
let sndP=null;const allSounds=()=>sndP||(sndP=sounds_('fx.bin',SND,['swing','hit','gore','sever','clang','step','thud','mail','plate','zclaw','zreap','drum']).then(()=>sounds_('mus.bin',MSND,['tai','war','gra','tas','stk','gur'])).then(()=>{window.soundReady=1}).catch(()=>{sndP=null}));
/* how it is played: [loudness, share sent to the hall, shortest gap, pitch spread] */
const MIX={plate:[.46,.10,.045,.08],oak:[.62,.14,.05,.07],split:[.85,.16,.1,.06],mail:[.46,.12,.05,.10],grunt:[.42,.22,.12,.07],chew:[.80,.10,.09,.08],caught:[1.02,.30,.18,.05],fear:[.30,.38,.35,.07],lash:[.52,.14,.10,.07],zbub:[.50,.14,.10,.14],zsuck:[.46,.22,.8,.05],groan:[.62,.40,.6,.06],swing:[.34,.10,.05,.09],heavy:[.62,.25,.1,.06],hit:[.86,.06,.03,.08],gore:[.80,.10,.06,.09],bones:[.56,.08,.07,.10],clang:[.52,.16,.05,.07],parry:[.80,.50,.1,.04],dull:[.60,.10,.1,.05],tick:[.46,.10,.05,.02],shing:[.26,.30,.10,.06],omen:[.62,.40,.2,.06],slam:[1.0,.20,.08,.06],hurt:[.80,.22,.15,.05],effort:[.42,.10,.35,.06],roar:[1.0,.55,.5,.03],beast:[.80,.45,.3,.07],scream:[.76,.30,.24,.06],choke:[.26,.12,.35,.09],rise:[.10,.25,.20,.10],orb:[.34,.50,.12,.06],pop:[.52,.35,.06,.08],bow:[.42,.12,.06,.07],pierce:[.80,.08,.06,.08],tear:[.40,.08,.12,.09],sizzle:[.55,.2,.2,.06],chain:[.52,.25,.10,.07],charge:[.55,.25,.3,.03],heart:[1.15,0,.3,.02],sip:[.05,.10,.07,.18],dash:[.60,.22,.1,.05],step:[.30,.12,.06,.09],thud:[.50,.14,.05,.11],tink:[.22,.30,.08,.12],spear:[.40,.20,.06,.12],toll:[.62,.75,1,.03],horn:[.80,.70,1,0],choir:[.30,.60,.5,0],stab:[.46,.45,.08,0],drum:[.74,.30,.05,.02],tom:[.40,.24,.05,.04],anvil:[.24,.45,.05,.03],laugh:[.72,.55,2,.03],sever:[1.0,.14,.07,.07]};
/* the echo of a stone hall loses its brightness as it dies. It is worked out while the menu stands idle, so that the first touch answers at once */
let hallD=null;function hallOf(){if(hallD)return hallD;const sr=48000,n=sr*.9|0;/* what comes later is quieter than breath, yet the phone would work on it all the time */hallD=[0].map(()=>{const d=new Float32Array(n);let l=0;for(let i=0;i<n;i++){const t=i/sr,k=.62*Math.exp(-t*1.4)+.05;l+=((R_()*2-1)-l)*k;d[i]=l*Math.exp(-t*2.6)*Math.min(1,t/.028)*Math.min(1,(.9-t)/.40)}for(let e=0;e<9;e++)d[(.014+R_()*.085)*sr|0]+=(R_()<.5?-1:1)*.5*(1-e*.08);return d});return hallD}
/* a phone cannot move the deep: the drums give a little of it away to strings, brass and throats */
const voiced=(C,g)=>{const a=C.createBiquadFilter(),b=C.createBiquadFilter(),o=C.createGain();a.type='lowshelf';a.frequency.value=135;a.gain.value=-7;b.type='peaking';b.frequency.value=1150;b.Q.value=.5;b.gain.value=5;o.gain.value=2.35;g.connect(a).connect(b).connect(o);return o};
let ac=null,mst,fin,hall,muf,musQ,inner,live=0,mufV=0;const lastP={},lastV={},SV=.62;let MUSV=.46;// Keep the established mix (including its limiter) at every audible setting.
// Silencing both sliders also releases the audio thread until the next gesture.
const fxPlaying=new Set(),hallSends=new Map();
let bandTimer=0;
function wantsAudio(){return !!(OPT.snd||OPT.mus)}
function canPlay(){return wantsAudio()&&!document.hidden&&!paused}
function bandClock(){
 const run=ac&&ac.state==='running'&&canPlay()&&OPT.mus;
 if(!run&&bandTimer){clearTimeout(bandTimer);bandTimer=0}
 else if(run&&!bandTimer){
  // Wake when the next step enters the existing 260 ms lookahead.
  // Leave about a quarter second queued even when the main thread is busy.
  const delay=Math.max(50,Math.min(150,(mT-ac.currentTime-.245)*1000));
  bandTimer=setTimeout(bandTick,delay);
 }
}
function bandTick(){bandTimer=0;band();bandClock()}
function soundState(){
 if(!ac)return;
 // Queue the last requested state even if the previous transition is pending.
 const op=canPlay()?ac.resume():ac.suspend();
 if(op)op.catch(()=>{});
 bandClock();
}
function sounds(){
 if(!ac){if(wantsAudio())audio();return}
 if(window.artReady&&wantsAudio())allSounds();
 const level=Math.max(.02,OPT.snd);
 MUSV=Math.min(1.6,.46*OPT.mus/level);
 mst.gain.value=inner.gain.value=SV*level;
 if(!OPT.snd)for(const s of fxPlaying)s.stop();
 // A pending duck envelope must not turn a muted channel back on.
 mus.gain.cancelScheduledValues(ac.currentTime);
 mus.gain.value=MUSV;
 soundState();
}
function audio(){
 if(!wantsAudio())return;
 if(ac){if(ac.state!=='running'&&canPlay())soundState();return}
 try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){ac=null;return}
 const C=ac.createDynamicsCompressor();C.threshold.value=-17;C.knee.value=14;C.ratio.value=5;C.attack.value=.004;C.release.value=.20;muf=ac.createBiquadFilter();muf.type='lowpass';muf.frequency.value=17500;muf.Q.value=.5;const out=ac.createGain();out.gain.value=1.05;mst=ac.createGain();mst.gain.value=SV*Math.max(.02,OPT.snd);mst.connect(muf).connect(C).connect(out).connect(ac.destination);fin=out;/* his own heart is heard from within: nothing muffles it */inner=ac.createGain();inner.gain.value=SV*Math.max(.02,OPT.snd);inner.connect(C);
 // a stone hall
 const H=hallOf(),I=ac.createBuffer(1,H[0].length,ac.sampleRate);I.getChannelData(0).set(H[0]);
 const v=ac.createConvolver();v.buffer=I;hall=ac.createGain();hall.gain.value=.235;
 // The hall is reckoned once, not for each ear. One late copy, added on the left
 // and taken away on the right, gives the width back almost for nothing.
 hall.channelCount=1;hall.channelCountMode='explicit';hall.connect(v);
 {const late=ac.createDelay(.05),l=ac.createGain(),r=ac.createGain(),ears=ac.createChannelMerger(2);
  late.delayTime.value=.019;l.gain.value=.85;r.gain.value=-.85;v.connect(late);late.connect(l);late.connect(r);
  v.connect(ears,0,0);v.connect(ears,0,1);l.connect(ears,0,0);r.connect(ears,0,1);ears.connect(mst)}
 mus=ac.createGain();{const m=voiced(ac,mus),w=ac.createGain();musQ=ac.createGain();m.connect(musQ).connect(mst);w.gain.value=.16;musQ.connect(w).connect(hall)}
 ac.addEventListener('statechange',bandClock);sounds();
}
// Many voices use the same send level. Share a linear send before the one
// stereo convolver. The small cap also bounds uncommon custom levels.
function sendHall(o,level){
 if(!level)return;
 let h=hallSends.get(level);
 if(!h){
  h=ac.createGain();h.gain.value=level;h.connect(hall);
  if(hallSends.size<64)hallSends.set(level,h);
 }
 o.connect(h);
}
/* play one sound. v loudness, r pitch, d delay, at: something with x and z to hear from its side */
/* while someone is crying out, the blows step back a little: he must be heard */
const LOUD=new Set(['hit','gore','bones','sever','plate','mail','thud','pierce','chew','tear','slam','zreap','zcrush','zstab','zbite']);
const SMALL=new Set(['step','tink','sip','thud','rise','bones']);
/* who does not want to hear them scream hears only iron */const VOICES=new Set(['scream','grunt','caught','fear','choke']);function ring(k,v=1,r=1,d=0,at=null,w=1){if(!OPT.snd||!canPlay())return;const L=SND[k];if(!OPT.cry&&VOICES.has(k)||!ac||!L||!L.length||live>32||live>18&&SMALL.has(k))return;const M=MIX[k],n=ac.currentTime;if(n+d-(lastP[k]??-9)<M[2])return;lastP[k]=n+d;let i=R_()*L.length|0;if(L.length>1&&i===lastV[k])i=(i+1)%L.length;lastV[k]=i;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=L[i];s.playbackRate.value=r*(1+ri(-M[3],M[3]))*(slow>.12?.86:1);let a=M[0]*v*(LOUD.has(k)&&n-(lastP.caught??-9)<.75?.70:1),o=g;if(at&&at.x!=null){const x=at.x-eye[0],z=at.z-eye[2],l=Math.hypot(x,z)||1;a/=1+Math.max(0,l-5)*.10;if(ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=cl((x*rt[0]+z*rt[2])/l*.8,-.8,.8)||0;g.connect(o)}}g.gain.value=isFinite(a)?a:0;s.connect(g);o.connect(k==='heart'?inner:mst);sendHall(o,M[1]*w);fxPlaying.add(s);live++;s.onended=()=>{fxPlaying.delete(s);live--;s.disconnect();g.disconnect();if(o!==g)o.disconnect()};s.start(n+d)}
const SFX={
 swing:h=>{ring('swing');if(h){ring('heavy')}},hit:()=>{ring('hit');duck(.22)},gore:()=>{ring('gore');duck(.35)},bones:()=>ring('bones'),clang:()=>ring('clang'),parry:()=>ring('parry'),dull:()=>ring('dull'),tick:k=>ring('tick',1,1+k*.05),
 note:k=>{if(k)ring('stab',.45+.17*k,[1,.8909,1,1.0595,1.1892][k])},glint:r=>r?ring('omen'):ring('shing'),slam:()=>{ring('slam');duck(.45)},hurt:()=>ring('hurt'),roar:()=>ring('drum',1.1),beast:()=>{},
 rise:()=>ring('rise'),orb:()=>ring('orb'),pop:()=>ring('pop'),bow:()=>ring('bow'),pierce:()=>ring('pierce'),tear:()=>ring('tear'),sizzle:()=>ring('sizzle'),chain:()=>ring('chain'),lash:()=>ring('lash'),plate:()=>ring('plate'),oak:()=>{ring('oak');duck(.15)},split:()=>{ring('split');duck(.3)},chew:()=>{ring('chew');duck(.25)},charge:()=>ring('drum',.8),heart:()=>{ring('heart',.55+.6*low)},
 sip:()=>{},dash:()=>ring('dash'),step:(k=1)=>ring('step',k),thud:b=>b&&R_()<.55?ring('mail'):ring('thud',b?1:.45,b?1:1.35),tink:()=>{if(R_()<.04)ring('tink',.5,.7)},spear:()=>ring('spear'),ward:()=>{ring('stab',.7,1.4983)},
 ready:()=>{ring('stab',1,.7492);ring('anvil',.8)},perk:()=>{ring('toll',.9);ring('choir',1.2,.8909)},horn:()=>{ring('horn',.8);ring('drum',1.1)},laugh:()=>{},effort:()=>{},
 // dying: now and then one screams, the rest go silent
 die:(e,how)=>{if(e.ty==='r'||e.ty==='t'){ring('thud',1.4,.7,0,e);return}const q=e.ty==='w'||TY[e.ty].kin?.88:e.ty==="k"?.94:1;if(how==='neck')return;const r=R_();if(r<.24)ring('scream',.85,q,0,e);else if(r<.56)ring('grunt',1,q,0,e)},agony:e=>ring('caught',1,TY[e.ty]&&TY[e.ty].kin?.90:1.03,0,e),sever:()=>{ring('sever');duck(.45)}};
/* the crowd is afraid of him. One or another cries out; the more of them have just died, the oftener. The one in his grip does not stop */
let frT=2,frK=0,frH=.9;let murM=null;function murmur(dt){if(!OPT.snd||!OPT.cry||!ac||mode!=='play'||P.st==='die')return;if(kills!==frK){frT-=Math.min(1.2,(kills-frK)*.35);frK=kills}if(MAW&&murM!==MAW){murM=MAW;frT=.18}frT-=dt*(MAW?3.0:cmb>8?1.5:1);const v=P.vic;if(v&&!v.cut.neck&&!(P.st==='eat'&&P.el>.45)){if((frH-=dt)<=0){frH=ri(1.0,1.7);ring(R_()<.7?'caught':'fear',R_()<.5?1:.85,ri(.96,1.08),0,v)}}else frH=.9;
 if(frT<=0){frT=ri(1.5,3.6);const L=E.filter(e=>alive(e)&&!e.boss&&dst(e,P)<13);if(L.length>1){const e=L[R_()*L.length|0],q=TY[e.ty].kin||TY[e.ty].big?.82:ri(.95,1.14);ring(MAW&&!DU&&R_()<.5?'scream':'fear',(MAW?1.35:1)*ri(.75,1.1),q,0,e);if(L.length>4&&R_()<(MAW?.7:.35))ring('fear',.7,ri(.95,1.14),ri(.36,.8),L[R_()*L.length|0])}}}
/* on the last life the world sinks under water: everything grows dull, the music draws back, and only his heart is near */
function mood(){if(!ac||ac.state!=='running')return;const k=mode==='play'?Math.min(1,low/.72):0,f=mode==='dead'?2600:17500*Math.pow(900/17500,k);if(!mufV||Math.abs(Math.log2(f/mufV))>.08){const T=f<mufV?.09:.28,n=ac.currentTime;mufV=f;muf.frequency.setTargetAtTime(f,n,T);musQ.gain.setTargetAtTime(1-.62*k,n,T)}}
/* ---------- the band ----------
   Every note was played once in a stone hall; here they are only set in time against the audio clock, so nothing limps when a frame is late.
   0 menu, 1 a breath between waves, 2 the fight, 3 a big fight, 4 wrath or a master of the arena */
const _=null,S16=60/108/4;let mI=0,mT=0,mLv=0,mus=null,mPrev=0;
const near_=(m,lo)=>{while(m<lo)m+=12;while(m>=lo+12)m-=12;return m};
const semi=n=>Math.pow(2,n/12);
function hitB(b,t,v,r,pan){if(!ac||(!OPT.mus&&HEAT<0))return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g);let o=g;if(pan&&ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(mus);s.onended=()=>{s.disconnect();g.disconnect();if(o!==g)o.disconnect()};s.start(t)}
function hitM(k,t,v,r=1,pan=0){const L=SND[k];if(L&&L.length)hitB(L[R_()*L.length|0],t,v,r,pan)}
/* a note: the nearest one that was really played is taken, never the same bow stroke twice in a row */
// A note may be requested while the remaining samples are still decoding.
const lastN={},noteSets=new WeakMap();
function nearestNotes(L,m){
 let cache=noteSets.get(L);
 if(!cache||cache.count!==L.length){
  cache={count:L.length,byPitch:new Map()};noteSets.set(L,cache);
 }
 let C=cache.byPitch.get(m);
 if(C)return C;
 let d=99;C=[];
 for(const q of L){
  const e=q.m?Math.abs(q.m-m):0;
  if(e<d-.01){d=e;C.length=0;C.push(q)}
  else if(e<d+.01)C.push(q);
 }
 if(cache.byPitch.size<128)cache.byPitch.set(m,C);
 return C;
}
function hitN(k,m,t,v,pan=0,late=.006){
 if(!ac||(!OPT.mus&&HEAT<0))return;
 const L=MSND[k];if(!L||!L.length)return;
 const C=nearestNotes(L,m);
 let q=C[R_()*C.length|0];if(C.length>1&&q===lastN[k])q=C[(C.indexOf(q)+1)%C.length];lastN[k]=q;hitB(q.b,t+R_()*late,v*ri(.92,1.04),q.m?semi(m-q.m):semi(m||0)*ri(.985,1.015),pan)}
let HEAT=-1;function heat(){if(HEAT>=0)return HEAT;if(mode==='menu'||mode==='dead')return 0;if(mode==='perk')return 1;if(story)return story.cut?0:2;if(P.wrath>0||boss&&!boss.gone)return 4;const n=E.length;return !n?1:n>9||cmb>=12||wave>5?3:2}
/* The war is told by drums. No tune to learn by heart, so none to grow tired of: men beat hide and oak, never twice alike, over one low string.
   Each line is a bar for one man: X with the shoulder, x with the arm, o with the wrist. What comes next is chosen by lot, as living players choose, but the first beat is always his who leads */
const KITS={tai:['X.....x.X.......','X..x..x.X.....x.','X...X...X..x..x.','X.....X...x.X...','X..X..x...X..x..','X.......X.x...x.'],
 war:['..o.x.oo..o.x.oo','..x..x.o..x..xoo','x.ox.ox.x.ox.ooo','....x..o....x.oo','..o.x..x.oo.x.o.','oo..x.o.oo..x.xx'],
 stk:['..x...x...x...x.','x.o.x.o.x.o.x.o.','..xo..x...xo..xo','....x.......x.oo'],
 sid:['....x.......x...','....x.......x..o','......x.......x.','....x..o..o.x...'],
 fil:['X.x.x.oooox.xxXX','X.......oooxoxxX','X...X...X.X.XXXX','X...............','X..x..x..x..x.xx']};
const NKIT={tai:['X.....x.....','X....x..X...','X..x....X...','X.....X..x..','X.......x..x'],war:['...x.o...x.o','..o..x..o..x','...x.oo..x.o','.....x...x.o','...o.x.o.x.x'],stk:['x..x..x..x..','x.ox..x.ox..','..o..o..o..o','x....ox....o'],sid:['...x.....x..','.........x..','...x..o..x.o'],fil:['X..x..ooxoxX','X.....X..X.X','X...........','X..X..xxoxxX']};
const VX={X:1,x:.66,o:.30},PT={},pk_=(K,k)=>{const L=K[k];let i=R_()*L.length|0;if(L[i]===PT[k])i=(i+1+(R_()*(L.length-1)|0))%L.length;return PT[k]=L[i]};
/* one man, one blow: his hand is never twice the same, nor quite on the beat */
const man=(k,m,ch,t,v,pan,lag=0)=>{const w=VX[ch];if(w)hitN(k,m,t+lag+R_()*.007,v*w*ri(.86,1.10),pan,.005)};
/* what each man will play in this bar */
const NOWB={};function barOf(K,B,L,on,N){if(L>1&&(B&3)===3&&R_()<(L>2?.75:.45)){const f=pk_(K,'fil');NOWB.tai=f.replace(/o/g,'.');NOWB.war=f;NOWB.stk=NOWB.sid='';NOWB.fill=1;return}NOWB.fill=0;
 /* two bars alike and then another: the ear holds on to it, but is not nailed to it */if(!(B&1)||R_()<.35)for(const k of['tai','war','stk','sid'])NOWB[k]=pk_(K,k);
 if(L===2){if(R_()<.5)NOWB.stk='';NOWB.sid=''}if(L===3&&R_()<.4)NOWB.sid=''}
/* the lord of blood: a march that stamps. A horn of bone calls two or three open notes from afar, and is silent for a long time after */
const WRO=[38,38,38,38,36,36,38,38],HRN=[[45,50,_],[50,45,_],[50,_,48],[45,_,50],[50,53,50]];let hrn=null,hrT=6;
function bar16(i,t){const s=i&15,B=i>>4&15;if(s===0){mPrev=mLv;mLv=heat();if(mLv>mPrev&&mLv>1){hitN('gra',0,t,1)}if((mLv>2||B%4===0)&&--hrT<=0&&mLv){hrT=mLv===4?4:9+R_()*5|0;hrn=HRN[R_()*HRN.length|0]}else hrn=null;barOf(KITS,B,mLv)}
 const L=mLv,c=WRO[B>>1&7],D=NOWB;
 if(s===0&&!(B&1))hitN('gur',c,t,L<2?.44:L===2?.36:.42,-.15,.02);if(s===0&&(B&3)===2&&L!==2)hitN('lon',c,t,.22,.2,.03);
 if(hrn){const h=s===0?hrn[0]:s===6?hrn[1]:s===10?hrn[2]:_;if(h)hitN('bra',h,t,L===4?.42:L<2?.16:.27,.3,.015)}
 if(L<2){/* before the war: one great drum far away, and a stick that counts */if(s===0)hitN('gra',0,t,L?.55:.42);if(s===(B&1?10:8))hitN('tas',0,t,L?.42:.26,.2);if(L&&s%8===4)man('stk',0,'x',t,.20,.4);if(L&&s===14&&B&1)man('war',0,'x',t,.30,-.3);return}
 const q=L===2?.80:1;man('tai',0,D.tai[s],t,.98*q,-.06);if(s===0&&(L>2||!(B&1)))hitN('gra',0,t,L===4?.72:.50);if(s===8&&L>2&&!D.fill)hitN('tas',0,t,.42,.1);
 man('war',0,D.war[s],t,(D.fill?.80:.66)*q,s&1?.34:-.30,.002);if(L===4&&!D.fill)man('war',-4,D.war[(s+8)&15],t,.40,.55,.009);
 man('stk',0,D.stk&&D.stk[s],t,.30,.45);man('sid',0,D.sid&&D.sid[s],t,L===4?.42:.30,-.42,.003);
 if(L>2&&s===0&&(B&7)===7)hitN('rol',0,t+S16*16-1.42,.42,.1);
 if(L===4&&s===0&&!(B&3)){hitN('cho',near_(c,45),t,.34,-.3,.02);hitN('cho',near_(c+7,50),t,.28,.3,.02)}}
/* the time of living men breathes a little */
const lilt=()=>1+.010*Math.sin(mI*.049)+.006*Math.sin(mI*.13);
function band(){if(!OPT.mus||!canPlay()||!ac||ac.state!=='running')return;const n=ac.currentTime;if(mT<n-.05)mT=n+.08;while(mT<n+.26){const k=lilt();if(P&&shady(P.ty)){mI%=192;nightBar(mI,mT);mT+=N16*k;mI++}else{mI&=255;bar16(mI,mT);mT+=S16*k;mI++}}}
/* a heavy blow pushes the music aside for a blink, so it lands harder */
function duck(k){if(!OPT.mus||!mus)return;const n=ac.currentTime,g=mus.gain;g.cancelScheduledValues(n);g.setTargetAtTime(MUSV*(1-k),n,.006);g.setTargetAtTime(MUSV,n+.07,.09)}
