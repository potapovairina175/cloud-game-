// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "e59f86645a66",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "10c5b9df04d8",
 "art/alchemist.skn": "3797717ae3bb",
 "art/archer.bin": "9f132413b62a",
 "art/archer.skn": "e3b2af0e3f45",
 "art/art.json": "4312a64fb540",
 "art/bearer.bin": "b8d0140a16e5",
 "art/bearer.skn": "6e4f6423e1f6",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "81c66c20b717",
 "art/blade.skn": "9642da502f4e",
 "art/bulwark.bin": "ce26d961d4aa",
 "art/bulwark.skn": "192a8ddcab6e",
 "art/crossbow.bin": "01593a34a90d",
 "art/crossbow.skn": "20a1bb3ac08e",
 "art/dancer.bin": "9b0690c0f0a1",
 "art/dancer.skn": "d5ffa4cac794",
 "art/druid.bin": "6d96d31e56ff",
 "art/druid.skn": "08e7da7394e9",
 "art/drummer.bin": "be6b24178228",
 "art/drummer.skn": "fa824128dbfa",
 "art/exorcist.bin": "19735faeb543",
 "art/exorcist.skn": "f70d476eb729",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "9fba36a6aa6f",
 "art/giant.skn": "422e75042084",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "ea9963b5e5e5",
 "art/greatsword.skn": "a9f654fb146f",
 "art/guard.bin": "a0e45f08926e",
 "art/guard.skn": "a6586dcf612d",
 "art/halberd.bin": "a4a0c90cfc31",
 "art/halberd.skn": "56099e21c1e7",
 "art/hunter.bin": "1eb550bcf615",
 "art/hunter.skn": "5a158d44cba9",
 "art/inquisitor.bin": "36510ca7438a",
 "art/inquisitor.skn": "6e7a2bbf25d7",
 "art/keeper.bin": "bd7d308e53b3",
 "art/keeper.skn": "b2d0d1291e76",
 "art/king.bin": "e7c0412a9c91",
 "art/king.skn": "ecd7c7bd685d",
 "art/knight.bin": "c163dcec3fb2",
 "art/knight.skn": "3fd2585a0c2d",
 "art/monarch.bin": "5668ae63fd69",
 "art/monarch.skn": "0552688c5d80",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "aa6e33945dea",
 "art/pike.skn": "18a07c52d3da",
 "art/priest.bin": "a2519c522e43",
 "art/priest.skn": "41f6cf291ae7",
 "art/queen.bin": "0666391fdd11",
 "art/queen.skn": "384206a9775a",
 "art/sergeant.bin": "69d1759dfb91",
 "art/sergeant.skn": "f93e273836e8",
 "art/shade.bin": "701b9cff7f80",
 "art/shade.skn": "593205fdd87d",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "ee5ab93498b3",
 "art/spearmaid.skn": "b0e4bf3de9c0",
 "art/thrower.bin": "0ed5c7226be6",
 "art/thrower.skn": "41ffba9e8fc3",
 "art/units.webp": "85cabdf7920d",
 "art/warlord.bin": "fc7fc5fdff44",
 "art/warlord.skn": "9403c8599b81",
 "art/witch.bin": "0073b0d812d6",
 "art/witch.skn": "d10a03c3b511"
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
