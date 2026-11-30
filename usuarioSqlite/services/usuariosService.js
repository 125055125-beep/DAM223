import * as repo from '../repositories/usuariosRepository';

const validar = (nombre, edad) => {
  const nombreLimpio = (nombre ?? '').trim();
  if (nombreLimpio.length < 3) {
    throw new Error('El nombre debe tener al menos 3 caracteres');
  }

  const edadTexto = String(edad ?? '').trim();
  const edadNum = Number(edadTexto);
  if (edadTexto === '' || !Number.isInteger(edadNum) || edadNum < 1 || edadNum > 120) {
    throw new Error('La edad debe ser un número entero entre 1 y 120');
  }

  return { nombre: nombreLimpio, edad: edadNum };
};

export const listarUsuarios = () => repo.obtenerUsuarios();

export const obtenerUsuario = (id) => repo.obtenerUsuarioPorId(Number(id));

export const crearUsuario = async (nombre, edad) => {
  const datos = validar(nombre, edad);
  return await repo.insertarUsuario(datos.nombre, datos.edad);
};

export const editarUsuario = async (id, nombre, edad) => {
  const datos = validar(nombre, edad);
  return await repo.actualizarUsuario(Number(id), datos.nombre, datos.edad);
};

export const borrarUsuario = (id) => repo.eliminarUsuario(Number(id));