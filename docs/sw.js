// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "a3671b30ec02",
 "manifest.webmanifest": "3e580f8d5a89",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "59112bdc2a02",
 "art/alchemist.skn": "b6a2e16132d1",
 "art/archer.bin": "7c485bd1b07c",
 "art/archer.skn": "56ff8ea18fc9",
 "art/art.json": "5777080c207d",
 "art/bearer.bin": "7fc310670a7e",
 "art/bearer.skn": "614b7e2f622b",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "da0e34761fc5",
 "art/blade.skn": "a2bfe8102d0d",
 "art/bulwark.bin": "8b5b69478840",
 "art/bulwark.skn": "31d6adccd827",
 "art/crossbow.bin": "c141032d90a2",
 "art/crossbow.skn": "e2e17c4324bc",
 "art/dancer.bin": "459baaabf401",
 "art/dancer.skn": "0b989ae5275b",
 "art/druid.bin": "c963043885e5",
 "art/druid.skn": "0e3183d7267c",
 "art/drummer.bin": "ac98dd780329",
 "art/drummer.skn": "b454d4e50cc0",
 "art/exorcist.bin": "94adae31c0ad",
 "art/exorcist.skn": "bb159fa69e8f",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "11ec415b5a25",
 "art/giant.skn": "decad87afdc7",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "c1820a55c60f",
 "art/greatsword.skn": "02066c35f88e",
 "art/guard.bin": "848a07b10776",
 "art/guard.skn": "307a57816fb6",
 "art/halberd.bin": "2c36b8383204",
 "art/halberd.skn": "020fe37cb505",
 "art/hunter.bin": "19ea0f5794e9",
 "art/hunter.skn": "b659579e3d59",
 "art/inquisitor.bin": "ba714842c289",
 "art/inquisitor.skn": "e15d0528ffee",
 "art/keeper.bin": "2d3545ca4c27",
 "art/keeper.skn": "5e7f2824df0c",
 "art/king.bin": "5ac594ba107d",
 "art/king.skn": "b8a4d3527bd2",
 "art/knight.bin": "0044418a5e59",
 "art/knight.skn": "e08c61b97a72",
 "art/monarch.bin": "8264559ac565",
 "art/monarch.skn": "b9c8f2e63157",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "20def65ac287",
 "art/pike.skn": "5e3297d29743",
 "art/priest.bin": "61598f48d930",
 "art/priest.skn": "a5937fc06c22",
 "art/queen.bin": "c2ff23d879b0",
 "art/queen.skn": "b80cd9e11090",
 "art/sergeant.bin": "83ef6b779544",
 "art/sergeant.skn": "f2cac6398876",
 "art/shade.bin": "ca4d0288da07",
 "art/shade.skn": "582ec2611faa",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "99c8dc092183",
 "art/spearmaid.skn": "1898723a025a",
 "art/thrower.bin": "5aeb6d9b6bbb",
 "art/thrower.skn": "b4097c591458",
 "art/units.webp": "b008358ab5c2",
 "art/warlord.bin": "78b42dda0351",
 "art/warlord.skn": "ce4a87120efb",
 "art/witch.bin": "9e009c956318",
 "art/witch.skn": "c4a7a26e3a67"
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
