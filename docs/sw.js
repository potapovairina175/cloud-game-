// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "bb684705d3c9",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "eda9ef8ad3b2",
 "art/alchemist.skn": "e100cd79461f",
 "art/archer.bin": "4a1d6bcd1662",
 "art/archer.skn": "48c2da04f08a",
 "art/art.json": "f9249ca673f2",
 "art/bearer.bin": "0afa0e193451",
 "art/bearer.skn": "452573e31de0",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "d7d3ff82eb12",
 "art/blade.skn": "c3d1ab98f2f3",
 "art/bulwark.bin": "95be546a1d88",
 "art/bulwark.skn": "bda22d6f612c",
 "art/crossbow.bin": "0a49adc5e4e0",
 "art/crossbow.skn": "1bea83c85efe",
 "art/dancer.bin": "fb6fe9faeee4",
 "art/dancer.skn": "ed501132971f",
 "art/druid.bin": "88762681028c",
 "art/druid.skn": "18764fe5dd59",
 "art/drummer.bin": "63dae389cf42",
 "art/drummer.skn": "0d914536de1a",
 "art/exorcist.bin": "d2df181ba6de",
 "art/exorcist.skn": "217b6b7e387c",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "ec5cb7478c78",
 "art/giant.skn": "d8d2c7204436",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "dcf56d2da956",
 "art/greatsword.skn": "19a6e8cacae0",
 "art/guard.bin": "5e2c40e287d5",
 "art/guard.skn": "2d5d5e63f794",
 "art/halberd.bin": "43c262f2d4da",
 "art/halberd.skn": "12de139a457a",
 "art/hunter.bin": "83a6b076deb4",
 "art/hunter.skn": "98895e4abb4f",
 "art/inquisitor.bin": "4fcb95760cf5",
 "art/inquisitor.skn": "406093f50ca7",
 "art/keeper.bin": "4303ca83787e",
 "art/keeper.skn": "91c8fe71fe54",
 "art/king.bin": "805f0027d0d9",
 "art/king.skn": "e3d4897ba677",
 "art/knight.bin": "940be77140d6",
 "art/knight.skn": "5b87353dde65",
 "art/monarch.bin": "435705792cba",
 "art/monarch.skn": "915937993c95",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "ba24523a429e",
 "art/pike.skn": "75dd9f5027fc",
 "art/priest.bin": "3c9ec1db7a85",
 "art/priest.skn": "77ba11e73d78",
 "art/queen.bin": "b6a8139f91f0",
 "art/queen.skn": "b81bcedffd03",
 "art/sergeant.bin": "dc31045d7395",
 "art/sergeant.skn": "ef250f47994a",
 "art/shade.bin": "7d717cf3ebed",
 "art/shade.skn": "32c0b7176cc6",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "039c4d18a91c",
 "art/spearmaid.skn": "27aad93afc5f",
 "art/thrower.bin": "ba19f85ac266",
 "art/thrower.skn": "ca25edee1076",
 "art/units.webp": "82fc64be721b",
 "art/warlord.bin": "f8a95d8d9c40",
 "art/warlord.skn": "27c84393e749",
 "art/witch.bin": "a1c6ca930fe2",
 "art/witch.skn": "48c9970f8ef7"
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
