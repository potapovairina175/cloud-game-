// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "c47b14dc981d",
 "icon-180.png": "c964681c3a36",
 "icon-192.png": "bb1c7486ea41",
 "icon-512.png": "6acb55693b06",
 "index.html": "3f60614a8853",
 "manifest.webmanifest": "544b738778a2",
 "art/a0.bin": "5f219807b474",
 "art/a1.bin": "86093d02b6ef",
 "art/a2.bin": "b527280250fa",
 "art/a3.bin": "b395fe9c9b1d",
 "art/a4.bin": "50767d9824b5",
 "art/a6.bin": "eee7a4ae9f3a",
 "art/art.json": "255993ad64a3",
 "art/b0.bin": "10da49b81dd6",
 "art/b1.bin": "7c65ab6c4091",
 "art/b2.bin": "ad1629a49488",
 "art/b3.bin": "43345000c3f1",
 "art/b4.bin": "4aa8b51302cb",
 "art/b5.bin": "c38831bcd23f",
 "art/b6.bin": "e30bb80b084b",
 "art/g0.bin": "b5103c16413e",
 "art/g1.bin": "af665cfd4ebf",
 "art/g2.bin": "92287a22a248",
 "art/g3.bin": "3bcd5db350f4",
 "art/g4.bin": "9a1ec60a5f95",
 "art/g6.bin": "a4f9c6c3409a",
 "art/h0.bin": "35e7e2270899",
 "art/h1.bin": "29664f88820f",
 "art/h10.bin": "c49ae6b62a50",
 "art/h11.bin": "73f746294a68",
 "art/h2.bin": "906198a1ff4e",
 "art/h3.bin": "ac0212d240a3",
 "art/h4.bin": "f8fe570cb409",
 "art/h5.bin": "cbb8f7b6564f",
 "art/h6.bin": "07c4e7f7ae10",
 "art/h7.bin": "0c4c292400e8",
 "art/h8.bin": "e11b6e2c9831",
 "art/h9.bin": "cd873f70b517",
 "art/m0.bin": "8242b6fad316",
 "art/m1.bin": "ec01de038b5b",
 "art/m2.bin": "fc72994b4a83",
 "art/m3.bin": "e29a70c669f3",
 "art/m6.bin": "3e330eb6791d",
 "art/r0.bin": "786febd896a6",
 "art/r1.bin": "75e37f4ee961",
 "art/r2.bin": "778ebd7674a7",
 "art/r3.bin": "dfbbd972e3f0",
 "art/r4.bin": "e22170e0c57d",
 "art/r5.bin": "73630eb41be4",
 "art/r6.bin": "4aa8b78b4af7"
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
