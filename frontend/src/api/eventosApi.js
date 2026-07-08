import axios from "axios";

// La URL del backend se toma de una variable de entorno para poder
// desplegar frontend y backend por separado sin tocar el codigo.
// Ver .env.example para configurarla en desarrollo.
const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001/api/eventos";

// Instancia de axios apuntando al backend
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000
});

// Interceptor centralizado: normaliza los errores de red/servidor para que
// los componentes reciban siempre un mensaje legible en error.mensaje.
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    if (error.response) {
      error.mensaje = error.response.data?.mensaje || "Ocurrio un error en el servidor.";
    } else if (error.request) {
      error.mensaje = "No se pudo conectar con el servidor backend.";
    } else {
      error.mensaje = "Ocurrio un error inesperado.";
    }
    return Promise.reject(error);
  }
);

// Funciones simples que envuelven cada peticion a la API.
// Se mantienen separadas de los componentes para no repetir codigo.

export const listarEventos = (busqueda = "") => {
  return api.get("/", { params: busqueda ? { busqueda } : {} });
};

export const obtenerEvento = (id) => {
  return api.get(`/${id}`);
};

export const crearEvento = (evento) => {
  return api.post("/", evento);
};

export const actualizarEvento = (id, evento) => {
  return api.put(`/${id}`, evento);
};

export const eliminarEvento = (id) => {
  return api.delete(`/${id}`);
};

export const inscribirParticipante = (idEvento, participante) => {
  return api.post(`/${idEvento}/participantes`, participante);
};

export const listarParticipantes = (idEvento) => {
  return api.get(`/${idEvento}/participantes`);
};
