// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "146e4a449a42",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "de01e4b83423",
 "art/alchemist.skn": "b44b190a6ba8",
 "art/archer.bin": "88f1e0aee3aa",
 "art/archer.skn": "d99f4b3e8fb0",
 "art/art.json": "c06169460194",
 "art/bearer.bin": "14bd24074021",
 "art/bearer.skn": "34bd4a08cc4a",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "2cedc8c357bf",
 "art/blade.skn": "f0a80ab23dfd",
 "art/bulwark.bin": "f4ab3adb1c1d",
 "art/bulwark.skn": "2ef09e316b58",
 "art/crossbow.bin": "0e05721a0931",
 "art/crossbow.skn": "d57dd97acba7",
 "art/dancer.bin": "dc364cf1a5b9",
 "art/dancer.skn": "e9fd09f2793b",
 "art/druid.bin": "c18c8571971a",
 "art/druid.skn": "42ed6a5fc272",
 "art/drummer.bin": "0f099905c1f2",
 "art/drummer.skn": "a6741a50700e",
 "art/exorcist.bin": "b61360464154",
 "art/exorcist.skn": "283e64721be2",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "11bb497348d6",
 "art/giant.skn": "e60859507518",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "afad2332304c",
 "art/greatsword.skn": "bb49fa76602a",
 "art/guard.bin": "52c1f3e4b523",
 "art/guard.skn": "8eac9b1e5030",
 "art/halberd.bin": "e6cd4e470584",
 "art/halberd.skn": "1d427c241ae1",
 "art/hunter.bin": "e48616a84305",
 "art/hunter.skn": "708e48460076",
 "art/inquisitor.bin": "2b3d6755d13d",
 "art/inquisitor.skn": "82cd0ec20428",
 "art/keeper.bin": "a07648261c66",
 "art/keeper.skn": "02af575a6cb5",
 "art/king.bin": "bc0c0050c884",
 "art/king.skn": "9a5d2d994063",
 "art/knight.bin": "eaaceb518c82",
 "art/knight.skn": "a62ae7fd2e76",
 "art/monarch.bin": "c8d169d21407",
 "art/monarch.skn": "a950e6b133e1",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "f0232a44c92f",
 "art/pike.skn": "211aa38d4ea6",
 "art/priest.bin": "e54c76d7c4da",
 "art/priest.skn": "5e698a552362",
 "art/queen.bin": "d2ef6024e8f9",
 "art/queen.skn": "dae9f3662677",
 "art/sergeant.bin": "7f3254c9f04d",
 "art/sergeant.skn": "a153bb1f64de",
 "art/shade.bin": "ca07b932505f",
 "art/shade.skn": "03e43bbba975",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "fcb669359a61",
 "art/spearmaid.skn": "e44313f8f629",
 "art/thrower.bin": "7e954cbbaca1",
 "art/thrower.skn": "dc92d4d721e7",
 "art/units.webp": "b302d40a33f2",
 "art/warlord.bin": "988bebae04f6",
 "art/warlord.skn": "535514bb9673",
 "art/witch.bin": "6c89fc7bf5ce",
 "art/witch.skn": "48a5b8d12f92"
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
