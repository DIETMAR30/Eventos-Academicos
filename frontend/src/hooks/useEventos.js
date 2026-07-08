import { useCallback, useEffect, useState } from "react";
import { listarEventos, eliminarEvento as eliminarEventoApi } from "../api/eventosApi";

// Hook personalizado que centraliza el estado (eventos, carga, error) y la
// logica de peticion a la API. Se reutiliza en cualquier componente que
// necesite la lista de eventos, evitando duplicar useState/useEffect.
export default function useEventos() {
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarEventos = useCallback((busqueda = "") => {
    setCargando(true);
    setError("");

    return listarEventos(busqueda)
      .then((respuesta) => {
        setEventos(respuesta.data);
      })
      .catch((err) => {
        setError(err.mensaje || "No se pudo conectar con el servidor backend.");
      })
      .finally(() => setCargando(false));
  }, []);

  const eliminarEvento = useCallback(
    (id) => {
      return eliminarEventoApi(id)
        .then(() => cargarEventos())
        .catch((err) => {
          setError(err.mensaje || "No se pudo eliminar el evento.");
        });
    },
    [cargarEventos]
  );

  useEffect(() => {
    cargarEventos();
  }, [cargarEventos]);

  return { eventos, cargando, error, cargarEventos, eliminarEvento };
}
