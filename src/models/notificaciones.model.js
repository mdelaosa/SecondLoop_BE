import db from '../config/db.js';

/**
 * Obtiene las notificaciones recibidas por un usuario, de la más reciente a la más antigua.
 *
 * @param {number|string} usuario_id - Identificador del usuario destinatario.
 * @returns {Promise<Object[]>} Lista de notificaciones del usuario.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerNotificaciones = async (usuario_id) => {
    const [result] = await db.execute('SELECT * FROM notificaciones WHERE usuario_id = ? ORDER BY creado_en DESC', [usuario_id]);
    return result;
}

/**
 * Obtiene una notificación mediante su identificador.
 *
 * @param {number|string} id - Identificador de la notificación.
 * @returns {Promise<Object|null>} Notificación encontrada o `null` si no existe.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerNotificacionPorId = async (id) => {
    const [result] = await db.execute('SELECT * FROM notificaciones WHERE id = ?', [id]);
    if (result.length === 0) return null;
    return result[0];
}

/**
 * Marca como leída una notificación concreta, conservando la fecha de la primera lectura
 * para que volver a abrirla no altere cuándo se leyó.
 *
 * @param {number|string} id - Identificador de la notificación que se marcará como leída.
 * @returns {Promise<Object>} Resultado devuelto por la operación de actualización.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const marcarNotificacionLeida = async (id) => {
    const [result] = await db.execute('UPDATE notificaciones SET leido_en = NOW() WHERE id = ? AND leido_en IS NULL', [id]);
    return result;
}

/**
 * Marca como leídas todas las notificaciones pendientes de un usuario.
 *
 * @param {number|string} usuario_id - Identificador del usuario destinatario.
 * @returns {Promise<number>} Cantidad de notificaciones que quedaron marcadas como leídas.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const marcarNotificacionesLeidas = async (usuario_id) => {
    const [result] = await db.execute('UPDATE notificaciones SET leido_en = NOW() WHERE usuario_id = ? AND leido_en IS NULL', [usuario_id]);
    return result.affectedRows;
}


export { obtenerNotificaciones, obtenerNotificacionPorId, marcarNotificacionLeida, marcarNotificacionesLeidas }
