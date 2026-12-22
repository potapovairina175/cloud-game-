// Install as an app, play offline, update quietly.
(() => {
  const box = document.getElementById('app');
  const standalone = matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true;
  if (!('serviceWorker' in navigator) || window.top !== window.self) return;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let ask = null, note = '';
  const say = t => { note = t; draw(); };
  function draw() {
    box.textContent = '';
    if (ask) {
      const b = document.createElement('button');
      b.textContent = 'Установить игру';
      b.onclick = async () => { const q = ask; ask = null; draw(); await q.prompt(); };
      box.append(b);
    } else if (!standalone && ios) {
      box.append('Как приложение: Поделиться, затем На экран «Домой»');
    }
    if (note) { const d = document.createElement('div'); d.textContent = note; box.append(d); }
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; draw(); });
  addEventListener('appinstalled', () => { ask = null; draw(); });
  draw();

  const had = !!navigator.serviceWorker.controller;
  const idle = () => !document.body.classList.contains('play');
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && idle()) location.reload(); });
  navigator.serviceWorker.addEventListener('message', e => {
    const m = e.data || {};
    if (m.type === 'progress') say((had ? 'Обновление ' : 'Сохраняю для игры без интернета ') + m.done + ' из ' + m.total);
    if (m.type === 'ready') say(had ? '' : 'Готово, работает без интернета');
    if (m.type === 'failed') say('');
  });
  addEventListener('art-progress', e => say('Докачиваю остальных врагов ' + e.detail + '%'));
  // the page stores the art itself, the worker comes after and adds only what is missing
  const whenArt = f => window.artReady ? f() : addEventListener('art-ready', f, { once: true });
  whenArt(() => {
    say('');
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      const check = () => { if (idle() && navigator.onLine) reg.update().catch(() => {}); };
      check();
      document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
    }).catch(() => {});
    if (standalone && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  });
})();
