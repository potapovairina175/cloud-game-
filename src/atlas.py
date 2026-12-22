import json,base64,sys,os,atlaslib as L
R=range
# part file -> list of (animation, frames kept)
H=[('h0',[('idle',R(6))]),('h1',[('walk',R(0,20,2))]),('h2',[('side',R(0,16,2))]),('h3',[('slash',[0,2,3,4,6,7,8,9,10,11,12,13,15,16])]),('h4',[('smash',[0,2,3,4,6,7,8,9,10,11,12,13,15,16])]),('h5',[('hurt',[0,2]),('die',[3,5,6,7,8,9,11])]),('h6',[('dash',R(5))]),('h7',[('run',R(16))]),('h8',[('back',R(14))]),('h9',[('parry',R(7))]),('h10',[('leap',R(16))]),('h11',[('exec',R(13))])]
B=[('b0',[('idle',[0,2,4])]),('b1',[('walk',R(0,16,2))]),('b2',[('atk',R(16))]),('b3',[('hurt',R(3))]),('b4',[('die',R(10))]),('b5',[('hop',R(5))]),('b6','gib')]
A=[('a0',[('idle',[0,2,4])]),('a1',[('walk',R(0,16,2))]),('a2',[('atk',R(14))]),('a3',[('hurt',R(3))]),('a4',[('die',R(10))]),('a6','gib')]
G=[('g0',[('idle',R(4))]),('g1',[('walk',R(10))]),('g2',[('atk',R(11))]),('g3',[('block',[0,1]),('hurt',[2,3])]),('g4',[('die',R(8))]),('g6','gib')]
M=[('m0',[('idle',R(4))]),('m1',[('walk',R(4))]),('m2',[('atk',R(9))]),('m3',[('hurt',R(2))]),('m6','gib')]
W=[('r0',[('idle',R(4))]),('r1',[('walk',R(12))]),('r2',[('atk',R(13))]),('r5',[('sweep',R(11))]),('r3',[('hurt',R(2))]),('r4',[('die',R(8))]),('r6','gib')]
CH=dict(H=(H,8,8,92/1.22,['god','god2']),B=(B,8,5,82,['blade']),A=(A,8,5,82,['archer']),G=(G,5,5,78,['guard']),M=(M,5,5,78,['witch']),R=(W,5,5,96/1.5,['beast']))
tot=0
for K in(sys.argv[1] if len(sys.argv)>1 else 'HBAGMR'):
    parts,src,nd,ppm,names=CH[K];an={};plan={};n=0;gb=0
    for fn,spec in parts:
        f=fn+'.raw'
        if spec=='gib':gb=n*nd;plan[f]=[p*(10+src)+k for p in range(9) for k in range(10+nd)];continue
        L_=[]
        for name,fr in spec:
            an[name]=[n,len(fr)];n+=len(fr);L_+=[i*src+d for i in fr for d in range(nd)]
        plan[f]=L_
    def keep(fn,cnt,plan=plan):
        assert max(plan[fn])<cnt,(fn,max(plan[fn]),cnt);return plan[fn]
    L.KEEP=keep;d,o=L.mk([p[0]+'.raw' for p in parts],K);assert len(d['f'])==n*nd+(135 if gb else 0)
    d.update(an=an,nd=nd,gb=gb,ppm=round(ppm,3));im=['"data:image/webp;base64,'+base64.b64encode(open(f,'rb').read()).decode()+'"' for f in o]
    out=[f'ATLAS.{K}='+json.dumps(d,separators=(',',':'))+f';\nATLAS.{K}.img=[];\n']+['']*(len(names)-1)
    for i,x in enumerate(im):out[min(i,len(names)-1)]+=f'ATLAS.{K}.img.push({x});\n'
    for nm,t in zip(names,out):open(f'../docs/{nm}.js','w').write(t);tot+=len(t)
    print(K,n,'frames',len(d['f']),'images')
print('total MB',tot/1e6)
