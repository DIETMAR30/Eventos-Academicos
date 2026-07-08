import React, { useState } from "react";
import PropTypes from "prop-types";
import { inscribirParticipante } from "../api/eventosApi";
import AlertMessage from "./AlertMessage";

// Componente 5: Formulario para inscribir un participante en un evento.
// Recibe el id del evento y una funcion para avisar al padre que actualice la lista.
function ParticipantForm({ idEvento, onInscrito }) {
  const [form, setForm] = useState({ nombre: "", correo: "" });
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("danger");

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setForm({ ...form, [name]: value });
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();

    inscribirParticipante(idEvento, form)
      .then(() => {
        setForm({ nombre: "", correo: "" });
        setTipoMensaje("success");
        setMensaje("Participante inscrito correctamente.");
        onInscrito();
      })
      .catch((error) => {
        setTipoMensaje("danger");
        setMensaje(error.mensaje || "No se pudo inscribir al participante.");
      });
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Inscribir participante</h5>

      <AlertMessage tipo={tipoMensaje} mensaje={mensaje} onCerrar={() => setMensaje("")} />

      <form onSubmit={manejarEnvio} className="row g-2">
        <div className="col-md-5">
          <label htmlFor="nombre-participante" className="visually-hidden">
            Nombre completo
          </label>
          <input
            id="nombre-participante"
            className="form-control"
            name="nombre"
            placeholder="Nombre completo"
            value={form.nombre}
            onChange={manejarCambio}
            required
          />
        </div>
        <div className="col-md-5">
          <label htmlFor="correo-participante" className="visually-hidden">
            Correo electronico
          </label>
          <input
            id="correo-participante"
            type="email"
            className="form-control"
            name="correo"
            placeholder="Correo electronico"
            value={form.correo}
            onChange={manejarCambio}
            required
          />
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-primary w-100">
            Inscribir
          </button>
        </div>
      </form>
    </div>
  );
}

ParticipantForm.propTypes = {
  idEvento: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onInscrito: PropTypes.func.isRequired
};

export default ParticipantForm;
