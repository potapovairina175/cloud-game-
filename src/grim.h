/* ---------- a grim old world ----------
   Nobody here is clean of sin, and it is seen on them: what they took from the dead, what they swore, what was burnt into them.
   Included by sculpt.c twice: GRIM_SHAPES after the tools (hair, beards, trophies), GRIM_PAINT before paint(). UL is the letter of the unit. */
#ifdef GRIM_PAINT
#undef GRIM_PAINT
static int UL=0;
typedef struct{char l;V cl,me,go,ha;float d,bl;}PAL;/* cloth, metal, trim, hair; how much dirt, how much old blood */
static const PAL PALS[]={
 {'b',{.050,.064,.050},{.100,.104,.112},{.150,.105,.055},{.150,.128,.095},.55,.45},
 {'a',{.062,.058,.036},{.110,.104,.096},{.140,.100,.052},{.205,.180,.130},.75,.25},
 {'g',{.046,.056,.078},{.120,.122,.128},{.165,.118,.060},{.110,.076,.046},.60,.45},
 {'s',{.034,.033,.036},{.080,.080,.088},{.110,.086,.056},{.036,.034,.036},.60,.50},
 {'m',{.056,.038,.068},{.100,.096,.108},{.130,.098,.060},{.200,.196,.205},.45,.35},
 {'f',{.098,.030,.028},{.104,.098,.098},{.150,.104,.052},{.105,.036,.022},.50,.75},
 {'p',{.150,.134,.104},{.118,.096,.062},{.170,.122,.058},{.225,.205,.165},.80,.70},
 {'j',{.038,.060,.056},{.112,.114,.116},{.145,.104,.056},{.115,.042,.020},.65,.55},
 {'k',{.076,.036,.032},{.112,.112,.120},{.160,.112,.056},{.095,.066,.042},.50,.55},
 {'w',{.082,.076,.058},{.128,.122,.108},{.190,.130,.058},{.190,.184,.170},.45,.45},
 {'7',{.052,.018,.027},{.112,.080,.042},{.180,.122,.050},{.215,.190,.140},.35,.45},
 {'4',{.042,.044,.040},{.104,.108,.104},{.160,.112,.052},{.105,.016,.014},.50,.60},
 {'5',{.052,.056,.034},{.086,.074,.054},{.120,.092,.054},{.205,.200,.180},.85,.30},
 {'q',{.030,.040,.074},{.165,.176,.198},{.150,.156,.168},{.235,.244,.268},.35,.30},
 {'u',{.032,.036,.060},{.128,.136,.156},{.140,.112,.074},{.042,.040,.052},.40,.50},
 {'c',{.104,.066,.026},{.096,.090,.092},{.150,.106,.050},{.105,.066,.038},.85,.50},
 {'x',{.044,.044,.054},{.092,.088,.092},{.130,.094,.050},{.078,.054,.036},.75,.40},
 {'v',{.086,.056,.028},{.096,.088,.088},{.150,.104,.048},{.095,.020,.016},.65,.65},
 {'i',{.092,.054,.024},{.094,.088,.088},{.140,.100,.050},{.140,.122,.098},.85,.50},
 {'l',{.050,.047,.030},{.082,.078,.078},{.110,.082,.048},{.046,.036,.030},.90,.60},
 {'e',{.042,.034,.044},{.086,.080,.084},{.190,.128,.050},{.120,.100,.080},.60,.65},
 {'0',{.036,.046,.036},{.090,.078,.062},{.150,.102,.046},{.230,.218,.190},.80,.25},
 {'6',{.036,.042,.064},{.094,.090,.096},{.150,.106,.050},{.160,.146,.126},.70,.45},
 {'z',{.060,.040,.026},{.086,.080,.080},{.130,.092,.048},{.082,.040,.022},.75,.40},
 {'d',{.032,.030,.036},{.070,.068,.078},{.155,.106,.048},{.036,.032,.034},.45,.60},
 {'o',{.080,.070,.056},{.132,.130,.134},{.140,.106,.060},{.090,.070,.050},.65,.45},
 {'2',{.064,.015,.015},{.080,.074,.078},{.170,.112,.046},{.070,.050,.040},.40,.75},
 {'3',{.040,.050,.080},{.102,.096,.096},{.200,.136,.054},{.235,.226,.210},.45,.45},
 {'1',{.075,.055,.040},{.092,.084,.082},{.120,.088,.050},{.074,.050,.034},.80,.80}};
static const PAL*pal_(void){for(unsigned i=0;i<sizeof PALS/sizeof*PALS;i++)if(PALS[i].l==UL)return&PALS[i];return 0;}
static void grim_(const P*p,V w,float edge,float ao){const PAL*L=pal_();if(!L||flag==3)return;int m=p->mat;float l=(col.x+col.y+col.z)/3,n=ns(w,24),b=ns(add(w,v(4,7,2)),9),f=ns(add(w,v(8,3,6)),61);(void)edge;
 #define HUE(T,k) mul(T,l*(k)/((T.x+T.y+T.z)/3)*.45f+(k)*.55f*(.45f+1.1f*n))
 const float my=w.y+.20f*(b-.5f)+.10f*(n-.5f),mud=ss(.66f,.02f,my)*L->d,skirt=p->part==64?.35f*L->d*ss(.95f,.55f,my):0;
 if(m==LEAG&&UL!='1'){col=mix(col,HUE(L->cl,1.f),.88f);
  /* mended again and again: other cloth, other thread */float u_=atan2f(w.x,w.z)*2.4f+(p->part&(2|4)?w.x*9:0),y_=w.y*5.2f+.35f*sinf(u_*2.f);int iu=(int)floorf(u_),iy=(int)floorf(y_);float h_=h3(iu,iy,UL);if(h_>.80f&&p->part!=1){float a=u_-iu,c=y_-iy,e=fminf(fminf(a,1-a)*.42f,fminf(c,1-c)*.19f)-.030f-.012f*b;if(e>0){col=mul(h_>.90f?mix(col,v(.105f,.082f,.056f),.55f):mul(col,.55f),.85f+.3f*f);if(e<.0065f){float t_=(a*.42f+c*.19f)*62;t_-=floorf(t_);if(t_<.5f)col=v(.170f,.140f,.098f);else col=mul(col,.5f);}}}}
 if(m==ELS&&UL!='1'){col=mix(col,HUE(L->me,1.f),.86f);if(b>.60f)col=mix(col,v(.040f,.026f,.019f),.45f*ss(.60f,.78f,b));}
 if(m==ELG){V T=L->go;col=mix(col,HUE(T,.95f),.85f);if(f>.62f)col=mix(col,v(.050f,.070f,.052f),.55f*ss(.62f,.80f,f));}
 if(m==HAIR){float h=ns(v(w.x*5,w.y*.6f,w.z*5),52),g=ns(add(w,v(1,1,1)),17);col=mul(L->ha,.22f+1.15f*h);col=mul(col,.80f+.20f*ss(.15f,.8f,ao));if(g>.58f)col=mix(col,mul(v(.050f,.038f,.030f),.6f+h),.42f*ss(.58f,.76f,g));flag=flag==10?10:4;return;}
 if(m==GLOVE||m==LEATH)col=mul(col,.82f);
 /* the road, up to the knees and on every hem */{float k=m==ELS||m==ELG?.42f:m==SABRE||m==CRYS||m==BLK||m==FACE||m==IRON?0:.85f;V M_=mul(v(.060f,.046f,.034f),.45f+1.0f*f);if(mud+skirt>.01f&&(p->part&(8|16|64)))col=mix(col,M_,cl((mud+skirt)*k*(.45f+1.1f*n),0,.88f));}
 /* blood that was not washed off. Not a word is said about whose it is */if(m!=FACE&&m!=CRYS&&m!=BLK){float s=ns(add(w,v(2,2,9)),12)+.35f*(ns(add(w,v(6,1,3)),47)-.5f)+.05f*(p->part&(2|4)?1:0)-.06f*(w.z<0),k=ss(.735f-.11f*L->bl,.80f-.11f*L->bl,s);if(k>0){V B=mul(v(.052f,.0085f,.0070f),.5f+.9f*n);col=mix(col,B,k*(m==ELS||m==SABRE?.62f:.80f)*fminf(1,L->bl*1.8f));}}
}
#endif
#ifdef GRIM_SHAPES
#undef GRIM_SHAPES
/* one lock: thin at the root, full in the middle, ending in a point; no two alike */
static void lk_(V a,V b,V c,V d,float r,int n,int sd){V l=a;G=++GN;for(int i=1;i<=n;i++){float t=i/(float)n,u=1-t,t0=(i-1)/(float)n;V q=add(add(mul(a,u*u*u),mul(b,3*u*u*t)),add(mul(c,3*u*t*t),mul(d,t*t*t)));float w=.0065f*t*sinf(t*9+sd*1.7f),z=.0050f*t*cosf(t*7+sd*2.3f);q=add(q,v(w,0,z));
 #define LW(t) (r*(.62f+.62f*sinf(.35f+(t)*2.2f))*(1-.86f*powf(t,2.4f)))
 cone(HAIR,l,q,LW(t0),LW(t),Z_);l=q;}G=0;}
/* a beard as it grows on a man who has slept in his mail: st 0 full and tangled, 1 short and grizzled, 2 only the lip, long and hanging. L how long, y0 where the chin is */
static void beard_(V hd,M Hm,int st,float L,int sd){
 if(st!=2)for(int r=0;r<3;r++)for(int k=0;k<15-2*r;k++){float n_=14-2*r,x=(k-n_/2)*.0092f,ab=fabsf(x),h=h3(k,r,sd),g=h3(k,r+5,sd),le=L*(.55f+.65f*h)*(1-5.5f*ab)*(r==2?.75f:1);V a=HD(x,-.050f-.05f*ab-.010f*r,.086f-.50f*ab+.004f*r);
   lk_(a,add(a,tr(Hm,v(x*.25f,-.030f,.022f))),add(a,tr(Hm,v(x*.30f+.016f*(g-.5f),-le*.62f,.026f-.010f*g))),add(a,tr(Hm,v(-x*(st?.0f:.35f)+.034f*(g-.5f),-le,.004f+.020f*(h-.5f)))),.0118f-.0012f*r,st?4:6,k*3+r+sd);}
 for(int e=-1;e<=1;e+=2)for(int k=0;k<3;k++){float h=h3(k,e+4,sd),le=st==2?L*(.8f+.4f*h):.050f+.022f*h;V a=HD(e*(.004f+.005f*k),-.036f-.002f*k,.094f-.002f*k);lk_(a,HD(e*(.022f+.004f*k),-.038f,.100f-.003f*k),HD(e*(.036f+.006f*k),-.052f-le*.45f,.092f-.004f*k),HD(e*(.038f+.007f*k),-.050f-le,.080f),.0088f,st==2?6:4,k+e+sd);}}
/* a small skull that was somebody. up: where its crown looks, m.z where it stares */
static void skul_(V c,M m,float s){G=++GN;ell(BONE,add(c,mul(m.y,s*.10f)),m,s*.72f,s*.72f,s*.86f,-9);box(BONE,add(c,add(mul(m.y,-s*.55f),mul(m.z,s*.38f))),m,s*.40f,s*.30f,s*.34f,s*.14f);G=0;for(int e=-1;e<=1;e+=2)ell(BLK,add(c,add(mul(m.x,e*s*.30f),add(mul(m.y,-s*.10f),mul(m.z,s*.72f)))),m,s*.21f,s*.23f,s*.20f,-9);ell(BLK,add(c,add(mul(m.y,-s*.40f),mul(m.z,s*.80f))),m,s*.09f,s*.14f,s*.10f,-9);for(int k=0;k<4;k++)cone(BLK,add(c,add(mul(m.x,(k-1.5f)*s*.17f),add(mul(m.y,-s*.58f),mul(m.z,s*.74f)))),add(c,add(mul(m.x,(k-1.5f)*s*.17f),add(mul(m.y,-s*.80f),mul(m.z,s*.70f)))),s*.030f,s*.026f,X_);}
/* teeth on a cord round the neck */
static void teeth_(V ch,M Cm,float w,int n,float L,int sd){n=n*3/4+1;for(int k=0;k<n;k++){float a=(k-(n-1)*.5f)*(1.9f/n),h=h3(k,3,sd);V q=CH(sinf(a)*.122f*w,.158f-.066f*cosf(a),.030f+.100f*cosf(a)*w);cone(BONE,q,add(q,tr(Cm,v(.006f*(h-.5f),-L*(.7f+.6f*h),.012f))),.0100f,.0022f,Z_);if(k){float a0=a-1.9f/n;cone(GLOVE,CH(sinf(a0)*.122f*w,.158f-.066f*cosf(a0),.030f+.100f*cosf(a0)*w),q,.0066f,.0066f,Z_);}}}
/* dry fingers, keys, hair of the slain: whatever hangs from a belt. k: 0 bones, 1 hair, 2 keys */
static void belt_(V c,M Pm,int kind,int n,int sd){for(int k=0;k<n;k++){float h=h3(k,7,sd);V a=add(c,tr(Pm,v((k-(n-1)*.5f)*.020f,-.004f*k,0))),b=add(a,tr(Pm,v(.010f*(h-.5f),-.050f-.030f*h,.006f)));
 if(kind==0){cone(GLOVE,a,add(a,tr(Pm,v(0,-.020f,0))),.0050f,.0050f,X_);V q=add(a,tr(Pm,v(0,-.020f,0)));cone(BONE,q,mix(q,b,.58f),.0092f,.0072f,Z_);cone(BONE,mix(q,b,.55f),b,.0082f,.0046f,Z_);}
 else if(kind==1)lk_(a,add(a,tr(Pm,v(0,-.05f,.010f))),add(a,tr(Pm,v(.012f*(h-.5f),-.12f,.012f))),add(a,tr(Pm,v(.030f*(h-.5f),-.17f-.07f*h,.004f))),.0125f,5,k+sd);
 else{ring(IRON,a,mm(Pm,eul(.4f*k,1.57f,0)),.0150f,.0150f,.0052f,0);cone(IRON,a,b,.0066f,.0066f,Z_);box(IRON,add(b,tr(Pm,v(.008f,.006f,0))),Pm,.013f,.010f,.0055f,.001f);}}}
/* links from a to b that sag */
static void chain_(V a,V b,float sag,int n){n=n*2/3+1;V l=a;for(int k=1;k<=n;k++){float t=k/(float)n;V q=add(mix(a,b,t),v(0,-sag*4*t*(1-t),0));cone(IRON,l,q,.0072f,.0072f,Z_);M m=fr(nrm(sub(q,l)),Z_);ell(IRON,mix(l,q,.5f),m,k&1?.0165f:.0085f,len(sub(q,l))*.42f,k&1?.0085f:.0150f,-9);l=q;}}/* one iron body with the shape of links: thin rings fall to pieces when the shape is made light */
/* a vow on parchment under a drop of wax */
static void vow_(V c,M m,float l){tass(BONE,c,m,.026f,l,2.f,2,1);ell(LEATH,add(c,mul(m.z,.006f)),m,.013f,.013f,.006f,-9);}
/* linen bound round a limb, over and over */
static void wrap_(int mat,V a,V b,float r0,float r1,int n,V zf){M m=fr(sub(a,b),zf);for(int k=0;k<n;k++){float t=(k+.5f)/n;ring(mat,mix(a,b,t),mm(m,eul(0,.20f*(k&1?1:-1),.16f*(k%3-1))),r0+(r1-r0)*t,r0+(r1-r0)*t,.0052f,.0085f);}}
/* what is on the elves. Called at the end of elf() */
static void sinE(V ch,M Cm,V hd,M Hm,Pose p,M Pm,V le,V lh,V zf){(void)zf;
 PT=32;switch(UL){
 case'b':teeth_(ch,Cm,1.f,9,.030f,2);PT=64;belt_(PE(-.112f,.045f,.085f),Pm,1,4,3);belt_(PE(.100f,.050f,.095f),Pm,0,4,1);break;
 case'a':for(int k=0;k<11;k++){float a=k*.571f;pelt(CH(sinf(a)*.128f,.178f+.012f*(k&1),cosf(a)*.090f-.016f),mm(Cm,eul(a,.55f,0)),.056f,.050f,.046f,-9);}teeth_(ch,Cm,1.02f,7,.040f,5);PT=64;belt_(PE(-.118f,.045f,.078f),Pm,0,5,9);skul_(PE(.128f,-.030f,.082f),mm(Pm,eul(.7f,.1f,0)),.034f);PT=4;wrap_(LEAG,mix(le,lh,.25f),mix(le,lh,.62f),.040f,.036f,6,Z_);break;
 case'g':chain_(CH(-.105f,.165f,.070f),CH(.105f,.165f,.070f),.085f,11);PT=64;belt_(PE(.104f,.045f,.090f),Pm,1,5,6);break;
 case's':teeth_(ch,Cm,.98f,11,.026f,7);PT=64;belt_(PE(-.098f,.050f,.098f),Pm,0,6,4);break;
 case'm':/* ribs of a beast stand round her neck */for(int e=-1;e<=1;e+=2)for(int k=0;k<4;k++){float a=e*(.75f+.52f*k);V A=CH(sinf(a)*.120f,.165f,cosf(a)*.085f-.020f);hornc(BONE,A,add(A,tr(Cm,v(sinf(a)*.060f,.060f,cosf(a)*.050f))),add(A,tr(Cm,v(sinf(a)*.080f,.150f,cosf(a)*.050f))),add(A,tr(Cm,v(sinf(a)*.030f,.220f-.018f*k,cosf(a)*.010f))),.0125f,6);}skul_(CH(0,.085f,.116f),Cm,.036f);teeth_(ch,Cm,1.f,8,.034f,3);PT=64;belt_(PE(.105f,.045f,.085f),Pm,0,5,2);break;
 case'f':teeth_(ch,Cm,1.02f,7,.028f,8);PT=64;belt_(PE(-.108f,.050f,.088f),Pm,1,6,8);break;
 case'p':/* he put out his own eyes, to see only the light. The rope of a penitent, the chain he wears for all the others */PT=1;G=++GN;for(int k=0;k<2;k++)ring(GLOVE,HD(0,.0105f*(k-.5f)+.005f,-.002f),mm(Hm,eul(0,.05f*(k-.5f),.05f*(k&1?1:-1))),.0735f,.0835f,.0058f,.0075f);G=0;for(int e=-1;e<=1;e+=2)ell(BLK,HD(e*.0290f,.004f,.0850f),Hm,.0105f,.0075f,.0065f,-9);
  for(int k=0;k<2;k++)lk_(HD(-.030f,.010f,-.085f),HD(-.045f-.02f*k,-.04f,-.115f),HD(-.055f-.02f*k,-.11f,-.112f),HD(-.045f-.03f*k,-.19f,-.100f),.010f,6,k);PT=32;for(int k=0;k<12;k++){float a=k*.5236f;V b=CH(sinf(a)*.160f,.120f+.012f*(k&1),cosf(a)*.120f);cone(LEAG,CH(sinf(a)*.060f,.205f,cosf(a)*.055f),b,.030f,.036f,Z_);cone(LEAG,b,add(b,tr(Cm,v(sinf(a)*.010f,-.050f-.022f*(k%3),cosf(a)*.010f))),.034f,.006f,Z_);}chain_(CH(-.115f,.120f,.105f),CH(.115f,.120f,.105f),.120f,12);PT=64;strand_(LEATH,PE(-.02f,.060f,.150f),PE(-.03f,-.05f,.168f),PE(-.01f,-.12f,.170f),PE(-.03f,-.22f,.165f),.0090f,8);break;
 case'j':for(int k=0;k<8;k++){float a=-2.6f+k*.42f;pelt(CH(sinf(a)*.140f,.172f+.010f*(k&1),cosf(a)*.092f-.018f),mm(Cm,eul(a,.6f,0)),.060f,.058f,.048f,-9);}teeth_(ch,Cm,1.f,8,.034f,11);PT=64;belt_(PE(.104f,.048f,.090f),Pm,1,4,12);belt_(PE(-.110f,.048f,.080f),Pm,0,3,12);break;
 case'k':chain_(CH(-.120f,.160f,.080f),CH(.090f,-.020f,.125f),.030f,11);skul_(CH(.090f,-.050f,.128f),mm(Cm,eul(.3f,0,0)),.034f);PT=64;belt_(PE(-.120f,.045f,.085f),Pm,1,5,14);break;
 case'w':for(int e=-1;e<=1;e+=2){PT=1;chain_(HD(e*.20f,.305f,.0f),HD(e*.20f,.180f,.0f),0,6);skul_(HD(e*.20f,.150f,.0f),mm(Hm,eul(e*.4f,0,0)),.032f);}PT=32;for(int k=0;k<13;k++){float a=k*.4833f;pelt(CH(sinf(a)*.185f,.190f+.014f*(k&1),cosf(a)*.120f-.024f),mm(Cm,eul(a,.6f,0)),.074f,.062f,.056f,-9);}PT=64;belt_(PE(.115f,.045f,.095f),Pm,1,6,15);break;
 case'7':/* a collar of thorns that draws a little blood; what was left of her rivals hangs at her side */for(int k=0;k<13;k++){float a=k*.4833f;V q=CH(sinf(a)*.058f,.215f+.008f*(k&1),cosf(a)*.056f);cone(IRON,q,add(q,tr(Cm,v(sinf(a)*.034f,.022f*(k&1?1:-.4f),cosf(a)*.034f))),.0062f,.0008f,Z_);}ring(IRON,CH(0,.218f,0),Cm,.057f,.055f,.0062f,.006f);PT=64;chain_(PE(-.120f,.045f,.090f),PE(.120f,.045f,.090f),.070f,13);for(int k=0;k<3;k++)skul_(PE((k-1)*.082f,-.052f+.022f*abs(k-1),.142f),mm(Pm,eul((k-1)*.3f,0,0)),.030f);break;
 case'4':chain_(CH(-.140f,.150f,.080f),CH(.140f,.150f,.080f),.110f,13);for(int k=0;k<3;k++)skul_(CH((k-1)*.075f,.030f+.030f*abs(k-1),.146f-.012f*abs(k-1)),mm(Cm,eul((k-1)*.4f,0,0)),.032f);PT=64;belt_(PE(-.118f,.045f,.092f),Pm,1,7,16);break;
 case'5':for(int k=0;k<3;k++)skul_(CH(-.075f+.075f*k,.010f-.030f*(k&1),.140f),mm(Cm,eul((k-1)*.35f,.1f,.15f*(k-1))),.034f);teeth_(ch,Cm,1.1f,11,.046f,17);PT=64;for(int k=0;k<9;k++){float a=(k-4)*.42f;V q=PE(sinf(a)*.165f,.020f,cosf(a)*.150f);strand_(ROOTM,q,add(q,v(.01f,-.10f,.01f)),add(q,v(-.01f,-.22f,.02f)),add(q,v(.012f*(k&1?1:-1),-.34f-.05f*(k%3),.012f)),.0095f,7);}break;
 case'q':PT=64;belt_(PE(.100f,.048f,.090f),Pm,0,5,18);break;
 case'u':teeth_(ch,Cm,1.f,9,.030f,19);PT=64;belt_(PE(-.105f,.048f,.088f),Pm,1,6,19);break;}
 G=0;PT=4;}
/* what is on the men. Called at the end of man() */
static void sinM(V ch,M Cm,V hd,M Hm,Pose p,M Pm,float w){PT=32;
 switch(UL){
 case'c':PT=1;beard_(hd,Hm,0,.200f,1);/* one eye he left at some other wall */ell(GLOVE,HD(-.0295f,.005f,.084f),mm(Hm,eul(-.35f,0,.1f)),.0185f,.0165f,.0080f,-9);PT=32;teeth_(ch,Cm,1.12f,7,.026f,21);PT=64;belt_(PE(-.10f,.045f,.125f),Pm,0,4,21);break;
 case'x':PT=1;beard_(hd,Hm,2,.120f,4);beard_(hd,Hm,1,.050f,4);PT=32;{M L_=mm(Cm,eul(.10f,-.06f,.05f));vow_(CH(.085f,.120f,.138f),L_,.130f);}PT=64;belt_(PE(-.11f,.045f,.125f),Pm,2,4,22);break;
 case'v':chain_(CH(-.150f,.150f,.110f),CH(.150f,.150f,.110f),.110f,13);PT=64;belt_(PE(-.13f,.040f,.125f),Pm,2,6,23);skul_(PE(.115f,-.030f,.150f),mm(Pm,eul(.5f,0,0)),.036f);break;
 case'i':PT=1;beard_(hd,Hm,1,.085f,7);PT=32;teeth_(ch,Cm,1.12f,9,.024f,24);PT=64;belt_(PE(.10f,.045f,.128f),Pm,1,4,24);break;
 case'l':PT=1;beard_(hd,Hm,0,.170f,9);PT=32;teeth_(ch,Cm,1.25f,11,.042f,25);PT=64;belt_(PE(.06f,.040f,.140f),Pm,0,6,25);skul_(PE(-.090f,-.030f,.142f),mm(Pm,eul(-.4f,0,0)),.034f);break;
 case'e':/* iron on himself first */chain_(CH(-.150f,.100f,.110f),CH(.150f,.020f,.125f),.060f,14);chain_(CH(.150f,.100f,.110f),CH(-.150f,-.020f,.125f),.060f,14);for(int k=0;k<3;k++)vow_(CH(-.075f+.075f*k,-.045f-.012f*(k&1),.146f),mm(Cm,eul((k-1)*.4f,-.05f,.05f*(k-1))),.150f+.03f*k);PT=64;for(int k=0;k<4;k++)cone(IRON,PE(.080f+.018f*k,.030f,.130f-.012f*k),PE(.085f+.020f*k,-.110f,.140f-.014f*k),.0075f,.0012f,Z_);break;
 case'0':PT=1;beard_(hd,Hm,0,.230f,12);break;
 case'6':PT=1;beard_(hd,Hm,0,.190f,14);PT=64;belt_(PE(-.10f,.040f,.130f),Pm,0,4,26);break;
 case'z':PT=32;teeth_(ch,Cm,1.20f,9,.040f,27);break;
 case'd':chain_(CH(-.140f,.160f,.105f),CH(.120f,-.030f,.150f),.030f,13);PT=64;skul_(PE(.120f,-.045f,.155f),mm(Pm,eul(.5f,0,0)),.040f);belt_(PE(-.125f,.040f,.130f),Pm,1,6,28);break;
 case'o':for(int k=0;k<2;k++)vow_(CH(-.080f+.120f*k,.060f-.03f*k,.158f),mm(Cm,eul(-.2f+.4f*k,-.06f,.06f)),.170f);PT=64;belt_(PE(.12f,.040f,.135f),Pm,2,6,29);break;
 case'2':chain_(CH(-.120f,.120f,.130f),CH(.120f,.120f,.130f),.130f,14);PT=64;belt_(PE(-.10f,.045f,.150f),Pm,2,5,30);break;
 case'3':/* the crowns he took: each with the head it was on */PT=64;chain_(PE(-.150f,.040f,.120f),PE(.150f,.040f,.120f),.080f,15);for(int k=0;k<3;k++)skul_(PE((k-1)*.095f,-.075f+.026f*abs(k-1),.172f),mm(Pm,eul((k-1)*.35f,0,0)),.038f);break;
 case'1':chain_(CH(-.30f,.170f,.170f),CH(.30f,.120f,.170f),.200f,15);for(int k=0;k<5;k++)skul_(CH((k-2)*.110f,-.010f+.028f*(k-2)*(k-2),.262f-.012f*(k-2)*(k-2)),mm(Cm,eul((k-2)*.25f,0,.1f*(k-2))),.052f);break;}
 (void)w;G=0;}
#endif
