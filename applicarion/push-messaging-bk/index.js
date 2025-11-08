const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");

app.use(bodyParser.json());
app.use(cors());

const webPush = require("web-push");

app.post("/guardar_suscripcion", (req, res) => {
  const subscription = req.body;
  const vapidKeys = webPush.generateVAPIDKeys();
  const clientPublicKey = subscription.keys.p256dh;

  const payload = JSON.stringify({
    title: "¡Hola!",
    body: "Esta es una notificación push.",
    icon: "icon.png", // Asegúrate de tener un icono
  });

  // Enviar la notificación
  webPush
    .sendNotification(subscription, payload)
    .then((result) => console.log("Notificación enviada:", result))
    .catch((error) => console.error("Error al enviar la notificación:", error));

  res.status(200).json({ mensaje: "Suscripción guardada correctamente." });
  // 2. Comparar con la clave pública almacenada en el servidor
  // if (clientPublicKey === vapidKeys.publicKey) {
  // La clave pública coincide, la suscripción es válida
  // ... (código para guardar la suscripción en la base de datos)

  // res.status(200).json({ mensaje: "Suscripción guardada correctamente." });
  //} else {
  // Las claves públicas no coinciden, la suscripción no es válida
  //7 res.status(400).json({ mensaje: "Clave pública no válida." });
  //}
});

app.listen(3000, () => console.log("running"));
