// vecchio indirizzo di Bounces: si toglie il service worker e i file salvati, così si arriva al rimando a In Place
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open('bounces-app')
  for (const k of await c.keys()) if (new URL(k.url).pathname.startsWith('/bounces/')) await c.delete(k)
  await self.registration.unregister()
  for (const cl of await self.clients.matchAll({ type: 'window' })) cl.navigate(cl.url)
})()))
