"""One file with the whole game inside: opens by a double click, needs neither a server nor the internet.
   Run from the repo root: python3 src/one_file.py out.html"""
import base64,re,sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent if len(sys.argv)<3 else pathlib.Path(sys.argv[2])
d=root/'docs';t=(d/'index.html').read_text('utf-8')
b=lambda f:base64.b64encode(f.read_bytes()).decode()
def one(a,n,x,rx=False):
    global t
    c=len(re.findall(a,t)) if rx else t.count(a);assert c==n,(a,c)
    t=re.sub(a,lambda m:x,t) if rx else t.replace(a,x)
one('<link rel="manifest" href="manifest.webmanifest">',1,'')
one('<link rel="apple-touch-icon" href="icon-180.png">',1,'')
one('href="icon-192.png"',1,'href="data:image/png;base64,'+b(d/'icon-192.png')+'"')
one(r'<script src="app\.js\?h=\w+"></script>',1,'',True)
data=''.join(f'<script type="text/plain" id="art/{f.name}">{b(f)}</script>\n' for f in sorted((d/'art').iterdir()))
hook='''<script>/* the art lies in this very file */(()=>{try{Object.defineProperty(window,'caches',{value:undefined,configurable:true})}catch(e){}const f0=window.fetch;window.fetch=async(u,...r)=>{const m=/(art\\/[\\w.-]+)\\?h=/.exec(String(u)),e=m&&document.getElementById(m[1]);if(!e)return f0(u,...r);const s=atob(e.textContent),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Response(a)}})()</script>\n'''
i=t.index('<script>const FILES=');t=t[:i]+data+hook+t[i:]
pathlib.Path(sys.argv[1]).write_text(t,'utf-8');print(len(t)//1000,'KB')
