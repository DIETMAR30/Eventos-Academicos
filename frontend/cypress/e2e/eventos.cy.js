// Pruebas funcionales end-to-end con Cypress.
// Requieren que el backend (puerto 3001) y el frontend (puerto 3000)
// esten corriendo (ver README para instrucciones).
//
// Ejecutar en modo interactivo: npx cypress open
// Ejecutar en modo headless:    npx cypress run

describe("Gestion de Eventos - flujo basico", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000");
  });

  it("muestra la lista de eventos al entrar", () => {
    cy.contains("Eventos disponibles");
    cy.get('[data-cy="tarjeta-evento"]').should("have.length.greaterThan", 0);
  });

  it("permite navegar al formulario de nuevo evento", () => {
    cy.contains("Nuevo evento").click();
    cy.contains("Registrar nuevo evento");
    cy.url().should("include", "/nuevo");
  });

  it("permite buscar un evento por nombre", () => {
    cy.get("input[placeholder*='Buscar evento']").type("React");
    cy.contains("Buscar").click();
    cy.get('[data-cy="tarjeta-evento"]').each(($tarjeta) => {
      cy.wrap($tarjeta).should("contain.text", "React");
    });
  });

  it("muestra un mensaje cuando la busqueda no encuentra resultados", () => {
    cy.get("input[placeholder*='Buscar evento']").type("EventoQueNoExiste12345");
    cy.contains("Buscar").click();
    cy.contains("No se encontraron eventos");
  });
});

describe("Gestion de Eventos - flujo completo (crear, ver, eliminar)", () => {
  const nombreEvento = `Evento de prueba Cypress ${Date.now()}`;

  it("crea un evento nuevo y lo muestra en el listado", () => {
    cy.visit("http://localhost:3000/nuevo");

    cy.get("#nombre-evento").type(nombreEvento);
    cy.get("#tipo-evento").select("Taller");
    cy.get("#fecha-evento").type("2026-12-01");
    cy.get("#lugar-evento").type("Sala Virtual");
    cy.get("#cupo-evento").clear().type("5");

    cy.contains("Guardar evento").click();

    cy.url().should("eq", "http://localhost:3000/");
    cy.contains(nombreEvento);
  });

  it("permite ver el detalle e inscribir un participante", () => {
    cy.visit("http://localhost:3000");
    cy.contains(nombreEvento).parents('[data-cy="tarjeta-evento"]').contains("Ver detalle").click();

    cy.contains(nombreEvento);
    cy.get('input[placeholder="Nombre completo"]').type("Estudiante de Prueba");
    cy.get('input[placeholder="Correo electronico"]').type("estudiante@correo.com");
    cy.contains("button", "Inscribir").click();

    cy.contains("Participante inscrito correctamente");
    cy.contains("Estudiante de Prueba - estudiante@correo.com");
  });

  it("elimina el evento creado y confirma que desaparece del listado", () => {
    cy.visit("http://localhost:3000");
    cy.contains(nombreEvento)
      .parents('[data-cy="tarjeta-evento"]')
      .find("button")
      .contains("Eliminar")
      .click();

    cy.contains("Eliminar evento");
    cy.contains("button", "Confirmar").click();

    cy.contains(nombreEvento).should("not.exist");
  });
});
