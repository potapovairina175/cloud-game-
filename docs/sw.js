// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "753aa76eb1cf",
 "manifest.webmanifest": "58069a0e3564",
 "proba.html": "7f9b8a2b774c",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "6fc500b7e081",
 "art/alchemist.skn": "7bca596c4367",
 "art/archer.bin": "4495789ae185",
 "art/archer.skn": "f018359b79c3",
 "art/art.json": "82c879e0d5cb",
 "art/bearer.bin": "6367147a35d0",
 "art/bearer.skn": "4065d5acc8cc",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "c78c83b4fbe6",
 "art/blade.skn": "6c3a2aa92d4e",
 "art/bulwark.bin": "e811f3e51ff9",
 "art/bulwark.skn": "c048ae520201",
 "art/crossbow.bin": "6d02f1102b3e",
 "art/crossbow.skn": "896234fb9290",
 "art/dancer.bin": "21dc5fc81694",
 "art/dancer.skn": "8066a80fa87a",
 "art/druid.bin": "8bf902312d41",
 "art/druid.skn": "c9599a3749c4",
 "art/drummer.bin": "a9dd3927c03e",
 "art/drummer.skn": "45c1b634f001",
 "art/exorcist.bin": "8f44a0306877",
 "art/exorcist.skn": "2db35a225536",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "762bd4bd6290",
 "art/giant.skn": "0b71c9f96843",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "73e53abfbb77",
 "art/god.skn": "528767a6a360",
 "art/greatsword.bin": "87a3b73e7d04",
 "art/greatsword.skn": "3742e772ded1",
 "art/guard.bin": "2f30d7fcfc73",
 "art/guard.skn": "598e60a8d037",
 "art/halberd.bin": "92757ee3be0f",
 "art/halberd.skn": "e792a1b3b577",
 "art/hunter.bin": "d315e1c9441b",
 "art/hunter.skn": "4d06feec4c40",
 "art/inquisitor.bin": "f6b1668283e8",
 "art/inquisitor.skn": "00161e45a8fa",
 "art/keeper.bin": "5a3ea5b519dd",
 "art/keeper.skn": "d9bfa8bc8d52",
 "art/king.bin": "896cc897154e",
 "art/king.skn": "924ad0d7f87b",
 "art/knight.bin": "7c8bc315a580",
 "art/knight.skn": "727ee54e718c",
 "art/monarch.bin": "cc46c5823274",
 "art/monarch.skn": "7758bc5c4dfd",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "67fa6cab7141",
 "art/pike.skn": "4673fb1f4094",
 "art/priest.bin": "fd5ea7d0393d",
 "art/priest.skn": "98b0a662cc01",
 "art/queen.bin": "0e8c0d4ab188",
 "art/queen.skn": "9342f4e52087",
 "art/sergeant.bin": "800e661f3081",
 "art/sergeant.skn": "6ee87b1fbb75",
 "art/shade.bin": "f2efa37d679f",
 "art/shade.skn": "64d484b58bc5",
 "art/shadow.bin": "ba660fd5f222",
 "art/shadow.skn": "b8a2910b8a9e",
 "art/spearmaid.bin": "1119912e9a4d",
 "art/spearmaid.skn": "461d1869dc73",
 "art/thrower.bin": "9e8004414650",
 "art/thrower.skn": "37cd08be0b7a",
 "art/units.webp": "299d17ab41c1",
 "art/warlord.bin": "9df938f86600",
 "art/warlord.skn": "0a8f48846b95",
 "art/witch.bin": "f9bdcfe27233",
 "art/witch.skn": "8e8d849e0dd9"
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
