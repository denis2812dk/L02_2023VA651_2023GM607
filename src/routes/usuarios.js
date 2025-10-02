// src/routes/usuariosRoutes.js
import { Router } from "express";
import * as usuariosController from "../controllers/usuariosController.js";
import {
  runValidations,
  insertarUsuarioValidator,
} from "../middlewares/validator.js";

const router = Router();
router.get("/", usuariosController.getUsuarios);
router.get("/buscarPorApellido/:apellido", usuariosController.getUsuariosByApellido);
router.get("/buscarPorRol/:rolId", usuariosController.getUsuariosByRol);
router.get("/buscarPorNombre/:nombre", usuariosController.getUsuariosByNombre);
router.post(
  "/",
  runValidations(insertarUsuarioValidator),
  usuariosController.postInsertarUsuario
);
router.put("/:usuarioId", usuariosController.putActualizarUsuario);
router.delete("/:usuarioId", usuariosController.deleteEliminarUsuario);

export default router;