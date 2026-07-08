# Backend - Gestion de Eventos Academicos

API REST basica construida con Node.js y Express. Los datos se guardan en memoria (no usa base de datos) para mantener el proyecto simple.

## Instalacion

```
cd backend
npm install
npm start
```

El servidor queda disponible en `http://localhost:3001`.

## Endpoints disponibles

| # | Metodo | Ruta | Descripcion |
|---|--------|------|-------------|
| 1 | GET | /api/eventos | Lista todos los eventos (admite `?busqueda=texto`) |
| 2 | POST | /api/eventos | Registra un nuevo evento |
| 3 | GET | /api/eventos/:id | Obtiene el detalle de un evento |
| 4 | PUT | /api/eventos/:id | Actualiza un evento existente |
| 5 | DELETE | /api/eventos/:id | Elimina un evento |
| 6 | POST | /api/eventos/:id/participantes | Inscribe un participante en un evento (valida cupo disponible) |
| 7 | GET | /api/eventos/:id/participantes | Consulta los participantes inscritos |

## Pruebas

```
npm test
```

Se incluye el archivo `eventos.test.js` con 14 pruebas usando Jest y Supertest: casos de exito y de error (400/404) para cada endpoint, incluyendo el control de cupo maximo al inscribir participantes.
