self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch(x){ d = {title:"Casa", body:e.data ? e.data.text() : ""}; }
  e.waitUntil(self.registration.showNotification(d.title || "Casa", {body:d.body || "", tag:d.tag, icon:"icon-192.png", badge:"icon-192.png", data:{url:d.url || ""}}));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const h = (e.notification.data && e.notification.data.url) || "";
  e.waitUntil((async () => {
    const base = self.registration.scope, all = await clients.matchAll({type:"window", includeUncontrolled:true});
    for (const c of all){ if (c.url.startsWith(base)){ await c.focus(); c.postMessage({ir:h}); return; } }
    await clients.openWindow(base + h);
  })());
});
