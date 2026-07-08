import React from "react";
import { Link } from "react-router-dom";

// Componente reutilizable para rutas que no existen (mejora la UX
// frente a una pantalla en blanco cuando la URL no coincide con nada).
function NotFound() {
  return (
    <div className="container text-center py-5">
      <h2>Pagina no encontrada</h2>
      <p className="text-muted">La direccion a la que intentaste acceder no existe.</p>
      <Link to="/" className="btn btn-primary">
        Volver al listado de eventos
      </Link>
    </div>
  );
}

export default NotFound;
