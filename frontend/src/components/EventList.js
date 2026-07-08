import React, { useState } from "react";
import SearchBar from "./SearchBar";
import EventCard from "./EventCard";
import Loader from "./Loader";
import AlertMessage from "./AlertMessage";
import ConfirmDialog from "./ConfirmDialog";
import useEventos from "../hooks/useEventos";

// Componente 3: Lista todos los eventos y permite buscar y eliminar.
// La logica de datos vive en el hook useEventos; este componente solo
// se encarga de la vista y de coordinar el dialogo de confirmacion.
function EventList() {
  const { eventos, cargando, error, cargarEventos, eliminarEvento } = useEventos();
  const [idAEliminar, setIdAEliminar] = useState(null);

  const confirmarEliminacion = () => {
    eliminarEvento(idAEliminar);
    setIdAEliminar(null);
  };

  return (
    <div className="container">
      <h2 className="mb-3">Eventos disponibles</h2>
      <SearchBar onBuscar={cargarEventos} />

      <AlertMessage tipo="danger" mensaje={error} />
      {cargando && <Loader texto="Cargando eventos..." />}

      {!cargando && eventos.length === 0 && !error && (
        <p className="text-muted">No se encontraron eventos con ese criterio.</p>
      )}

      <div className="row">
        {eventos.map((evento) => (
          <EventCard key={evento.id} evento={evento} onEliminar={setIdAEliminar} />
        ))}
      </div>

      {idAEliminar !== null && (
        <ConfirmDialog
          titulo="Eliminar evento"
          mensaje="¿Seguro que deseas eliminar este evento? Esta accion no se puede deshacer."
          onConfirmar={confirmarEliminacion}
          onCancelar={() => setIdAEliminar(null)}
        />
      )}
    </div>
  );
}

export default EventList;
