// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "c5004b693b56",
 "manifest.webmanifest": "3e580f8d5a89",
 "art/alchemist.bin": "906e887f7be9",
 "art/archer.bin": "c52ea5d03fd1",
 "art/art.json": "b8c0722c6835",
 "art/bearer.bin": "e5c2ef417145",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "f0da4adf41e1",
 "art/bulwark.bin": "7cf701f99dce",
 "art/crossbow.bin": "ec164a46e55c",
 "art/dancer.bin": "efc15c9c9941",
 "art/druid.bin": "3b53aed5d6f7",
 "art/drummer.bin": "5da2869e64b9",
 "art/exorcist.bin": "2e81aa4c402b",
 "art/fx.bin": "3b367d0e1be9",
 "art/giant.bin": "d17fc16713ac",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "19862fd182b0",
 "art/greatsword.bin": "86dcf30a23e3",
 "art/guard.bin": "a123904c9c27",
 "art/halberd.bin": "2512b121d7ef",
 "art/hunter.bin": "bd9ff66d3cba",
 "art/inquisitor.bin": "f47eba3f93c2",
 "art/keeper.bin": "d18bc13424df",
 "art/king.bin": "75d4b2c897de",
 "art/knight.bin": "3edcec8693f8",
 "art/monarch.bin": "1d7f52967755",
 "art/mus.bin": "b06e93fcddbe",
 "art/pike.bin": "a99dc6065b56",
 "art/priest.bin": "63db241d8678",
 "art/queen.bin": "f980c4e1f1c8",
 "art/sergeant.bin": "6920af2b1fe0",
 "art/shade.bin": "57a284ee939a",
 "art/shadow-c.webp": "beaed681ae7a",
 "art/shadow-g.webp": "e1e4f5f28cb4",
 "art/shadow-x.webp": "5b841c612f6b",
 "art/shadow-y.webp": "35969ab84535",
 "art/shadow-z.webp": "3f8d209be82b",
 "art/shadow.bin": "1fa28e928305",
 "art/spearmaid.bin": "7c6dddc8cd49",
 "art/thrower.bin": "c01f73b27c4c",
 "art/units.webp": "096ed1ebb5ed",
 "art/warlord.bin": "fa2c7075b376",
 "art/witch.bin": "fecd6cc8a842"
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
