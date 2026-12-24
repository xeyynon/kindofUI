/* The "off" version of the offline worker.
   If sw.js ever causes a problem: replace the whole content of sw.js with this file, deploy, and take js/28-offline.js out of
   src/order.txt and the line with "/sw.js" out of scripts/pattern-pages.cjs (no page must register a worker or offer a copy that no worker reads). Keep /sw.js on the site: a browser asks for it on the next visit,
   gets this version, deletes our saved pages and removes the worker. From then on every page comes from the network again.
   This file does nothing while it has this name. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('kui-')) await caches.delete(name);
  await self.registration.unregister();
})()));
