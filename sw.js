/**
 * Arivex Studio — Offline-Ready Service Worker (PWABuilder Compliant)
 */

const CACHE_NAME = "arivex-v12";
const QRCODE_CDN_URL = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./firebase-db.js",
  "./script.js",
  "./admin.html",
  "./admin.css",
  "./admin.js",
  "./manifest.json",
  "./admin-manifest.json",
  "./logo.png",
  "./logo-dark.png",
  "./logo-light.png",
  "./404.html"
];

// Install: pre-cache core app shell + qrcodejs CDN script
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(PRECACHE_ASSETS);
      try {
        const qrRes = await fetch(QRCODE_CDN_URL, { mode: "cors" });
        if (qrRes && qrRes.ok) {
          await cache.put(QRCODE_CDN_URL, qrRes);
        }
      } catch {
        // CDN unreachable during install; will be cached on first online load
      }
    })
  );
  self.skipWaiting();
});

// Activate: remove outdated caches immediately
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch: offline-capable strategy (never caches Web3Forms POSTs)
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (
    url.hostname.includes("web3forms.com") ||
    url.hostname.includes("googleapis.com") ||
    url.hostname.includes("firebaseio.com")
  ) return;

  // Cache-first for qrcodejs CDN script so QR code works offline & never turns blank
  if (url.href === QRCODE_CDN_URL) {
    event.respondWith(
      caches.match(QRCODE_CDN_URL).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(QRCODE_CDN_URL, copy));
          }
          return response;
        });
      })
    );
    return;
  }

  // Navigation requests: network-first with cached index.html fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Same-origin static assets: network-first so updated logos/code load immediately
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }))
    );
  }
});
