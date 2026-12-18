/* Офлайн: усі файли застосунку зберігаються на телефоні. Змінюй VERSION при кожному оновленні. */
const VERSION = 'trn-v1.28.0';
const FILES = ['./', 'index.html', 'styles.css', 'badges.js', 'app.js', 'advent.js', 'program.js', 'img/advent/room.jpg', 'img/advent/room_wide.jpg', 'img/advent/boxcat.webp', 'img/advent/mop.webp', 'img/advent/cat.webp', 'img/advent/sledge.webp', 'img/advent/tdet.webp', 'img/advent/tbox.webp', 'img/advent/tenv.webp', 'img/advent/tsledge.webp', 'img/advent/tsanta.webp', 'img/advent/board.webp', 'img/advent/gifts.webp', 'img/advent/s1.webp', 'img/advent/s2.webp', 'img/advent/s3.webp', 'img/advent/s4.webp', 'img/advent/s5.webp', 'img/advent/s6.webp', 'img/advent/o0.webp', 'img/advent/o1.webp', 'img/advent/o2.webp', 'img/advent/o3.webp', 'img/advent/o4.webp', 'img/advent/o5.webp', 'img/advent/o6.webp', 'img/advent/o7.webp', 'img/advent/o8.webp', 'img/advent/o9.webp', 'img/advent/o10.webp', 'img/advent/o11.webp', 'img/advent/o12.webp', 'img/advent/o13.webp', 'img/advent/o14.webp', 'img/advent/o15.webp', 'img/advent/o16.webp', 'img/advent/o17.webp', 'img/advent/o18.webp', 'img/advent/o19.webp', 'img/advent/o20.webp', 'img/advent/o21.webp', 'img/advent/o22.webp', 'img/advent/o23.webp', 'img/advent/o24.webp', 'img/advent/o25.webp', 'img/advent/o26.webp', 'img/advent/shelf.webp', 'img/advent/table.webp', 'img/advent/b1.webp', 'img/advent/b2.webp', 'img/advent/b3.webp', 'img/advent/b4.webp', 'img/advent/b5.webp', 'img/advent/b6.webp', 'img/advent/t1.webp', 'img/advent/t2.webp', 'img/advent/t3.webp', 'img/advent/t4.webp', 'img/advent/t5.webp', 'img/advent/t6.webp', 'img/advent/g13.webp', 'img/advent/occ_pot.webp', 'img/advent/g14.webp', 'img/advent/g14big.webp', 'img/advent/occ_win.webp', 'img/advent/g15.webp', 'img/advent/g15big.webp', 'img/advent/g15bit.webp', 'img/advent/occ_lamp.webp', 'img/advent/g16.webp', 'img/advent/g16big.webp', 'img/advent/g16cov.webp', 'img/advent/g16c1.webp', 'img/advent/g16c2.webp', 'img/advent/g16c3.webp', 'img/advent/g16c4.webp', 'img/advent/g17.webp', 'img/advent/g17big.webp', 'img/advent/occ_bench.webp', 'img/advent/g18.webp', 'img/advent/v19.webp', 'img/advent/v_hen_a.webp', 'img/advent/v_hen_b.webp', 'img/advent/clucks.mp3', 'img/advent/tv_calm.webp', 'img/advent/tv_laugh.webp', 'img/advent/tv_sing.webp', 'bodymap.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'img/tomek/logo.png', 'img/tomek/ogo.png', 'img/tomek/smug.png', 'img/tomek/shake.png', 'img/tomek/inspector.png', 'img/tomek/proud.png', 'img/tomek/sleep.png', 'img/tomek/back.png', 'img/tomek/shy.png', 'img/tomek/loaf.png', 'img/tomek/first.png', 'img/tomek/yay.png', 'img/tomek/wig.png', 'img/tomek/trio.png', 'img/tomek/box.png', 'img/tomek/peek.png', 'img/tomek/sideeye.png', 'img/smith-fw161.jpg', 'img/backext-45.jpg', 'img/adductor.jpg', 'img/biceps-s40.jpg', 'img/ab-s531.jpg', 'img/chest-s13.jpg', 'img/hipthrust-drax.jpg', 'img/lat-s33.jpg', 'img/legcurl-s72.jpg', 'img/legext-s71.jpg', 'img/legpress-hack.jpg', 'img/legpress-s70.jpg', 'img/ms50.jpg', 'img/multifly.jpg', 'img/pecfly.jpg', 'img/rack-platform.jpg', 'img/row-s34.jpg', 'img/tbar-drax.jpg', 'img/triceps-s42.jpg', 'img/vsquat-drax.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok){ const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
  );
});
