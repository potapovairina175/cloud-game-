// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "c47b14dc981d",
 "icon-180.png": "c964681c3a36",
 "icon-192.png": "bb1c7486ea41",
 "icon-512.png": "6acb55693b06",
 "index.html": "7601c7146980",
 "manifest.webmanifest": "70821d0405b3",
 "art/archer.bin": "828cd46337a9",
 "art/art.json": "fed95133772c",
 "art/beast.bin": "5d821411aae6",
 "art/blade.bin": "4812bc60f37c",
 "art/dancer.bin": "dcfe41962d86",
 "art/god.bin": "f7d2390ae0de",
 "art/guard.bin": "edd3ca13a35b",
 "art/king.bin": "a69d6a562c8c",
 "art/knight.bin": "0aa51e9d0aea",
 "art/priest.bin": "72de9bb5223c",
 "art/shade.bin": "c0b1d41f5b74",
 "art/witch.bin": "e9c278d63ed0"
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
