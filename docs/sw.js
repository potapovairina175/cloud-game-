// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "39affa320ba7",
 "manifest.webmanifest": "3e580f8d5a89",
 "art/archer.bin": "36a3d8e3a79b",
 "art/art.json": "5109006025b1",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "40815b4f0044",
 "art/bulwark.bin": "696917980481",
 "art/crossbow.bin": "7bc9f30c28c3",
 "art/dancer.bin": "414a372e0d3c",
 "art/druid.bin": "6653c578239a",
 "art/drummer.bin": "bc234d7dc483",
 "art/exorcist.bin": "868cbf6a1ced",
 "art/fx.bin": "3b367d0e1be9",
 "art/giant.bin": "1562b67ade52",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "d05187cb16b8",
 "art/greatsword.bin": "60dec3931567",
 "art/guard.bin": "0c268063e389",
 "art/halberd.bin": "d3616e2fc551",
 "art/hunter.bin": "0f1bea3327bb",
 "art/inquisitor.bin": "9e714bf51e0c",
 "art/keeper.bin": "fe6600fb3684",
 "art/king.bin": "6d42e7f8d753",
 "art/knight.bin": "ec887d4a1976",
 "art/monarch.bin": "aa9644daf9ad",
 "art/mus.bin": "b06e93fcddbe",
 "art/pike.bin": "b676497e62cf",
 "art/priest.bin": "d314635167a9",
 "art/sergeant.bin": "6506385e835f",
 "art/shade.bin": "85c9f5effb30",
 "art/shadow.bin": "7dc8d848a68e",
 "art/spearmaid.bin": "0ebc3fcb8307",
 "art/thrower.bin": "c62fb23aca03",
 "art/units.webp": "c7cbe9710edf",
 "art/warlord.bin": "a158bd22507e",
 "art/witch.bin": "d1fa16099b20"
};
const NAME = 'living-god', FONTS = 'living-god-fonts';
const root = new URL('./', self.location).href;
const key = p => root + p + '?h=' + FILES[p];

async function tell(msg) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(msg);
}

// what the page cannot live without; the rest may come later
const vital = p => p === 'index.html' || p === 'app.js';
const sum = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 12);

// A file is kept only if it is the very file that was meant: a site half way through its own update may still hand out the old one.
async function get(p) {
  for (let k = 0; ; k++) {
    try {
      const r = await fetch(key(p) + (k ? '&t=' + Date.now() : ''), { cache: k ? 'reload' : 'default' });
      if (!r.ok) throw new Error(p + ' ' + r.status);
      const b = await r.arrayBuffer();
      if (await sum(b) !== FILES[p]) throw new Error(p + ' old');
      return new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } });
    } catch (err) {
      if (k > 2) throw err;
      await new Promise(f => setTimeout(f, 1500 * (k + 1)));
    }
  }
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(NAME), list = Object.keys(FILES), need = [];
  for (const p of list) if (!(await cache.match(key(p)))) need.push(p);
  try {
    let done = 0;
    for (const p of need) {
      let r;
      try { r = await get(p); } catch (err) { if (vital(p)) throw err; continue; }
      await cache.put(key(p), r);
      tell({ type: 'progress', done: ++done, total: need.length });
    }
  } catch (err) { tell({ type: 'failed' }); throw err; }
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const cache = await caches.open(NAME), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r);
  await self.clients.claim();
  tell({ type: 'ready' });
})()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const cache = await caches.open(FONTS), hit = await cache.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok || r.type === 'opaque') cache.put(e.request, r.clone());
      return r;
    })());
    return;
  }
  if (!u.href.startsWith(root)) return;
  const p = u.pathname.slice(new URL(root).pathname.length) || 'index.html';
  if (!(p in FILES)) return;
  e.respondWith((async () => (await (await caches.open(NAME)).match(key(p))) || fetch(e.request))());
});
