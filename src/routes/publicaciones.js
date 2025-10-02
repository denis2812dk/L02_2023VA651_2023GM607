import { Router } from "express";
import * as publicacionesController from "../controllers/publicacionesController.js";
import {
  runValidations,
  insertarPublicacionValidator,
} from "../middlewares/validator.js";

const router = Router();

router.get("/", publicacionesController.getPublicaciones);
router.get("/buscarPorUsuario/:usuarioId", publicacionesController.getPublicacionesByUsuario);
router.post(
  "/",
  runValidations(insertarPublicacionValidator),
  publicacionesController.postInsertarPublicacion
);
router.put("/:publicacionId", publicacionesController.putActualizarPublicacion);
router.delete("/:publicacionId", publicacionesController.deleteEliminarPublicacion);

router.get("/top/:n", publicacionesController.getTopPublicacionesMasComentadas);

export default router;