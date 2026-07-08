import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import EventForm from "../EventForm";
import * as eventosApi from "../../api/eventosApi";

jest.mock("../../api/eventosApi");

function renderComponente() {
  return render(
    <BrowserRouter>
      <EventForm />
    </BrowserRouter>
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

test("envia los datos capturados al crear un evento", async () => {
  eventosApi.crearEvento.mockResolvedValue({ data: { id: 3 } });

  renderComponente();

  fireEvent.change(screen.getByLabelText(/nombre del evento/i), {
    target: { value: "Hackathon Universitario" }
  });
  fireEvent.change(screen.getByLabelText(/fecha/i), {
    target: { value: "2026-11-05" }
  });

  fireEvent.click(screen.getByRole("button", { name: /guardar evento/i }));

  await waitFor(() =>
    expect(eventosApi.crearEvento).toHaveBeenCalledWith(
      expect.objectContaining({ nombre: "Hackathon Universitario", fecha: "2026-11-05" })
    )
  );
});

test("muestra un mensaje de error si la API rechaza la creacion", async () => {
  eventosApi.crearEvento.mockRejectedValue({ mensaje: "El nombre y la fecha son obligatorios" });

  renderComponente();

  fireEvent.click(screen.getByRole("button", { name: /guardar evento/i }));

  expect(await screen.findByText(/el nombre y la fecha son obligatorios/i)).toBeInTheDocument();
});
