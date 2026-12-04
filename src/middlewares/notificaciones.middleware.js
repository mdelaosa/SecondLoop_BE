import { obtenerNotificacionPorId } from '../models/notificaciones.model.js';

/**
 * Comprueba que la notificación identificada por el parámetro de ruta existe y la deja
 * disponible en la solicitud para los middleware siguientes.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene el identificador de la notificación en `req.params.id`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver un error si la notificación no existe.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {Promise<void>} Continúa con la solicitud o finaliza la respuesta si la notificación no existe.
 * @throws {Error} Si ocurre un error al consultar la notificación.
 */
const checkNotificacionId = async (req, res, next) => {
    const { id } = req.params;
    const notificacion = await obtenerNotificacionPorId(id);

    if (!notificacion) {
        return res.status(404).json({ message: 'Notificación no encontrada' });
    }

    req.notificacion = notificacion;

    next();
};

/**
 * Comprueba que la notificación recuperada por `checkNotificacionId` pertenece al usuario autenticado.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene el usuario autenticado en `req.usuario` y la notificación en `req.notificacion`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver un error si la notificación es de otro usuario.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {void} Continúa con la solicitud o finaliza la respuesta con un error de permisos.
 */
const checkPropietarioNotificacion = (req, res, next) => {
    if (req.notificacion.usuario_id !== req.usuario.id) {
        return res.status(403).json({ message: 'No tienes permisos para realizar esta acción' });
    }

    next();
};

export { checkNotificacionId, checkPropietarioNotificacion };
