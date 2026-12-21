// Removes the old site's service worker. Keep this file.
//
// geesly.net was once made with a website builder that installed a service
// worker from this same address. It stayed in those visitors' browsers after
// the site moved here (a missing sw.js does not remove it) and kept showing
// saved copies of our pictures for days, also after a reload.
//
// Browsers that still have it look here for an update, get this file, and it
// clears the saved copies, removes itself and reloads the page once. Nothing
// on this site registers a service worker, so nobody else ever runs this.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) await caches.delete(name);
    await self.registration.unregister();
    for (const page of await self.clients.matchAll({ type: 'window' })) {
      page.navigate(page.url).catch(() => {});
    }
  })());
});
