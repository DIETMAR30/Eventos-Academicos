import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ParticipantForm from "../ParticipantForm";
import * as eventosApi from "../../api/eventosApi";

// Se simula (mock) la llamada a la API para no depender del backend real
jest.mock("../../api/eventosApi");

test("muestra los campos nombre y correo", () => {
  render(<ParticipantForm idEvento={1} onInscrito={() => {}} />);

  expect(screen.getByPlaceholderText(/nombre completo/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/correo electronico/i)).toBeInTheDocument();
});

test("envia los datos del formulario al inscribir", async () => {
  eventosApi.inscribirParticipante.mockResolvedValue({ data: { id: 1 } });
  const onInscritoSimulado = jest.fn();

  render(<ParticipantForm idEvento={1} onInscrito={onInscritoSimulado} />);

  fireEvent.change(screen.getByPlaceholderText(/nombre completo/i), {
    target: { value: "Juan Perez" }
  });
  fireEvent.change(screen.getByPlaceholderText(/correo electronico/i), {
    target: { value: "juan@correo.com" }
  });
  fireEvent.click(screen.getByRole("button", { name: /inscribir/i }));

  expect(eventosApi.inscribirParticipante).toHaveBeenCalledWith(1, {
    nombre: "Juan Perez",
    correo: "juan@correo.com"
  });

  await waitFor(() => expect(onInscritoSimulado).toHaveBeenCalled());
});
