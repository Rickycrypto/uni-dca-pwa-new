
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'Trade Alert', body: 'New signal' };
  event.waitUntil(self.registration.showNotification(data.title || 'Trade Alert', {
    body: data.body || '',
    icon: '/icon-192.png',
    badge: '/icon-192.png'
  }));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});
