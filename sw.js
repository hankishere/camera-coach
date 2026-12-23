const CACHE_NAME = 'cameracoach-pwa-v10';
const WAIT_MS = 2000; // 인터넷이 느리면 이만큼만 기다리고 저장해 둔 화면을 먼저 보여 준다
const HOLD_MS = 15000; // 방금 느렸으면 이 동안은 기다리지 않고 저장해 둔 것부터 보여 준다
let slowUntil = 0;
const PRECACHE_URLS = ['./', './index.html', './lessons.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS)));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 새 파일을 먼저 받아 보되, 느리면 저장해 둔 것으로 바로 열고 새 파일은 뒤에서 마저 받아 둔다
  let stored = Promise.resolve();
  const started = Date.now();
  const fresh = fetch(req, { cache: 'no-cache' }).then(res => {
    if (Date.now() - started < WAIT_MS) slowUntil = 0;
    if (res && res.status === 200) {
      const copy = res.clone();
      stored = caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
    }
    return res;
  });
  const saved = () => caches.match(req).then(hit => hit || caches.match('./index.html'));
  event.waitUntil(fresh.then(() => stored, () => {}));
  const wait = Date.now() < slowUntil ? 0 : WAIT_MS;
  event.respondWith(
    Promise.race([
      fresh,
      new Promise((resolve, reject) => setTimeout(() => reject(new Error('slow')), wait))
    ]).catch(() => {
      slowUntil = Date.now() + HOLD_MS;
      return saved().then(hit => hit || fresh);
    })
  );
});
