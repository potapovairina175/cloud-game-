// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "8a9269dbb0bd",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "7fb9e7ed66ba",
 "art/alchemist.skn": "efbea66ab8f9",
 "art/archer.bin": "e0ca08955832",
 "art/archer.skn": "463dd256228c",
 "art/art.json": "a4b03ca48ec5",
 "art/bearer.bin": "b674bc8aa5da",
 "art/bearer.skn": "8bae81cc1de8",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "7a788d4cd29d",
 "art/blade.skn": "dbcb3513c5e6",
 "art/bulwark.bin": "d30dfd5d6f17",
 "art/bulwark.skn": "cddb36478d8c",
 "art/crossbow.bin": "0f98a3df2fb2",
 "art/crossbow.skn": "4fa372fc4890",
 "art/dancer.bin": "561b5fa21f62",
 "art/dancer.skn": "939ebd14779b",
 "art/druid.bin": "ab8e20a1a6f7",
 "art/druid.skn": "c787c7cec617",
 "art/drummer.bin": "482882666056",
 "art/drummer.skn": "ee8173955848",
 "art/exorcist.bin": "6f5237e7a902",
 "art/exorcist.skn": "4da8c47fcad0",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "5013802c310b",
 "art/giant.skn": "502cd0e56fed",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "b4888b69cff8",
 "art/greatsword.skn": "b79f17b1a028",
 "art/guard.bin": "dbdf54120a34",
 "art/guard.skn": "a8346abd8887",
 "art/halberd.bin": "f53df445b97f",
 "art/halberd.skn": "f8b94cb42386",
 "art/hunter.bin": "e14292fc33fa",
 "art/hunter.skn": "9fb3c9068c56",
 "art/inquisitor.bin": "95c5d3f7a124",
 "art/inquisitor.skn": "c08453999288",
 "art/keeper.bin": "20a0c925ed02",
 "art/keeper.skn": "a7b5ab66c09b",
 "art/king.bin": "177c0a96d2ee",
 "art/king.skn": "c496b37fa623",
 "art/knight.bin": "42fdd3ef163c",
 "art/knight.skn": "d7f7d2f5c3ed",
 "art/monarch.bin": "93c6e3a8d3ae",
 "art/monarch.skn": "75856a6be032",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "0584452671aa",
 "art/pike.skn": "424eb663e3f9",
 "art/priest.bin": "e433beb633de",
 "art/priest.skn": "5f6e18779d4c",
 "art/queen.bin": "bf596119ad62",
 "art/queen.skn": "333588fc5de9",
 "art/sergeant.bin": "89849e4f321e",
 "art/sergeant.skn": "3357871fa288",
 "art/shade.bin": "5ea92b00ef8d",
 "art/shade.skn": "1a34593dd382",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "c26361ec1663",
 "art/spearmaid.skn": "4c8590bd92b0",
 "art/thrower.bin": "d23ac585a0f0",
 "art/thrower.skn": "84c9811b5b66",
 "art/units.webp": "e27ff46712f6",
 "art/warlord.bin": "b309e57d101a",
 "art/warlord.skn": "8e06fb802e59",
 "art/witch.bin": "c63cbb5ed035",
 "art/witch.skn": "44d54265cb18"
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
