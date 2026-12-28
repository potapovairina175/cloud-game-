// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "e3f680721086",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "185f71f7b170",
 "art/alchemist.skn": "7c2cd7f3b321",
 "art/archer.bin": "4ed92dd8dd6e",
 "art/archer.skn": "681ed2c33bf6",
 "art/art.json": "e232b3c311f1",
 "art/bearer.bin": "6439ca6da3d7",
 "art/bearer.skn": "cf7dd81dd8b1",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "a514662c18a3",
 "art/blade.skn": "24bc98e94df5",
 "art/bulwark.bin": "60b50496a0e7",
 "art/bulwark.skn": "8d4061534021",
 "art/crossbow.bin": "c2cd4e68221f",
 "art/crossbow.skn": "7a90a39b5250",
 "art/dancer.bin": "cd1e645d19f1",
 "art/dancer.skn": "432637f69a37",
 "art/druid.bin": "4ca9dc0affee",
 "art/druid.skn": "b2538ee90f97",
 "art/drummer.bin": "e6ed275846df",
 "art/drummer.skn": "c8b11f3199a2",
 "art/exorcist.bin": "2b8ee68ec419",
 "art/exorcist.skn": "89bb924cb37e",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "16942068fe34",
 "art/giant.skn": "372a5440ca51",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "b873463efde4",
 "art/greatsword.skn": "6a82f807192f",
 "art/guard.bin": "ae9e6d9e0080",
 "art/guard.skn": "672712a26bbe",
 "art/halberd.bin": "2b1d74dc4f81",
 "art/halberd.skn": "2feb9a84cb9a",
 "art/hunter.bin": "f9ea99da59ba",
 "art/hunter.skn": "f3d5ab502caf",
 "art/inquisitor.bin": "f6da62475b87",
 "art/inquisitor.skn": "cc58c9a5da15",
 "art/keeper.bin": "658f24a190e5",
 "art/keeper.skn": "cd7171dedf7b",
 "art/king.bin": "ebd4eda633ad",
 "art/king.skn": "1141eb88e367",
 "art/knight.bin": "97237790aba6",
 "art/knight.skn": "deb163a9b971",
 "art/monarch.bin": "c9fd1b8566a8",
 "art/monarch.skn": "222cdece628d",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "b8e840d77490",
 "art/pike.skn": "52591c028be2",
 "art/priest.bin": "a533ceda7492",
 "art/priest.skn": "5c09c7e8b164",
 "art/queen.bin": "2a18431c5a77",
 "art/queen.skn": "95e5e907c0aa",
 "art/sergeant.bin": "262db24728d4",
 "art/sergeant.skn": "d29bcb426460",
 "art/shade.bin": "567ac2446bd5",
 "art/shade.skn": "5ada27cfbc61",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "f9c7b416158e",
 "art/spearmaid.skn": "21c1dd7e8300",
 "art/thrower.bin": "2b67a3b3d941",
 "art/thrower.skn": "7ad0c2dcd331",
 "art/units.webp": "11d5de789673",
 "art/warlord.bin": "a1c31d23f459",
 "art/warlord.skn": "af95e0106e41",
 "art/witch.bin": "f81699ada156",
 "art/witch.skn": "c9c0b1e3bb4d"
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
