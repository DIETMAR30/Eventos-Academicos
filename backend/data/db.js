// Base de datos basica en memoria (arreglo de objetos).
// No se usa una base de datos real porque el proyecto es basico / academico.
// Los datos se pierden al reiniciar el servidor.

let eventos = [
  {
    id: 1,
    nombre: "Conferencia de Inteligencia Artificial",
    tipo: "Conferencia",
    fecha: "2026-08-10",
    lugar: "Auditorio Principal",
    cupo: 50,
    descripcion: "Charla introductoria sobre IA aplicada a la educacion.",
    participantes: []
  },
  {
    id: 2,
    nombre: "Taller de React desde cero",
    tipo: "Taller",
    fecha: "2026-08-15",
    lugar: "Laboratorio 3",
    cupo: 25,
    descripcion: "Taller practico para aprender los fundamentos de React.",
    participantes: []
  }
];

let nextEventoId = 3;
let nextParticipanteId = 1;

module.exports = {
  eventos,
  getNextEventoId: () => nextEventoId++,
  getNextParticipanteId: () => nextParticipanteId++
};
