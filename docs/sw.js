// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "af008c80047b",
 "manifest.webmanifest": "3e580f8d5a89",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "713c7c4e039e",
 "art/alchemist.skn": "bc2976df71fb",
 "art/archer.bin": "ca5185b46b14",
 "art/archer.skn": "6707d96bbbc3",
 "art/art.json": "968a814ded37",
 "art/bearer.bin": "3d35c31f2304",
 "art/bearer.skn": "552e9c7c5e10",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "1c493bf74ccc",
 "art/blade.skn": "60ba39e2224e",
 "art/bulwark.bin": "8377042d1b37",
 "art/bulwark.skn": "aceb31fe984b",
 "art/crossbow.bin": "056bccab136d",
 "art/crossbow.skn": "a4b06ad3936c",
 "art/dancer.bin": "55dac469cdbb",
 "art/dancer.skn": "df3edf33a38e",
 "art/druid.bin": "70b99e417565",
 "art/druid.skn": "61fc78da1c6c",
 "art/drummer.bin": "a6155ff69434",
 "art/drummer.skn": "bee177094e5d",
 "art/exorcist.bin": "7736cfc0c4aa",
 "art/exorcist.skn": "2ce75daa6882",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "1a1d40e11ba6",
 "art/giant.skn": "8b26a05ad244",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "3867cbdf5e96",
 "art/greatsword.skn": "45b8875540d2",
 "art/guard.bin": "09100463c371",
 "art/guard.skn": "4b325b88484f",
 "art/halberd.bin": "0bf969e38a54",
 "art/halberd.skn": "4bbe1c647d4a",
 "art/hunter.bin": "18c4202732f3",
 "art/hunter.skn": "8d10ec5c43de",
 "art/inquisitor.bin": "c8115570fd2d",
 "art/inquisitor.skn": "72d27c474e68",
 "art/keeper.bin": "4bbaae242655",
 "art/keeper.skn": "fb1233eea4c3",
 "art/king.bin": "6e3fbfbe0ce2",
 "art/king.skn": "d6a2ad44c911",
 "art/knight.bin": "fae80dbf7a5e",
 "art/knight.skn": "bdc78bd2af69",
 "art/monarch.bin": "324cd8cb2105",
 "art/monarch.skn": "a033ac29a21a",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "1d27e5c7553e",
 "art/pike.skn": "ea3e2ec9d102",
 "art/priest.bin": "11fb8649867f",
 "art/priest.skn": "aedc14e5d7e8",
 "art/queen.bin": "122955a6b856",
 "art/queen.skn": "ef8a7ac63d0a",
 "art/sergeant.bin": "e0879c21fa87",
 "art/sergeant.skn": "c6615728f190",
 "art/shade.bin": "0fa95888a361",
 "art/shade.skn": "ec2a578f3f66",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "af26e8cf1cbe",
 "art/spearmaid.skn": "1bf9835b3dc9",
 "art/thrower.bin": "d0f7905dbfac",
 "art/thrower.skn": "00ec9da88e6e",
 "art/units.webp": "7b9a88a4d4f0",
 "art/warlord.bin": "115a7c4508c8",
 "art/warlord.skn": "4e3712c8cf0f",
 "art/witch.bin": "3c6f07c05e4e",
 "art/witch.skn": "265a702d9c70"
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
