// controllers/calificacionController.js
import Calificacion from "../models/calificacion.js";

//const Calificacion = require("../models/calificacion.js");

// Crear nueva calificación
export function crearCalificacion({ parcial1, parcial2, parcial3 }) {
  try {
    const promedio = (parcial1 + parcial2 + parcial3) / 3;
    const calificacionObj = new Calificacion({
      parcial1,
      parcial2,
      parcial3,
      promedio
    });
    calificacionObj.save();
    console.log("Calificación registrada en MongoDB");
  } catch (err) {
    console.log("Error al guardar calificación: " + err);
  }
}

// Mostrar todas las calificaciones
export async function mostrarCalificaciones() {
  try {
    const calificaciones = await Calificacion.find();
    return calificaciones;
  } catch (err) {
    console.log("Error al obtener calificaciones: " + err);
  }
}

// Buscar calificación por ID
export async function buscarCalificacionPorId(id) {
  try {
    const calificacion = await Calificacion.findById(id);
    return calificacion;
  } catch (err) {
    console.log("Error al buscar calificación: " + err);
  }
}

// Editar calificación
export async function editarCalificacion({ id, parcial1, parcial2, parcial3 }) {
  try {
    const promedio = (parcial1 + parcial2 + parcial3) / 3;
    const respuesta = await Calificacion.findByIdAndUpdate(id, {
      parcial1,
      parcial2,
      parcial3,
      promedio
    });
    return respuesta;
  } catch (err) {
    console.log("Error al editar calificación: " + err);
  }
}

// Borrar calificación
export async function borrarCalificacion(id) {
  try {
    const respuesta = await Calificacion.findByIdAndDelete(id);
    return respuesta;
  } catch (err) {
    console.log("Error al borrar calificación: " + err);
  }
}
