/* ---------- the hour of horror, seen from the ground ----------
   Nobody stands like a post and slides into the mouth. Each does what is in him: one runs, one falls and claws at the stones, one digs his heels in,
   one throws his neighbour behind him. A knight gives ground step by step and strikes once before the end. Those far off press themselves to the wall */
const HRS={sh:0,gr:0},HRP={};
const hrPose=(ty,k)=>HRP[ty+k]||(HRP[ty+k]=pose({
 c0:'lw=0;pel=0,.36,-.06;pp=.98;cp=.50;cr=.12;hp=-.72;fl=-.18,.10,-.34;fr=.19,.12,-.52;tR=1;tl=.9;lh=-.20,.10,.66;gr=.36,.16,.30;bd=.80,.02,.58',
 c1:'lw=0;pel=0,.34,-.02;pp=1.02;cp=.48;cr=-.12;hp=-.70;fl=-.18,.12,-.54;fr=.19,.10,-.32;tR=1;tl=1;lh=-.38,.14,.28;gr=.22,.12,.64;bd=.80,.02,.58',
 br:'lw=0;pel=0,.70,-.24;pp=-.34;cp=-.04;hp=.24;fl=-.16,.085,.44;fr=.20,.085,.28;tl=-.3;lh=-.36,1.32,.34;gr=.40,1.12,.26;bd=.45,.62,.55',
 wl:'pel+=0,-.20,-.14;pp-=.12;cp+=.34;hp+=.10;hy=.35;lh=-.12,1.50,.26'}[k],IDLE[ty]||IDLE.b));
function bolt_(e,dt,d,ty){const big=TY[e.ty].big;if(!e.pnc||e.pncM!==MAW){e.pncM=MAW;e.pnc=1;e.pnA=rnd(.5,-.5);e.pnV=rnd(1.12,.92);e.pnF=rnd(2.0,.6);e.lastW=0;e.frm=0;e.hlp=null;e.rea=0;e.run_=0;const r=Math.random();e.hr=big?'kn':d<6.5?r<.42?'run':r<.66?'crawl':r<.84?'br':'sh':r<.80?'run':'beg';e.pnT=big?.2:rnd(.45,.08)+Math.min(.5,d*.035);e.hrT=0}
 e.hrT+=dt;const r=rim(e.x,e.z);
 if((e.pnT-=dt)>0)return[d<5?2.2:.5,ty+Math.PI,ty];
 if(big){/* he does not turn his back on it */if(d<4.4&&!e.lastW&&e.hrT>.5){e.lastW=1;const n=PICK[e.ty]&&PICK[e.ty](e,d);if(n&&AT[n]&&!AT[n].r){begin(e,n,AT[n].w*.8);wc_('рыцарь бьёт напоследок');return[0,ty,ty]}}return[r<1.8?0:d<7?2.6:1.1,ty+Math.PI+e.pnA*.4,ty]}
 /* hands take hold of whoever is near */
 if(d<6.5&&time>HRS.sh&&(e.hr==='sh'||e.hr==='run'&&d<3.6)){for(const v of E)if(v!==e&&!v.gone&&v.st==='move'&&small(v)&&!v.boss&&v.hr!=='crawl'){const q=dst(v,e);if(q<1.35){HRS.sh=time+rnd(1.5,.8);const s=Math.sin(ty),c=Math.cos(ty);v.yaw=ty;stagger(v,.6,s,c,5.5);trip(v,s,c,1);v.hr='crawl';e.kx-=s*3;e.kz-=c*3;e.hr='run';SFX.thud(.8);if(OPT.cry)ring('fear',1,1.1,.05,v);wc_('толкнул соседа в пасть');break}}}
 switch(e.hr){
 case'crawl':{if(d>9){e.hr='run';break}/* on his belly, clawing at the stones */const k=(e.clock*3.1+e.slot)%1<.5;e.still=hrPose(e.ty,k?'c0':'c1');e.stillN=k?4:5;const a=ty+Math.PI+e.pnA*.5;e.lookY=null;if(Math.random()<dt*9&&room(300))burst(1,e.x-Math.sin(a)*.3,.05,e.z-Math.cos(a)*.3,1,DST,.05,.4,2);
  if(time>HRS.gr&&d<6)for(const v of E)if(v!==e&&!v.gone&&v.st==='move'&&v.hr==='run'&&small(v)&&dst(v,e)<1.25){HRS.gr=time+rnd(2.0,1.1);stagger(v,.5,0,0,0);const b=toYaw(v,e);trip(v,Math.sin(b),Math.cos(b),1);v.hr='crawl';wc_('схватил за ногу');break}
  return[k?2.3:1.5,a,a]}
 case'br':/* heels against the stones, and it takes him all the same */if(d>7.5||e.hrT>3.2){e.hr='run';break}e.still=hrPose(e.ty,'br');e.stillN=6;e.im[1]+=Math.sin(e.clock*24)*dt*8;if(Math.random()<dt*14&&room(300))burst(1,e.x,.05,e.z,1.6,DST,.06,.4,3);return[3.0,ty+Math.PI,ty];
 case'beg':if(d>7){e.still=kneltP(e.ty);e.stillN=2;e.im[7]+=Math.sin(e.clock*17+e.slot)*dt*2;return[0,ty,ty]}e.hr='run'}
 if(d>8.5&&r<2.0||d>15){/* the wall is behind him: he presses himself to it and cannot look away */e.still=hrPose(e.ty,'wl');e.stillN=7;const s=e.clock*31+e.slot;e.im[3]+=Math.sin(s)*dt*7;e.im[1]+=Math.cos(s*.8)*dt*5;return[r>1.0?1.4:0,hub(e)+Math.PI,ty]}
 e.pnF-=dt;if(e.pnF<=0){e.pnF=rnd(3.0,1.4);if(d<8&&Math.random()<.5){const a=e.yaw;stagger(e,rnd(.6,.35),Math.sin(a),Math.cos(a),3.2);trip(e,Math.sin(a),Math.cos(a),1);if(Math.random()<.5)e.hr='crawl';SFX.thud(.6);return[0,a,a]}}
 let a=ty+Math.PI+e.pnA*(d>4?1:.4);if(r<2.6&&d<=8.5){/* along the wall, to the side that is farther from the mouth */const h=hub(e),s=angd(h,ty)>0?-1:1;a=h+s*mix(1.15,1.5,cl(r/2.6,0,1))}
 e.lookY=Math.sin(time*2.3+e.slot*1.7)>.45?ty:null;return[Math.min(5.8,Math.max(5.0,e.spd*1.32))*e.pnV,a,a]}
/* it is over. Those who lived do not believe it at once */
function hourOver(){let n=0;MN.dr=.7;for(const e of foes()){e.hr='';e.lastW=0;if(!small(e)||e.boss||!e.nrv)continue;const d=dst(e,P);e.nrv.im=0;e.nrv.fr=Math.max(e.nrv.fr,rnd(1.0,.6));if(d<9&&n<4&&!e.unarm&&e.st==='move'){n++;e.nrv.fr=1.1}else if(d<14&&e.st==='move'&&Math.random()<.5)grip_(e,'awe',rnd(1.3,.5))}}
