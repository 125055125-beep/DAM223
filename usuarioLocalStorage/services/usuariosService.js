
import { guardarDatos, obtenerDatos } from '../storage/localStorage';

const CLAVE = 'usuarios';

export const validarUsuario = (nombre, edad) => {
  if (nombre.trim() === '') {
    return 'El nombre es obligatorio.';
  }
  if (edad.trim() === '') {
    return 'La edad es obligatoria.';
  }
  if (isNaN(edad)) {
    return 'La edad debe ser un número.';
  }
  if (Number(edad) < 1 || Number(edad) > 100) {
    return 'La edad debe estar entre 1 y 100.';
  }
  return '';
};

export const obtenerUsuarios = async () => {
  const usuarios = await obtenerDatos(CLAVE);
  if (usuarios === null) {
    return [];
  }
  return usuarios;
};

export const agregarUsuario = async (nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error !== '') {
    throw new Error(error);
  }

  const usuarios = await obtenerUsuarios();

  const nuevo = {
    id: Date.now().toString(),
    nombre: nombre.trim(),
    edad: Number(edad),
  };

  usuarios.push(nuevo);
  await guardarDatos(CLAVE, usuarios);
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error !== '') {
    throw new Error(error);
  }

  const usuarios = await obtenerUsuarios();

  const nuevaLista = usuarios.map((usuario) => {
    if (usuario.id === id) {
      return { id: id, nombre: nombre.trim(), edad: Number(edad) };
    }
    return usuario;
  });

  await guardarDatos(CLAVE, nuevaLista);
};

export const eliminarUsuario = async (id) => {
  const usuarios = await obtenerUsuarios();
  const nuevaLista = usuarios.filter((usuario) => usuario.id !== id);
  await guardarDatos(CLAVE, nuevaLista);
};