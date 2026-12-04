import { obtenerConversacionPorId } from "../models/conversaciones.model.js"

/**
 * Comprueba que la conversación identificada por el parámetro de ruta existe.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene el identificador de la conversación en `req.params.id`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver un error si la conversación no existe.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {Promise<void>} Continúa con la solicitud dejando la conversación en `req.conversacion` o finaliza la respuesta si no existe.
 * @throws {Error} Si ocurre un error al consultar la conversación.
 */
const checkConversacionId = async (req, res, next) => {
    const { id } = req.params
    const conversacion = await obtenerConversacionPorId(id)

    if(!conversacion) {
        return res.status(404).json({ message: 'Conversacion no encontrada' })
    }

    req.conversacion = conversacion
    next()
}

/**
 * Comprueba que el usuario autenticado participa en la conversación.
 *
 * Solo el comprador y el vendedor del artículo conversan entre ellos, así que
 * cualquier otro usuario autenticado no tiene nada que hacer en ese chat.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene el usuario autenticado en `req.usuario` y la conversación en `req.conversacion`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver un error si el usuario no participa en la conversación.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {void} Continúa con la solicitud o finaliza la respuesta con un error de permisos.
 */
const checkParticipante = (req, res, next) => {
    const { id } = req.usuario
    const { comprador_id, vendedor_id } = req.conversacion

    if (id !== comprador_id && id !== vendedor_id) {
        return res.status(403).json({ message: 'No participas en esta conversación' })
    }

    next()
}

export { checkConversacionId, checkParticipante }
