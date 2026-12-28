// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "1d7c2d220c05",
 "book.woff": "951ead9c5316",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "df76913096d9",
 "manifest.webmanifest": "58069a0e3564",
 "rune.woff": "f61e321c1038",
 "ui.iron.webp": "b2998e16ee1e",
 "ui.keys.webp": "21899feeb01d",
 "ui.nub.webp": "3ea952d6a47a",
 "ui.ring.webp": "63659f372a72",
 "ui.sign.webp": "1419b01dfaae",
 "ui.slab.webp": "93a4ae1d7608",
 "art/alchemist.bin": "c53ea957cbf8",
 "art/alchemist.skn": "bc0fb1676ea3",
 "art/archer.bin": "feaaf1466418",
 "art/archer.skn": "8e00f1604896",
 "art/art.json": "8bfcbc0e711e",
 "art/bearer.bin": "567ad88c698e",
 "art/bearer.skn": "46b37765a7aa",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "8565230175a1",
 "art/blade.skn": "0ef143ae09c6",
 "art/bulwark.bin": "50daae89dcd4",
 "art/bulwark.skn": "58eaf41203b8",
 "art/crossbow.bin": "8a145f121705",
 "art/crossbow.skn": "45b5171aa8c3",
 "art/dancer.bin": "8096c71b5779",
 "art/dancer.skn": "ae724e24858c",
 "art/druid.bin": "1e4b4e90edd2",
 "art/druid.skn": "30a87879096e",
 "art/drummer.bin": "977d2b68d515",
 "art/drummer.skn": "97f244945873",
 "art/exorcist.bin": "8d5bfcd8170c",
 "art/exorcist.skn": "711b5a38def8",
 "art/fx.bin": "cb2d4a36a149",
 "art/giant.bin": "2e2ca10f94a6",
 "art/giant.skn": "eb8b1b63cb35",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "7d908b8eed5d",
 "art/god.skn": "b74e03fc7b8b",
 "art/greatsword.bin": "07000466c01b",
 "art/greatsword.skn": "a69c7fed4e5c",
 "art/guard.bin": "cf4d9675b64f",
 "art/guard.skn": "46a0a8d23855",
 "art/halberd.bin": "9bd12115d371",
 "art/halberd.skn": "dfd5220219d9",
 "art/hunter.bin": "204b4dba04e2",
 "art/hunter.skn": "e6911a3ef3da",
 "art/inquisitor.bin": "9d07424ad585",
 "art/inquisitor.skn": "dce1c100c7b9",
 "art/keeper.bin": "aae83872316d",
 "art/keeper.skn": "d776b3ae9c32",
 "art/king.bin": "5b11b39f2f1f",
 "art/king.skn": "bdd8628f9af7",
 "art/knight.bin": "ddd867bac63b",
 "art/knight.skn": "b9e911041868",
 "art/monarch.bin": "a73b49f0e70f",
 "art/monarch.skn": "c66e632cb633",
 "art/mus.bin": "fd06c5fa0bc4",
 "art/pike.bin": "53adf5a19913",
 "art/pike.skn": "79860a2a4122",
 "art/priest.bin": "cfeb1b5f3b0e",
 "art/priest.skn": "a45b86a3ca20",
 "art/queen.bin": "035d738990b6",
 "art/queen.skn": "8e7d0f95dbd2",
 "art/sergeant.bin": "13543fae050e",
 "art/sergeant.skn": "3074436f2e66",
 "art/shade.bin": "b00ba90ed94b",
 "art/shade.skn": "6ee510bb9426",
 "art/shadow.bin": "be8cbde867df",
 "art/shadow.skn": "b13a7dc54362",
 "art/spearmaid.bin": "02fa64485fc0",
 "art/spearmaid.skn": "c3e703b2f36d",
 "art/thrower.bin": "5e89b40475d2",
 "art/thrower.skn": "42f43c45a96d",
 "art/units.webp": "85cabdf7920d",
 "art/warlord.bin": "c2c033b7b296",
 "art/warlord.skn": "e91f3d38f52e",
 "art/witch.bin": "65dfa56aa717",
 "art/witch.skn": "c7ab4ca89b64"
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
