// 答题系统 Service Worker —— 离线缓存 + 网络优先更新
const CACHE = 'kaoyan-quiz-v122';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

// 安装：预缓存核心资源，立即接管
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())
  );
});

// 激活：清理旧缓存，立即控制页面
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => (k !== CACHE && k.indexOf('kaoyan-') === 0) ? caches.delete(k) : null))
    ).then(() => self.clients.claim())
  );
});

// 请求拦截
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // 页面导航：网络优先，拿不到再用缓存（离线兜底）
  const isDoc =
    e.request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html');

  if (isDoc) {
    e.respondWith(
      fetch(e.request)
        .then(resp => {
          if (resp && resp.status === 200 && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE).then(c => c.put(e.request, copy));
          }
          return resp;
        })
        .catch(() =>
          caches.match(e.request).then(hit => hit || caches.match('./index.html'))
        )
    );
    return;
  }

  // 静态资源（图标等）：缓存优先，后台静默更新
  e.respondWith(
    caches.match(e.request).then(cached => {
      const fetcher = fetch(e.request).then(resp => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return resp;
      }).catch(() => cached);
      return cached || fetcher;
    })
  );
});
