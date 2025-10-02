
import * as comentariosServices from "../services/comentariosService.js";

export const getComentarios = async (req, res, next) => {
  try {
    const comentarios = await comentariosServices.getComentarios();
    res.json(comentarios);
  } catch (error) {
    return next(error);
  }
};


export const postInsertarComentario = async (req, res, next) => {
  const { publicacionId, comentario, usuarioId } = req.body;
  try {
    const nuevo = await comentariosServices.postInsertarComentario(
      publicacionId,
      comentario,
      usuarioId
    );
    res.status(201).json(nuevo);
  } catch (error) {
    return next(error);
  }
};

export const putActualizarComentario = async (req, res, next) => {
  const { comentarioId } = req.params;
  const { publicacionId, comentario, usuarioId } = req.body;
  try {
    const actualizado = await comentariosServices.putActualizarComentario({
      comentarioId,
      publicacionId,
      comentario,
      usuarioId,
    });
    if (!actualizado) {
      return res.status(404).json({ message: "Comentario no encontrado" });
    }
    res.json(actualizado);
  } catch (error) {
    return next(error);
  }
};

export const deleteEliminarComentario = async (req, res, next) => {
  const { comentarioId } = req.params;
  try {
    const eliminado = await comentariosServices.deleteEliminarComentario(comentarioId);
    if (!eliminado) {
      return res.status(404).json({ message: "Comentario no encontrado" });
    }
    res.json({ message: "Comentario eliminado correctamente.", ...eliminado });
  } catch (error) {
    return next(error);
  }
};

export const getComentariosByPublicacion = async (req, res, next) => {
    const { publicacionId } = req.params;
    try {
      const comentarios = await comentariosServices.getComentariosByPublicacionId(publicacionId);
      res.json(comentarios);
    } catch (error) {
      return next(error);
    }
  };
  
  export const getComentariosByUsuario = async (req, res, next) => {
    const { usuarioId } = req.params;
    try {
      const comentarios = await comentariosServices.getComentariosByUsuarioId(usuarioId);
      res.json(comentarios);
    } catch (error) {
      return next(error);
    }
  };