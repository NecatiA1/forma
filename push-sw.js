/* FORMA · bildirimler. Servis çalışanına (sw.js) eklenir: gelen bildirimi gösterir, dokununca uygulamayı açar. */
self.addEventListener('push', (event) => {
  let m = {};
  try { m = event.data ? event.data.json() : {}; } catch { m = { body: event.data && event.data.text() }; }
  event.waitUntil(self.registration.showNotification(m.title || 'FORMA', {
    body: m.body || '',
    tag: m.tag,
    renotify: !!m.tag,
    icon: 'icon.svg',
    badge: 'icon.svg',
    data: { url: m.url || self.registration.scope },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(self.registration.scope)) { await w.focus(); return w.navigate(url); }
    }
    return self.clients.openWindow(url);
  })());
});
