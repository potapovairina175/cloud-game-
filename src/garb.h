/* ---------- clothes ----------
   One simple shape for whatever hangs round a body: a tunic, a robe, a skirt of mail, a mantle, a head of hair.
   The big folds are carved, all the small ones are told by the picture. y 0 at the belt, down to -L.
   op: 0 closed; otherwise it is cut away in front of z = op (the skirts of a riding coat, hair that leaves the face free) */
static float sr_;/* how far above its own hem a point is */static float so_;/* 1 where one looks inside it */
static float skrt_(V q,float rx,float rz,float L,float fl,int pl,float op,int mat){float r=sqrtf(q.x*q.x+q.z*q.z)+1e-5f,sx=q.x/r,cz=q.z/r,y=-q.y,t=cl(y/L,0,1.1f),a=atan2f(q.x,q.z);
 const int hr=mat==HAIR,fu=mat==FURR,ml=mat==MAIL;float n1=ns(v(sx*1.7f+7,y*2.2f,cz*1.7f+3),1.f),n2=ns(v(sx*6.f+9,1.7f,cz*6.f+2),1.f),n3=ns(v(sx*15.f+19,2.7f,cz*15.f+12),1.f);
 float s=sinf(pl*.5f*a+(pl&1?.0f:1.9f*(n1-.5f)*2)),f=1-powf(fabsf(s),.75f);/* a sharp valley, a broad back */
 const int rb=!hr&&!fu&&L>.45f;float g=fl*powf(t,hr||rb?.52f:.80f);if(q.z>0&&!hr&&!fu&&!rb)g*=.62f;float X=rx+g,Z=rz+g,am=(ml?.0040f:hr?.0070f:fu?.0060f:.0150f)*ss(.04f,.75f,t);
 float Lh=L*(1-(hr?.30f:fu?.16f:ml?.05f:.045f)*n2-(hr?.22f:fu?.20f:ml?.03f:.035f)*n3);
 float d=(sel(q.x/X,q.z/Z,2.15f)-1)*fminf(X,Z)+am*(f-.35f)+(hr||fu?.008f:.006f)*(n1-.5f);sr_=Lh-y;so_=0;
 float c=y-Lh;if(c>d){d=c;so_=1;}d=fmaxf(d,q.y);if(op>-8){float e=q.z-op-.05f*t*(hr?-.3f:1);if(e>d){d=e;so_=1;}}
 return d*.72f;}
/* a strap across the breast that is only painted: no triangle is spent on it */
static int STRAP=0;static float strap_(V w){return STRAP?fabsf((w.x*(STRAP>0?.659f:-.659f)+(w.y-1.285f)*.752f)):9;}
