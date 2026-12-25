"""The icon: the axe over a cold moon. python3 icon.py axe0.png out_folder"""
import sys
import numpy as np
from PIL import Image,ImageFilter
N=1024;a=Image.open(sys.argv[1]);box=a.getchannel('A').getbbox();print(box)
S=float(sys.argv[3]) if len(sys.argv)>3 else .80
hw=box[2]-box[0];k=N*S/hw;a=a.resize((int(a.width*k),int(a.height*k)),Image.LANCZOS);cx=(box[0]+box[2])/2*k;top=box[1]*k
L=Image.new('RGBA',(N,N));L.paste(a,(int(N/2-cx),int(N*.085-top)))
A=np.asarray(L).astype(np.float32)/255;c,m=A[...,:3],A[...,3:]
l=c.max(-1,keepdims=True);red=np.clip((c[...,:1]-c[...,2:])*9-.12,0,1)
Y,X=np.mgrid[0:N,0:N].astype(np.float32)/N;r=np.hypot(X-.5,Y-.455)
n=np.random.default_rng(3);noise=lambda L,p=.5:(lambda f:(f-f.min())/(f.max()-f.min()))(sum(np.asarray(Image.fromarray((n.random((s,s))*255).astype(np.uint8)).resize((N,N),Image.BICUBIC)).astype(np.float32)/255/s**p for s in L))
rust=noise((40,90,200),.3)[...,None];M=L.getchannel('A')
# black steel, worn; the blood on it has dried
steel=(l**1.05)*1.30*(.62+.76*rust)*np.array([.84,.93,1.14],np.float32);blood=(l**.8)*(.55+.9*rust)*np.array([.86,.035,.045],np.float32)
c=steel*(1-red)+blood*red
# the honed edge: a pale line that runs along the outside of both crescents
gb=lambda k:np.asarray(M.filter(ImageFilter.GaussianBlur(k))).astype(np.float32)[...,None]/255
out=np.clip((np.abs(X-.5)-.20)/.13,0,1)[...,None]*np.clip((.86-Y)/.05,0,1)[...,None];e=np.clip((1-gb(13))*2-.15,0,1)*m
c=c+(e**1.5)*out*np.array([.92,1.02,1.22],np.float32)*(.72+.5*rust)+np.clip(1-gb(4),0,1)*m*np.array([.30,.42,.78],np.float32)*.8
# a cold moon behind it
f=noise((5,11,24,60),.55);R=.435;disc=np.clip((R-r)/.006,0,1);lit=(.50+.62*f)*(1-.35*(r/R)**4);halo=np.exp(-np.clip(r-R,0,9)/.085)
bg=disc[...,None]*lit[...,None]*np.array([.60,.71,.98],np.float32)+(halo*(1-disc*.999))[...,None]*np.array([.12,.17,.40],np.float32)+np.array([.008,.009,.020],np.float32)
bg*=1-.75*gb(20)*(1-m)
o=c*m+bg*(1-m);o=np.clip(o,0,1)
I=Image.fromarray((o*255).astype(np.uint8))
import pathlib;d=pathlib.Path(sys.argv[2]);I.save(d/'icon-1024.png')
for s in(512,192,180):I.resize((s,s),Image.LANCZOS).save(d/f'icon-{s}.png')
