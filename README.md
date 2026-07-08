# Plataforma de Gestion de Eventos Academicos

Proyecto final de la Evaluacion Final - Producto Academico N° 04.
Aplicacion web para que la universidad gestione eventos academicos (conferencias, talleres y seminarios) y sus participantes.

## Estructura del repositorio

```
proyecto-eventos/
├── backend/     -> API REST con Node.js + Express (datos en memoria)
└── frontend/    -> Aplicacion web con React
```

## Arquitectura del frontend

```
frontend/src/
├── api/            -> eventosApi.js: unico punto de contacto con el backend (axios + interceptor de errores)
├── hooks/          -> useEventos.js: hook personalizado que centraliza estado y logica de datos
├── components/     -> Componentes de presentacion, reutilizables y con PropTypes
│   ├── __tests__/  -> Pruebas unitarias con React Testing Library
│   ├── Navbar.js, SearchBar.js, EventList.js, EventCard.js, EventForm.js,
│   │   EventDetail.js, ParticipantForm.js, NotFound.js
│   └── Loader.js, AlertMessage.js, ConfirmDialog.js  -> componentes de UI reutilizables
└── styles.css      -> ajustes visuales propios sobre Bootstrap
```

**Decisiones de diseño:**
- La logica de datos (llamadas a la API, estado de carga/error) vive en el hook `useEventos`, no en los componentes de presentacion, para poder reutilizarla y probarla de forma aislada.
- `EventCard`, `Loader`, `AlertMessage` y `ConfirmDialog` son componentes genericos sin logica de negocio: se reutilizan en varias vistas.
- Los errores de red y del servidor se normalizan en un interceptor de axios (`eventosApi.js`), de modo que todos los componentes reciben siempre `error.mensaje` listo para mostrar.
- La URL del backend es configurable mediante variables de entorno (`.env`, ver `.env.example`), lo que permite desplegar frontend y backend en distintos servidores sin tocar el codigo.

## Tecnologias usadas

- React + React Router
- Axios
- Bootstrap (CDN) + CSS propio
- Node.js + Express
- Jest, React Testing Library, Supertest
- Cypress (pruebas funcionales end-to-end)

## Como ejecutar el proyecto

### 1. Backend

```
cd backend
npm install
npm start
```
Queda disponible en `http://localhost:3001`.

### 2. Frontend

En otra terminal:
```
cd frontend
npm install
cp .env.example .env   # opcional: ajustar REACT_APP_API_URL si es necesario
npm start
```
Queda disponible en `http://localhost:3000`.

## Funcionalidades principales

**Gestion de eventos:** registrar, listar, buscar, ver detalle, actualizar y eliminar eventos.

**Gestion de participantes:** inscribir participantes (con validacion de cupo disponible) y consultar los inscritos por evento.

## Pruebas

- **Backend (unitarias/integracion API):** `cd backend && npm test` — 14 pruebas: casos de exito y de error (400/404) para eventos y participantes, incluyendo el control de cupo.
- **Frontend (unitarias/componentes):** `cd frontend && npm test` — 8 suites / 16 pruebas: componentes (Navbar, SearchBar, EventList, EventForm, EventDetail, ParticipantForm), el hook `useEventos` y el modulo `eventosApi`.
- **Funcionales end-to-end (Cypress):** `cd frontend && npx cypress open` (o `npx cypress run` en modo headless) — requiere backend y frontend corriendo. Cubre: listado, busqueda (con y sin resultados), navegacion, y el flujo completo de crear evento → inscribir participante → eliminar evento.

## Documentacion tecnica

Ver el archivo `Documento_Tecnico.docx` incluido en la entrega, con la arquitectura del proyecto, diseño UX/UI, componentes de React, integracion con la API y estrategia de pruebas.
