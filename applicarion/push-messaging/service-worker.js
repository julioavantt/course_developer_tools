self.addEventListener("push", (event) => {
  console.log("Push Recibido", event);
  if (event.data) {
    const data = event.data.json();
    console.log("Push data:", data);
    event.waitUntil(
      self.registration.showNotification(data.title, {
        body: data.body,
        icon: data.icon || "icon.png", // Asegúrate de tener un icono
      })
    );
  }
});

self.addEventListener("notificationclick", (event) => {
  console.log("Notificación clickeada:", event);
  event.notification.close();

  // Abre una ventana o pestaña al hacer clic en la notificación (opcional)
  if (event.notification.data && event.notification.data.url) {
    clients.openWindow(event.notification.data.url);
  }
});
