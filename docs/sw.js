// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "8ecd52125956",
 "manifest.webmanifest": "3e580f8d5a89",
 "art/archer.bin": "c99f11706917",
 "art/art.json": "e515f2e520d9",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "1595916971d5",
 "art/bomber.bin": "4361765eda1b",
 "art/bulwark.bin": "b34ee9e161a1",
 "art/crossbow.bin": "07d7016925da",
 "art/dancer.bin": "b31f4bd0c0eb",
 "art/druid.bin": "6d93169c23ca",
 "art/exorcist.bin": "9b36dfddb44f",
 "art/fx.bin": "3b367d0e1be9",
 "art/giant.bin": "893e6da8bba6",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "eae4f4178388",
 "art/greatsword.bin": "f39314df8c03",
 "art/guard.bin": "094647bdde07",
 "art/halberd.bin": "4a32f7db8d14",
 "art/hunter.bin": "9dd5414c16e9",
 "art/inquisitor.bin": "051f3e6ad229",
 "art/keeper.bin": "8646515a3288",
 "art/king.bin": "f5796d733f1c",
 "art/knight.bin": "4e154992d012",
 "art/monarch.bin": "5bf366e4177d",
 "art/mus.bin": "b06e93fcddbe",
 "art/pike.bin": "b2ffcee6caa7",
 "art/priest.bin": "5ca0d705b8a4",
 "art/sergeant.bin": "9819bfb0b342",
 "art/shade.bin": "c5d515d45c51",
 "art/shadow.bin": "689532816041",
 "art/spearmaid.bin": "e24a86d27df6",
 "art/thrower.bin": "d0a2715c658b",
 "art/units.webp": "9a06e2b51d03",
 "art/warlord.bin": "0dd07ae15c01",
 "art/witch.bin": "d5dd4d7ae2e6"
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
