import db from '../config/db.js';

/**
 * Obtiene todas las valoraciones recibidas por un usuario.
 *
 * @param {number|string} id - Identificador del usuario receptor.
 * @returns {Promise<Object[]>} Lista de valoraciones recibidas por el usuario, de la más reciente
 *   a la más antigua, con `emisor_username` y `emisor_foto` (null si el emisor ya no existe).
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerValoraciones = async (id) => {
    // LEFT JOIN: si el emisor borró su cuenta (emisor_id NULL) la valoración se sigue
    // devolviendo, con emisor_username y emisor_foto a null. El front calcula la media
    // con esta lista completa, así que no debe perderse ninguna. Sin paginar.
    const [result] = await db.execute(
        `SELECT v.*, u.username AS emisor_username, u.foto AS emisor_foto
          FROM valoraciones v
          LEFT JOIN usuarios u ON u.id = v.emisor_id
         WHERE v.receptor_id = ?
         ORDER BY v.creado_en DESC`,
        [id]
    );
    return result;
}

/**
 * Obtiene una valoración mediante su identificador.
 *
 * @param {number|string} id - Identificador de la valoración.
 * @returns {Promise<Object|null>} Valoración encontrada o `null` si no existe.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerValoracionPorId = async (id) => {
    // v.id: con el JOIN, `id` a secas es ambiguo (valoraciones.id y usuarios.id).
    const [result] = await db.execute(
        `SELECT v.*, u.username AS emisor_username, u.foto AS emisor_foto
          FROM valoraciones v
          LEFT JOIN usuarios u ON u.id = v.emisor_id
         WHERE v.id = ?`,
        [id]
    )
    if (result.length === 0) return null;
    return result[0]
}

/**
 * Publica una nueva valoración dirigida a un usuario.
 *
 * @param {Object} datos - Datos de la valoración.
 * @param {number|string} datos.emisor_id - Identificador del usuario que publica la valoración.
 * @param {number|string} datos.receptor_id - Identificador del usuario que recibe la valoración.
 * @param {number} datos.puntuacion - Puntuación otorgada al usuario receptor.
 * @param {string|null} datos.comentario - Comentario opcional asociado a la valoración.
 * @returns {Promise<number>} Identificador generado para la nueva valoración.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const publicarValoracion = async ({emisor_id, receptor_id, puntuacion, comentario}) => {
    const [result] = await db.execute('INSERT INTO valoraciones (emisor_id, receptor_id, puntuacion, comentario) VALUES (?, ?, ?, ?)', [emisor_id, receptor_id, puntuacion, comentario]);
    return result.insertId;
}

/**
 * Elimina una valoración de la base de datos.
 *
 * @param {number|string} id - Identificador de la valoración que se eliminará.
 * @returns {Promise<Object>} Resultado devuelto por la operación de eliminación.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const borrarValoracion = async  (id) => {
    const [result] = await db.execute('DELETE FROM valoraciones WHERE id = ?', [id])
    return result
}


export { obtenerValoraciones, publicarValoracion, borrarValoracion, obtenerValoracionPorId }