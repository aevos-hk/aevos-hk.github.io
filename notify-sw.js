// GenAevo notifications (V7 P2-UG; docs/design/genaevo-v6/PROACTIVE.md). This service worker only shows notifications:
// it has no fetch handler and keeps no cache (GenAevo itself has no offline copy), and it is registered only when the person
// turns notifications on (src/demo/shell/push.ts). The server's push says only "GenAevo has a check-in / a reminder for
// you" and where to open; health details never reach a lock screen. The title is always GenAevo, the text at most 120
// characters, and the place to open is inside this site, whatever the message carries.
const BASE = new URL('./', self.location).pathname;
self.addEventListener('install', () => self.skipWaiting());
const inApp = u => {
  try {
    const app = new URL(BASE, self.location), x = new URL(typeof u === 'string' ? u.replace(/^\/+/, '') : '', app);
    return x.origin === app.origin && x.pathname.startsWith(BASE) ? x.href : app.href;
  } catch { return new URL(BASE, self.location).href; }
};
self.addEventListener('push', e => {
  let d = {};
  try { d = (e.data && e.data.json()) || {}; } catch { d = {}; }
  const body = typeof d.body === 'string' ? d.body.slice(0, 120) : '';
  e.waitUntil(self.registration.showNotification('GenAevo', {
    body, icon: BASE + 'icons/icon-192.png', badge: BASE + 'icons/icon-192.png', tag: 'genaevo', renotify: true, data: { url: inApp(d.url) },
  }));
});
// A tap opens GenAevo where the message points: an open window is brought forward and told where to go (its own route
// changes without a reload); with none open, a new one opens there.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = inApp(e.notification.data && e.notification.data.url);
  e.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const here = open.find(c => { try { const u = new URL(c.url); return u.origin === location.origin && u.pathname.startsWith(BASE); } catch { return false; } });
    if (here) { here.postMessage({ kind: 'genaevo.open', url }); if ('focus' in here) await here.focus().catch(() => {}); return; }
    await self.clients.openWindow(url);
  })());
});
