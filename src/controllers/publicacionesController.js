
import * as publicacionesServices from "../services/publicacionesService.js";

export const getPublicaciones = async (req, res, next) => {
    try {
        const publicaciones = await publicacionesServices.getPublicaciones();
        res.json(publicaciones);
    } catch (error) {
        return next(error);
    }
};

export const postInsertarPublicacion = async (req, res, next) => {
    const { titulo, descripcion, usuarioId } = req.body;
    try {
        const nuevo = await publicacionesServices.postInsertarPublicacion(
            titulo,
            descripcion,
            usuarioId
        );
        res.status(201).json(nuevo);
    } catch (error) {
        return next(error);
    }
};

export const putActualizarPublicacion = async (req, res, next) => {
    const { publicacionId } = req.params;
    const { titulo, descripcion, usuarioId } = req.body;
    try {
        const actualizado = await publicacionesServices.putActualizarPublicacion({
            publicacionId,
            titulo,
            descripcion,
            usuarioId,
        });
        if (!actualizado) {
            return res.status(404).json({ message: "Publicación no encontrada" });
        }
        res.json(actualizado);
    } catch (error) {
        return next(error);
    }
};

export const deleteEliminarPublicacion = async (req, res, next) => {
    const { publicacionId } = req.params;
    try {
        const eliminado = await publicacionesServices.deleteEliminarPublicacion(publicacionId);
        if (!eliminado) {
            return res.status(404).json({ message: "Publicación no encontrada" });
        }
        res.json({ message: "Publicación eliminada correctamente.", ...eliminado });
    } catch (error) {
        return next(error);
    }
};
export const getPublicacionesByUsuario = async (req, res, next) => {
    const { usuarioId } = req.params;
    try {
        const publicaciones = await publicacionesServices.getPublicacionesByUsuarioId(usuarioId);
        res.json(publicaciones);
    } catch (error) {
        return next(error);
    }
};

export const getTopPublicacionesMasComentadas = async (req, res, next) => {
    const { n } = req.params;
    try {
      const data = await publicacionesServices.getTopPublicacionesMasComentadas(Number(n));
      res.json(data);
    } catch (error) {
      return next(error);
    }
  };