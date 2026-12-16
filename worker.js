//"Think about and implement a strategy ensures an up-to-date cache without sacrificing our now blazing fast load times.":
//
// - We use stale-while-revalidate: 
// - static assets are served from the cache immediately and refreshed in the background. 
// - versioned cache name lets us rebuild the cache and delete old ones. 
// - The trade-off is that an update only shows up on the second load.
//

const CACHE_NAME = "roary-static-v2";
const OFFLINE_URL = "/offline.html";
const STATIC_ASSETS = [
    OFFLINE_URL,
    "/manifest.json",
    "/style.css",
    "/src/utils.js",
    "/src/script_main_page.js",
    "/src/script_login.js",
    "/src/script_registration.js",
    "/icons/logo.png",
    "/icons/logout.png",
    "/icons/moon.png",
    "/icons/sun.png",
    "/icons/icon-192.png",
    "/icons/icon-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        await cache.addAll(STATIC_ASSETS.map(url => new Request(url, { cache: "reload" })));
        await self.skipWaiting();
    })());
});

self.addEventListener("activate", event => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name)));
        await self.clients.claim();
    })());
});

self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);

    if (request.method !== "GET" || url.origin !== self.location.origin) return;
    
    if (url.pathname.startsWith("/api/")) return;

    if (request.mode === "navigate") {
        event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_URL)));
        return;
    }

    if (!/\.(css|js|png|jpg|svg|ico|json)$/.test(url.pathname)) return;

    const cached = caches.match(request);
    const network = fetchAndCache(request);

    event.respondWith(cached.then(response => response || network));
    event.waitUntil(network.catch(() => {})); // offline: keep the cached copy
});

async function fetchAndCache(request) {
    const response = await fetch(request, { cache: "no-cache" });
    if (response.ok) {
        const copy = response.clone();
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, copy);
    }
    return response;
}
