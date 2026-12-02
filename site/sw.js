// Retire the old launcher when an existing visitor returns online.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('toyroom-shell-')).map(name => caches.delete(name)));
    await self.registration.unregister();
  })());
});
