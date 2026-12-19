// CyberTown Tech — Push notification service worker
// Upload this file as "sw.js" at the ROOT of your domain
// (e.g. https://shop.cybertowntech.my/sw.js) — it MUST be at the root,
// not inside a subfolder, or the browser won't allow it to control the site.

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (err) {
    data = { title: 'CyberTown Tech', body: event.data ? event.data.text() : '' };
  }

  const title = data.title || 'CyberTown Tech';
  const options = {
    body: data.body || '',
    icon: data.icon || '/og-image.png',
    badge: data.badge || '/og-image.png',
    data: { url: data.url || '/' }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === url && 'focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
});
