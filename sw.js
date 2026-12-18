const CACHE_NAME = 'frota-offline-v1.0.0.55';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './caminhao_icon.png',
    './caminhao_banner.png'
];

const EXTERNAL_LIBS = [
    'https://cloudflare.com',
    'https://jsdelivr.net'
];

self.addEventListener('install', (e) => {
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE_NAME).then(async (cache) => {
            await cache.addAll(ASSETS);
            for (const url of EXTERNAL_LIBS) {
                try {
                    const res = await fetch(url, { mode: 'cors' });
                    if (res && res.ok) await cache.put(url, res);
                } catch (err) {}
            }
        }).catch(() => {})
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
        )).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;
    const url = new URL(e.request.url);

    // Não intercepta chamadas à API de dados do Supabase (apenas os arquivos estáticos e bibliotecas JS)
    if (url.hostname.endsWith('.supabase.co')) return;

    const isSameOrigin = url.origin === location.origin;
    const isAllowedCDN = EXTERNAL_LIBS.some(lib => e.request.url.startsWith(lib));
    if (!isSameOrigin && !isAllowedCDN) return;

    e.respondWith(
        fetch(e.request)
            .then(res => {
                if (res && res.ok) {
                    const clone = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
                }
                return res;
            })
            .catch(() => caches.match(e.request, { ignoreSearch: true })
                .then(cached => cached || (e.request.mode === 'navigate' ? caches.match('./index.html') : new Response('', { status: 503 })))
            )
    );
});
