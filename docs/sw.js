// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "8d18356a44d0",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "f4a9155414bc",
 "art/alchemist.skn": "eaabdb92c85b",
 "art/archer.bin": "3d9041f09de1",
 "art/archer.skn": "e51156b50057",
 "art/art.json": "d04483003b98",
 "art/bearer.bin": "ec31d73b0a7f",
 "art/bearer.skn": "55ced27624c5",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "7f9cf7cb81ca",
 "art/blade.skn": "3323233b7926",
 "art/bulwark.bin": "518fcfa19db8",
 "art/bulwark.skn": "e1227b6d397b",
 "art/crossbow.bin": "9cc33469d27c",
 "art/crossbow.skn": "0ccc27736120",
 "art/dancer.bin": "bb90a6e2205c",
 "art/dancer.skn": "337b6b0f3e38",
 "art/druid.bin": "e0f28ca73ee2",
 "art/druid.skn": "6c89f103d15d",
 "art/drummer.bin": "bd9a0f35e517",
 "art/drummer.skn": "c3589751996b",
 "art/exorcist.bin": "895f11caaf1d",
 "art/exorcist.skn": "c23d80fc4fee",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "9f0240bfed4a",
 "art/giant.skn": "a989633ce13b",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "aa312a0d6fc5",
 "art/greatsword.skn": "366df9028386",
 "art/guard.bin": "f47b716e9daf",
 "art/guard.skn": "49b556745cab",
 "art/halberd.bin": "98f55a3b3d34",
 "art/halberd.skn": "702889d5ecec",
 "art/hunter.bin": "f28e596e954a",
 "art/hunter.skn": "66e6e7108693",
 "art/inquisitor.bin": "8c704d5e9514",
 "art/inquisitor.skn": "3504500a55d1",
 "art/keeper.bin": "1a8352ce7ff2",
 "art/keeper.skn": "9fd961f2ce66",
 "art/king.bin": "08b3f91d8cc6",
 "art/king.skn": "5d437edbe708",
 "art/knight.bin": "f57a657d4c41",
 "art/knight.skn": "235d406102d3",
 "art/monarch.bin": "a83d5bc87534",
 "art/monarch.skn": "4f012adfadb1",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "b6ad229ec6eb",
 "art/pike.skn": "14668e1ada16",
 "art/priest.bin": "86d8643e902e",
 "art/priest.skn": "c39240bf29d1",
 "art/queen.bin": "9682fe126230",
 "art/queen.skn": "8280e35a6bae",
 "art/sergeant.bin": "bb13c1934a8f",
 "art/sergeant.skn": "009d6fad2ec0",
 "art/shade.bin": "4dcddbf34df6",
 "art/shade.skn": "1cc0a0a27b7b",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "5c6fb6f07ffe",
 "art/spearmaid.skn": "8fc7ca6953b6",
 "art/thrower.bin": "a7663a17a30e",
 "art/thrower.skn": "432fe81b3de7",
 "art/units.webp": "57dd92242dbf",
 "art/warlord.bin": "eb0608c1cad4",
 "art/warlord.skn": "229afc601e0b",
 "art/witch.bin": "287683d26a7c",
 "art/witch.skn": "b94e2450f299"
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
