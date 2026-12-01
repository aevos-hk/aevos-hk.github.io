// Aevos service worker. Caches same-origin static files only; never caches API responses or health data.
const V = '8a97100ad1a3', SHELL = 'aevos-shell-' + V, ASSET = 'aevos-asset-v2';
const FILES = ["./","manifest.webmanifest","icons/icon-192.png","assets/index-B3R9sl2C.js","assets/Assistant-Ck6MitD_.js","assets/Bio-Cth_RZVD.js","assets/Body-Bv1A8zYU.js","assets/BodyPanel-CEH5kfSL.js","assets/CompareViewer-CV5L2Ih2.js","assets/Connect-Cmm-LqYF.js","assets/DigitalHumanStage-By-Bf-fa.js","assets/DigitalLab-D6MQ1IMw.js","assets/Hub-DugJmWBY.js","assets/Jarvis-Bhfe3F0-.js","assets/Records-CssRJ554.js","assets/Reports-CKHxyI4T.js","assets/Settings-C6CXWjbL.js","assets/data-C-BCTMsx.js","assets/db-xU66-Hoj.js","assets/gateway-CBy4KN8S.js","assets/importers-BTLLWydN.js","assets/kit-2iPpYjFb.js","assets/quality-XXQelTFQ.js","assets/scale-DYd7RSji.js","assets/store-DJ0KnaET.js","assets/viewer-BK_csrLn.js","assets/basis_transcoder-o4Hde_L7.js","assets/index-B0AOriO2.css"];
const BASE = new URL('./', self.location).pathname;
self.addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('aevos-') && k !== SHELL && k !== ASSET) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(BASE) || u.pathname.startsWith(BASE + 'blueprint')) return;
  const p = u.pathname.slice(BASE.length);
  if (r.mode === 'navigate') {
    // Network first so a new release shows immediately; cached shell only when offline.
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(x => x.ok ? x : Promise.reject()).catch(async () => (await caches.match(BASE, { cacheName: SHELL, ignoreVary: true })) || Response.error()));
  } else if (/^(models|structures|vendor|assets|icons)\//.test(p)) {
    e.respondWith((async () => {
      const hit = await caches.match(r, { ignoreVary: true }); if (hit) return hit;
      const x = await fetch(r);
      if (x.ok && x.status === 200 && /^(models|structures|vendor)\//.test(p)) { const c = x.clone(); e.waitUntil(caches.open(ASSET).then(k => k.put(r, c)).catch(() => {})); }
      return x;
    })());
  }
});
