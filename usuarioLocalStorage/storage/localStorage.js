localStorage.js

export const guardarDatos = async (clave, valor) => {
  window.localStorage.setItem(clave, JSON.stringify(valor));
};

export const obtenerDatos = async (clave) => {
  const dato = window.localStorage.getItem(clave);
  if (dato === null) {
    return null;
  }
  return JSON.parse(dato);
};

export const eliminarDatos = async (clave) => {
  window.localStorage.removeItem(clave);
};