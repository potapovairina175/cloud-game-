import numpy as np,json,base64,io,sys,os
from PIL import Image
W,H=552,456;OX,OY=276,344
AW=4096
PALN=((2,64),(4,56),(1,48),(3,10))
KEEP=None
def frames(fn):
    n=os.path.getsize(fn)//(W*H*7);m=np.memmap(fn,np.uint8,'r',shape=(n,W*H*7))
    for i in (range(n) if KEEP is None else KEEP(fn,n)):yield np.asarray(m[i,:W*H*4]).reshape(H,W,4),np.asarray(m[i,W*H*4:]).reshape(H,W,3)
def mk(names,key,maxh=4096):
    crops=[];R=[]
    for f in names:
        for c,n in frames(f):
            m=c[...,3]>0;ys=np.where(m.any(1))[0];xs=np.where(m.any(0))[0];a,b=xs[0],ys[0];w,h=xs[-1]+1-a,ys[-1]+1-b
            crops.append((c[b:b+h,a:a+w].copy(),n[b:b+h,a:a+w].copy()));R.append((a,b,w,h))
    # palettes per material class
    smp={1:[],2:[],3:[],4:[]}
    for c,n in crops[::5]:
        f=n[...,2]//50
        for k in smp:smp[k].append(c[f==k][:,:3][::1 if k==3 else 6])
    pal=[[0,0,0,0]];rng={}
    for k,cnt in PALN:
        px=np.concatenate(smp[k]);px=px if len(px) else np.zeros((256,3),np.uint8);px=np.concatenate([px]*(1+20000//max(1,len(px))));px=px[:len(px)//256*256].reshape(-1,256,3)
        P=Image.fromarray(px).quantize(cnt,Image.MEDIANCUT,kmeans=3);q=np.array(P.getpalette()).reshape(-1,3)[:cnt];rng[k]=(len(pal),q);pal+=[[*map(int,v),k] for v in q]
    lut={}
    for k,(b,q) in rng.items():
        g=np.stack(np.meshgrid(*[np.arange(64)*4+2]*3,indexing='ij'),-1).reshape(-1,3).astype(np.float32);d=np.empty(len(g),np.uint8)
        for s in range(0,len(g),16384):d[s:s+16384]=((g[s:s+16384,None]-q[None])**2*np.float32([.35,.5,.15])).sum(-1).argmin(1)
        lut[k]=d+b
    order=sorted(range(len(R)),key=lambda i:-R[i][3]);x=y=h=pg=0;pos={};hs=[]
    for i in order:
        w,hh=R[i][2]+1,R[i][3]+1
        if x+w>AW:x=0;y+=h;h=0
        if y+hh>maxh:hs.append(y+h);pg+=1;x=y=h=0
        pos[i]=(pg,x,y);h=max(h,hh);x+=w
    hs.append(y+h);pages=[np.zeros((q,AW,3),np.uint8) for q in hs];fr=[]
    for i,(a,b,w,h) in enumerate(R):
        c,n=crops[i];g,X,Y=pos[i];f=n[...,2]//50;m=c[...,3]>0;ci=c.astype(int)>>2;ix=ci[...,0]*4096+ci[...,1]*64+ci[...,2];o=np.zeros((h,w),np.uint8)
        for k in lut:o=np.where(m&(f==k),lut[k][ix],o)
        t=pages[g][Y:Y+h,X:X+w];t[...,1]=o;q=lambda v:np.where(m&(f!=3),np.minimum(240,(v.astype(int)+8)//16*16),0)
        t[...,0]=q(n[...,0]);t[...,2]=q(n[...,1]);fr.append([int(v) for v in (X,Y,w,h,a-OX,OY-b,g)])
    out=[]
    for g,p in enumerate(pages):
        fn=f'{key}{g}.webp';Image.fromarray(p).save(fn,lossless=True,quality=85,method=5,exact=True);out.append(fn);print(fn,p.shape,os.path.getsize(fn))
    return dict(f=fr,pal=pal),out
