import * as eventosApi from "./eventosApi";

// Se prueba que las funciones existan y expongan la forma esperada.
// Las llamadas reales a axios se prueban de forma indirecta a traves
// de los componentes (con jest.mock), asi que aqui nos enfocamos en
// que el modulo exponga el contrato correcto.
test("expone todas las funciones necesarias para consumir la API", () => {
  expect(typeof eventosApi.listarEventos).toBe("function");
  expect(typeof eventosApi.obtenerEvento).toBe("function");
  expect(typeof eventosApi.crearEvento).toBe("function");
  expect(typeof eventosApi.actualizarEvento).toBe("function");
  expect(typeof eventosApi.eliminarEvento).toBe("function");
  expect(typeof eventosApi.inscribirParticipante).toBe("function");
  expect(typeof eventosApi.listarParticipantes).toBe("function");
});

