
const CACHE = "mahandry-portfolio-v5";

const ASSETS = [
  "/style.css",
  "/app.js",
  "/portrait.png",
  "/portrait-original.jpg",
  "/favicon.svg",
  "/manifest.webmanifest"
];

self.addEventListener("install", event => {
  self.skipWaiting();

  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  // Always use the network for page navigation.
  // This allows Worker redirects to work.
  if (request.mode === "navigate") {
    event.respondWith(fetch(request));
    return;
  }

  // Cache only static assets.
  if (ASSETS.includes(url.pathname)) {
    event.respondWith(
      caches.match(request).then(cached =>
        cached || fetch(request)
      )
    );
  }
});
