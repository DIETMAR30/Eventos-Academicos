import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import EventDetail from "../EventDetail";
import * as eventosApi from "../../api/eventosApi";

jest.mock("../../api/eventosApi");

const eventoEjemplo = {
  id: 1,
  nombre: "Taller de React desde cero",
  tipo: "Taller",
  fecha: "2026-08-15",
  lugar: "Laboratorio 3",
  cupo: 2,
  descripcion: "Taller practico para aprender los fundamentos de React."
};

function renderComponente() {
  return render(
    <MemoryRouter initialEntries={["/eventos/1"]}>
      <Routes>
        <Route path="/eventos/:id" element={<EventDetail />} />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

test("muestra la informacion del evento y el formulario de inscripcion cuando hay cupo", async () => {
  eventosApi.obtenerEvento.mockResolvedValue({ data: eventoEjemplo });
  eventosApi.listarParticipantes.mockResolvedValue({ data: [] });

  renderComponente();

  expect(await screen.findByText("Taller de React desde cero")).toBeInTheDocument();
  expect(screen.getByText(/inscribir participante/i)).toBeInTheDocument();
});

test("oculta el formulario y avisa cuando el evento ya no tiene cupo", async () => {
  eventosApi.obtenerEvento.mockResolvedValue({ data: eventoEjemplo });
  eventosApi.listarParticipantes.mockResolvedValue({
    data: [
      { id: 1, nombre: "Ana", correo: "ana@correo.com" },
      { id: 2, nombre: "Luis", correo: "luis@correo.com" }
    ]
  });

  renderComponente();

  expect(await screen.findByText(/ya alcanzo su cupo maximo/i)).toBeInTheDocument();
  expect(screen.queryByText(/inscribir participante/i)).not.toBeInTheDocument();
});

test("muestra un mensaje de error si el evento no existe", async () => {
  eventosApi.obtenerEvento.mockRejectedValue({ mensaje: "Evento no encontrado" });
  eventosApi.listarParticipantes.mockResolvedValue({ data: [] });

  renderComponente();

  expect(await screen.findByText(/evento no encontrado/i)).toBeInTheDocument();
});
