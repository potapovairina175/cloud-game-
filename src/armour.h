/* ---------- armour as it was worn: thin plates that lie on a body, one over another ----------
   ph_: how far inside the nearest hem of its own plate a point is; every plate of one piece is one shape, only the steps between them cost triangles */
/* the steps between the plates are not carved: the light shapes that a phone draws would tear there. st_ is the step, given to the relief; ps_ is how far under the hem of the plate above a point lies, for the shadow */
static float ph_,st_,ps_;static float saw_(float f){return f<.76f?f/.76f:cl((1-f)/.24f,0,1);}
static float sel(float x,float z,float p){return powf(powf(fabsf(x)+1e-5f,p)+powf(fabsf(z)+1e-5f,p),1/p);}
/* a shoulder: one great plate and lames under it. x outward, y up, z forward. st 0 plain, 1 elven, 2 fluted, 3 crude; n lames; ln how long each; co a guard standing up by the neck */
static float pauld_(V q,float S,int st,int n,float ln,float co){q=mul(q,1/S);float a=fabsf(q.z),x=q.x+.014f,y=q.y;static const float CV[4]={.16f,.46f,.26f,.06f},PW[4]={2.15f,1.92f,2.02f,2.4f},KL[4]={.0022f,.0042f,.0036f,.0f};
 float y1=y-CV[st]*a+(st==3?.012f*sinf(q.z*46+2):0),p=PW[st],e0=st==1?-.056f:-.036f,D=st==1?.112f:.104f;float an=atan2f(q.z,q.x+.105f),fl=st==2?.5f+.5f*cosf(an*19):0;if(st==2)y1+=.0042f*fl;
 float up=fmaxf(y+.014f,0),dn=fmaxf(-.014f-y,0),w=1+dn*(st==1?.9f:1.6f);float r=sel(x/(.096f*w),q.z/(D*w),p),k=sqrtf(r*r+(up/.068f)*(up/.068f));float d=(k-1)*.072f;
 d-=KL[st]*expf(-a/.010f)*ss(-.055f,-.005f,x);if(st==2)d-=.0034f*powf(fl,3)*ss(-.03f,.03f,x);
 float h=y1-e0;d=fmaxf(d,-h);d=fmaxf(d,-.074f-q.x);ph_=h;st_=0;ps_=9;
 if(n>0){float o=(e0-y1)/ln,i=cl(floorf(o),0,n-1),f=o-i,A=.0870f-.0040f*cl(o,-1,n+.2f);float kk=(sel(x/A,q.z/(A*D/.096f),p)-1)*A*.88f-KL[st]*.6f*expf(-a/.010f)*(x>0);kk=fmaxf(kk,fmaxf(-(y1-e0+ln*n),y1-(e0+.02f)));kk=fmaxf(kk,-.040f-q.x);if(kk<d){d=kk;ph_=(1-f)*ln;st_=.0062f*saw_(cl(f,0,1));ps_=f*ln;}}
 if(co>0){float z=q.z/.088f,xs=-.034f+.22f*(y-.03f)*0-2.2f*q.z*q.z-.25f*fmaxf(y-.05f,0),tp=.040f+co*(1-powf(fabsf(z),5.f))+.16f*q.z;float g=fmaxf(fabsf(q.x-xs)-.0066f,fmaxf(y-tp,fmaxf(a-.088f,-.01f-y)));if(g<d)ph_=tp-y;d=smn(d,g,.012f);}
 return d*S*.80f;}
/* rings of plate round a body: from y 0 down to -L; rx rz above, fl how fast they widen, n plates, cv how much their hems are drawn to a point in front; hol: a wall, open in front (a collar) */
static float lam_(V q,float rx,float rz,float L,float fl,int n,float cv,int hol){float y1=-q.y+(q.z>0?cv*fabsf(q.x):cv*.4f*fabsf(q.x)),l=L/n,t=y1/l;float i=cl(floorf(t),0,n-1),f=cl(t-i,0,1.2f);float g=fl*cl(-q.y,0,L*1.2f);st_=.0062f*saw_(cl(f,0,1));ps_=i>0?f*l:9;float X=rx+g,Z=rz+g,m=fminf(X,Z);float d=(sel(q.x/X,q.z/Z,2.1f)-1)*m;if(q.z>0)d-=.0045f*expf(-fabsf(q.x)/.010f)*(cv>.2f);
 ph_=(1-f)*l;if(hol){d=fabsf(d)-.0070f;float op=.012f+.42f*fmaxf(-q.y-.035f,0);if(q.z>0){d=fmaxf(d,op-fabsf(q.x));ph_=fminf(ph_,fabsf(q.x)-op);}}
 return fmaxf(d,fmaxf(y1-L,q.y))*.80f;}
static int UL;
/* a foot from the heel (y 0) to the toe: a flat sole, high at the ankle, broad at the ball. pt: drawn to a point; kl 0 a boot, else iron with lames across */
static float foot_(V q,float l,float r1,float kl,int pt){float u=cl(q.y/l,0,1),ax=fabsf(q.x),hw=r1*(.72f+.17f*ss(.32f,.64f,u)-.06f*ss(.10f,.34f,u)*(1-ss(.36f,.60f,u))),zs=-.96f*r1+.080f*q.y,H=r1*(1.86f-1.24f*ss(.26f,.98f,u)),z=q.z-zs;
 if(u>.62f){float c=(u-.62f)/.38f;hw*=pt?powf(1-c+1e-4f,.72f)*(1+.35f*c):sqrtf(1-c*c*.96f);H*=1-.30f*c*c;}if(u<.17f){float c=(.17f-u)/.17f;hw*=sqrtf(1-.80f*c*c);H*=1-.34f*c*c;}
 float d=(sel(q.x/hw,fmaxf(z,0)/H,2.25f)-1)*fminf(hw,H);st_=0;ps_=9;ph_=z;if(kl>0){d-=kl*expf(-ax/.0100f)*ss(.24f,.44f,u);if(u>.34f){float f=(u-.34f)/.150f,i=floorf(f);f-=i;st_=.0062f*saw_(f);ps_=i>0?f*.150f*l:9;}}
 return fmaxf(d,fmaxf(-z,fmaxf(-q.y,q.y-l)))*.62f;}
/* a plate on a limb from y 0 to l: k 0 forearm, 1 shin, 2 thigh, 3 upper arm, 4 foot; pt: drawn to a point at the near end */
static float limb_(V q,float l,float r1,float r2,int k,float kl,int pt){if(k==4)return foot_(q,l,r1,kl,pt);st_=0;ps_=9;float t=cl(q.y/l,0,1),r=mixf(r1,r2,t),ax=fabsf(q.x),b=t<.32f?ss(-.12f,.32f,t):ss(1.f,.32f,t),z=q.z,X=r,Zf=r,Zb=r;
 /* the iron follows the flesh: a calf that swells high and runs down to a thin ankle, a thigh full in front, a forearm that narrows to the wrist and opens into a cuff */
 if(k==1){float n=1-.17f*ss(.42f,.90f,t),c=t<.30f?ss(-.25f,.30f,t):ss(.98f,.30f,t),o=ss(.050f,.0f,l-q.y);X=r*n+.0085f*c+.0060f*o;Zb=r*n+.0230f*c+.0050f*o;Zf=r*n+.0030f*c+.0120f*o;kl*=1.5f*(1-o);}
 else if(k==2){float c=t<.36f?ss(-.30f,.36f,t):ss(1.05f,.36f,t);X=r*.97f+.0095f*c;Zf=r*.95f+.0190f*c;float g=l-q.y;if(g<.078f){float f=(.078f-g)/.039f,i=floorf(f);f-=i;st_=.0062f*saw_(f);ps_=f*.039f;}}
 else if(k==0){float n=1-.12f*ss(.30f,.72f,t),c=t<.24f?ss(-.20f,.24f,t):ss(.80f,.24f,t),o=ss(.76f,1.f,t);X=r*n+.0110f*c+.0130f*o;Zb=r*n+.0085f*c+.0130f*o;Zf=r*n+.0040f*c+.0150f*o;kl*=1-o;float g=t-.72f;if(g>0){st_=.0050f;ps_=g*l;}}
 float e=ss(.020f,.0f,q.y)+ss(.020f,.0f,l-q.y);X+=.0036f*e;Zf+=.0036f*e;Zb+=.0036f*e;float d=(sel(q.x/X,z/(z>0?Zf:Zb),z>0?1.88f:2.f)-1)*fminf(X,fminf(Zf,Zb));if(z>0)d-=kl*expf(-ax/.0085f);
 float y0=pt?q.y+.034f-(z>0?.95f*ax:.95f*X):q.y;ph_=fminf(y0,l-q.y);d=fmaxf(d,-ph_);if(k==2){float c=z+.012f;ph_=fminf(ph_,c);d=fmaxf(d,-c);}return d*.82f;}
/* knee and elbow: a cup with a keel across it, a leaf at the outer side that guards the joint. x outward */
static float cop_(V q,float S,float wg){q=mul(q,1/S);/* not a ball: narrow, drawn out to a blunt point in front, a ridge runs down it */float d=ele(v(q.x*(1+.9f*fmaxf(q.z,0)/.06f*.22f),q.y,q.z),v(.0545f,.0600f,.0560f));d-=.0105f*expf(-fabsf(q.x)/.0150f)*expf(-(q.y*q.y)/(.030f*.030f))*ss(.0f,.035f,q.z);d-=.0052f*expf(-fabsf(q.y)/.0080f)*ss(-.01f,.03f,q.z);d-=.0030f*expf(-fabsf(fabsf(q.y)-.034f)/.004f);ph_=.062f-fabsf(q.y);d=fmaxf(d,-.022f-q.z);
 if(wg>0){float y=q.y,z=q.z+.012f,r=sqrtf(y*y+z*z),an=atan2f(y,-z),Rw=wg*(.86f+.14f*cosf(an*3))*(1-.30f*ss(.6f,2.6f,fabsf(an)));float s=q.x-(.0510f+.10f*r*r/wg)+.0050f*expf(-fabsf(y)/.007f);float g=fmaxf(fabsf(s)-.0058f,(r-Rw)*.8f);if(g<d){d=g;ph_=Rw-r;}}return d*S*.80f;}
/* a plate that hangs: y 0 down to -l. st 0 lames with rounded corners, 1 a leaf drawn to a point, 2 a strip of parchment */
static float tass_(V q,float W,float l,float Rc,int st,int n){float ax=fabsf(q.x),y=-q.y,t=cl(y/l,0,1),z=q.z+q.x*q.x*Rc,th=st==2?.0046f:.0085f;float w,e;
 if(st==1){w=W*(.86f+.30f*sinf(t*2.4f))*powf(1-t+1e-4f,.62f);e=(ax-w)*.80f;z-=.0060f*expf(-ax/.0070f);ph_=-e;}
 else if(st==2){w=W*(1+.10f*sinf(y*38));e=fmaxf(ax-w,y-l+.012f*sinf(q.x*160+1));z-=.007f*sinf(y*26);ph_=9;}
 else{float y2=y+.9f*ax*ax/W*.35f,f=y2/l*n,i=cl(floorf(f),0,n-1);f=cl(f-i,0,1);st_=.0062f*saw_(f);ps_=i>0?f*l/n:9;w=W*(1.04f-.20f*t*t);e=fmaxf(ax-w,y2-l);z-=.0030f*expf(-ax/.008f);ph_=fminf((1-f)*l/n,w-ax);}
 return fmaxf(fmaxf(fabsf(z)-th,e),q.y)*.74f;}
/* a face of iron, beaten over a skull: a hard brow, planes, no mouth */
static float iface_(V q){float ax=fabsf(q.x),y=q.y;V m=v(ax,y,q.z);float d=ele(sub(q,v(0,.026,-.006)),v(.078,.092,.098));d=smn(d,ele(sub(q,v(0,-.048,.016)),v(.056,.070,.072)),.022f);float pl=(q.z*.80f+ax*.62f-.0905f+.10f*fmaxf(-y-.04f,0))*.96f;d=smx(d,pl-.0f,.006f);d=smx(d,-ele(sub(m,v(.064,-.050,.062)),v(.020,.040,.034)),.012f);
 d=smn(d,capd(m,v(.004f,.016f,.098f),v(.062f,.040f,.054f),.0072f),.006f);d=smn(d,capd(q,v(0,.030,.094),v(0,-.030,.118),.0062f),.010f);d=smn(d,capd(m,v(.030f,-.022f,.080f),v(.060f,.002f,.044f),.0062f),.010f);
 float ex=ax-.031f,ey=y-.0040f-.16f*ex,s=fmaxf(fmaxf(fabsf(ey)-.0052f*fmaxf(1-(ex/.0215f)*(ex/.0215f),-.6f),.030f-q.z),fabsf(ex)-.022f);float u=q.x/.0125f;u=(u-floorf(u)-.5f)*.0125f;float b=fmaxf(fmaxf(fabsf(u)-.0021f,fabsf(y+.066f)-.0170f+.22f*ax),fmaxf(ax-.030f,.03f-q.z));s=fminf(s,b);ph_=fminf(s,.030f)+.004f;return fmaxf(d,-s)*.80f;}
static float arm_(const P*p,V q){st_=0;ps_=9;switch(p->t){case PAULD:return pauld_(q,p->a,(int)p->b,(int)p->d,p->e,p->f);case LAM:return lam_(q,p->a,p->b,p->d,fabsf(p->e),(int)p->f,p->f-floorf(p->f),p->e<0);case LIMB:return limb_(q,p->a,p->b,p->d,(int)p->e%10,p->f,p->e>=10);case COP:return cop_(q,p->a,p->b);case TASS:return tass_(q,p->a,p->b,p->d,(int)p->e,(int)p->f);case IFACE:return iface_(mul(q,1/p->a))*p->a;}return 9;}
#define ISARM(t) ((t)>=PAULD&&(t)<=IFACE)
/* what is beaten into a breastplate: 1 a tree with antlers for boughs, 2 a sun of nails, 3 bands of a king. Returns 0..1 */
static float orn_(V q,int k){float ax=fabsf(q.x),y=q.y,e=9;if(q.z<.02f||!k)return 0;if(k==1){if(y>-.055f&&y<.115f)e=ax-.0012f-.012f*fmaxf(-y-.03f,0);for(int i=0;i<3;i++){float y0=-.030f+.042f*i,w=.080f-.014f*i;if(ax<w&&ax>0){float c=y0+.35f*ax+7.5f*ax*ax;e=fminf(e,fabsf(y-c)/sqrtf(1+(.35f+15*ax)*(.35f+15*ax)));}}}
 else if(k==2){float yy=y-.045f,r=sqrtf(ax*ax+yy*yy),a=atan2f(ax,yy);e=fminf(fabsf(r-.034f),fabsf(r-.014f));float n=a/.5236f;n=(n-floorf(n+.5f))*.5236f;if(r>.034f&&r<.078f)e=fminf(e,fmaxf(fabsf(n)*r-.0040f*(.078f-r)/.044f,0));}
 else{e=fminf(fabsf(ax-.026f-.10f*fmaxf(y,0)),fabsf(ax-.040f-.16f*fmaxf(y,0)));if(y>.13f||y<-.20f)e=9;}
 return ss(.0042f,.0018f,e);}
