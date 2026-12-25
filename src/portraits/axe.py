"""The axe of the god of horror alone, for the icon: python3 axe.py out.png (needs playwright and a server on :8125 with docs/)."""
import io,sys,cv2
import numpy as np
from playwright.sync_api import sync_playwright
from PIL import Image,ImageFilter,ImageChops
p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
g=b.new_page(viewport=dict(width=1000,height=1000),device_scale_factor=2)
g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.route('**/fonts.g*/**',lambda r:r.abort());g.route('**/sw.js*',lambda r:r.abort())
def plain(r):# without the glow the outline is exact
    q=r.fetch();h=q.text();k='c+=texture(uB2,v).rgb*vec3(.80,.60,.54);';assert k in h;r.fulfill(response=q,body=h.replace(k,''))
g.route('http://127.0.0.1:8125/',plain)
g.add_init_script('window.TEST=1;window.CLOSE=1;localStorage.setItem("godPix",0);localStorage.setItem("godGraph","high")');g.goto('http://127.0.0.1:8125/')
g.wait_for_function('window.shadeReady&&!document.getElementById("go").disabled',timeout=120000);g.evaluate('G.setWho(1)');g.wait_for_timeout(300)
g.add_style_tag(content='body>*:not(#c){display:none!important}body::before,body::after{display:none!important}')
def shot():g.wait_for_timeout(60);return Image.open(io.BytesIO(g.screenshot())).convert('RGB')
R=[]
for tilt,turn in ((0,-.12),(-.42,.12)):
    r=g.evaluate("""([tilt,turn])=>{document.getElementById('menu').className='off';G.start(-1);G.nextWave=1e9;G.adv(20);G.E=[];G.OPT.blr=0;const P=G.P;P.wet.fill(0);P.cl&&P.cl.forEach(c=>c.on=0);G.animate(P,1/60);for(let i=0;i<P.hid.length;i++)P.hid[i]=i===18?0:1;P.cl=null;
     const M=P.M,j=18*12,s=Math.hypot(M[j],M[j+1],M[j+2]);const Y=G.cam.yaw=Math.PI;G.cam.pitch=.0;G.cam.free=99;G.cam.zk=G.cam.zt=.19;G.cam.x=P.x;G.cam.z=P.z;G.cam.ky=0;
     /* upright, then leaned and turned a little to the light */const c=Math.cos,S=Math.sin,y=[S(tilt),c(tilt),0],x=[c(tilt)*c(turn),-S(tilt)*c(turn),S(turn)],z=[-c(tilt)*S(turn),S(tilt)*S(turn),c(turn)];
     const top=1.52,at=1.02;for(let k=0;k<3;k++){M[j+k]=x[k]*s;M[j+3+k]=y[k]*s;M[j+6+k]=z[k]*s}M[j+9]=-P.x-y[0]*at*s;M[j+10]=top-y[1]*at*s;M[j+11]=P.z-y[2]*at*s;G.draw();return JSON.stringify([s,G.onScr(P.x,top,P.z)])}""",[tilt,turn])
    a=shot();g.evaluate("G.P.ti=[90,90,90];G.draw()");w=shot();g.evaluate("G.P.gone=1;G.draw()");e=shot();g.evaluate("G.P.gone=0;G.P.ti=[1,1,1]")
    m=np.asarray(ImageChops.difference(w,e).convert('L'))>9;m=(m*255).astype(np.uint8)
    # what glows is only the glow: the real gaps are large, the small ones are dark spots of steel
    inv,lab,st,_=cv2.connectedComponentsWithStats(255-m,connectivity=4)
    for q in range(1,inv):
        if st[q,4]<900:m[lab==q]=255
    n,lab,st,_=cv2.connectedComponentsWithStats(m)
    for q in range(1,n):
        if st[q,4]<700:m[lab==q]=0
    m=Image.fromarray(m).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.6))
    a.putalpha(m);R.append(a);print(r,m.getbbox())
W=Image.new('RGB',(2000,2000),(70,70,90))
for i,a in enumerate(R):a.save(f'{sys.argv[1]}{i}.png');q=a.resize((1000,1000));W.paste(q,(i%2*1000,i//2*1000),q)
W.save(sys.argv[1]+'.png');b.close();p.stop()
