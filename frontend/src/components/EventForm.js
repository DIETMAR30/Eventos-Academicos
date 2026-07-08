import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { crearEvento } from "../api/eventosApi";
import AlertMessage from "./AlertMessage";

// Componente 4: Formulario para registrar un nuevo evento.
function EventForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: "",
    tipo: "Conferencia",
    fecha: "",
    lugar: "",
    cupo: 20,
    descripcion: ""
  });
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setForm({ ...form, [name]: value });
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    setEnviando(true);
    setMensaje("");

    crearEvento(form)
      .then(() => {
        navigate("/");
      })
      .catch((error) => {
        setMensaje(error.mensaje || "Ocurrio un error al crear el evento.");
      })
      .finally(() => setEnviando(false));
  };

  return (
    <div className="container">
      <h2 className="mb-3">Registrar nuevo evento</h2>

      <AlertMessage tipo="danger" mensaje={mensaje} onCerrar={() => setMensaje("")} />

      <form onSubmit={manejarEnvio} className="col-md-6">
        <div className="mb-3">
          <label className="form-label" htmlFor="nombre-evento">Nombre del evento</label>
          <input
            id="nombre-evento"
            className="form-control"
            name="nombre"
            value={form.nombre}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="tipo-evento">Tipo</label>
          <select id="tipo-evento" className="form-select" name="tipo" value={form.tipo} onChange={manejarCambio}>
            <option value="Conferencia">Conferencia</option>
            <option value="Taller">Taller</option>
            <option value="Seminario">Seminario</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="fecha-evento">Fecha</label>
          <input
            id="fecha-evento"
            type="date"
            className="form-control"
            name="fecha"
            value={form.fecha}
            onChange={manejarCambio}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="lugar-evento">Lugar</label>
          <input
            id="lugar-evento"
            className="form-control"
            name="lugar"
            value={form.lugar}
            onChange={manejarCambio}
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="cupo-evento">Cupo</label>
          <input
            id="cupo-evento"
            type="number"
            className="form-control"
            name="cupo"
            value={form.cupo}
            onChange={manejarCambio}
            min="1"
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="descripcion-evento">Descripcion</label>
          <textarea
            id="descripcion-evento"
            className="form-control"
            name="descripcion"
            value={form.descripcion}
            onChange={manejarCambio}
          />
        </div>

        <button type="submit" className="btn btn-success" disabled={enviando}>
          {enviando ? "Guardando..." : "Guardar evento"}
        </button>
      </form>
    </div>
  );
}

export default EventForm;
