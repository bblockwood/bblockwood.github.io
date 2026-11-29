// The app that lived at /talks/ moved to /onslide/ (2026-11-29). A browser that used it still
// runs its service worker, which would keep showing the old app from its offline copy. The
// browser checks this address for a newer worker; this one replaces it, deletes that copy,
// removes itself, and reloads the open pages, which then reach the forwarding page.
self.addEventListener("install", function () {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (names) {
        return Promise.all(
          names
            .filter(function (n) {
              return n.indexOf("lectern-") === 0;
            })
            .map(function (n) {
              return caches.delete(n);
            }),
        );
      })
      .then(function () {
        return self.registration.unregister();
      })
      .then(function () {
        return self.clients.matchAll({ type: "window" });
      })
      .then(function (pages) {
        pages.forEach(function (page) {
          page.navigate(page.url);
        });
      }),
  );
});
