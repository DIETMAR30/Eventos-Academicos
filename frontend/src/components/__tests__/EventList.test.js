import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import EventList from "../EventList";
import * as eventosApi from "../../api/eventosApi";

jest.mock("../../api/eventosApi");

const eventoEjemplo = {
  id: 1,
  nombre: "Conferencia de IA",
  tipo: "Conferencia",
  fecha: "2026-08-10",
  lugar: "Auditorio Principal",
  cupo: 50,
  participantes: []
};

function renderComponente() {
  return render(
    <BrowserRouter>
      <EventList />
    </BrowserRouter>
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

test("muestra el listado de eventos obtenidos de la API", async () => {
  eventosApi.listarEventos.mockResolvedValue({ data: [eventoEjemplo] });

  renderComponente();

  expect(await screen.findByText("Conferencia de IA")).toBeInTheDocument();
});

test("muestra un mensaje de error si la peticion falla", async () => {
  eventosApi.listarEventos.mockRejectedValue({ mensaje: "No se pudo conectar con el servidor backend." });

  renderComponente();

  expect(await screen.findByText(/no se pudo conectar/i)).toBeInTheDocument();
});

test("pide confirmacion antes de eliminar un evento", async () => {
  eventosApi.listarEventos.mockResolvedValue({ data: [eventoEjemplo] });
  eventosApi.eliminarEvento.mockResolvedValue({});

  renderComponente();

  const botonEliminar = await screen.findByRole("button", {
    name: /eliminar evento conferencia de ia/i
  });
  fireEvent.click(botonEliminar);

  expect(screen.getByText(/esta accion no se puede deshacer/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /confirmar/i }));

  await waitFor(() => expect(eventosApi.eliminarEvento).toHaveBeenCalledWith(1));
});
