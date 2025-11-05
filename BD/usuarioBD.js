
import Usuario from "../models/usuario.js";

//const Usuario = require("../models/usuario.js");
export function crearUsuario({ nombre_usu, email, contraseña, rol }) {
  try {
    const usuarioObj = new Usuario({ nombre_usu, email, contraseña, rol });
    usuarioObj.save();
    console.log("Usuario registrado en MongoDB");
  } catch (err) {
    console.log("Error al guardar usuario: " + err);
  }
}

export async function mostrarUsuariosPorRol(rol) {
  try {
    const usuarios = await Usuario.find({ rol });
    return usuarios;
  } catch (error) {
    console.error("Error al mostrar usuarios por rol:", error);
    return [];
  }
}

export async function mostrarUsuarios() {
  try {
    const usuarios = await Usuario.find();
    return usuarios;
  } catch (err) {
    console.log("Error al obtener usuarios: " + err);
  }
}

export async function buscarUsuarioPorId(id) {
  try {
    const usuario = await Usuario.findById(id);
    return usuario;
  } catch (err) {
    console.log("Error al buscar usuario: " + err);
  }
}

export async function editarUsuario({ id, nombre_usu, email, contraseña, rol }) {
  try {
    const respuesta = await Usuario.findByIdAndUpdate(id, {
      nombre_usu,
      email,
      contraseña,
      rol
    });
    return respuesta;
  } catch (err) {
    console.log("Error al editar usuario: " + err);
  }
}

export async function borrarUsuario(id) {
  try {
    const respuesta = await Usuario.findByIdAndDelete(id);
    return respuesta;
  } catch (err) {
    console.log("Error al borrar usuario: " + err);
  }
}
