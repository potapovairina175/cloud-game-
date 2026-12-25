"""The faces of the editor, taken from the living models: python3 make.py (needs playwright and a server on :8125 with docs/)."""
import io,sys,json
from playwright.sync_api import sync_playwright
from PIL import Image,ImageFilter,ImageChops,ImageEnhance
K='b a g s f j m p κ μ k c x v i l e z u β d o lord druid w giant inq king queen'.split()
WIDE={'giant':1.9,'g':1.25,'v':1.2,'o':1.45,'k':1.2,'d':1.25,'lord':1.25,'druid':1.35,'u':1.25,'β':1.15}
N=128;S=4
p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
g=b.new_page(viewport=dict(width=700,height=700),device_scale_factor=2)
g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.route('**/fonts.g*/**',lambda r:r.abort());g.route('**/sw.js*',lambda r:r.abort())
g.add_init_script('window.TEST=1;window.CLOSE=1;localStorage.setItem("godPix",0);localStorage.setItem("godGraph","high")');g.goto('http://127.0.0.1:8125/')
g.wait_for_function('window.townReady&&window.lordsReady',timeout=120000)
g.add_style_tag(content='body>*:not(#c){display:none!important}body::before,body::after{display:none!important}')
g.evaluate("document.getElementById('menu').className='off';G.start(-1);G.nextWave=1e9;G.adv(30)")
def shot():g.wait_for_timeout(40);return Image.open(io.BytesIO(g.screenshot())).convert('RGB')
A=Image.new('RGB',(N*6,N*5),(18,14,20))
for i,t in enumerate(K):
    r=g.evaluate("""([t,k])=>{G.queue=[];G.E=[];G.P.gone=1;G.P.inv=99;G.P.x=30;G.P.z=30;const boss=t.length>1||t==='w',e=G.placeE(t,{boss,at:{x:0,z:-1}});e.st='move';e.dis=0;e.cd=99;e.kg=t==='β'?1:0;e.yaw=0;e.lookY=null;e.cl&&e.cl.forEach(c=>c.on=0);for(let j=0;j<40;j++){G.animate(e,1/60);G.cloth(e,1/60,0,0)}
     G.OPT.blr=0;G.cam.free=99;G.cam.zk=G.cam.zt=.42*Math.max(1,e.sc);G.cam.yaw=Math.PI-.42;G.cam.pitch=.04;G.cam.x=e.x;G.cam.z=e.z;G.cam.ky=0;window.E1=e;G.draw();const h=G.bpos(e.M,3),a=G.onScr(-h[0],h[1],h[2]),c=G.onScr(-h[0],h[1]-.5*e.sc,h[2]);return{h:a,s:Math.abs(a[1]-c[1])}}""",[t,0])
    f=shot();g.evaluate("G.E=[];G.draw()");e=shot()
    d=ImageChops.difference(f,e).convert('L').filter(ImageFilter.MedianFilter(3)).point(lambda v:255 if v>4 else 0).filter(ImageFilter.MaxFilter(19)).filter(ImageFilter.MinFilter(19)).filter(ImageFilter.GaussianBlur(1.2))
    W=f.width;w=r['s']*2*W*.84*WIDE.get(t,1);cx=r['h'][0]*W;cy=(1-r['h'][1])*W+w*.20
    box=tuple(int(v) for v in(cx-w/2,cy-w/2,cx+w/2,cy+w/2));q=f.crop(box).resize((N*S,N*S),Image.LANCZOS);m=d.crop(box).resize((N*S,N*S),Image.LANCZOS)
    B=Image.new('RGB',(N*S,N*S));px=Image.linear_gradient('L').resize((N*S,N*S));B=Image.composite(Image.new('RGB',B.size,(15,11,17)),Image.new('RGB',B.size,(58,46,58)),px)
    q=ImageEnhance.Brightness(q).enhance(1.75);q=ImageEnhance.Contrast(q).enhance(1.05)
    A.paste(Image.composite(q,B,m).resize((N,N),Image.LANCZOS),(i%6*N,i//6*N));print(t,[round(v,2) for v in r['h']],round(r['s'],2))
A.save(sys.argv[1],quality=82,method=6) if sys.argv[1].endswith('webp') else A.save(sys.argv[1]);b.close();p.stop()
