import { renderHook, act, waitFor } from "@testing-library/react";
import useEventos from "./useEventos";
import * as eventosApi from "../api/eventosApi";

jest.mock("../api/eventosApi");

const eventosEjemplo = [
  { id: 1, nombre: "Evento 1", tipo: "Taller", fecha: "2026-08-01", lugar: "Sala 1", cupo: 10, participantes: [] }
];

beforeEach(() => {
  jest.clearAllMocks();
});

test("carga los eventos automaticamente al montar el hook", async () => {
  eventosApi.listarEventos.mockResolvedValue({ data: eventosEjemplo });

  const { result } = renderHook(() => useEventos());

  expect(result.current.cargando).toBe(true);

  await waitFor(() => expect(result.current.cargando).toBe(false));

  expect(result.current.eventos).toEqual(eventosEjemplo);
  expect(result.current.error).toBe("");
});

test("expone un mensaje de error si la carga falla", async () => {
  eventosApi.listarEventos.mockRejectedValue({ mensaje: "No se pudo conectar con el servidor backend." });

  const { result } = renderHook(() => useEventos());

  await waitFor(() => expect(result.current.cargando).toBe(false));

  expect(result.current.error).toMatch(/no se pudo conectar/i);
});

test("eliminarEvento llama a la API y vuelve a cargar el listado", async () => {
  eventosApi.listarEventos.mockResolvedValue({ data: eventosEjemplo });
  eventosApi.eliminarEvento.mockResolvedValue({});

  const { result } = renderHook(() => useEventos());
  await waitFor(() => expect(result.current.cargando).toBe(false));

  await act(async () => {
    await result.current.eliminarEvento(1);
  });

  expect(eventosApi.eliminarEvento).toHaveBeenCalledWith(1);
  expect(eventosApi.listarEventos).toHaveBeenCalledTimes(2);
});
