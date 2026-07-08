import React from "react";
import PropTypes from "prop-types";

// Modal de confirmacion accesible y reutilizable.
// Reemplaza window.confirm(), que no es personalizable ni accesible,
// por un dialogo controlado por React y con las clases de Bootstrap.
function ConfirmDialog({ titulo, mensaje, onConfirmar, onCancelar }) {
  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      role="dialog"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{titulo}</h5>
            <button type="button" className="btn-close" aria-label="Cerrar" onClick={onCancelar} />
          </div>
          <div className="modal-body">
            <p>{mensaje}</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onCancelar}>
              Cancelar
            </button>
            <button type="button" className="btn btn-danger" onClick={onConfirmar}>
              Confirmar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

ConfirmDialog.propTypes = {
  titulo: PropTypes.string,
  mensaje: PropTypes.string.isRequired,
  onConfirmar: PropTypes.func.isRequired,
  onCancelar: PropTypes.func.isRequired
};

ConfirmDialog.defaultProps = {
  titulo: "Confirmar accion"
};

export default ConfirmDialog;
