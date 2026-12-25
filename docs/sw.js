// Offline copy of the game. FILES is filled in by build.py: path -> content hash.
const FILES = {
 "app.js": "bd8a2805e018",
 "icon-180.png": "f85574c67d93",
 "icon-192.png": "3f3234b8286b",
 "icon-512.png": "a4a9dee6db0d",
 "index.html": "de44daa5c054",
 "manifest.webmanifest": "3e580f8d5a89",
 "art/alchemist.bin": "e314ecf39b52",
 "art/archer.bin": "109dad0cd98d",
 "art/art.json": "070031c5c255",
 "art/bearer.bin": "54d2e515084e",
 "art/beast.bin": "d9a6bf349ec4",
 "art/blade.bin": "63faa0750968",
 "art/bulwark.bin": "941e2634f14c",
 "art/crossbow.bin": "3783682a5c70",
 "art/dancer.bin": "65cfbd6e8857",
 "art/druid.bin": "7187fcfc8f94",
 "art/drummer.bin": "df6b81a6fde3",
 "art/exorcist.bin": "c6bb1f80ead9",
 "art/fx.bin": "3b367d0e1be9",
 "art/giant.bin": "0d079f61eae9",
 "art/goatman.bin": "75fef72af66c",
 "art/god.bin": "d05187cb16b8",
 "art/greatsword.bin": "cc32ad5c39d9",
 "art/guard.bin": "9a86c39885ea",
 "art/halberd.bin": "c783099a58e9",
 "art/hunter.bin": "71b1477e2a1b",
 "art/inquisitor.bin": "6ad86fa12c04",
 "art/keeper.bin": "128c9f84f199",
 "art/king.bin": "23c63d2deb27",
 "art/knight.bin": "e778498ec5dc",
 "art/monarch.bin": "59f621008c68",
 "art/mus.bin": "b06e93fcddbe",
 "art/pike.bin": "da20c44577c8",
 "art/priest.bin": "f35f32c11419",
 "art/queen.bin": "28091ef219c9",
 "art/sergeant.bin": "710a56d09cb8",
 "art/shade.bin": "307ab4578e00",
 "art/shadow.bin": "7dc8d848a68e",
 "art/spearmaid.bin": "77e9f5037c41",
 "art/thrower.bin": "0c63496c0fd5",
 "art/units.webp": "49e333132134",
 "art/warlord.bin": "e259f67bae75",
 "art/witch.bin": "6acef8f501a1"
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
