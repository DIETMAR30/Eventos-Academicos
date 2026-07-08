import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "../SearchBar";

test("llama a onBuscar con el texto escrito al enviar el formulario", () => {
  const onBuscarSimulado = jest.fn();
  render(<SearchBar onBuscar={onBuscarSimulado} />);

  const input = screen.getByPlaceholderText(/buscar evento/i);
  fireEvent.change(input, { target: { value: "React" } });

  const boton = screen.getByRole("button", { name: /buscar/i });
  fireEvent.click(boton);

  expect(onBuscarSimulado).toHaveBeenCalledWith("React");
});
