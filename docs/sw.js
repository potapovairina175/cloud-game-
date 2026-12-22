// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "c47b14dc981d",
 "icon-180.png": "c964681c3a36",
 "icon-192.png": "bb1c7486ea41",
 "icon-512.png": "6acb55693b06",
 "index.html": "213da9edf984",
 "manifest.webmanifest": "544b738778a2",
 "art/archer.bin": "e860fe39cc91",
 "art/art.json": "1d46cfddc42d",
 "art/beast.bin": "fa81ff5a49a1",
 "art/blade.bin": "ad6dfcd31feb",
 "art/dancer.bin": "f3fabf1d1300",
 "art/god.bin": "34aefb9a34ec",
 "art/guard.bin": "32a7c2ac9d26",
 "art/king.bin": "6bab1697586c",
 "art/knight.bin": "6495e3d07883",
 "art/priest.bin": "4fdea648b7e3",
 "art/shade.bin": "746d50ff1de7",
 "art/witch.bin": "ea9638f6e623"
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
