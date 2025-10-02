
import { pool } from "../db.js";

export const getComentarios = async () => {
  const result = await pool.query("SELECT * FROM comentarios ORDER BY comentarioid ASC");
  return result.rows;
};

export const postInsertarComentario = async (publicacionId, comentario, usuarioId) => {
  const result = await pool.query(
    `INSERT INTO comentarios (publicacionid, comentario, usuarioid)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [publicacionId, comentario, usuarioId]
  );
  return result.rows[0];
};

export const putActualizarComentario = async (comentarioObj) => {
  const query = `
    UPDATE comentarios
       SET publicacionid = $1,
           comentario = $2,
           usuarioid = $3
     WHERE comentarioid = $4
     RETURNING *`;
  const result = await pool.query(query, [
    comentarioObj.publicacionId,
    comentarioObj.comentario,
    comentarioObj.usuarioId,
    comentarioObj.comentarioId,
  ]);
  return result.rows[0];
};

export const deleteEliminarComentario = async (comentarioId) => {
  try {
    const result = await pool.query(
      "DELETE FROM comentarios WHERE comentarioid = $1 RETURNING *",
      [comentarioId]
    );
    if (result.rows.length === 0) {
      throw new Error("Comentario no encontrado");
    }
    return result.rows[0];
  } catch (error) {
    throw new Error("Error al eliminar el comentario");
  }
};
export const getComentariosByPublicacionId = async (publicacionId) => {
    const result = await pool.query(
      "SELECT * FROM comentarios WHERE publicacionid = $1 ORDER BY comentarioid ASC",
      [publicacionId]
    );
    return result.rows;
  };
  
  export const getComentariosByUsuarioId = async (usuarioId) => {
    const result = await pool.query(
      "SELECT * FROM comentarios WHERE usuarioid = $1 ORDER BY comentarioid ASC",
      [usuarioId]
    );
    return result.rows;
  };