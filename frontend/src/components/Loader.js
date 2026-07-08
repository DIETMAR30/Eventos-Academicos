import React from "react";
import PropTypes from "prop-types";

// Componente reutilizable: indicador de carga accesible.
// Se usa en cualquier vista que espere una respuesta de la API.
function Loader({ texto }) {
  return (
    <div className="d-flex align-items-center gap-2 my-3" role="status" aria-live="polite">
      <div className="spinner-border spinner-border-sm text-primary" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}

Loader.propTypes = {
  texto: PropTypes.string
};

Loader.defaultProps = {
  texto: "Cargando..."
};

export default Loader;
