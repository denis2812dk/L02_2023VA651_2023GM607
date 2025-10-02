import { pool } from "../db.js"

export const getUsuarios = async () => {
    const result = await pool.query(
        `SELECT usuarioid, rolid, nombreusuario, nombre, apellido
       FROM usuarios
       ORDER BY usuarioid ASC`
    );
    return result.rows;
};
export const postInsertarUsuario = async (rolId, nombreUsuario, clave, nombre, apellido) => {
    const result = await pool.query(
        `INSERT INTO usuarios (rolid, nombreusuario, clave, nombre, apellido)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING usuarioid, rolid, nombreusuario, nombre, apellido`,
        [rolId, nombreUsuario, clave, nombre, apellido]
    );
    return result.rows[0];
};

export const putActualizarUsuario = async (usuario) => {
    const query = `
      UPDATE usuarios
         SET rolid = $1,
             nombreusuario = $2,
             clave = $3,
             nombre = $4,
             apellido = $5
       WHERE usuarioid = $6
       RETURNING usuarioid, rolid, nombreusuario, nombre, apellido`;
    const params = [
        usuario.rolId,
        usuario.nombreUsuario,
        usuario.clave, // hash
        usuario.nombre,
        usuario.apellido,
        usuario.usuarioId,
    ];
    const result = await pool.query(query, params);
    return result.rows[0];
};


export const deleteEliminarUsuario = async (usuarioid) => {
    try {
        const result = await pool.query(
            `DELETE FROM usuarios
          WHERE usuarioid = $1
          RETURNING usuarioid, rolid, nombreusuario, nombre, apellido`,
            [usuarioid]
        );
        if (result.rows.length === 0) {
            throw new Error("Usuario no encontrado");
        }
        return result.rows[0];
    } catch (error) {
        throw new Error("Error al eliminar el usuario");
    }
}


export const getUsuariosByNombreLike = async (q) => {
  const like = `%${q}%`;
  const result = await pool.query(
    `SELECT usuarioid, rolid, nombreusuario, nombre, apellido
     FROM usuarios
     WHERE nombreusuario ILIKE $1
        OR nombre ILIKE $1
        OR apellido ILIKE $1
     ORDER BY usuarioid ASC`,
    [like]
  );
  return result.rows;
  
}
export const getUsuariosByApellidoLike = async (q) => {
    const like = `%${q}%`;
    const result = await pool.query(
      `SELECT usuarioid, rolid, nombreusuario, nombre, apellido
         FROM usuarios
        WHERE apellido ILIKE $1
        ORDER BY usuarioid ASC`,
      [like]
    );
    return result.rows;
  };
  
  export const getUsuariosByRol = async (rolId) => {
    const result = await pool.query(
      `SELECT usuarioid, rolid, nombreusuario, nombre, apellido
         FROM usuarios
        WHERE rolid = $1
        ORDER BY usuarioid ASC`,
      [rolId]
    );
    return result.rows;
  };

