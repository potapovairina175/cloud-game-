/* ---------- clothes ----------
   One simple shape for whatever hangs round a body: a tunic, a robe, a skirt of mail, a mantle, a head of hair.
   The big folds are carved, all the small ones are told by the picture. y 0 at the belt, down to -L.
   op: 0 closed; otherwise it is cut away in front of z = op (the skirts of a riding coat, hair that leaves the face free) */
static float sr_;/* how far above its own hem a point is */static float so_;/* 1 where one looks inside it */
static float skrt_(V q,float rx,float rz,float L,float fl,int pl,float op,int mat){/* the body is carved with its knees a little bent: whatever hangs from the belt gives them room in front, or they would come through it */const float zc=mat!=HAIR&&mat!=FURR&&L>=.24f&&op<-8?(KIND_MAN?.40f:.56f)*fmaxf(0,-q.y-.09f)*(L>.45f?1.f:mat==LEAG&&KIND_MAN?.50f:.22f):0;float r=sqrtf(q.x*q.x+q.z*q.z)+1e-5f,sx=q.x/r,cz=q.z/r,y=-q.y,t=cl(y/L,0,1.1f),a=atan2f(q.x,q.z);
 const int hr=mat==HAIR,fu=mat==FURR,ml=mat==MAIL;float n1=ns(v(sx*1.7f+7,y*2.2f,cz*1.7f+3),1.f),n2=ns(v(sx*6.f+9,1.7f,cz*6.f+2),1.f),n3=ns(v(sx*15.f+19,2.7f,cz*15.f+12),1.f);
 float s=sinf(pl*.5f*a+(pl&1?.0f:1.9f*(n1-.5f)*2)),f=1-powf(fabsf(s),.75f);/* a sharp valley, a broad back */
 const int rb=!hr&&!fu&&L>.45f;const int sh_=!hr&&L<.24f;/* on the shoulders it lies like a dome */float g=fl*powf(t,sh_?.60f:hr||rb?.52f:.45f);/* full over the hips, then straight down: never a bell */if(!hr&&!fu)rx*=.90f+.10f*ss(.0f,.022f,y),rz*=.90f+.10f*ss(.0f,.022f,y);if(hr&&L>.3f&&q.z<0){g=g*1.75f+.022f*ss(.10f,.24f,y);/* the locks thin out one by one and lie down on the back: no ledge at the end */g-=(L>.38f?.105f:.090f)*ss(.60f-.34f*n2,1.10f-.30f*n3,t);}if(q.z>0&&!hr&&!fu&&!rb)g*=.62f;float X=rx+g,Z=rz+g+(q.z>0?zc:-.12f*zc),am=(ml?.0040f:hr?.0070f:fu?.0060f:.0150f)*ss(.04f,.75f,t);
 float Lh=L*(1-(hr?(L>.3f?.15f:.30f):fu?.16f:ml?.05f:.045f)*n2-(hr?(L>.3f?.08f:.22f):fu?.20f:ml?.03f:.035f)*n3);
 if(ml&&L<.40f&&q.z>0)/* mail is slit before, where the cloth hangs: it must not come through it */Lh-=L*.60f*ss(rx*.86f,rx*.40f,fabsf(q.x));
 float d=(sel(q.x/X,q.z/Z,2.15f)-1)*fminf(X,Z)+am*(f-.35f)+(hr||fu?.008f:.006f)*(n1-.5f);sr_=Lh-y;so_=0;
 float c=y-Lh;if(c>d){d=c;so_=1;}d=fmaxf(d,q.y);if(op>-8){float e=q.z-op-.05f*t*(hr?-.3f:1);if(e>d){d=e;so_=1;}}
 return d*.72f;}
/* a strap across the breast that is only painted: no triangle is spent on it */
static int STRAP=0;static float strap_(V w){return STRAP?fabsf((w.x*(STRAP>0?.659f:-.659f)+(w.y-1.285f)*.752f)):9;}
/* ---------- a body ----------
   One trunk from the root of the neck to the belt, cut like a tailor's dummy: how wide, how deep before, how deep behind at eleven heights.
   man 0 elf, 1 man. ft: how much of the bones and muscles is seen, by: belly, fe: a woman */
static const float TY_[12]={.250f,.222f,.190f,.155f,.115f,.060f,-.010f,-.085f,-.150f,-.205f,-.255f,-.310f};
static const float TW_[2][3][12]={
 {{.044f,.052f,.092f,.142f,.156f,.146f,.132f,.115f,.104f,.103f,.114f,.124f},{.042f,.050f,.064f,.078f,.092f,.097f,.090f,.080f,.076f,.079f,.086f,.092f},{.042f,.054f,.076f,.090f,.094f,.088f,.074f,.060f,.055f,.062f,.078f,.090f}},
 {{.056f,.066f,.110f,.160f,.176f,.170f,.156f,.141f,.133f,.131f,.136f,.143f},{.052f,.060f,.080f,.098f,.115f,.121f,.115f,.108f,.105f,.108f,.112f,.114f},{.050f,.064f,.092f,.108f,.112f,.104f,.090f,.076f,.070f,.076f,.090f,.102f}}};
static float tcr_(const float*T,float y){int i=0;while(i<10&&y<TY_[i+1])i++;float t=cl((TY_[i]-y)/(TY_[i]-TY_[i+1]),0,1),a=T[i?i-1:0],b=T[i],c=T[i+1],d=T[i<10?i+2:11];return .5f*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);}
static float gs_(float x,float c,float s){x=(x-c)/s;return expf(-x*x);}
static float tors_(V q,float sx,float sz,int man,float ft,float by,int fe){float ax=fabsf(q.x)/sx,y=q.y,z=q.z/sz,yc=cl(y,-.31f,.25f);
 float X=tcr_(TW_[man][0],yc),Zf=tcr_(TW_[man][1],yc),Zb=tcr_(TW_[man][2],yc);
 if(fe){X*=1-.075f*ss(.02f,.12f,yc);Zf+=.016f*gs_(ax,.052f,.034f)*gs_(yc,.050f,.045f);X+=.006f*ss(-.20f,-.29f,yc);}
 Zf+=by*gs_(yc,-.175f,.105f);X+=by*.42f*gs_(yc,-.190f,.090f);
 if(z>0){/* the breast, the hollow between, the arch of the ribs, the pit under the collar bones */Zf+=ft*(.010f*gs_(ax,.066f,.045f)*gs_(yc,.075f,.048f)-.007f*gs_(ax,0,.014f)*ss(-.10f,.0f,yc)*ss(.19f,.13f,yc)-.007f*gs_(yc,-.055f-.45f*ax,.024f)*ss(.13f,.05f,ax)-.006f*gs_(yc,.165f,.018f)*gs_(ax,.055f,.035f));}
 else{/* the furrow of the spine, two shoulder blades with an edge, the broad muscles that run down to the waist */Zb+=ft*(-.015f*gs_(ax,0,.017f)*ss(-.27f,-.17f,yc)*ss(.20f,.13f,yc)+.013f*gs_(ax,.076f-.10f*(yc-.09f),.030f)*gs_(yc,.085f,.052f)-.007f*gs_(yc,.018f,.020f)*gs_(ax,.072f,.030f)+.009f*gs_(ax,.105f,.034f)*gs_(yc,-.010f,.060f)+.007f*gs_(ax,.030f,.020f)*gs_(yc,-.170f,.060f));}
 if(z<=0)Zb+=by*.55f*gs_(yc,-.185f,.070f);/* what is belted hangs a little over the belt */
 float Z=z>0?Zf:Zb,s=sz<sx?sz:sx,d=(sel(ax/X,z/Z,2.25f)-1)*fminf(X,Z)*s;d=fmaxf(d,fmaxf(y-.25f,-.31f-y));return d*.70f;}
/* ---------- what lies on the shoulders ----------
   A mantle, a scarf, a pelt, a shirt of mail, a collar of plates. It has no shape of its own: it is the body under it, a little thicker,
   so it touches everywhere, thins out to its hem and never stands off like the shade of a lamp. How far it reaches is measured from the throat. */
typedef struct{V S[2],D[2];float sx,sz,ft,by;int man,fe;float rs,re,rn,th,ed,Lf,Ls,Lb,top,jag,slit,as/* longer over one shoulder */,lm/* a plate of a collar is so wide */;float cu/* a breastplate under it, so big */;int fo/* 1 soft folds, 2 wound */;}MNT;
static MNT MNS[16],MB_;static int nmn=0;static float mu_/* 0 at the throat, 1 at the hem */,mr_/* the way from the throat */;
static float caps_(V q,V a,V b,float r0,float r1){V d=sub(b,a),e=sub(q,a);float t=cl(dot(e,d)/dot(d,d),0,1);return len(sub(e,mul(d,t)))-(r0+(r1-r0)*t);}
static float wnd_(V q,float a,float sx,float cz){return q.y*44.f-sqrtf(q.x*q.x+q.z*q.z)*14.f+1.5f*sinf(a+.6f)+2.4f*(ns(v(sx*2+3,q.y*5,cz*2),1)-.5f);}
static float mant_(V q,const MNT*o){float d=tors_(q,o->sx,o->sz,o->man,o->ft,o->by,o->fe)/.70f*.86f;const float dr=o->lm>0?.030f:.052f;
 d=smn(d,caps_(q,v(0,.150f,-.006f),v(0,.345f,.012f),o->rn,o->rn),dr);for(int k=0;k<2;k++)d=smn(d,caps_(q,o->S[k],add(o->S[k],mul(o->D[k],.24f)),o->rs,o->re),dr*.8f);
 if(o->cu>0)d=smn(d,cuir(sub(q,v(0,.012f,.004f)),o->cu,0)/.80f,.055f);
 V e=sub(q,v(0,.250f,-.004f));float r=len(e),R_=sqrtf(q.x*q.x+q.z*q.z)+1e-5f,sx=q.x/R_,cz=q.z/R_,L=o->Ls+((cz>0?o->Lf:o->Lb)-o->Ls)*cz*cz;L*=1+o->as*sx;
 float n2=ns(v(sx*5.f+9,1.7f,cz*5.f+2),1.f),n3=ns(v(sx*13.f+19,2.7f,cz*13.f+12),1.f);L*=1+o->jag*(.5f-.62f*n2-.38f*n3);mr_=r;mu_=r/L;sr_=L-r;
 float T=o->th*(1+(o->ed-1)*ss(.50f,1.f,mu_));
 if(o->lm>0){float t=r/o->lm;t-=floorf(t);T+=.0050f*saw_(t);}
 else if(o->fo==1)T+=.0075f*ss(.25f,.75f,mu_)*(sinf(atan2f(q.x,q.z)*8.f+5*(ns(v(sx*1.7f+7,r*9,cz*1.7f+3),1)-.5f))*.5f);
 else if(o->fo==2){float a=atan2f(q.x,q.z);T*=.42f+.80f*powf(fabsf(sinf(wnd_(q,a,sx,cz))),.8f);}
 d-=T;d=fmaxf(d,(r-L)*.9f);d=fmaxf(d,q.y-o->top-(q.z<0?.012f:0));if(o->slit>0&&q.z>0){float w=o->slit*ss(-.105f,.02f,q.y-o->top);d=fmaxf(d,(w-fabsf(q.x))*.8f);}
 return d*.70f;}
