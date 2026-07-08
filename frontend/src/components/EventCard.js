import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

// Componente reutilizable: tarjeta de presentacion de un evento.
// Se extrajo de EventList para poder reutilizarla en otras vistas
// (por ejemplo, un futuro listado de "mis eventos") y para mantener
// EventList enfocado en la logica de listar/buscar/eliminar.
function EventCard({ evento, onEliminar }) {
  const cupoCompleto = evento.participantes.length >= evento.cupo;

  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100 shadow-sm evento-card" data-cy="tarjeta-evento">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title">{evento.nombre}</h5>
            <span className="badge text-bg-secondary">{evento.tipo}</span>
          </div>
          <p className="card-text text-muted mb-1">
            {evento.fecha} &middot; {evento.lugar}
          </p>
          <p className="card-text">
            <span className={`badge ${cupoCompleto ? "text-bg-warning" : "text-bg-success"}`}>
              Inscritos: {evento.participantes.length}/{evento.cupo}
            </span>
          </p>

          <div className="mt-auto d-flex gap-2">
            <Link to={`/eventos/${evento.id}`} className="btn btn-primary btn-sm">
              Ver detalle
            </Link>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={() => onEliminar(evento.id)}
              aria-label={`Eliminar evento ${evento.nombre}`}
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

EventCard.propTypes = {
  evento: PropTypes.shape({
    id: PropTypes.number.isRequired,
    nombre: PropTypes.string.isRequired,
    tipo: PropTypes.string,
    fecha: PropTypes.string,
    lugar: PropTypes.string,
    cupo: PropTypes.number,
    participantes: PropTypes.array
  }).isRequired,
  onEliminar: PropTypes.func.isRequired
};

export default EventCard;
