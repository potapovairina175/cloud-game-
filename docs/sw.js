// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "7c850f4921ce",
 "archer.js": "d94e628e3d10",
 "beast.js": "9db0f15104cb",
 "blade.js": "a5bd75865788",
 "god.js": "180a39bbee04",
 "god2.js": "c470e69d6ffa",
 "guard.js": "a54f1bf0b91a",
 "icon-180.png": "c964681c3a36",
 "icon-192.png": "bb1c7486ea41",
 "icon-512.png": "6acb55693b06",
 "index.html": "381234144c44",
 "manifest.webmanifest": "544b738778a2",
 "witch.js": "2acace2eeefc"
};
const NAME = 'living-god', FONTS = 'living-god-fonts';
const root = new URL('./', self.location).href;
const key = p => root + p + '?h=' + FILES[p];

async function tell(msg) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(msg);
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(NAME), list = Object.keys(FILES), need = [];
  for (const p of list) if (!(await cache.match(key(p)))) need.push(p);
  try {
    let done = 0;
    for (const p of need) {
      const r = await fetch(key(p));
      if (!r.ok) throw new Error(p + ' ' + r.status);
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
