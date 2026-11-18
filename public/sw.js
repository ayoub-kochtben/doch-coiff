// Service worker des notifications push, même quand le site est fermé :
//  - clients : demande acceptée / refusée… (clic → /contact)
//  - admin   : nouvelle demande, demande retirée, PIN oublié (clic → /dochadmin)
// Les notifications sont envoyées par l'API (server/app.js).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch (_) {
    d = { body: e.data && e.data.text() };
  }
  e.waitUntil(
    self.registration.showNotification(d.title || 'Doch Coiff – Rendez-vous', {
      body: d.body || '',
      tag: d.tag,
      renotify: !!d.tag, // rejoue le son même si une notification du même rendez-vous est déjà affichée
      requireInteraction: true, // reste à l'écran (PC) jusqu'à ce qu'on la ferme
      silent: false,
      vibrate: [200, 100, 200, 100, 300],
      icon: '/favicon-512.png',
      badge: '/favicon-512.png',
      timestamp: Date.now(),
      data: { url: d.url && d.url !== '/' ? d.url : '/contact' },
    }),
  );
});

// Un clic sur la notification ouvre (ou ramène) la bonne page : réservation ou admin.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || '/contact';
  const url = new URL(target === '/' ? '/contact' : target, self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
      const w = ws.find((w) => w.url.split('#')[0] === url);
      return w ? w.focus() : self.clients.openWindow(url);
    }),
  );
});
