// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "dbe6499ad430",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "c0bfc7e80840",
 "art/alchemist.skn": "79fa6e68c1e0",
 "art/archer.bin": "1cbc3a135062",
 "art/archer.skn": "885400c7c976",
 "art/art.json": "5c8b0be6a249",
 "art/bearer.bin": "418f8cc61248",
 "art/bearer.skn": "7a17e68d254c",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "d4b62a74921a",
 "art/blade.skn": "578095ba6d95",
 "art/bulwark.bin": "46315b33a7f9",
 "art/bulwark.skn": "c7ec27ae1ce5",
 "art/crossbow.bin": "7940541dd2d2",
 "art/crossbow.skn": "c6959613d5da",
 "art/dancer.bin": "468f065b576f",
 "art/dancer.skn": "4727c4c3a97b",
 "art/druid.bin": "b0e074abd59e",
 "art/druid.skn": "631cac2a1c5a",
 "art/drummer.bin": "8a0e0e04b7ed",
 "art/drummer.skn": "a136873c14ac",
 "art/exorcist.bin": "6ac6664d78f7",
 "art/exorcist.skn": "facc3fd7e529",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "a748be4a4619",
 "art/giant.skn": "ea7ce4950bbb",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "b019664c9578",
 "art/greatsword.skn": "691c245e3803",
 "art/guard.bin": "aa6cbe1290fb",
 "art/guard.skn": "c6001352ea13",
 "art/halberd.bin": "2e9f13068d68",
 "art/halberd.skn": "1c23f1681c5f",
 "art/hunter.bin": "fe770fe1cefe",
 "art/hunter.skn": "0d5637bd47ff",
 "art/inquisitor.bin": "27bfd7d74dc5",
 "art/inquisitor.skn": "58bb29774982",
 "art/keeper.bin": "b267a3c6c522",
 "art/keeper.skn": "c664e0778005",
 "art/king.bin": "68d96c49eae3",
 "art/king.skn": "1d9db4a94f68",
 "art/knight.bin": "676647a07a82",
 "art/knight.skn": "f5d964afd373",
 "art/monarch.bin": "7e1ec5c9b70f",
 "art/monarch.skn": "dd16e5465c97",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "de45f22b9563",
 "art/pike.skn": "cc223063737d",
 "art/priest.bin": "19d988d9e3db",
 "art/priest.skn": "e7ca3810394a",
 "art/queen.bin": "e69d53ba974f",
 "art/queen.skn": "286be0389652",
 "art/sergeant.bin": "5b90b1198519",
 "art/sergeant.skn": "68b777c26f03",
 "art/shade.bin": "a4e7dd15d7c3",
 "art/shade.skn": "a0a6559af7ad",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "022a54902b9b",
 "art/spearmaid.skn": "50c09c575af6",
 "art/thrower.bin": "9f11c564b38b",
 "art/thrower.skn": "049f3a5cc722",
 "art/units.webp": "647651778e85",
 "art/warlord.bin": "cab9d09c741b",
 "art/warlord.skn": "895daf3adeb1",
 "art/witch.bin": "10f84d01ca85",
 "art/witch.skn": "70a9abd00992"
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
  // Check the URL inventory once. During installation the page continues
  // to populate this same cache (models, skins and audio).
  const saved = new Set((await cache.keys()).map(r => r.url));
  for (const p of list) if (!saved.has(key(p))) need.push(p);
  try {
    let done = 0;
    for (const p of need) {
      if (!(await cache.match(key(p)))) {
        let r;
        try { r = await get(p); } catch (err) { if (vital(p)) throw err; continue; }
        await cache.put(key(p), r);
      }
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
