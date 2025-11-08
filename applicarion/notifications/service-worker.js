self.addEventListener("notificationclick", function (event) {
  console.log("Notificación clickeada:", event);
  event.notification.close(); // Cierra la notificación

  // Abre una nueva pestaña o ventana (opcional)
  if (event.notification.data && event.notification.data.url) {
    clients.openWindow(event.notification.data.url);
  }
});

self.addEventListener("push", function (event) {
  console.log("Push Recibido", event);
  if (event.data) {
    const data = event.data.json();
    console.log("Push data:", data);
    event.waitUntil(
      self.registration.showNotification(data.title, {
        body: data.body,
        icon: data.icon || "unicorn.png",
      })
    );
  }
});
