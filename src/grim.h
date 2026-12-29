/* ---------- a grim old world ----------
   Nobody here is clean of sin, and it is seen on them: what they took from the dead, what they swore, what was burnt into them.
   Included by sculpt.c twice: GRIM_SHAPES after the tools (hair, beards, trophies), GRIM_PAINT before paint(). UL is the letter of the unit. */
#ifdef GRIM_PAINT
#undef GRIM_PAINT
static int UL;
/* where cloth is bent it creases: aslant, gathered at the joints, dying out along the limb; elsewhere it hangs in long soft folds. 0 the bottom of a fold, 1 its back */
static float fold_(const P*p,V q,V w){if(p->t==MANT&&MNS[(int)p->a].fo!=3){sd(p,w);float R_=sqrtf(q.x*q.x+q.z*q.z)+1e-5f,sx=q.x/R_,cz=q.z/R_,a=atan2f(q.x,q.z);const MNT*o=&MNS[(int)p->a];if(o->fo==2){float r=wnd_(q,a,sx,cz);return cl(.12f+.95f*powf(fabsf(sinf(r)),.7f)+.30f*(ns(v(sx*9,mr_*30,cz*9),1)-.5f),0,1);}
  /* it hangs from the throat: folds run down and outwards and open towards the hem */float u=ns(v(sx*4.6f+4,mr_*3.f,cz*4.6f),1.6f),u2=ns(v(sx*10+1,mr_*7,cz*10),1.3f);return cl(.60f+(1.05f*(u-.5f)+.50f*(u2-.5f))*ss(.10f,.65f,mu_),0,1);}
 if(p->t==SKRT){float Rr=sqrtf(q.x*q.x+q.z*q.z)+1e-5f,sx=q.x/Rr,cz=q.z/Rr,t=cl(-q.y/p->d,0,1),u=ns(v(sx*5.2f+4,q.y*1.9f,cz*5.2f),1.7f),u2=ns(v(sx*11+1,q.y*5,cz*11),1.3f),h=.5f+.5f*sinf(q.y*58+5*ns(v(sx*2,q.y*3,cz*2),2));/* pulled together under the belt, falling free below it */return cl(.5f+1.25f*(u-.5f)+.55f*(u2-.5f)+.34f*ss(.30f,.0f,t)*(h*h-.4f),0,1);}
 float a=atan2f(q.x,q.z);if(p->t==CONE&&p->a>.12f){float t=cl(q.y/p->a,0,1),e=fmaxf(ss(.42f,.04f,t),ss(.60f,.97f,t)),y=q.y*66+2.6f*sinf(a+q.y*8)+3.2f*ns(v(a*.9f,q.y*7,3),1),c=.5f+.5f*sinf(y),k=ss(.22f,.55f,ns(v(a*1.1f,q.y*10,5),1)),d=ns(v(a*2.8f,q.y*3.2f,1),1);return cl(.5f+(d-.5f)*.9f*(1-.6f*e)+(c*c-.45f)*e*k*.95f,0,1);}
 /* on the body it hangs from the shoulders and is gathered under the belt: narrow deep creases between broad soft backs, none of them the whole way */
 if(UL!='1'&&(p->t==TORS||p->t==MANT)){/* cloth is smooth where nothing pulls at it. It is pulled at the armpit, from the shoulder to the breast, and by the belt */
  float ax=fabsf(w.x),dx=.150f-ax,dy=w.y-1.325f,r=sqrtf(dx*dx+dy*dy+w.z*w.z*.35f),an=atan2f(dy,dx+.02f),g=expf(-r*r/(.105f*.105f)),k1=sinf(an*3.6f+2.2f*(ns(v(w.x*9,w.y*9,w.z*9+3),1)-.5f))*ss(.030f,.085f,r),
   u=ns(v(w.x*7+3,w.y*2.2f,w.z*7),1.5f),b=ss(1.115f,.985f,w.y),k2=1-powf(fabsf(sinf(atan2f(w.x,w.z)*7.5f+3.f*(ns(v(w.x*5,w.y*6,w.z*5),1)-.5f))),.6f),
   dg=(w.y-1.36f)*.80f+ax*1.05f,k3=expf(-powf((dg-.02f)/.055f,2))*sinf(dg*105.f+3.f*ns(v(w.x*8,w.y*8,1),1))*ss(1.18f,1.27f,w.y)*ss(1.44f,1.36f,w.y);
  return cl(.64f+.42f*(u-.5f)+.17f*g*k1+.11f*k3-.62f*b*(k2-.22f),0,1);}
 {float a=atan2f(w.x,w.z),x=a*4.6f+3.4f*(ns(v(a*1.3f,w.y*4.2f,3),1)-.5f)+1.6f*(ns(v(a*3.1f,w.y*9,7),1)-.5f),r=powf(fabsf(sinf(x)),.55f),k=ss(.20f,.62f,ns(v(a*2.1f,w.y*5.5f,11),1)),h=.5f+.5f*sinf(w.y*52+3.f*sinf(a*1.5f)+4*ns(v(a*1.6f,w.y*5,2),1)),g=ss(1.16f,1.00f,w.y)*ss(.90f,.98f,w.y);
  return cl(.62f+(r-.70f)*(.45f+.75f*k)+.30f*g*(h*h-.4f),0,1);}}
typedef struct{char l;V cl,me,go,ha;float d,bl;}PAL;/* cloth, metal, trim, hair; how much dirt, how much old blood */
static const PAL PALS[]={
 {'b',{.050,.064,.050},{.100,.104,.112},{.150,.105,.055},{.150,.128,.095},.55,.45},
 {'a',{.062,.058,.036},{.110,.104,.096},{.140,.100,.052},{.205,.180,.130},.75,.25},
 {'g',{.046,.056,.078},{.120,.122,.128},{.165,.118,.060},{.110,.076,.046},.60,.45},
 {'s',{.034,.033,.036},{.080,.080,.088},{.110,.086,.056},{.036,.034,.036},.60,.50},
 {'m',{.056,.038,.068},{.100,.096,.108},{.130,.098,.060},{.200,.196,.205},.45,.35},
 {'f',{.098,.030,.028},{.104,.098,.098},{.150,.104,.052},{.066,.030,.021},.50,.75},
 {'p',{.108,.088,.060},{.118,.096,.062},{.170,.122,.058},{.225,.205,.165},.80,.70},
 {'j',{.038,.060,.056},{.112,.114,.116},{.145,.104,.056},{.070,.033,.019},.65,.55},
 {'k',{.076,.036,.032},{.112,.112,.120},{.160,.112,.056},{.095,.066,.042},.50,.55},
 {'w',{.082,.076,.058},{.128,.122,.108},{.190,.130,.058},{.190,.184,.170},.45,.45},
 {'7',{.052,.018,.027},{.112,.080,.042},{.180,.122,.050},{.215,.190,.140},.35,.45},
 {'4',{.042,.044,.040},{.104,.108,.104},{.160,.112,.052},{.058,.018,.016},.50,.60},
 {'5',{.052,.056,.034},{.086,.074,.054},{.120,.092,.054},{.205,.200,.180},.85,.30},
 {'q',{.030,.040,.074},{.165,.176,.198},{.150,.156,.168},{.235,.244,.268},.35,.30},
 {'u',{.032,.036,.060},{.128,.136,.156},{.140,.112,.074},{.042,.040,.052},.40,.50},
 {'c',{.104,.066,.026},{.096,.090,.092},{.150,.106,.050},{.105,.066,.038},.85,.50},
 {'x',{.044,.044,.054},{.092,.088,.092},{.130,.094,.050},{.078,.054,.036},.75,.40},
 {'v',{.086,.056,.028},{.096,.088,.088},{.150,.104,.048},{.056,.020,.016},.65,.65},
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
/* what the coat is made of: 0 rough wool, 1 linen, 2 dense broadcloth, 3 leather */
static int stuff_(const P*p){if((p->t==TORS||p->t==MANT&&MNS[(int)p->a].fo==3)&&UL&&strchr("alsx",UL))return 3;if(p->t==MANT&&MNS[(int)p->a].fo==3)return UL&&strchr("pjf",UL)?1:UL&&strchr("mq7e",UL)?2:0;if(p->t==MANT||p->g==3)return UL=='m'?2:UL=='p'||UL=='j'?1:0;return UL&&strchr("pjf",UL)?1:UL&&strchr("mq7ew2",UL)?2:0;}
static const PAL*pal_(void){for(unsigned i=0;i<sizeof PALS/sizeof*PALS;i++)if(PALS[i].l==UL)return&PALS[i];return 0;}
/* Ordinary soldiers of a dark age. No blotches: every mark has its reason. Rust sits where water stands, wear on the edges, mud below, sweat and soot in the folds.
   Colour is told by the stuff itself, not by what lay under it: so cloth is dull and even, steel is even and bright only on its edge. */
static void grim_(const P*p,V w,float edge,float ao){const PAL*L=pal_();if(!L||flag==3)return;int m=p->mat;V q=itr(p->m,sub(w,p->c));float n=ns(w,24),b=ns(add(w,v(4,7,2)),7),f=ns(add(w,v(8,3,6)),75),st=ns(v(w.x*3,w.y*.35f,w.z*3),46),cre=ss(.75f,.22f,ao),ed=cl(edge,0,1);
 const float my=w.y+.10f*(b-.5f)+.06f*(n-.5f),mud=ss(.42f,.04f,my)*L->d;
 if(m==LEAG&&UL!='1'){flag=1;float fo=fold_(p,q,w);{float l_=(L->cl.x+L->cl.y+L->cl.z)/3;V b_=mul(mix(L->cl,v(l_,l_*.98f,l_*.95f),.10f),1.08f);/* three plain tones on a man: the coat, darker and browner legs, a mantle of its own */if(p->part&(8|16))b_=mix(mul(b_,.55f),v(.040f,.033f,.026f),.62f);if(p->part==32&&(p->t==MANT&&UL!='m'&&UL!='a'&&UL!='p'&&UL!='2'&&UL!='e'&&MNS[(int)p->a].fo!=3||p->g==3&&UL!='a')||p->part==32&&p->t==RING&&UL!='p')b_=mix(mul(b_,.62f),v(.050f,.038f,.027f),.45f);col=mul(b_,.86f*(.36f+.96f*fo+.16f*n+.10f*st));}{int k=stuff_(p);
   if(k==0){/* wool: thick, uneven, full of nap */float a=ns(add(w,v(1,5,2)),120),c=ns(add(w,v(3,2,8)),44);col=mul(col,.70f+.36f*a+.24f*c);if(a>.80f)col=add(mul(col,1.12f),v(.007f,.006f,.005f));}
   else if(k==1){/* linen: slubs along and across, creased, bleached on the backs */float a=ns(v(w.x*14,w.y*190,w.z*14),1),c=ns(v(w.x*150,w.y*11,w.z*150),1);col=mul(col,.74f+.28f*a+.24f*c);col=mix(col,mul(col,1.30f),ss(.60f,.85f,fo));}
   else if(k==2){/* broadcloth: close and smooth, deep in the folds, a dull gleam on their backs */col=mul(col,.80f+.44f*fo*fo);if(fo>.66f)col=add(col,mul(v(.012f,.012f,.014f),(fo-.66f)*3));}
   else{/* leather: brown under the dye, cracked where it bends, worn pale on the edges */float cr_=fabsf(ns(add(w,v(7,3,1)),34)-.5f),pa=ns(add(w,v(2,9,4)),9);V b_=mix(mul(L->cl,.80f),v(.066f,.043f,.028f),.62f);col=mul(b_,.62f+.40f*fo+.30f*pa);col=mix(col,v(.118f,.084f,.056f),.34f*ss(.62f,.82f,pa+.18f*(f-.5f)));if(cr_<.045f)col=mul(col,.66f);
    if((UL=='a'||UL=='l')&&w.z>0){/* it closes in front and is laced */float x=w.x+.004f*(n-.5f),ax=fabsf(x),t=(w.y-.99f)/.034f,j=t-floorf(t);if(ax<.0042f)col=mul(col,.22f);else if(ax<.021f&&w.y<1.345f){float e=fabsf(ax-.019f*fabsf(2*j-1));if(e<.0042f)col=mul(v(.150f,.112f,.070f),.75f+.5f*f);else if(e<.0075f)col=mul(col,.45f);}else if(ax<.0275f)col=mul(col,1.30f);else if(ax<.0310f)col=mul(col,.50f);}
    float ys=fabsf(w.x)-.112f-.05f*(1.36f-w.y);if(w.y>1.06f&&fabsf(ys)<.0026f)col=mul(col,.42f);}}
  /* a sleeve is sewn into the coat */if(p->t==TORS){float e=fabsf(fabsf(w.x)-.134f*(KIND_MAN?1.12f:1.f)+.10f*(w.y-1.34f));if(w.y>1.22f&&e<.0026f)col=mul(col,.45f);}
  if(p->t==MANT&&p->mat==LEAG){sd(p,w);const MNT*o=&MNS[(int)p->a];if(o->fo<2){if(sr_<.011f)col=mul(col,.70f+.5f*f);else if(sr_<.0135f)col=mul(col,.45f);}}
  if(UL=='p'&&(p->part&(32|64|2|4)))col=mul(col,.74f);
  /* the coat above the belt and below it is one cloth */if(UL&&strchr("pq0me75l",UL)){if(p->t==SKRT)col=mul(col,.80f);else if(p->part&(1|2|4|32))col=mul(col,1.20f);}
  if(UL=='p'&&w.z>-.06f&&w.y>.95f&&(p->t==TORS||p->t==MANT)){/* one half of the robe is laid over the other; a long stole hangs from the shoulders */
   if(p->t==TORS&&w.z>0){float e=(w.x-.86f*(w.y-1.31f))*.76f;if(e>0&&e<.0045f)col=mul(col,.28f);else if(e<=0&&e>-.017f)col=mul(col,e>-.0145f?1.22f:.62f);}
   if(w.z>.012f||p->t==MANT&&w.y>1.36f){   float e=.0245f-fabsf(fabsf(w.x)-.061f-.10f*fmaxf(w.y-1.36f,0))+.0015f*(b-.5f);if(e>0){col=mul(v(.232f,.196f,.128f),(.46f+.62f*fo+.16f*n)*(1-.5f*cre));if(e<.0040f)col=mul(col,.34f);else if(e<.0078f)col=mul(v(.150f,.040f,.026f),.7f+.4f*f);float y_=fabsf(w.y-1.235f),x_=fabsf(fabsf(w.x)-.061f);if(x_<.0028f&&y_<.020f||x_<.0105f&&fabsf(w.y-1.241f)<.0028f)col=v(.120f,.030f,.020f);}else if(e>-.007f)col=mul(col,.42f);}}
  /* faded where it is rubbed, dark in the folds */col=mix(col,add(mul(col,1.35f),v(.012f,.011f,.009f)),.55f*ed);col=mul(col,1-.52f*cre);
  if(p->t==CONE&&p->a>.12f){/* a seam down the side, sewn by hand */float a=atan2f(q.x,q.z),e=fabsf(fabsf(a)-1.5708f)*p->b;if(e<.0030f)col=mul(col,.50f);else if(e<.0062f){float t=q.y*70;t-=floorf(t);if(t<.45f)col=add(mul(col,1.25f),v(.020f,.017f,.012f));}}
  if(p->t==SKRT&&p->d>.30f&&q.z>0&&p->part==64&&UL&&strchr("mpq75e0lx2",UL)){/* the panel in front, of another cloth, sewn along its edges */static const struct{char c;V v;float a,b;}PC[]={{'m',{.060f,.034f,.080f},.085f,.185f},{'p',{.165f,.138f,.088f},.085f,.185f},{'q',{.030f,.040f,.086f},.085f,.185f},{'7',{.052f,.012f,.021f},.105f,.240f},{'5',{.046f,.054f,.024f},.085f,.190f},{'e',{.074f,.050f,.024f},.075f,.120f},{'0',{.044f,.074f,.050f},.090f,.165f},{'l',{.076f,.062f,.032f},.070f,.085f},{'x',{.050f,.066f,.108f},.070f,.085f},{'2',{.082f,.014f,.013f},.090f,.150f}};
   for(int k=0;k<10;k++)if(PC[k].c==UL){float t=cl(-q.y/p->d,0,1),e=PC[k].a+(PC[k].b-PC[k].a)*t-fabsf(q.x)+.004f*(b-.5f);if(e>0){V c_=mul(PC[k].v,1.05f);c_=mul(c_,(.40f+.98f*fo+.14f*n+.10f*st)*(1-.5f*cre));c_=mix(c_,v(.050f,.040f,.029f),.55f*ss(.62f,1.0f,t+.22f*(b-.5f)));col=c_;if(e<.0060f)col=mul(col,.25f);else if(e<.0200f&&!strchr("752q",UL))col=mul(col,.58f+.42f*ss(.012f,.020f,e));else if(strchr("752q",UL)&&fabsf(e-.0150f)<.0034f)/* those of high birth: a thread of old gold, rubbed through here and there */col=mix(col,mul(v(.150f,.108f,.044f),.55f+.7f*fo),.35f+.55f*b);}else if(e>-.010f)col=mul(col,.55f);}}
  if(p->t==SKRT){sd(p,w);float hw=UL=='x'||UL=='l'?.014f:.020f;if(sr_<hw){/* the hem: turned over, sewn, muddy */col=mul(col,.62f);if(fabsf(sr_-hw+.0030f)<.0018f)col=mul(col,.45f);}}
  {float d_=p->part==32&&(p->t==ELL&&p->g!=3||p->t==TORS||p->t==MANT&&MNS[(int)p->a].fo==3)?strap_(w):9;if(d_<.0190f){col=mul(v(.072f,.046f,.030f),.70f+.40f*n);if(d_>.0165f)col=mul(col,1.5f);if(fabsf(d_-.0135f)<.0014f)col=mul(col,.45f);}else if(d_<.034f)col=mul(col,.45f+.55f*ss(.019f,.034f,d_));}
  /* one patch on a sleeve or a knee, not more */float u_=atan2f(w.x,w.z)*1.7f,y_=w.y*3.6f;int iu=(int)floorf(u_),iy=(int)floorf(y_);if(h3(iu,iy,UL)>.90f&&p->part!=1){float a=u_-iu,c=y_-iy,e=fminf(fminf(a,1-a)*.40f,fminf(c,1-c)*.27f)-.075f;if(e>0)col=e<.0045f?mul(col,.45f):mul(col,.74f);}}
 if(m==ELS&&UL!='1'){flag=2;float g=ns(v(q.x*2.2f+q.y*.6f,q.y*2.2f,q.z*2.2f),21);/* three irons: that of the elves is dark, cold and smooth, a soldier's is brown and beaten by a village smith, a knight's is good and cut all over */
  const int EL_=!KIND_MAN,RO_=ROUGH;V me=EL_?v(L->me.x*.58f,L->me.y*.72f,L->me.z*.96f):RO_?v(L->me.x*1.04f,L->me.y*.86f,L->me.z*.66f):mul(L->me,1.12f);col=mul(me,.60f+.12f*n+.14f*(g-.5f));if(RO_){float h_=ham_(q);col=mul(col,.74f+.52f*h_);col=mix(col,mul(v(.070f,.036f,.020f),.7f+.6f*f),.42f*ss(.55f,.80f,b+.25f*(n-.5f)));}else if(!EL_)col=mul(col,.90f+.25f*st);
  if(p->t==CUIR&&UL=='i')col=mul(L->cl,.50f+.30f*n+.25f*f);col=mix(col,mul(EL_?v(.180f,.196f,.215f):v(.190f,.182f,.176f),.75f+.5f*f),(RO_?.35f:.60f)*ed*ed);if(ISARM(p->t)&&p->t!=COP&&p->t!=TASS&&p->t!=LAM||p->t==CUIR&&UL!='i'){float k_=hit_(p,q);if(k_<.0016f)col=mul(me,1.75f);else if(k_<.0040f)col=mul(col,.55f);}/* rust in the corners */col=mix(col,mul(v(.060f,.030f,.017f),.6f+.8f*f),(EL_?.30f:RO_?.72f:.50f)*ss(.40f,.85f,cre*(.55f+.9f*b)));col=mul(col,1-.38f*cre);
  /* where it is rubbed it is bare and bright, where nobody reaches lie soot and old grease */{float hi=ss(.46f,.70f,ns(add(w,v(6,1,4)),5)+.10f*(n-.5f)),lo=ss(.52f,.26f,ns(add(w,v(6,1,4)),5)+.12f*(f-.5f));col=mul(col,1+.38f*hi*(1-cre));col=mix(col,mul(v(.024f,.021f,.019f),.8f+.4f*f),.50f*lo);}
  float rm=p->t==HELMV||p->t==CUIR||ISARM(p->t)&&p->t!=COP?rim_(p,q):9;if(rm<.0052f){/* the hem is turned over and polished by sleeves */col=mul(L->me,.98f);if(rm>.0036f)col=mul(L->me,.22f);}if(ISARM(p->t)||p->t==CUIR||p->t==HELMV){float rv=rivet(p,q);if(rv<.0048f)col=mul(L->me,1.05f);else if(rv<.0072f)col=mul(col,.42f);}}
 if(m==MAIL){flag=12;col=mul(L->me,(.50f+.36f*n)*(1-.35f*cre));}
 if(m==ELG){flag=2;col=mul(L->go,(.42f+.28f*n)*(1-.45f*cre));col=mix(col,mul(L->go,1.25f),.40f*ed);}
 if(UL=='1'&&m==ELFC){/* old linen, brown with sweat and smoke, darker in the folds */flag=1;float th=.86f+.14f*sinf(w.y*900)*sinf((w.x+w.z)*900);col=mul(v(.100f,.076f,.054f),(.45f+.55f*n+.25f*(b-.5f))*th*(1-.62f*cre));if(p->t==RING){float t_=sinf(atan2f(q.x,q.z)*22+q.y*90);col=mul(col,t_>.75f?.5f:1);}col=mix(col,v(.040f,.028f,.020f),.55f*ss(.50f,.72f,ns(add(w,v(3,8,1)),7)));return;}
 if(UL=='1'&&m==FURR){flag=1;float h=ns(v(w.x*11,w.y*2.2f,w.z*11),9);col=mul(v(.074f,.058f,.044f),(.35f+1.15f*h)*(1-.5f*cre));return;}
 /* the brand has been in a thousand fires: black scale; only the points still glow, and dully */if(UL=='2'&&p->part==2){if(m==IRON){flag=2;col=mul(v(.040f,.036f,.035f),.60f+.7f*n+.4f*b);col=mix(col,v(.070f,.034f,.020f),.45f*ss(.55f,.75f,b));col=mix(col,v(.145f,.135f,.130f),.35f*ed*ed);return;}}
 if(m==HAIR){float h=ns(v(w.x*5,w.y*.6f,w.z*5),52);col=mul(L->ha,(.26f+1.15f*h)*(1-.40f*cre));flag=flag==10?10:4;return;}
 if(m==LEATH&&p->t==TORS){float k=jack_(w);flag=4;col=mul(v(.074f,.050f,.034f),(.42f+.75f*k)*(.75f+.45f*n));if(k<.12f)col=mul(col,.45f);col=mul(col,1-.4f*cre);}else if(m==GLOVE||m==LEATH){flag=4;col=mul(v(.062f,.041f,.028f),.72f+.36f*n);col=mix(col,v(.125f,.086f,.058f),.50f*ed);col=mul(col,1-.50f*cre);}
 if(UL=='z'&&m==BARK&&p->t==CYL){float d_=rope_(p,q);if(d_<.0080f)col=mul(v(.21f,.175f,.125f),.55f+.6f*ns(w,140));else if(d_<.016f)col=mul(col,.45f);}
 if(m==FURR&&UL=='3')col=mul(v(.105f,.092f,.080f),(.35f+1.1f*ns(v(w.x*9,w.y*2,w.z*9),8))*(1-.5f*cre)); if(m==FURR&&!KIND_MAN)col=mul(col,.58f);if(m==BOWM||m==BARK&&UL!='5')col=mul(col,.70f);
 if((m==SKIN||m==LEAG||m==FACE)&&UL=='1'){/* living skin that has worked all its life under an open sky: blood stands near the surface at the knuckles, elbows, knees and ears, the belly has never seen the sun, dust has eaten into every crease */
  float a_=ns(add(w,v(1,4,2)),3.2f),bl=ns(add(w,v(5,2,7)),8),sp=ns(add(w,v(2,9,1)),52);col=mix(v(.160f,.116f,.091f),v(.112f,.083f,.069f),a_);
  V O=BF[2].o,q2=itr(BF[2].m,sub(w,O));if(m==LEAG){hid6_(p,w);const int limb_f=p->part&(2|4|8|16);
   float belly=limb_f?0:ss(-.02f,.07f,q2.z)*ss(.10f,-.06f,q2.y);col=mix(col,v(.182f,.140f,.114f),.60f*belly);float back=limb_f?ss(.0f,-.06f,q2.z)*.4f:ss(.02f,-.08f,q2.z);col=mix(col,v(.092f,.064f,.050f),.55f*back+.30f*ss(.12f,.24f,q2.y));
   float red=0;for(int b=8;b<16;b++){if(b==12||b==13)continue;float r=len(sub(w,BF[b].o)),R_=b<10?.080f:b<12?.115f:.085f;red=fmaxf(red,(b<12?1.f:.8f)*ss(R_,R_*.35f,r));}for(int b=16;b<18;b++)red=fmaxf(red,.8f*ss(.17f,.08f,len(sub(w,add(BF[b].o,mul(BF[b].m.z,.17f))))));col=mix(col,v(.160f,.080f,.062f),.42f*red*(.6f+.8f*bl));
   /* the hollows between the muscles are told by the picture: deeper than they are */col=mul(col,1-.30f*ss(.80f,.45f,ao));col=mix(col,v(.070f,.052f,.060f),.55f*gv_);col=mix(col,v(.060f,.034f,.026f),.55f*gc_);}
  col=mul(col,(.68f+.28f*n)*(1-(m==LEAG?.62f:.15f)*cre));if(m!=LEAG)col=mul(col,1.35f);col=mix(col,v(.140f,.076f,.060f),.22f*ss(.58f,.80f,bl));/* spots of an old man */col=mix(col,v(.082f,.050f,.036f),.50f*ss(.80f,.86f,sp)*ss(.45f,.6f,bl));col=mix(col,add(mul(col,1.25f),v(.014f,.012f,.010f)),.45f*ed);
  /* one great bruise on the ribs, going yellow */{float r=len(sub(w,add(O,tr(BF[2].m,v(.215f,-.06f,.03f)))))+.03f*(bl-.5f);col=mix(col,v(.130f,.108f,.052f),.55f*ss(.105f,.07f,r));col=mix(col,v(.066f,.036f,.056f),.65f*ss(.075f,.03f,r));}
  /* road dirt: feet and shins, hands, the small of the back */{float k=ss(.62f,.06f,w.y+.22f*(a_-.5f)+.05f*(n-.5f));col=mix(col,mul(v(.044f,.033f,.024f),.8f+.5f*f),.80f*k);for(int b=10;b<12;b++)col=mix(col,v(.052f,.036f,.027f),.28f*ss(.14f,.05f,len(sub(w,BF[b].o)))*ss(.35f,.65f,n));}
  flag=m==FACE?flag:6;
  /* under the cloth he is wound in dark rags: nothing but a shadow is seen there */if(m==LEAG){V P_=itr(BF[0].m,sub(w,BF[0].o));float r=len(v(P_.x*.80f,(P_.y+.10f)*.95f,P_.z*.72f));if(r<.150f&&P_.y<.02f){float k=ss(.150f,.138f,r);col=mix(col,mul(v(.034f,.027f,.021f),.7f+.5f*n),k);}}
  /* what the whip has left on his back */if(w.z<-.02f&&w.y>1.0f&&m==LEAG&&!(p->part&(2|4|8|16)))for(int k=0;k<7;k++){float h=h3(k,3,71),j=h3(k,5,33),y0=1.14f+.045f*k,sl=(k&1?1:-1)*(.35f+.5f*h),e=fabsf(w.y-y0-sl*(w.x-.16f*(j-.5f))-.02f*sinf(w.x*17+k))*.85f,L_=ss(.20f,.13f,fabsf(w.x-.12f*(j-.5f)));if(e<.0072f&&L_>.2f)col=e<.0036f?mix(col,v(.165f,.118f,.102f),.55f*L_):mul(col,1-.45f*L_);}
  /* the inquisitor's sun is burnt into the left shoulder: he belongs to them */if(m==LEAG){V O=BF[6].o,e_=sub(w,O);if(w.x<O.x-.02f&&len(e_)<.30f){float a=e_.y+.035f,c=e_.z-.010f,r=sqrtf(a*a+c*c),t=atan2f(c,a)/.7854f;t=fabsf(t-floorf(t+.5f))*.7854f*r;float k=fminf(fabsf(r-.030f)-.0062f,r>.040f&&r<.074f?t-.0085f*(.076f-r)/.036f:9);if(k<0)col=mul(v(.052f,.026f,.021f),.75f+.6f*f);else if(k<.008f)col=mix(col,v(.165f,.088f,.072f),.75f*(1-k/.008f));}}}
 if(m==IRON&&UL=='1'){flag=2;col=mul(v(.078f,.072f,.070f),.70f+.45f*n);col=mix(col,v(.085f,.040f,.020f),.55f*ss(.50f,.74f,b));col=mix(col,v(.17f,.16f,.155f),.45f*ed*ed);col=mul(col,1-.5f*cre);}
 if(m==SKIN&&KIND_MAN&&UL=='z')col=mul(col,.72f);
 if((m==FACE||m==SKIN)&&!KIND_MAN){col=mul(col,.74f);col.y*=.97f;col.z*=.93f;}
 if(mud>.01f&&(p->part&(8|16|64))&&m!=SABRE&&m!=CRYS)col=mix(col,mul(v(.058f,.045f,.033f),.70f+.6f*f),cl(mud*(m==ELS?.50f:.80f)*(.6f+.8f*n),0,.80f));
 /* an old stain here and there, brown by now */if(m!=FACE&&m!=SKIN&&m!=CRYS&&m!=BLK){float k=ss(.80f-.05f*L->bl,.86f-.05f*L->bl,ns(add(w,v(2,2,9)),10)+.12f*(f-.5f));col=mix(col,mul(v(.034f,.012f,.009f),.7f+.5f*n),.55f*k);}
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
 if(st!=2){G=++GN;for(int e=-1;e<=1;e+=2)cone(HAIR,HD(e*.056f,-.022f,.030f),HD(e*.022f,-.074f,.078f),.0130f,.0230f,Z_);cone(HAIR,HD(0,-.066f,.082f),HD(0,-.066f-L*.62f,.092f),.0350f,.0215f,X_);ell(HAIR,HD(0,-.074f-.12f*L,.078f),Hm,.046f,.040f+.16f*L,.030f,-9);G=0;
  for(int k=0;k<7;k++){float x=(k-3)*.0125f,h=h3(k,1,sd),g=h3(k,6,sd),le=L*(.72f+.40f*h)*(1-7.f*fabsf(x));V a=HD(x*1.15f,-.070f-.20f*L,.094f-.30f*fabsf(x));lk_(a,add(a,tr(Hm,v(x*.15f,-le*.30f,.006f))),add(a,tr(Hm,v(x*.05f+.012f*(g-.5f),-le*.62f,.004f))),add(a,tr(Hm,v(-x*.45f+.026f*(g-.5f),-le,-.010f+.012f*h))),.0150f,4,k*3+sd);}}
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
 PT=32;(void)le;(void)lh;(void)hd;(void)Hm;switch(UL){
 case'a':/* a hood thrown back: soft rolls at the throat, an empty bag of cloth on the back */{P*q=mnt(LEAG,ch,Cm,.050f,.0100f,.60f,.125f,.100f,.160f,.234f,.10f,0);MNS[(int)q->a].fo=1;}G=++GN;ring(LEAG,CH(0,.222f,-.012f),mm(Cm,eul(0,.42f,0)),.058f,.062f,.0165f,.012f)->g=3;ell(LEAG,CH(0,.180f,-.092f),mm(Cm,eul(0,.55f,0)),.060f,.058f,.034f,-9)->g=3;ell(LEAG,CH(.006f,.120f,-.104f),mm(Cm,eul(0,.10f,.12f)),.034f,.052f,.022f,-9)->g=3;G=0;break;
 case'p':/* the low soft collar of a wrapped robe, the stole on it is painted */{P*q=mnt(LEAG,ch,Cm,.046f,.0090f,.55f,.105f,.110f,.120f,.262f,.03f,.030f);(void)q;}break;
 case'm':/* a high collar, open at the throat; below it the cloth is drawn tight over the shoulders */mnt(LEAG,ch,Cm,.050f,.0080f,.55f,.150f,.200f,.180f,.312f,.03f,.042f);break;
 case'j':{P*q=mnt(LEAG,ch,Cm,.050f,.0200f,.45f,.105f,.105f,.110f,.268f,.10f,0);MNS[(int)q->a].fo=2;}break;
}
 G=0;PT=4;}
/* what is on the men. Called at the end of man() */
static void sinM(V ch,M Cm,V hd,M Hm,Pose p,M Pm,float w){PT=32;
 switch(UL){
 case'l':PT=1;beard_(hd,Hm,2,.048f,9);break;/* the halberdier, the pike and the crossbow are shaven or merely unshaven: see STUB in bodies.py */
 case'0':PT=1;beard_(hd,Hm,0,.230f,12);break;
 case'6':PT=1;beard_(hd,Hm,0,.170f,14);break;}
 (void)Pm;(void)p;(void)w;G=0;}
#endif
