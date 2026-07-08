import React, { useCallback, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { obtenerEvento, listarParticipantes } from "../api/eventosApi";
import ParticipantForm from "./ParticipantForm";
import Loader from "./Loader";
import AlertMessage from "./AlertMessage";

// Componente 6: Muestra el detalle de un evento y sus participantes inscritos.
function EventDetail() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [participantes, setParticipantes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarDatos = useCallback(() => {
    setCargando(true);
    setError("");

    Promise.all([obtenerEvento(id), listarParticipantes(id)])
      .then(([respuestaEvento, respuestaParticipantes]) => {
        setEvento(respuestaEvento.data);
        setParticipantes(respuestaParticipantes.data);
      })
      .catch((err) => {
        setError(err.mensaje || "No se pudo cargar la informacion del evento.");
      })
      .finally(() => setCargando(false));
  }, [id]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  if (cargando) {
    return (
      <div className="container">
        <Loader texto="Cargando evento..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <AlertMessage tipo="danger" mensaje={error} />
        <Link to="/" className="btn btn-link">
          &larr; Volver al listado
        </Link>
      </div>
    );
  }

  const cupoCompleto = participantes.length >= evento.cupo;

  return (
    <div className="container">
      <Link to="/" className="btn btn-link mb-3 ps-0">
        &larr; Volver
      </Link>

      <h2>{evento.nombre}</h2>
      <p>
        <strong>Tipo:</strong> {evento.tipo} <br />
        <strong>Fecha:</strong> {evento.fecha} <br />
        <strong>Lugar:</strong> {evento.lugar} <br />
        <strong>Cupo:</strong>{" "}
        <span className={`badge ${cupoCompleto ? "text-bg-warning" : "text-bg-success"}`}>
          {participantes.length}/{evento.cupo}
        </span>
      </p>
      <p>{evento.descripcion}</p>

      {cupoCompleto ? (
        <AlertMessage tipo="warning" mensaje="Este evento ya alcanzo su cupo maximo." />
      ) : (
        <ParticipantForm idEvento={id} onInscrito={cargarDatos} />
      )}

      <h5>Participantes inscritos</h5>
      {participantes.length === 0 && <p className="text-muted">Aun no hay participantes inscritos.</p>}
      <ul className="list-group mb-4">
        {participantes.map((p) => (
          <li className="list-group-item" key={p.id}>
            {p.nombre} - {p.correo}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EventDetail;
