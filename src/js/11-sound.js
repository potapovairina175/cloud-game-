/* ---------- sound ----------
   Iron, oak, bone, flesh, throats and the band are worked out beforehand in src/sound and come in two small files.
   Until they are here the game is simply silent; nothing waits for them */
const SND={},MSND={},R_=Math.random,ri=(a,b)=>a+(b-a)*Math.random();
const unpk=(b,OC)=>new Promise((ok,no)=>{const p=OC.decodeAudioData(b,ok,no);p&&p.then&&p.then(ok,no)});
/* the packing adds a little silence of unknown length before each sound: it is cut off, and what silence belongs there is put back */
function lead(b,o,OC){const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.004)i++;const z=Math.round(o*b.sampleRate/1000),n=Math.max(1,d.length-i+z),q=OC.createBuffer(1,n,b.sampleRate);q.getChannelData(0).set(d.subarray(i),z);return q}
async function sounds_(file,into,first){const C=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!C)return;const O=new C(1,1,into===SND?44100:32000);const buf=await grab(file),u8=new Uint8Array(buf.buffer||buf,buf.byteOffset||0,buf.byteLength),h=new DataView(u8.buffer,u8.byteOffset).getUint32(0,true),L=JSON.parse(new TextDecoder().decode(u8.subarray(4,4+h)));let at=4+h;const Q=L.map(q=>{const a=at;at+=q[2];return[q,a]});if(first)Q.sort((a,b)=>first.includes(b[0][0])-first.includes(a[0][0]));
 const run=async()=>{for(let q;q=Q.shift();){const[[k,m,n,o],a]=q;try{const b=lead(await unpk(u8.slice(a,a+n).buffer,O),o,O);(into[k]||(into[k]=[])).push(into===MSND?{m,b}:b)}catch(e){}}};await Promise.all([run(),run(),run()])}
let sndP=null;const allSounds=()=>sndP||(sndP=sounds_('fx.bin',SND,['swing','hit','gore','sever','clang','step','thud','mail','plate','zclaw','zreap','drum']).then(()=>sounds_('mus.bin',MSND,['tai','spi','hum','lon','war'])).then(()=>{window.soundReady=1}).catch(()=>{sndP=null}));
/* how it is played: [loudness, share sent to the hall, shortest gap, pitch spread] */
const MIX={plate:[.46,.10,.045,.08],oak:[.62,.14,.05,.07],split:[.85,.16,.1,.06],mail:[.46,.12,.05,.10],grunt:[.40,.22,.12,.07],chew:[.80,.10,.09,.08],caught:[1.22,.34,.18,.06],fear:[.27,.40,.35,.09],lash:[.52,.14,.10,.07],zbub:[.50,.14,.10,.14],zsuck:[.46,.22,.8,.05],groan:[.62,.40,.6,.06],swing:[.34,.10,.05,.09],heavy:[.62,.25,.1,.06],hit:[.86,.06,.03,.08],gore:[.80,.10,.06,.09],bones:[.56,.08,.07,.10],clang:[.52,.16,.05,.07],parry:[.80,.50,.1,.04],dull:[.60,.10,.1,.05],tick:[.46,.10,.05,.02],shing:[.26,.30,.10,.06],omen:[.62,.40,.2,.06],slam:[1.0,.20,.08,.06],hurt:[.80,.22,.15,.05],effort:[.42,.10,.35,.06],roar:[1.0,.55,.5,.03],beast:[.80,.45,.3,.07],scream:[.80,.32,.28,.08],choke:[.26,.12,.35,.09],rise:[.10,.25,.20,.10],orb:[.34,.50,.12,.06],pop:[.52,.35,.06,.08],bow:[.42,.12,.06,.07],pierce:[.80,.08,.06,.08],tear:[.40,.08,.12,.09],sizzle:[.55,.2,.2,.06],chain:[.52,.25,.10,.07],charge:[.55,.25,.3,.03],heart:[1.15,0,.3,.02],sip:[.05,.10,.07,.18],dash:[.60,.22,.1,.05],step:[.30,.12,.06,.09],thud:[.50,.14,.05,.11],tink:[.22,.30,.08,.12],spear:[.40,.20,.06,.12],toll:[.62,.75,1,.03],horn:[.80,.70,1,0],choir:[.30,.60,.5,0],stab:[.46,.45,.08,0],drum:[.74,.30,.05,.02],tom:[.40,.24,.05,.04],anvil:[.24,.45,.05,.03],laugh:[.72,.55,2,.03],sever:[1.0,.14,.07,.07]};
/* the echo of a stone hall loses its brightness as it dies. It is worked out while the menu stands idle, so that the first touch answers at once */
let hallD=null;function hallOf(){if(hallD)return hallD;const sr=48000,n=sr*1.55|0;/* what comes later is quieter than breath, yet the phone would work on it all the time */hallD=[0,1].map(()=>{const d=new Float32Array(n);let l=0;for(let i=0;i<n;i++){const t=i/sr,k=.62*Math.exp(-t*1.4)+.05;l+=((R_()*2-1)-l)*k;d[i]=l*Math.exp(-t*2.6)*Math.min(1,t/.028)*Math.min(1,(1.55-t)/.45)}for(let e=0;e<9;e++)d[(.014+R_()*.085)*sr|0]+=(R_()<.5?-1:1)*.5*(1-e*.08);return d});return hallD}
/* a phone cannot move the deep: the drums give a little of it away to strings, brass and throats */
const voiced=(C,g)=>{const a=C.createBiquadFilter(),b=C.createBiquadFilter(),o=C.createGain();a.type='lowshelf';a.frequency.value=135;a.gain.value=-7;b.type='peaking';b.frequency.value=1150;b.Q.value=.5;b.gain.value=5;o.gain.value=1.85;g.connect(a).connect(b).connect(o);return o};
let ac=null,mst,fin,hall,muf,musQ,inner,live=0,mufV=0;const lastP={},lastV={},SV=.62;let MUSV=.46;const sounds=()=>{MUSV=.46*OPT.mus/Math.max(.02,OPT.snd)/1;if(MUSV>1.6)MUSV=1.6;if(mst)mst.gain.value=inner.gain.value=SV*Math.max(.02,OPT.snd);if(mus)mus.gain.value=MUSV};
function audio(){if(ac){ac.resume&&ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){ac=null;return}
 const C=ac.createDynamicsCompressor();C.threshold.value=-17;C.knee.value=14;C.ratio.value=5;C.attack.value=.004;C.release.value=.20;muf=ac.createBiquadFilter();muf.type='lowpass';muf.frequency.value=17500;muf.Q.value=.5;const out=ac.createGain();out.gain.value=1.05;mst=ac.createGain();mst.gain.value=SV*Math.max(.02,OPT.snd);mst.connect(muf).connect(C).connect(out).connect(ac.destination);fin=out;/* his own heart is heard from within: nothing muffles it */inner=ac.createGain();inner.gain.value=SV*Math.max(.02,OPT.snd);inner.connect(C);
 // a stone hall
 const H=hallOf(),I=ac.createBuffer(2,H[0].length,ac.sampleRate);for(let c=0;c<2;c++)I.getChannelData(c).set(H[c]);
 const v=ac.createConvolver();v.buffer=I;hall=ac.createGain();hall.gain.value=.22;hall.connect(v).connect(mst);
 mus=ac.createGain();sounds();{const m=voiced(ac,mus),w=ac.createGain();musQ=ac.createGain();m.connect(musQ).connect(mst);w.gain.value=.16;musQ.connect(w).connect(hall)}setInterval(band,50);}
/* play one sound. v loudness, r pitch, d delay, at: something with x and z to hear from its side */
/* while someone is crying out, the blows step back a little: he must be heard */
const LOUD=new Set(['hit','gore','bones','sever','plate','mail','thud','pierce','chew','tear','slam','zreap','zcrush','zstab','zbite']);
const SMALL=new Set(['step','tink','sip','thud','rise','bones']);
function ring(k,v=1,r=1,d=0,at=null,w=1){const L=SND[k];if(!ac||!L||!L.length||live>32||live>18&&SMALL.has(k))return;const M=MIX[k],n=ac.currentTime;if(n+d-(lastP[k]??-9)<M[2])return;lastP[k]=n+d;let i=R_()*L.length|0;if(L.length>1&&i===lastV[k])i=(i+1)%L.length;lastV[k]=i;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=L[i];s.playbackRate.value=r*(1+ri(-M[3],M[3]))*(slow>.12?.86:1);let a=M[0]*v*(LOUD.has(k)&&n-(lastP.caught??-9)<.75?.70:1),o=g;if(at&&at.x!=null){const x=at.x-eye[0],z=at.z-eye[2],l=Math.hypot(x,z)||1;a/=1+Math.max(0,l-5)*.10;if(ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=cl((x*rt[0]+z*rt[2])/l*.8,-.8,.8)||0;g.connect(o)}}g.gain.value=isFinite(a)?a:0;s.connect(g);o.connect(k==='heart'?inner:mst);const h=ac.createGain();h.gain.value=M[1]*w;o.connect(h).connect(hall);live++;s.onended=()=>{live--;s.disconnect();g.disconnect();h.disconnect();if(o!==g)o.disconnect()};s.start(n+d)}
const SFX={
 swing:h=>{ring('swing');if(h){ring('heavy')}},hit:()=>{ring('hit');duck(.22)},gore:()=>{ring('gore');duck(.35)},bones:()=>ring('bones'),clang:()=>ring('clang'),parry:()=>ring('parry'),dull:()=>ring('dull'),tick:k=>ring('tick',1,1+k*.05),
 note:k=>{if(k)ring('stab',.45+.17*k,[1,.8909,1,1.0595,1.1892][k])},glint:r=>r?ring('omen'):ring('shing'),slam:()=>{ring('slam');duck(.45)},hurt:()=>ring('hurt'),roar:()=>ring('drum',1.1),beast:()=>{},
 rise:()=>ring('rise'),orb:()=>ring('orb'),pop:()=>ring('pop'),bow:()=>ring('bow'),pierce:()=>ring('pierce'),tear:()=>ring('tear'),sizzle:()=>ring('sizzle'),chain:()=>ring('chain'),lash:()=>ring('lash'),plate:()=>ring('plate'),oak:()=>{ring('oak');duck(.15)},split:()=>{ring('split');duck(.3)},chew:()=>{ring('chew');duck(.25)},charge:()=>ring('drum',.8),heart:()=>{ring('heart',.55+.6*low)},
 sip:()=>{},dash:()=>ring('dash'),step:(k=1)=>ring('step',k),thud:b=>b&&R_()<.55?ring('mail'):ring('thud',b?1:.45,b?1:1.35),tink:()=>{if(R_()<.04)ring('tink',.5,.7)},spear:()=>ring('spear'),ward:()=>{ring('stab',.7,1.4983)},
 ready:()=>{ring('stab',1,.7492);ring('anvil',.8)},perk:()=>{ring('toll',.9);ring('choir',1.2,.8909)},horn:()=>{ring('horn',.8);ring('drum',1.1)},laugh:()=>{},effort:()=>{},
 // dying: now and then one screams, the rest go silent
 die:(e,how)=>{if(e.ty==='r'||e.ty==='t'){ring('thud',1.4,.7,0,e);return}const q=e.ty==='w'||TY[e.ty].kin?.88:e.ty==="k"?.94:1;if(how==='neck')return;const r=R_();if(r<.16)ring('scream',.7,q,0,e);else if(r<.52)ring('grunt',1,q,0,e)},agony:e=>ring('caught',1,TY[e.ty]&&TY[e.ty].kin?.90:1.03,0,e),sever:()=>{ring('sever');duck(.45)}};
/* the crowd is afraid of him. One or another cries out, gasps or moans; the more of them have just died, the oftener. The one in his grip does not stop */
let frT=2,frK=0,frH=.9;let murM=null;function murmur(dt){if(!ac||mode!=='play'||P.st==='die')return;if(kills!==frK){frT-=Math.min(1.2,(kills-frK)*.35);frK=kills}if(MAW&&murM!==MAW){murM=MAW;frT=.18}frT-=dt*(MAW?3.0:cmb>8?1.5:1);const v=P.vic;if(v&&!v.cut.neck&&!(P.st==='eat'&&P.el>.45)){if((frH-=dt)<=0){frH=ri(1.0,1.7);ring(R_()<.7?'caught':'fear',R_()<.5?1:.85,ri(.96,1.08),0,v)}}else frH=.9;
 if(frT<=0){frT=ri(1.5,3.6);const L=E.filter(e=>alive(e)&&!e.boss&&dst(e,P)<13);if(L.length>1){const e=L[R_()*L.length|0],q=TY[e.ty].kin||TY[e.ty].big?.82:ri(.95,1.14);ring(MAW&&!DU&&R_()<.5?'scream':'fear',(MAW?1.35:1)*ri(.75,1.1),q,0,e);if(L.length>4&&R_()<(MAW?.7:.35))ring('fear',.7,ri(.95,1.14),ri(.36,.8),L[R_()*L.length|0])}}}
/* on the last life the world sinks under water: everything grows dull, the music draws back, and only his heart is near */
function mood(){if(!ac||ac.state!=='running')return;const k=mode==='play'?Math.min(1,low/.72):0,f=mode==='dead'?2600:17500*Math.pow(900/17500,k);if(!mufV||Math.abs(Math.log2(f/mufV))>.08){const T=f<mufV?.09:.28,n=ac.currentTime;mufV=f;muf.frequency.setTargetAtTime(f,n,T);musQ.gain.setTargetAtTime(1-.62*k,n,T)}}
/* ---------- the band ----------
   Every note was played once in a stone hall; here they are only set in time against the audio clock, so nothing limps when a frame is late.
   0 menu, 1 a breath between waves, 2 the fight, 3 a big fight, 4 wrath or a master of the arena */
const _=null,S16=60/132/4;let mI=0,mT=0,mLv=0,mus=null,mPrev=0;
const semi=n=>Math.pow(2,n/12);
function hitB(b,t,v,r,pan){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g);let o=g;if(pan&&ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(mus);s.onended=()=>{s.disconnect();g.disconnect();if(o!==g)o.disconnect()};s.start(t)}
function hitM(k,t,v,r=1,pan=0){const L=SND[k];if(L&&L.length)hitB(L[R_()*L.length|0],t,v,r,pan)}
/* a note: the nearest one that was really played is taken, never the same bow stroke twice in a row */
const lastN={};function hitN(k,m,t,v,pan=0,late=.006){const L=MSND[k];if(!L||!L.length)return;let d=99,C=[];for(const q of L){const e=q.m?Math.abs(q.m-m):0;if(e<d-.01){d=e;C=[q]}else if(e<d+.01)C.push(q)}let q=C[R_()*C.length|0];if(C.length>1&&q===lastN[k])q=C[(C.indexOf(q)+1)%C.length];lastN[k]=q;hitB(q.b,t+R_()*late,v*ri(.92,1.04),q.m?semi(m-q.m):semi(m||0)*ri(.985,1.015),pan)}
let HEAT=-1;function heat(){if(HEAT>=0)return HEAT;if(mode==='menu'||mode==='dead')return 0;if(mode==='perk')return 1;if(story)return story.cut?0:2;if(P.wrath>0||boss&&!boss.gone)return 4;const n=E.length;return !n?1:n>9||cmb>=12||wave>5?3:2}
/* the war: sixteen bars. [the lowest note, major] */
const WCH=[[38,0],[38,0],[34,1],[34,1],[31,0],[31,0],[38,0],[33,1],[38,0],[38,0],[39,1],[39,1],[34,1],[36,1],[31,0],[33,1]],
 WTH=[57,_,58,57,62,_,60,58,58,_,57,55,57,53,52,49,62,_,64,62,63,_,58,55,62,65,64,60,62,58,61,57],
 WOS=[0,_,0,0,12,_,0,0,0,_,0,7,'t',_,7,0],WTA=[[1,0,0,0,0,0,.8,0,0,0,1,0,0,0,0,0],[1,0,0,.6,0,0,.8,0,1,0,0,0,.7,0,.75,0]],WWA=[.35,0,.26,.34,.95,0,.26,.34,.34,0,.26,.34,.95,.26,.34,.42];
const near_=(m,lo)=>{while(m<lo)m+=12;while(m>=lo+12)m-=12;return m};
function bar16(i,t){const s=i&15,B=i>>4&15;if(s===0){mPrev=mLv;mLv=heat();if(mLv>mPrev&&mLv>1){hitN('tam',0,t,.55);hitN('gra',0,t,.9)}}
 const L=mLv,[c,M]=WCH[B],T=M?4:3,fill=(B&3)===3&&s>9,ac_=s%4===0?1:.72;
 if(!L){/* before the war: a drum far away, men who hum */if(s===0)hitN('gra',0,t,.55);if(s===10&&B&1)hitN('tai',0,t,.30);if(s===0&&!(B&1)){hitN('hum',near_(c,45),t,.42,-.25,.05);hitN('hum',near_(c+7,50),t,.32,.25,.08)}if(s===0)hitN('lon',c,t,.26,0,.03);if(s===0&&(B&3)===2)hitN('bra',near_(c+7,45),t,.12,.3,.03);return}
 if(L===1){if(s===0||s===10)hitN('tai',0,t,s?.42:.62);if(s===6&&B&1)hitN('war',0,t,.24,.2);if(s===0){hitN('lon',c,t,.40,-.1,.02);if(!(B&1)){hitN('hum',near_(c,45),t,.34,-.3,.05);hitN('hum',near_(c+T,50),t,.28,.3,.05)}}if(s%4===0)hitN('spi',c+(s===12?7:0),t,.34,-.3);return}
 /* drums of hide */
 const ta=WTA[B&1][s];if(ta)hitN('tai',0,t,ta*(L===2?.78:.95));if(L>3&&!(s&3)&&!ta)hitN('tai',0,t,.5);
 {const w=WWA[s];if(L>2?w:w>.9)hitN('war',s&1?1:0,t,w*(L===2?.55:.70),s&2?.35:-.25)}
 if(!(s&1)&&(L>2||s%4===2))hitN('stk',0,t,s%4===2?.22:.12,.45);if(L===4&&(s===4||s===12))hitN('sid',0,t,.55,-.1);if(fill&&(L>2||s>12)){hitN(s&1?'war':'sid',(s-10)*.5,t,.34+.07*(s-10),s&1?.5:-.5)}
 if(s===0&&L>2&&!(B&1))hitN('gra',0,t,.62);if(s===0&&!(B&7))hitN('tam',0,t,.34);if(L>2&&s===8&&B&1)hitN('iro',0,t,.20,.4);
 /* low strings gallop */
 let o=WOS[s];if(o!==_&&(L>2||s!==3&&s!==11)){if(o==='t')o=12+T;hitN('spi',c+o,t,.68*ac_*(L===2?.85:1),-.35);if(L===4)hitN('spi',c+o+(o>11?0:12),t,.36*ac_,-.5)}
 if(L>2&&(L===4||!(s&1))){const a=[0,T,7,12,7,T][(L===4?s:s>>1)%6];hitN('spv',near_(c,57)+a,t,(L===4?.40:.34)*ac_,.40)}
 if(s===0)hitN('lon',c<36?c+(L>2?0:12):c,t,L===2?.36:.46,-.1,.012);
 /* brass carries the theme, throats join when it is wrath or a master */
 const h=s===0?WTH[B*2]:s===8?WTH[B*2+1]:_;if(h!==_&&(L>2||B>7&&L===2)){hitN('bra',h,t,L===4?.56:L===3?.46:.26,.25,.01);if(L===4)hitN('bra',h-12,t,.34,.1,.01)}
 if(L===4){if(s===0){hitN('bra',c<36?c+12:c,t,.40,-.15,.01);hitN('cho',near_(c,45),t,.50,-.35,.02);hitN('cho',near_(c+7,50),t,.44,.35,.02);hitN('cho',near_(c+T,55),t,.36,0,.02)}}
 else if(L===3&&s===0&&!(B&1)&&B>7)hitN('hum',near_(c+7,50),t,.34,.2,.05)}
function band(){if(!ac||ac.state!=='running')return;const n=ac.currentTime;if(mT<n-.05)mT=n+.08;while(mT<n+.26){mI&=255;if(P&&shady(P.ty)){nightBar(mI,mT);mT+=N16}else{bar16(mI,mT);mT+=S16}mI=mI+1&255}}
/* a heavy blow pushes the music aside for a blink, so it lands harder */
function duck(k){if(!mus)return;const n=ac.currentTime,g=mus.gain;g.cancelScheduledValues(n);g.setTargetAtTime(MUSV*(1-k),n,.006);g.setTargetAtTime(MUSV,n+.07,.09)}
