import * as usuariosServices from "../services/usuariosService.js";

export const getUsuarios = async (req, res, next) => {
  try {
    const usuarios = await usuariosServices.getUsuarios();
    res.json(usuarios);
  } catch (error) {
    return next(error);
  }
};

export const postInsertarUsuario = async (req, res, next) => {
  const { rolId, nombreUsuario, clave, nombre, apellido } = req.body;
  try {
    const nuevo = await usuariosServices.postInsertarUsuario(
      rolId,
      nombreUsuario,
      clave,
      nombre,
      apellido
    );
    res.status(201).json(nuevo);
  } catch (error) {
    return next(error);
  }
};

export const putActualizarUsuario = async (req, res, next) => {
  const { usuarioId } = req.params;
  const { rolId, nombreUsuario, clave, nombre, apellido } = req.body;
  try {
    const actualizado = await usuariosServices.putActualizarUsuario({
      usuarioId,
      rolId,
      nombreUsuario,
      clave,
      nombre,
      apellido,
    });
    if (!actualizado) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    res.json(actualizado);
  } catch (error) {
    return next(error);
  }
};

export const deleteEliminarUsuario = async (req, res, next) => {
  const { usuarioId } = req.params;
  try {
    const eliminado = await usuariosServices.deleteEliminarUsuario(usuarioId);
    if (!eliminado) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    res.json({ message: "Usuario eliminado correctamente.", ...eliminado });
  } catch (error) {
    return next(error);
  }
};


export const getUsuariosByNombre = async (req, res, next) => {
  const { nombre } = req.params;
  try {
    const usuarios = await usuariosServices.getUsuariosByNombreLike(nombre);
    res.json(usuarios);
  } catch (error) {
    return next(error);
  }
};
export const getUsuariosByApellido = async (req, res, next) => {
  const { apellido } = req.params;
  try {
    const usuarios = await usuariosServices.getUsuariosByApellidoLike(apellido);
    res.json(usuarios);
  } catch (error) {
    return next(error);
  }
};

export const getUsuariosByRol = async (req, res, next) => {
  const { rolId } = req.params;
  try {
    const usuarios = await usuariosServices.getUsuariosByRol(Number(rolId));
    res.json(usuarios);
  } catch (error) {
    return next(error);
  }
};

