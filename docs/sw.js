// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "79ea6b5e5960",
 "manifest.webmanifest": "3e580f8d5a89",
 "art/alchemist.bin": "9f80b3ec6337",
 "art/archer.bin": "e82506a4cf0f",
 "art/art.json": "ca551d3b1445",
 "art/bearer.bin": "9b54db7a51f7",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "bd5d9e9eb8da",
 "art/bulwark.bin": "696917980481",
 "art/crossbow.bin": "34a198995a8d",
 "art/dancer.bin": "789905f5c72e",
 "art/druid.bin": "13342bd53bfe",
 "art/drummer.bin": "9ffb774f2994",
 "art/exorcist.bin": "33c085d6cf6c",
 "art/fx.bin": "3b367d0e1be9",
 "art/giant.bin": "fa680f4b092e",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "d05187cb16b8",
 "art/greatsword.bin": "cc32ad5c39d9",
 "art/guard.bin": "2853797a43d9",
 "art/halberd.bin": "94060a812748",
 "art/hunter.bin": "fde47faf64b0",
 "art/inquisitor.bin": "b0d21cd0b4f7",
 "art/keeper.bin": "171362aebfb3",
 "art/king.bin": "5f21c5086069",
 "art/knight.bin": "a46fefc92a96",
 "art/monarch.bin": "0f2654e301cf",
 "art/mus.bin": "b06e93fcddbe",
 "art/pike.bin": "81c9886552bd",
 "art/priest.bin": "62d327e9ffda",
 "art/queen.bin": "cecfc6d1de81",
 "art/sergeant.bin": "3d1d5ac5f900",
 "art/shade.bin": "ace168d1a234",
 "art/shadow.bin": "7dc8d848a68e",
 "art/spearmaid.bin": "5faa96e376d2",
 "art/thrower.bin": "0629798b549e",
 "art/units.webp": "3058df0e4e37",
 "art/warlord.bin": "793e43836a5f",
 "art/witch.bin": "069dd91d1e01"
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
