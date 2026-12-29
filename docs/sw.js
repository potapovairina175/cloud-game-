// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "1f800f68e696",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "ab395d554f90",
 "art/alchemist.skn": "c61cdf9160d3",
 "art/archer.bin": "4a8bcc6ba720",
 "art/archer.skn": "bde5a57454be",
 "art/art.json": "8bb375cc5b58",
 "art/bearer.bin": "60b6c1cf6e6a",
 "art/bearer.skn": "7d151dd5cbe3",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "541f105fc208",
 "art/blade.skn": "2b83b4fd39eb",
 "art/bulwark.bin": "93ee301873f7",
 "art/bulwark.skn": "5984713c60d6",
 "art/crossbow.bin": "eabcfdf5bd21",
 "art/crossbow.skn": "4558680f448a",
 "art/dancer.bin": "0ed6cd5a9328",
 "art/dancer.skn": "cf4a4f4488d4",
 "art/druid.bin": "562c2167c917",
 "art/druid.skn": "d34ace266abc",
 "art/drummer.bin": "7ae8ee7efa60",
 "art/drummer.skn": "a1398b5bfb33",
 "art/exorcist.bin": "dbc2c70b5e16",
 "art/exorcist.skn": "e8e5832d6889",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "331576e9b505",
 "art/giant.skn": "6e4db2e8b015",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "a628add12972",
 "art/greatsword.skn": "41e2db5b53ef",
 "art/guard.bin": "cfb0fe8ac8ae",
 "art/guard.skn": "3794a68fe207",
 "art/halberd.bin": "84b9b956435f",
 "art/halberd.skn": "060f82a91e84",
 "art/hunter.bin": "92d895bcf141",
 "art/hunter.skn": "634971c6e255",
 "art/inquisitor.bin": "2a7044210a36",
 "art/inquisitor.skn": "bc4f4c9fe488",
 "art/keeper.bin": "29194fffbb74",
 "art/keeper.skn": "d43911436f20",
 "art/king.bin": "c3aa50471d0b",
 "art/king.skn": "884a1e1ff11d",
 "art/knight.bin": "de3809b3f983",
 "art/knight.skn": "d3fd23869fde",
 "art/monarch.bin": "5bcd2ea54f74",
 "art/monarch.skn": "0fdda776780b",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "4c52219eedd2",
 "art/pike.skn": "535e2d74120a",
 "art/priest.bin": "9599b8ea4d72",
 "art/priest.skn": "953894df2713",
 "art/queen.bin": "6d0de5993a44",
 "art/queen.skn": "e5cd5d0b67f4",
 "art/sergeant.bin": "2f67b7bb0b12",
 "art/sergeant.skn": "d77e5f77e0ce",
 "art/shade.bin": "eaea31f8b46d",
 "art/shade.skn": "5f5cc26acaaf",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "bfb7a63d0b9c",
 "art/spearmaid.skn": "096cb7da68eb",
 "art/thrower.bin": "a7a5b5188aee",
 "art/thrower.skn": "1c5f2a707518",
 "art/units.webp": "ba3bc627a101",
 "art/warlord.bin": "7482b61fce9b",
 "art/warlord.skn": "a6d1199be1c2",
 "art/witch.bin": "d7931bf6df48",
 "art/witch.skn": "ce56845dd996"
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
