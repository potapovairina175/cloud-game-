/* ---------- the lord of decay ----------
   The third brother. For now only his body: nobody can choose him yet */
{const c1=[.030,.034,.022],c2=[.024,.026,.018];KD.dr9={...KD.h,sc:1.46,open:0,rz:[.175,.170,.150,.118],gs:.18,cloth:[c1,c2,[.040,.040,.028],c1,c1]};TY.dr9={...TY.dr8,h:2.6}}
IDLE.dr9=pose('pel=0,.925,0;py=.12;pp=0;cy=-.06;cp=-.02;hy=-.04;hp=.05;fl=-.15,.095,.10;fr=.17,.095,-.10;yl=-.22;yr=.42;gr=.52,1.13,.20;bd=.10,-.985,.14;lh=-.50,.80,.18;lw=0;bl=.15,.4,.9');
let rotP=null;function rotLoad(){return rotP||(rotP=(async()=>{const A=JSON.parse(new TextDecoder().decode(await grab('art.json')))['9'];mkBody('dr9',A,await unpack(await grab(A.file),A.raw))})())}
GAIT.dr9=o=>{SP_.set(IDLE.dr9);const b=Math.sin(o.clock*1.1);SP_[1]+=.003*b;SP_[7]+=.010*b;return SP_};
if(window.TEST)window.rotLoad=rotLoad;
