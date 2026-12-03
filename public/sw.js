// Vejagam Gram Panchayat Citizen Portal Service Worker
// Provides versioned app-shell caching, offline SPA navigation resilience,
// and explicit bypass for live network speed/latency diagnostics.

const CACHE_VERSION = "v2";
const CACHE_PREFIX = "vejagam-";
const SHELL_CACHE_NAME = `vejagam-shell-${CACHE_VERSION}`;
const ASSET_CACHE_NAME = `vejagam-assets-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/offline.html",
  "/manifest.json",
  "/favicon.svg",
];

function isDiagnosticRequest(request, url) {
  if (!request || !url) return false;
  if (request.cache === "no-store" || request.cache === "reload") {
    return true;
  }
  if (
    request.headers &&
    typeof request.headers.get === "function" &&
    request.headers.get("X-Network-Diagnostic") === "1"
  ) {
    return true;
  }
  if (
    url.searchParams.has("probe") ||
    url.searchParams.has("diagnostic") ||
    url.pathname.includes("speedtest")
  ) {
    return true;
  }
  return false;
}

function isCacheableStaticAsset(request, url) {
  if (url.pathname.startsWith("/assets/")) return true;
  return (
    request.destination === "style" ||
    request.destination === "script" ||
    request.destination === "image" ||
    request.destination === "font"
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((assetUrl) =>
            cache.add(new Request(assetUrl, { cache: "reload" }))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  const activeCaches = new Set([SHELL_CACHE_NAME, ASSET_CACHE_NAME]);
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter(
              (name) => name.startsWith(CACHE_PREFIX) && !activeCaches.has(name)
            )
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Never serve or persist network diagnostic probes from CacheStorage
  if (isDiagnosticRequest(request, url)) {
    event.respondWith(
      fetch(request).catch(
        () =>
          new Response(JSON.stringify({ offline: true }), {
            status: 503,
            statusText: "Service Unavailable",
            headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
          })
      )
    );
    return;
  }

  // Only manage same-origin resources so third-party tile/image traffic never bloats cache
  if (url.origin !== self.location.origin) {
    return;
  }

  // SPA document navigation: network-first, update shell cache, fall back to cached SPA shell then offline.html
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
            const shellCopy = networkResponse.clone();
            caches
              .open(SHELL_CACHE_NAME)
              .then((cache) => cache.put("/index.html", shellCopy))
              .catch(() => {});
          }
          return networkResponse;
        })
        .catch(async () => {
          const shellCache = await caches.open(SHELL_CACHE_NAME);
          const cachedShell =
            (await shellCache.match("/index.html")) ||
            (await shellCache.match("/"));
          if (cachedShell) {
            return cachedShell;
          }
          const offlineFallback = await shellCache.match("/offline.html");
          return (
            offlineFallback ||
            new Response("Offline", {
              status: 503,
              statusText: "Offline",
              headers: { "Content-Type": "text/plain; charset=utf-8" },
            })
          );
        })
    );
    return;
  }

  // Hashed Vite assets & static styles/scripts/fonts/icons: cache-first + background refresh
  if (isCacheableStaticAsset(request, url)) {
    event.respondWith(
      caches.open(ASSET_CACHE_NAME).then((cache) =>
        cache.match(request).then((cachedResponse) => {
          const networkFetch = fetch(request)
            .then((networkResponse) => {
              if (
                networkResponse &&
                networkResponse.ok &&
                networkResponse.type === "basic"
              ) {
                cache.put(request, networkResponse.clone()).catch(() => {});
              }
              return networkResponse;
            })
            .catch(() => null);

          if (cachedResponse) {
            event.waitUntil(networkFetch);
            return cachedResponse;
          }

          return networkFetch.then(
            (res) =>
              res ||
              new Response("", { status: 504, statusText: "Offline Asset Unavailable" })
          );
        })
      )
    );
    return;
  }

  // Other same-origin static files (e.g. manifest.json, favicon.svg): network-first with shell cache fallback
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
          const copy = networkResponse.clone();
          caches
            .open(SHELL_CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
        }
        return networkResponse;
      })
      .catch(() => caches.match(request))
  );
});
