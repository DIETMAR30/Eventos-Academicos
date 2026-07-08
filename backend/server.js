const express = require("express");
const cors = require("cors");
const eventosRouter = require("./routes/eventos");

const app = express();
const PUERTO = 3001;

// Middlewares basicos
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ mensaje: "API de Gestion de Eventos Academicos funcionando correctamente" });
});

// Rutas del recurso "eventos" (incluye participantes)
app.use("/api/eventos", eventosRouter);

app.listen(PUERTO, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PUERTO}`);
});
