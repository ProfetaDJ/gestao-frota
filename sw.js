const CACHE_NAME = 'frota-offline-v1.0.0.11';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon.svg',
    'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'
];

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;
    if (e.request.url.includes('supabase.co')) return;

    // Para o HTML principal: tenta sempre a versão mais nova da rede; se estiver offline, usa o cache
    if (e.request.mode === 'navigate' || e.request.url.endsWith('index.html')) {
        e.respondWith(
            fetch(e.request)
                .then((res) => {
                    const clone = res.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
                    return res;
                })
                .catch(() => caches.match(e.request).then((c) => c || caches.match('./index.html')))
        );
        return;
    }

    // Para bibliotecas externas (Excel/Supabase): usa o cache imediatamente para abrir rápido
    e.respondWith(
        caches.match(e.request).then((cached) => cached || fetch(e.request))
    );
});

