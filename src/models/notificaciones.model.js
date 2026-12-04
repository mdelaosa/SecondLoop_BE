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


/**
 * Crea una notificación para un usuario.
 *
 * Es lo que alimenta el contador de la campanita: el aviso de un mensaje nuevo no se deduce
 * del mensaje, se guarda acá para que el destinatario lo vea aunque no esté mirando el hilo.
 *
 * @param {Object} datos - Datos de la notificación.
 * @param {string} datos.titulo - Título corto que se muestra en la campanita.
 * @param {string} datos.mensaje - Texto de la notificación.
 * @param {number|string} datos.usuario_id - Identificador del destinatario.
 * @param {string|null} [datos.tipo] - De qué avisa, para que el cliente sepa a dónde llevar al usuario.
 * @param {number|null} [datos.referencia_id] - Identificador de aquello de lo que avisa (la conversación, por ejemplo).
 * @returns {Promise<number>} Identificador de la notificación creada.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const insertarNotificacion = async ({ titulo, mensaje, usuario_id, tipo = null, referencia_id = null }) => {
    const [result] = await db.execute(
        'INSERT INTO notificaciones (titulo, mensaje, usuario_id, tipo, referencia_id) VALUES (?, ?, ?, ?, ?)',
        [titulo, mensaje, usuario_id, tipo, referencia_id]
    );
    return result.insertId;
}

/**
 * Marca como leídas las notificaciones de una conversación.
 *
 * Abrir un hilo marca los mensajes como leídos, pero la campanita llevaba otra cuenta: sin
 * esto, el contador seguía sumando avisos de una conversación que el usuario ya estaba mirando.
 *
 * @param {number|string} usuario_id - Destinatario de las notificaciones.
 * @param {number|string} conversacion_id - Conversación recién abierta.
 * @returns {Promise<number>} Cantidad de notificaciones marcadas.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const marcarNotificacionesDeConversacionLeidas = async (usuario_id, conversacion_id) => {
    const [result] = await db.execute(
        `UPDATE notificaciones SET leido_en = NOW()
        WHERE usuario_id = ? AND tipo = 'MENSAJE' AND referencia_id = ? AND leido_en IS NULL`,
        [usuario_id, conversacion_id]
    );
    return result.affectedRows;
}

export { obtenerNotificaciones, obtenerNotificacionPorId, marcarNotificacionLeida, marcarNotificacionesLeidas, insertarNotificacion, marcarNotificacionesDeConversacionLeidas }
