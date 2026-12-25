/* 알림 받기와 누르기 */
const B = new URL('./', self.location).pathname; /* 하위 주소에 올려도 맞게 */
const C = 'st-4670fc5b', F = ['', 'app.js', 'app.css', 'manifest.webmanifest', 'icon-180.png'].map(x => B + x);
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(x => new Request(new URL(x, location.origin), { cache: 'reload' }))))) });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('st-') && k !== C && k !== 'st-go') await caches.delete(k); await self.clients.claim() })()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith((async () => { try { const r = await fetch(u.href, { cache: 'no-cache' }); /* 고친 판이 바로 보이게 새 파일인지 늘 확인한다 */ if (r.ok && F.includes(u.pathname)) (await caches.open(C)).put(u.pathname, r.clone()); return r } catch (x) { return (await caches.match(u.pathname)) || Promise.reject(x) } })());
});
self.addEventListener('push', e => {
  let n = {}; try { n = e.data.json().notification || {} } catch { }
  e.waitUntil(self.registration.showNotification(n.title || '스트레칭 할 시간이에요', { body: n.body || '', lang: 'ko', tag: n.tag || 'st', icon: B + 'icon-180.png', data: { go: n.navigate || B } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const u = new URL((e.notification.data || {}).go || B, location.origin), to = u.origin === location.origin ? u.href : location.origin + B;
    /* 주소가 전달되지 않는 경우를 대비해 어떤 알림이었는지 적어 둔다 */
    await (await caches.open('st-go')).put('/go', new Response(JSON.stringify({ w: new URL(to).searchParams.get('go'), t: Date.now() })));
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (all.length) { all[0].postMessage('go'); return all[0].focus() }
    return self.clients.openWindow(to);
  })());
});
