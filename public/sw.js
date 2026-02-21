// GANTI NOMOR VERSI INI SETIAP KALI ADA FITUR BARU!
// Contoh: v4 -> v5 -> v6 dst.
const CACHE_NAME = 'dompetku-v4'; 
const urlsToCache = ['/', '/index.html', '/manifest.json'];

self.addEventListener('install', event => {
    // Instal cache baru
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});

self.addEventListener('activate', event => {
    // Hapus cache versi lama agar penyimpanan HP tidak penuh
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cache => {
                    if (cache !== CACHE_NAME) {
                        console.log('Menghapus cache lama:', cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(caches.match(event.request).then(response => {
        if (response) return response;
        return fetch(event.request).catch(() => new Response('Offline'));
    }));
});

// Mendengarkan pesan dari file index.html (tombol update ditekan)
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting(); // Paksa service worker baru untuk aktif
    }
});