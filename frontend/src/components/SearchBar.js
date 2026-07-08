import React, { useState } from "react";
import PropTypes from "prop-types";

// Componente 2: Buscador de eventos por nombre.
// Recibe una funcion "onBuscar" que el componente padre le pasa por props.
function SearchBar({ onBuscar }) {
  const [texto, setTexto] = useState("");

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    onBuscar(texto);
  };

  return (
    <form className="d-flex mb-3" onSubmit={manejarEnvio}>
      <input
        type="text"
        className="form-control me-2"
        placeholder="Buscar evento por nombre..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button className="btn btn-primary" type="submit">
        Buscar
      </button>
    </form>
  );
}

SearchBar.propTypes = {
  onBuscar: PropTypes.func.isRequired
};

export default SearchBar;
