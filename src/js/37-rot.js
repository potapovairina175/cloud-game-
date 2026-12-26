/* ---------- the lord of decay ----------
   The third brother. For now only his body: nobody can choose him yet */
{const c1=[.030,.034,.022],c2=[.024,.026,.018];KD.dr9={...KD.h,sc:1.50,open:0,rz:[.175,.170,.150,.118],gs:.18,cloth:[c1,c2,[.040,.040,.028],c1,c1]};TY.dr9={...TY.dr8,h:2.6}}
IDLE.dr9=pose('pel=0,.900,.01;py=.10;pp=.04;cy=-.06;cp=.10;hy=-.04;hp=.10;fl=-.21,.095,.13;fr=.22,.095,-.10;yl=-.32;yr=.46;gr=.52,1.00,.30;bd=.20,.90,-.32;lh=-.55,.80,.20;lw=0;bl=.15,.4,.9');
let rotP=null;function rotLoad(){return rotP||(rotP=(async()=>{const A=JSON.parse(new TextDecoder().decode(await grab('art.json')))['9'];mkBody('dr9',A,await unpack(await grab(A.file),A.raw))})())}
GAIT.dr9=o=>{SP_.set(IDLE.dr9);const b=Math.sin(o.clock*1.1);SP_[1]+=.003*b;SP_[7]+=.010*b;return SP_};
if(window.TEST)window.rotLoad=rotLoad;
