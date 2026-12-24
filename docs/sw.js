// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "c47b14dc981d",
 "icon-180.png": "db37d0156f49",
 "icon-192.png": "d06e8bb10283",
 "icon-512.png": "50411ffb4d64",
 "index.html": "d8451d307e90",
 "manifest.webmanifest": "70821d0405b3",
 "art/archer.bin": "c99f11706917",
 "art/art.json": "3876d7358de7",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "1595916971d5",
 "art/bull.bin": "de85a719b30a",
 "art/crossbow.bin": "07d7016925da",
 "art/dancer.bin": "b31f4bd0c0eb",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "eae4f4178388",
 "art/griffon.bin": "7dddfbcfcbc2",
 "art/guard.bin": "094647bdde07",
 "art/halberd.bin": "4a32f7db8d14",
 "art/king.bin": "f5796d733f1c",
 "art/knight.bin": "4e154992d012",
 "art/priest.bin": "844675ee3c63",
 "art/sergeant.bin": "9819bfb0b342",
 "art/shade.bin": "c5d515d45c51",
 "art/shaman.bin": "74873da8f333",
 "art/wild_archer.bin": "2ac1e78904b7",
 "art/wild_blade.bin": "3d72dc7774ad",
 "art/wild_dancer.bin": "0d285daa87d8",
 "art/wild_guard.bin": "ce1841a1c48d",
 "art/wild_knight.bin": "a0f0e3f5c14b",
 "art/wild_shade.bin": "c873632c21b8",
 "art/witch.bin": "d5dd4d7ae2e6"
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
