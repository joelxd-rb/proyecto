import { Router } from "express";
import { crearMateria, mostrarMaterias, buscarMateriaPorId, editarMateria, borrarMateria } from "../BD/materiaBD.js";
import { crearCalificacion, mostrarCalificaciones, buscarCalificacionPorId, editarCalificacion, borrarCalificacion } from "../BD/calificacionBD.js";
import { crearUsuario, mostrarUsuarios, buscarUsuarioPorId, editarUsuario, borrarUsuario, mostrarUsuariosPorRol } from "../BD/usuarioBD.js";

const router = Router();

router.get("/", (req, res) => {
  res.render("index");
});

router.get("/portales/portal_administrador", async (req, res) => {
  try {
    const profesores = await mostrarUsuariosPorRol("Profesor");
    const alumnos = await mostrarUsuariosPorRol("Alumno");
    const materias = await mostrarMaterias();
    const calificaciones = await mostrarCalificaciones();

    res.render("portales/portal_administrador", {
      titulo: "Portal del Administrador",
      profesores,
      alumnos,
      materias,
      calificaciones,
    });
  } catch (err) {
    console.error("Error al cargar portal administrador:", err);
    res.status(500).send("Error al cargar portal administrador");
  }
});

router.get("/inicio_de_sesion", (req, res) => {
  res.render("inicio_de_sesion", { titulo: "Inicio de Sesión" });
});

router.get("/portales/portal_estudiante", async (req, res) => {
  try {
    const calificacionesRaw = await mostrarCalificaciones();
    const calificaciones = (calificacionesRaw || []).map(c => {
      const p1 = Number(c.parcial1 || 0);
      const p2 = Number(c.parcial2 || 0);
      const p3 = Number(c.parcial3 || 0);
      const promedio = c.promedio ?? ((p1 + p2 + p3) / 3);
      return { ...(c.toObject ? c.toObject() : c), parcial1: p1, parcial2: p2, parcial3: p3, promedio };
    });
    res.render("portales/portal_estudiante", { titulo: "Portal del Estudiante", calificaciones });
  } catch (err) {
    console.error("Error al obtener calificaciones:", err);
    res.status(500).send("Error al cargar portal del estudiante");
  }
});

router.get("/portales/portal_profesor", async (req, res) => {
  try {
    const materias = (await mostrarMaterias()) || [];
    const calificacionesRaw = (await mostrarCalificaciones()) || [];
    const calificaciones = calificacionesRaw.map(c => {
      const obj = c.toObject ? c.toObject() : c;
      obj.parcial1 = Number(obj.parcial1 || 0);
      obj.parcial2 = Number(obj.parcial2 || 0);
      obj.parcial3 = Number(obj.parcial3 || 0);
      obj.promedio = obj.promedio ?? ((obj.parcial1 + obj.parcial2 + obj.parcial3) / 3);
      return obj;
    });
    res.render("portales/portal_profesor", { titulo: "Portal del Profesor", materias, calificaciones });
  } catch (err) {
    console.error("Error al cargar portal del profesor:", err);
    res.status(500).send("Error al cargar portal del profesor");
  }
});

router.get("/portales/portal_administrador", async (req, res) => {
  try {
    const profesores = await mostrarUsuariosPorRol("Profesor");
    const alumnos = await mostrarUsuariosPorRol("Alumno");
    const materias = await mostrarMaterias();
    const calificaciones = await mostrarCalificaciones();
    res.render("portales/portal_administrador", {
      titulo: "Portal del Administrador",
      profesores,
      alumnos,
      materias,
      calificaciones
    });
  } catch (err) {
    console.error("Error al cargar portal del administrador:", err);
    res.status(500).send("Error al cargar portal del administrador");
  }
});

router.post("/admin/add-usuario", (req, res) => {
  const { nombre_usu, email, contraseña, rol } = req.body;
  crearUsuario({ nombre_usu, email, contraseña, rol });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/update-usuario", (req, res) => {
  const { id, nombre_usu, email, contraseña, rol } = req.body;
  editarUsuario({ id, nombre_usu, email, contraseña, rol });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/delete-usuario", (req, res) => {
  const { id } = req.body;
  borrarUsuario(id);
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/add-materia", (req, res) => {
  const { nombre_mat } = req.body;
  crearMateria({ nombre_mat });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/update-materia", (req, res) => {
  const { id, nombre_mat } = req.body;
  editarMateria({ id, nombre_mat });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/delete-materia", (req, res) => {
  const { id } = req.body;
  borrarMateria(id);
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/add-calificacion", (req, res) => {
  const { parcial1, parcial2, parcial3 } = req.body;
  crearCalificacion({
    parcial1: Number(parcial1),
    parcial2: Number(parcial2),
    parcial3: Number(parcial3)
  });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/update-calificacion", (req, res) => {
  const { id, parcial1, parcial2, parcial3 } = req.body;
  editarCalificacion({
    id,
    parcial1: Number(parcial1),
    parcial2: Number(parcial2),
    parcial3: Number(parcial3)
  });
  res.redirect("/portales/portal_administrador");
});
router.post("/admin/delete-calificacion", (req, res) => {
  const { id } = req.body;
  borrarCalificacion(id);
  res.redirect("/portales/portal_administrador");
});

export default router;
