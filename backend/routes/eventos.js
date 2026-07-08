const express = require("express");
const router = express.Router();
const db = require("../data/db");

// -------------------------------------------------------
// ENDPOINT 1: GET /api/eventos
// Lista todos los eventos. Permite buscar por nombre con ?busqueda=
// -------------------------------------------------------
router.get("/", (req, res) => {
  const { busqueda } = req.query;

  if (busqueda) {
    const texto = busqueda.toLowerCase();
    const resultado = db.eventos.filter((e) =>
      e.nombre.toLowerCase().includes(texto)
    );
    return res.json(resultado);
  }

  res.json(db.eventos);
});

// -------------------------------------------------------
// ENDPOINT 2: POST /api/eventos
// Registra un nuevo evento
// -------------------------------------------------------
router.post("/", (req, res) => {
  const { nombre, tipo, fecha, lugar, cupo, descripcion } = req.body;

  if (!nombre || !fecha) {
    return res.status(400).json({ mensaje: "El nombre y la fecha son obligatorios" });
  }

  const nuevoEvento = {
    id: db.getNextEventoId(),
    nombre,
    tipo: tipo || "General",
    fecha,
    lugar: lugar || "Por definir",
    cupo: cupo || 0,
    descripcion: descripcion || "",
    participantes: []
  };

  db.eventos.push(nuevoEvento);
  res.status(201).json(nuevoEvento);
});

// -------------------------------------------------------
// ENDPOINT 3: GET /api/eventos/:id
// Obtiene el detalle de un unico evento por su id
// -------------------------------------------------------
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const evento = db.eventos.find((e) => e.id === id);

  if (!evento) {
    return res.status(404).json({ mensaje: "Evento no encontrado" });
  }

  res.json(evento);
});

// -------------------------------------------------------
// ENDPOINT 4: PUT /api/eventos/:id
// Actualiza los datos de un evento existente
// -------------------------------------------------------
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const evento = db.eventos.find((e) => e.id === id);

  if (!evento) {
    return res.status(404).json({ mensaje: "Evento no encontrado" });
  }

  const { nombre, tipo, fecha, lugar, cupo, descripcion } = req.body;

  if (nombre) evento.nombre = nombre;
  if (tipo) evento.tipo = tipo;
  if (fecha) evento.fecha = fecha;
  if (lugar) evento.lugar = lugar;
  if (cupo !== undefined) evento.cupo = cupo;
  if (descripcion) evento.descripcion = descripcion;

  res.json(evento);
});

// -------------------------------------------------------
// ENDPOINT 5: DELETE /api/eventos/:id
// Elimina un evento
// -------------------------------------------------------
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = db.eventos.findIndex((e) => e.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: "Evento no encontrado" });
  }

  db.eventos.splice(indice, 1);
  res.json({ mensaje: "Evento eliminado correctamente" });
});

// -------------------------------------------------------
// ENDPOINT 6: POST /api/eventos/:id/participantes
// Inscribe (registra) un participante en un evento
// -------------------------------------------------------
router.post("/:id/participantes", (req, res) => {
  const id = Number(req.params.id);
  const evento = db.eventos.find((e) => e.id === id);

  if (!evento) {
    return res.status(404).json({ mensaje: "Evento no encontrado" });
  }

  const { nombre, correo } = req.body;

  if (!nombre || !correo) {
    return res.status(400).json({ mensaje: "Nombre y correo son obligatorios" });
  }

  if (evento.participantes.length >= evento.cupo) {
    return res.status(400).json({ mensaje: "El evento ya no tiene cupo disponible" });
  }

  const nuevoParticipante = {
    id: db.getNextParticipanteId(),
    nombre,
    correo
  };

  evento.participantes.push(nuevoParticipante);
  res.status(201).json(nuevoParticipante);
});

// -------------------------------------------------------
// ENDPOINT 7: GET /api/eventos/:id/participantes
// Consulta los participantes inscritos en un evento
// -------------------------------------------------------
router.get("/:id/participantes", (req, res) => {
  const id = Number(req.params.id);
  const evento = db.eventos.find((e) => e.id === id);

  if (!evento) {
    return res.status(404).json({ mensaje: "Evento no encontrado" });
  }

  res.json(evento.participantes);
});

module.exports = router;
