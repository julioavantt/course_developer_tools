self.addEventListener("sync", (event) => {
  if (event.tag === "miTareaDeSincronizacion") {
    event.waitUntil(
      // Aquí va la lógica para realizar la tarea de sincronización
      // Por ejemplo, enviar datos a un servidor
      console.log("Tarea de sincronización en segundo plano ejecutada")
    );
  }
});
