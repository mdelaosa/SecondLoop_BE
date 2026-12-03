import db from '../config/db.js';

/**
 * Obtiene el historial de mensajes de una conversación.
 *
 * @param {number|string} conversacion_id - Identificador de la conversación.
 * @returns {Promise<Object[]>} Mensajes de la conversación en orden de envío.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerMensajes = async (conversacion_id) => {
    // El username del emisor viaja con cada mensaje: el hilo lo necesita para nombrar a la otra
    // persona, y así no hace falta una segunda consulta desde el cliente.
    const [result] = await db.execute(
        `SELECT m.*, u.username AS emisor_username
        FROM mensajes m
        JOIN usuarios u ON u.id = m.emisor_id
        WHERE m.conversacion_id = ?
        ORDER BY m.enviado_en ASC, m.id ASC`,
        [conversacion_id]
    );
    return result;
}

/**
 * Marca como leídos los mensajes que un usuario recibió en una conversación.
 *
 * La conversación tiene dos participantes, así que lo recibido es todo lo que no
 * envió el propio usuario; lo que envió se queda como estaba.
 *
 * @param {number|string} conversacion_id - Identificador de la conversación.
 * @param {number|string} emisor_id - Identificador del usuario que lee la conversación.
 * @returns {Promise<Object>} Resultado devuelto por la operación de actualización.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const marcarMensajesLeidos = async (conversacion_id, emisor_id) => {
    const [result] = await db.execute('UPDATE mensajes SET leido_en = NOW() WHERE conversacion_id = ? AND emisor_id <> ? AND leido_en IS NULL', [conversacion_id, emisor_id]);
    return result;
}

/**
 * Obtiene un mensaje mediante su identificador.
 *
 * @param {number|string} id - Identificador del mensaje.
 * @returns {Promise<Object|null>} Mensaje encontrado o `null` si no existe.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerMensajePorId = async (id) => {
    const [result] = await db.execute(
        `SELECT m.*, u.username AS emisor_username
        FROM mensajes m
        JOIN usuarios u ON u.id = m.emisor_id
        WHERE m.id = ?`,
        [id]
    );
    if (result.length === 0) return null;
    return result[0];
}

/**
 * Inserta un mensaje dentro de una conversación.
 *
 * @param {Object} datos - Datos del mensaje.
 * @param {string} datos.mensaje - Texto del mensaje.
 * @param {number|string} datos.conversacion_id - Identificador de la conversación.
 * @param {number|string} datos.emisor_id - Identificador del usuario que envía el mensaje.
 * @returns {Promise<number>} Identificador generado para el nuevo mensaje.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const insertarMensaje = async ({mensaje, conversacion_id, emisor_id}) => {
    const [result] = await db.execute('INSERT INTO mensajes (mensaje, conversacion_id, emisor_id) VALUES (?, ?, ?)', [mensaje, conversacion_id, emisor_id]);
    return result.insertId;
}

export { obtenerMensajes, marcarMensajesLeidos, obtenerMensajePorId, insertarMensaje }
