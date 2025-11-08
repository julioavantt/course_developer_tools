self.addEventListener("install", (event) => {
  console.log("Service Worker instalado");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("Service Worker activado");
});

self.addEventListener("paymentrequest", (event) => {
  console.log("Solicitud de pago recibida:", event);

  event.respondWith(
    new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          methodName: event.methodData[0].supportedMethods,
          details: { transactionId: "123456" },
        });
      }, 2000); // Simula un retraso en la respuesta
    })
  );
});
