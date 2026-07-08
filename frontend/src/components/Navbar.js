import React from "react";
import { Link } from "react-router-dom";

// Componente 1: Barra de navegacion. Reutilizable en toda la app.
function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Eventos Academicos
        </Link>
        <Link className="btn btn-outline-light btn-sm" to="/nuevo">
          + Nuevo evento
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
