self.addEventListener("install", (e) => {
    self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
    // Pozwala przeglądarce traktować stronę jako instalowalną aplikację PWA
});
