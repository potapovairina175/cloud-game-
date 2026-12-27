// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "32f2b7fbd499",
 "manifest.webmanifest": "3e580f8d5a89",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "1d37c6693f5e",
 "art/alchemist.skn": "a445d26f75f1",
 "art/archer.bin": "ec4968e9326b",
 "art/archer.skn": "f4b64d9c4a59",
 "art/art.json": "8b0b47d1e010",
 "art/bearer.bin": "76df3fabdc9f",
 "art/bearer.skn": "7155ac96d95b",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "f6f6f299b13a",
 "art/blade.skn": "a46e809f0714",
 "art/bulwark.bin": "68ebeb380d81",
 "art/bulwark.skn": "390fe53b762f",
 "art/crossbow.bin": "21752cce4575",
 "art/crossbow.skn": "3ff76331a46b",
 "art/dancer.bin": "1c16c6d36289",
 "art/dancer.skn": "9290571eeecd",
 "art/druid.bin": "208fed6deb32",
 "art/druid.skn": "1b079d014745",
 "art/drummer.bin": "7e3f194f7405",
 "art/drummer.skn": "d7bf863586d5",
 "art/exorcist.bin": "fcbde670598c",
 "art/exorcist.skn": "44025b72a5ce",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "ec7cc5d16f03",
 "art/giant.skn": "be6e0fd3a916",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "ddf2359bfe30",
 "art/greatsword.skn": "fd7a298028c0",
 "art/guard.bin": "84b941825d3f",
 "art/guard.skn": "516095b1b88c",
 "art/halberd.bin": "e59472b59618",
 "art/halberd.skn": "15a230cc154e",
 "art/hunter.bin": "494d3d9fc645",
 "art/hunter.skn": "dec35ed0ca06",
 "art/inquisitor.bin": "86754466aa6e",
 "art/inquisitor.skn": "b618500b6c9b",
 "art/keeper.bin": "fe722eefee37",
 "art/keeper.skn": "04976d421078",
 "art/king.bin": "56880084408c",
 "art/king.skn": "1d8e98884e40",
 "art/knight.bin": "22490cb63f35",
 "art/knight.skn": "f9d14bc1a126",
 "art/monarch.bin": "6d6e0db96f39",
 "art/monarch.skn": "57b2e4fe9a28",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "843683bca082",
 "art/pike.skn": "8afda73b95a4",
 "art/priest.bin": "26f2cbde9bc2",
 "art/priest.skn": "691ee30c8b2f",
 "art/queen.bin": "e4fde723916e",
 "art/queen.skn": "0ed2e229e68a",
 "art/sergeant.bin": "570e518fc576",
 "art/sergeant.skn": "f337152bda89",
 "art/shade.bin": "970b841a0f08",
 "art/shade.skn": "68b5bbd72284",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "c9aaf5b36e57",
 "art/spearmaid.skn": "2d885cdf22d3",
 "art/thrower.bin": "d294b6efb748",
 "art/thrower.skn": "7ea32e04d7be",
 "art/units.webp": "096ed1ebb5ed",
 "art/warlord.bin": "a50da856d77e",
 "art/warlord.skn": "7d4785bbdb82",
 "art/witch.bin": "837dd97c6a29",
 "art/witch.skn": "59ffb381f151"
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
  for (const p of list) if (!(await cache.match(key(p)))) need.push(p);
  try {
    let done = 0;
    for (const p of need) {
      let r;
      try { r = await get(p); } catch (err) { if (vital(p)) throw err; continue; }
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
