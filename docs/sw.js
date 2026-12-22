// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "c47b14dc981d",
 "icon-180.png": "c964681c3a36",
 "icon-192.png": "bb1c7486ea41",
 "icon-512.png": "6acb55693b06",
 "index.html": "d39f562bfb04",
 "manifest.webmanifest": "70821d0405b3",
 "art/archer.bin": "91d0fdece50d",
 "art/art.json": "2c0839633b62",
 "art/beast.bin": "e8cd1ee48b83",
 "art/blade.bin": "f61af427a344",
 "art/dancer.bin": "e79cf92c0139",
 "art/god.bin": "3b20fa3c2000",
 "art/guard.bin": "1bd41785fc31",
 "art/king.bin": "2b170e524fed",
 "art/knight.bin": "06c1898d353f",
 "art/priest.bin": "5c936ea83212",
 "art/shade.bin": "1acda84f6e0f",
 "art/witch.bin": "44eb46ec91b2"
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
