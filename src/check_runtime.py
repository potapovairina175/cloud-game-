"""Optional regression check after build.py. Needs Playwright and Chromium.

Run with python3 src/check_runtime.py. Set CHROMIUM to use a system binary.
The test uses an isolated context and serves only docs/ on loopback.
"""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(browser, url):
    ctx = browser.new_context(viewport={"width": 560, "height": 320},
                              is_mobile=True, has_touch=True)
    page = ctx.new_page()
    page.set_default_timeout(180_000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if "GL_INVALID" in m.text else None)
    page.route("https://**/*", lambda route: route.abort())
    # Count actual animation callbacks separately from WebGL submissions.
    page.add_init_script("""{
      window.framesSeen=window.drawsSeen=0;
      const raf=window.requestAnimationFrame, gl=WebGL2RenderingContext.prototype, draw=gl.drawArrays;
      window.requestAnimationFrame=f=>raf(t=>{framesSeen++;f(t)});
      gl.drawArrays=function(...a){drawsSeen++;return draw.apply(this,a)};
    }""")
    wait, run = page.wait_for_function, page.evaluate
    page.goto(url, wait_until="domcontentloaded")
    wait("window.artReady&&!document.querySelector('#go').disabled")
    run("document.querySelector('#go').click()")
    wait("document.body.classList.contains('play')")
    run("document.querySelector('#pz').dispatchEvent(new PointerEvent('pointerdown'))")
    wait("document.querySelector('#pause').className===''")
    wait("window.townReady&&window.soundReady&&window.shadeReady&&navigator.serviceWorker.controller")
    # Allow any outstanding skin upload to invalidate one frame.
    page.wait_for_timeout(1600)
    snapshot = run("[framesSeen,drawsSeen]")
    page.wait_for_timeout(1100)
    assert run("[framesSeen,drawsSeen]") == snapshot, "rendering while paused"
    page.set_viewport_size({"width": 320, "height": 560})
    wait(f"drawsSeen>{snapshot[1]}")
    page.wait_for_timeout(300)
    frames = run("framesSeen")
    run("document.querySelector('#cont').click()")
    wait(f"framesSeen>{frames+2}")
    assert not errors, errors

    # Restart completely offline. The test hook exposes the same renderer
    # without scheduling a second animation loop.
    ctx.set_offline(True)
    page.add_init_script("window.TEST=1")
    page.reload(wait_until="domcontentloaded")
    wait("window.G&&window.townReady&&window.soundReady")
    run("""async()=>{
      await G.shade();
      const gl=document.querySelector('#c').getContext('webgl2');
      for(const hero of [0,1]){
        G.mode='menu';await G.setWho(hero);G.start(0);
        G.nextWave=999;G.P.hp=G.P.mx=1e6;
        for(let i=0;i<14;i++)G.placeE('bbggakf'[i%7],{at:{x:G.P.x+i%7-3,z:G.P.z+2+(i/7|0)*2}});
        for(let i=0;i<12;i++){
          if(i%3===0)G.attack();else G.release();
          G.adv(24);G.draw();
          if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL error, hero '+hero+' step '+i);
        }
      }
      G.pause(1);
    }""")
    wait("G.snd.ac.state==='suspended'&&!G.snd.bandTimer")
    run("G.pause(0)")
    wait("G.snd.ac.state==='running'&&G.snd.bandTimer")
    assert not errors, errors
    ctx.close()


if __name__ == "__main__":
    docs = Path(__file__).resolve().parents[1] / "docs"
    handler = partial(Handler, directory=str(docs))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"),
                                     args=["--enable-unsafe-swiftshader",
                                           "--autoplay-policy=no-user-gesture-required"])
        try:
            check(browser, f"http://127.0.0.1:{server.server_port}/")
            print("OK: pause, rotation, resume, offline restart, both heroes and audio")
        finally:
            browser.close()
            server.shutdown()
