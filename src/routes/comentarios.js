import { Router } from "express";
import * as comentariosController from "../controllers/comentariosController.js";
import {
  runValidations,
  insertarComentarioValidator,
} from "../middlewares/validator.js";

const router = Router();

router.get("/", comentariosController.getComentarios);
router.get("/buscarPorPublicacion/:publicacionId", comentariosController.getComentariosByPublicacion);
router.get("/buscarPorUsuario/:usuarioId", comentariosController.getComentariosByUsuario);
router.post(
  "/",
  runValidations(insertarComentarioValidator),
  comentariosController.postInsertarComentario
);
router.put("/:comentarioId", comentariosController.putActualizarComentario);
router.delete("/:comentarioId", comentariosController.deleteEliminarComentario);

export default router;