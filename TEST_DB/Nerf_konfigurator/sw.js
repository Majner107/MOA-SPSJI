var CACHE_NAME = "nerf-elite2-cache-v1";

var cacheAssets = [
    "./",
    "./index.html",
    "./favorites.html",
    "./style.css",
    "./db.js",
    "./app.js",
    "./favorites.js",
    "./manifest.json",
    "./icon-192.png",
    "./icon-512.png",
    "./img/empty.png",
    "./img/eaglepoint.png",
    "./img/turbine.png",
    "./img/phoenix.png",
    "./img/warden.png",
    "./img/commander.png",
    "./img/volt.png",
    "./img/nerfelite2_logo.png"
];

self.addEventListener("install", function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(cacheAssets);
        }).then(function() {
            return self.skipWaiting();
        })
    );
});

self.addEventListener("activate", function(event) {
    event.waitUntil(
        caches.keys().then(function(names) {
            return Promise.all(
                names.map(function(name) {
                    if (name !== CACHE_NAME) {
                        return caches.delete(name);
                    }
                })
            );
        }).then(function() {
            return self.clients.claim();
        })
    );
});

self.addEventListener("fetch", function(event) {
    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(
        caches.match(event.request, { ignoreSearch: true }).then(function(response) {
            if (response) {
                return response;
            }

            return fetch(event.request).catch(function() {
                if (event.request.mode === "navigate") {
                    return caches.match("./index.html");
                }
            });
        })
    );
});
