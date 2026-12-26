// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "c1e5f1c2494a",
 "manifest.webmanifest": "3e580f8d5a89",
 "art/alchemist.bin": "1d37c6693f5e",
 "art/alchemist.skn": "091311fdf88e",
 "art/archer.bin": "ec4968e9326b",
 "art/archer.skn": "f7ff6c68378f",
 "art/art.json": "320bc822b6bc",
 "art/bearer.bin": "76df3fabdc9f",
 "art/bearer.skn": "96cfe6a13d15",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "f6f6f299b13a",
 "art/blade.skn": "4a10a7ed612d",
 "art/bulwark.bin": "68ebeb380d81",
 "art/bulwark.skn": "390fe53b762f",
 "art/crossbow.bin": "21752cce4575",
 "art/crossbow.skn": "c467c9e65243",
 "art/dancer.bin": "1c16c6d36289",
 "art/dancer.skn": "8b3186382687",
 "art/druid.bin": "208fed6deb32",
 "art/druid.skn": "052d52707cd2",
 "art/drummer.bin": "7e3f194f7405",
 "art/drummer.skn": "5f2571066a72",
 "art/exorcist.bin": "fcbde670598c",
 "art/exorcist.skn": "23b981a217f6",
 "art/fx.bin": "3b367d0e1be9",
 "art/giant.bin": "ec7cc5d16f03",
 "art/giant.skn": "caf9e072d63d",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "ddf2359bfe30",
 "art/greatsword.skn": "fd7a298028c0",
 "art/guard.bin": "84b941825d3f",
 "art/guard.skn": "cee20feabf76",
 "art/halberd.bin": "e59472b59618",
 "art/halberd.skn": "fd9749956292",
 "art/hunter.bin": "494d3d9fc645",
 "art/hunter.skn": "44bb812d4548",
 "art/inquisitor.bin": "86754466aa6e",
 "art/inquisitor.skn": "b618500b6c9b",
 "art/keeper.bin": "fe722eefee37",
 "art/keeper.skn": "2612eaf7ca31",
 "art/king.bin": "56880084408c",
 "art/king.skn": "3a3afba55f39",
 "art/knight.bin": "22490cb63f35",
 "art/knight.skn": "a28a9e420be9",
 "art/monarch.bin": "6d6e0db96f39",
 "art/monarch.skn": "d235821fb8b6",
 "art/mus.bin": "b06e93fcddbe",
 "art/pike.bin": "843683bca082",
 "art/pike.skn": "784eb60e1e04",
 "art/priest.bin": "26f2cbde9bc2",
 "art/priest.skn": "0e2a24ca5038",
 "art/queen.bin": "e4fde723916e",
 "art/queen.skn": "eeb64365dbe4",
 "art/sergeant.bin": "570e518fc576",
 "art/sergeant.skn": "f337152bda89",
 "art/shade.bin": "970b841a0f08",
 "art/shade.skn": "d21b0f5d4ff4",
 "art/shadow.bin": "ece80c2cc1b1",
 "art/shadow.skn": "df736bf7ef56",
 "art/spearmaid.bin": "c9aaf5b36e57",
 "art/spearmaid.skn": "df5b7a2f8b8e",
 "art/thrower.bin": "d294b6efb748",
 "art/thrower.skn": "654df75ea84e",
 "art/units.webp": "096ed1ebb5ed",
 "art/warlord.bin": "a50da856d77e",
 "art/warlord.skn": "61c7906492ff",
 "art/witch.bin": "837dd97c6a29",
 "art/witch.skn": "31336a319626"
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
