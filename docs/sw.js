// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "499deaf41f5f",
 "manifest.webmanifest": "3e580f8d5a89",
 "art/alchemist.bin": "1d37c6693f5e",
 "art/alchemist.skn": "091311fdf88e",
 "art/archer.bin": "ec4968e9326b",
 "art/archer.skn": "c972b5cf56d9",
 "art/art.json": "140263c9f037",
 "art/bearer.bin": "76df3fabdc9f",
 "art/bearer.skn": "96cfe6a13d15",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "f6f6f299b13a",
 "art/blade.skn": "5ee19d572d8d",
 "art/bulwark.bin": "68ebeb380d81",
 "art/bulwark.skn": "390fe53b762f",
 "art/crossbow.bin": "21752cce4575",
 "art/crossbow.skn": "c467c9e65243",
 "art/dancer.bin": "1c16c6d36289",
 "art/dancer.skn": "6c21a8e7ef0d",
 "art/druid.bin": "208fed6deb32",
 "art/druid.skn": "4c0d8c39e7d0",
 "art/drummer.bin": "7e3f194f7405",
 "art/drummer.skn": "5f2571066a72",
 "art/exorcist.bin": "fcbde670598c",
 "art/exorcist.skn": "23b981a217f6",
 "art/fx.bin": "997f4aac7116",
 "art/giant.bin": "ec7cc5d16f03",
 "art/giant.skn": "caf9e072d63d",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "ddf2359bfe30",
 "art/greatsword.skn": "fd7a298028c0",
 "art/guard.bin": "84b941825d3f",
 "art/guard.skn": "04a691f19812",
 "art/halberd.bin": "e59472b59618",
 "art/halberd.skn": "fd9749956292",
 "art/hunter.bin": "494d3d9fc645",
 "art/hunter.skn": "44bb812d4548",
 "art/inquisitor.bin": "86754466aa6e",
 "art/inquisitor.skn": "b618500b6c9b",
 "art/keeper.bin": "fe722eefee37",
 "art/keeper.skn": "2e90abf83c0b",
 "art/king.bin": "56880084408c",
 "art/king.skn": "4ad7b1162f24",
 "art/knight.bin": "22490cb63f35",
 "art/knight.skn": "d9174a74d4f5",
 "art/monarch.bin": "6d6e0db96f39",
 "art/monarch.skn": "d235821fb8b6",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "843683bca082",
 "art/pike.skn": "784eb60e1e04",
 "art/priest.bin": "26f2cbde9bc2",
 "art/priest.skn": "30138ff58ef9",
 "art/queen.bin": "e4fde723916e",
 "art/queen.skn": "5ed58aeb4e1e",
 "art/sergeant.bin": "570e518fc576",
 "art/sergeant.skn": "f337152bda89",
 "art/shade.bin": "970b841a0f08",
 "art/shade.skn": "8334770e6a3d",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "c9aaf5b36e57",
 "art/spearmaid.skn": "c737afb6f96e",
 "art/thrower.bin": "d294b6efb748",
 "art/thrower.skn": "6c4f38c9c77d",
 "art/units.webp": "096ed1ebb5ed",
 "art/warlord.bin": "a50da856d77e",
 "art/warlord.skn": "74ffb65f5ca1",
 "art/witch.bin": "837dd97c6a29",
 "art/witch.skn": "8c8d0377a93a"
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
