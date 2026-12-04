import { obtenerNotificaciones, obtenerNotificacionPorId, marcarNotificacionLeida, marcarNotificacionesLeidas } from '../models/notificaciones.model.js';

/**
 * Obtiene las notificaciones del usuario autenticado.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene el usuario autenticado en `req.usuario`.
 * @param {import('express').Response} res - Respuesta HTTP con la lista de notificaciones del usuario.
 * @returns {Promise<void>} Finaliza la respuesta HTTP con las notificaciones encontradas.
 * @throws {Error} Si ocurre un error al consultar las notificaciones.
 */
const obtenerNotificacionesUsuario = async (req, res) => {
    const notificaciones = await obtenerNotificaciones(req.usuario.id);
    res.json({ message: 'Notificaciones del usuario obtenidas correctamente', notificaciones });
}

/**
 * Marca como leída una notificación del usuario autenticado.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene la notificación en `req.notificacion`.
 * @param {import('express').Response} res - Respuesta HTTP con los datos de la notificación actualizada.
 * @returns {Promise<void>} Finaliza la respuesta HTTP después de marcar la notificación.
 * @throws {Error} Si ocurre un error al actualizar o consultar la notificación.
 */
const marcarNotificacionLeidaUsuario = async (req, res) => {
    const { id } = req.params;
    await marcarNotificacionLeida(id);
    const notificacion = await obtenerNotificacionPorId(id);
    res.json({ message: 'Notificación marcada como leída', notificacion });
}

/**
 * Marca como leídas todas las notificaciones pendientes del usuario autenticado.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene el usuario autenticado en `req.usuario`.
 * @param {import('express').Response} res - Respuesta HTTP con el número de notificaciones actualizadas.
 * @returns {Promise<void>} Finaliza la respuesta HTTP después de marcar las notificaciones del usuario.
 * @throws {Error} Si ocurre un error al actualizar las notificaciones.
 */
const marcarNotificacionesLeidasUsuario = async (req, res) => {
    const marcadas = await marcarNotificacionesLeidas(req.usuario.id);
    res.json({ message: 'Notificaciones pendientes marcadas como leídas', marcadas });
}

export { obtenerNotificacionesUsuario, marcarNotificacionLeidaUsuario, marcarNotificacionesLeidasUsuario }
