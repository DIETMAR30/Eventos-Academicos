import React from "react";
import PropTypes from "prop-types";

// Componente reutilizable para mostrar mensajes de error/exito/info
// con el estilo de Bootstrap, evitando repetir el mismo <div className="alert">
// en cada formulario o vista.
function AlertMessage({ tipo, mensaje, onCerrar }) {
  if (!mensaje) return null;

  return (
    <div className={`alert alert-${tipo} d-flex justify-content-between align-items-center`} role="alert">
      <span>{mensaje}</span>
      {onCerrar && (
        <button
          type="button"
          className="btn-close"
          aria-label="Cerrar mensaje"
          onClick={onCerrar}
        />
      )}
    </div>
  );
}

AlertMessage.propTypes = {
  tipo: PropTypes.oneOf(["success", "danger", "warning", "info"]),
  mensaje: PropTypes.string,
  onCerrar: PropTypes.func
};

AlertMessage.defaultProps = {
  tipo: "danger",
  mensaje: "",
  onCerrar: null
};

export default AlertMessage;
