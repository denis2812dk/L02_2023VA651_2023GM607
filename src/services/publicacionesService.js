import { pool } from "../db.js";

export const getPublicaciones = async () => {
    const result = await pool.query("SELECT * FROM publicaciones ORDER BY publicacionid ASC");
    return result.rows;
};


export const postInsertarPublicacion = async (titulo, descripcion, usuarioId) => {
    const result = await pool.query(
        `INSERT INTO publicaciones (titulo, descripcion, usuarioid)
     VALUES ($1, $2, $3)
     RETURNING *`,
        [titulo, descripcion, usuarioId]
    );
    return result.rows[0];
};

export const putActualizarPublicacion = async (publicacion) => {
    const query = `
    UPDATE publicaciones
       SET titulo = $1,
           descripcion = $2,
           usuarioid = $3
     WHERE publicacionid = $4
     RETURNING *`;
    const result = await pool.query(query, [
        publicacion.titulo,
        publicacion.descripcion,
        publicacion.usuarioId,
        publicacion.publicacionId,
    ]);
    return result.rows[0];
};

export const deleteEliminarPublicacion = async (publicacionId) => {
    try {
        const result = await pool.query(
            "DELETE FROM publicaciones WHERE publicacionid = $1 RETURNING *",
            [publicacionId]
        );
        if (result.rows.length === 0) {
            throw new Error("Publicación no encontrada");
        }
        return result.rows[0];
    } catch (error) {
        throw new Error("Error al eliminar la publicación");
    }
};


export const getPublicacionesByUsuarioId = async (usuarioId) => {
    const result = await pool.query(
        "SELECT * FROM publicaciones WHERE usuarioid = $1 ORDER BY publicacionid ASC",
        [usuarioId]
    );
    return result.rows;
};

export const getTopPublicacionesMasComentadas = async (n) => {
    const result = await pool.query(
      `
      SELECT 
        p.publicacionid, 
        p.titulo, 
        p.usuarioid, 
        COUNT(c.comentarioid) AS total_comentarios
      FROM publicaciones p
      JOIN comentarios c ON c.publicacionid = p.publicacionid
      GROUP BY p.publicacionid, p.titulo, p.usuarioid
      ORDER BY total_comentarios DESC, p.publicacionid ASC
      LIMIT $1
      `,
      [n]
    );
    return result.rows;
  };