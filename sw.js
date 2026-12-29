self.addEventListener("push", (e) => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || "agent-mail", { body: d.body || "", tag: d.tag }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (list) => {
    const w = list.find((c) => c.url.startsWith(self.registration.scope));
    if (!w) return clients.openWindow(self.registration.scope);
    await w.focus();
    w.postMessage("reload");
  }));
});
