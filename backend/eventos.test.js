// Prueba basica de la API usando Jest + Supertest
// Ejecutar con: npm test (requiere agregar jest y supertest como devDependencies)

const request = require("supertest");
const express = require("express");
const eventosRouter = require("./routes/eventos");

const app = express();
app.use(express.json());
app.use("/api/eventos", eventosRouter);

describe("API de Eventos", () => {
  test("GET /api/eventos deberia responder 200 y un arreglo", async () => {
    const respuesta = await request(app).get("/api/eventos");
    expect(respuesta.statusCode).toBe(200);
    expect(Array.isArray(respuesta.body)).toBe(true);
  });

  test("POST /api/eventos deberia crear un nuevo evento", async () => {
    const nuevoEvento = {
      nombre: "Seminario de Testing",
      tipo: "Seminario",
      fecha: "2026-09-01",
      lugar: "Sala Virtual",
      cupo: 30
    };

    const respuesta = await request(app).post("/api/eventos").send(nuevoEvento);
    expect(respuesta.statusCode).toBe(201);
    expect(respuesta.body.nombre).toBe("Seminario de Testing");
  });

  test("POST /api/eventos sin nombre deberia responder 400", async () => {
    const respuesta = await request(app).post("/api/eventos").send({ fecha: "2026-09-01" });
    expect(respuesta.statusCode).toBe(400);
  });

  test("DELETE /api/eventos/:id con id inexistente deberia responder 404", async () => {
    const respuesta = await request(app).delete("/api/eventos/9999");
    expect(respuesta.statusCode).toBe(404);
  });

  test("GET /api/eventos/:id deberia devolver el evento solicitado", async () => {
    const respuesta = await request(app).get("/api/eventos/1");
    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.id).toBe(1);
  });

  test("GET /api/eventos/:id con id inexistente deberia responder 404", async () => {
    const respuesta = await request(app).get("/api/eventos/9999");
    expect(respuesta.statusCode).toBe(404);
  });

  test("PUT /api/eventos/:id deberia actualizar el evento", async () => {
    const respuesta = await request(app)
      .put("/api/eventos/1")
      .send({ lugar: "Auditorio Nuevo" });

    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.lugar).toBe("Auditorio Nuevo");
  });

  test("PUT /api/eventos/:id con id inexistente deberia responder 404", async () => {
    const respuesta = await request(app).put("/api/eventos/9999").send({ lugar: "X" });
    expect(respuesta.statusCode).toBe(404);
  });

  test("GET /api/eventos?busqueda= deberia filtrar por nombre", async () => {
    const respuesta = await request(app).get("/api/eventos").query({ busqueda: "React" });
    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.every((e) => e.nombre.toLowerCase().includes("react"))).toBe(true);
  });
});

describe("API de Participantes", () => {
  test("POST /api/eventos/:id/participantes deberia inscribir un participante", async () => {
    const respuesta = await request(app)
      .post("/api/eventos/2/participantes")
      .send({ nombre: "Ana Torres", correo: "ana@correo.com" });

    expect(respuesta.statusCode).toBe(201);
    expect(respuesta.body.nombre).toBe("Ana Torres");
  });

  test("POST participantes sin correo deberia responder 400", async () => {
    const respuesta = await request(app)
      .post("/api/eventos/2/participantes")
      .send({ nombre: "Sin Correo" });

    expect(respuesta.statusCode).toBe(400);
  });

  test("POST participantes en evento inexistente deberia responder 404", async () => {
    const respuesta = await request(app)
      .post("/api/eventos/9999/participantes")
      .send({ nombre: "Ana", correo: "ana@correo.com" });

    expect(respuesta.statusCode).toBe(404);
  });

  test("POST participantes deberia rechazar inscripcion si no hay cupo disponible", async () => {
    const nuevoEvento = await request(app).post("/api/eventos").send({
      nombre: "Taller con cupo limitado",
      tipo: "Taller",
      fecha: "2026-10-01",
      lugar: "Sala 1",
      cupo: 1
    });

    const idEvento = nuevoEvento.body.id;

    await request(app)
      .post(`/api/eventos/${idEvento}/participantes`)
      .send({ nombre: "Primero", correo: "primero@correo.com" });

    const segundoIntento = await request(app)
      .post(`/api/eventos/${idEvento}/participantes`)
      .send({ nombre: "Segundo", correo: "segundo@correo.com" });

    expect(segundoIntento.statusCode).toBe(400);
  });

  test("GET /api/eventos/:id/participantes deberia listar los inscritos", async () => {
    const respuesta = await request(app).get("/api/eventos/2/participantes");
    expect(respuesta.statusCode).toBe(200);
    expect(Array.isArray(respuesta.body)).toBe(true);
  });
});
