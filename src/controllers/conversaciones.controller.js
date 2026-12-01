import { obtenerConversaciones, obtenerConversacionPorId, obtenerConversacionPorArticuloYComprador, obtenerVendedorArticulo, insertarConversacion } from '../models/conversaciones.model.js';
import { obtenerMensajes, marcarMensajesLeidos, obtenerMensajePorId, insertarMensaje } from '../models/mensajes.model.js';
import { insertarNotificacion, marcarNotificacionesDeConversacionLeidas } from '../models/notificaciones.model.js';
import { obtenerIo } from '../socket/index.js';
import { EVENTOS } from '../socket/eventos.js';

/**
 * Obtiene las conversaciones en las que participa el usuario autenticado.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene el usuario autenticado en `req.usuario`.
 * @param {import('express').Response} res - Respuesta HTTP con la lista de conversaciones del usuario.
 * @returns {Promise<void>} Finaliza la respuesta HTTP con las conversaciones encontradas.
 * @throws {Error} Si ocurre un error al consultar las conversaciones.
 */
const obtenerConversacionesUsuario = async (req, res) => {
    const conversaciones = await obtenerConversaciones(req.usuario.id);
    res.json({ message: 'Conversaciones obtenidas correctamente', conversaciones });
}

/**
 * Inicia la conversación de un comprador sobre un artículo o devuelve la que ya existe.
 *
 * @param {import('express').Request} req - Solicitud HTTP con el comprador autenticado en `req.usuario` y el artículo en `req.body.articulo_id`.
 * @param {import('express').Response} res - Respuesta HTTP con la conversación creada o recuperada.
 * @returns {Promise<void>} Finaliza la respuesta HTTP después de crear o recuperar la conversación.
 * @throws {Error} Si ocurre un error al consultar o insertar la conversación.
 */
const iniciarConversacion = async (req, res) => {
    const { articulo_id } = req.body;

    if (!articulo_id) {
        return res.status(400).json({ message: 'El identificador del artículo es obligatorio' });
    }

    const vendedor_id = await obtenerVendedorArticulo(articulo_id);

    if (!vendedor_id) {
        return res.status(404).json({ message: 'Artículo no encontrado' });
    }

    if (vendedor_id === req.usuario.id) {
        return res.status(400).json({ message: 'No puedes abrir una conversación sobre tu propio artículo' });
    }

    const conversacionExistente = await obtenerConversacionPorArticuloYComprador(articulo_id, req.usuario.id);

    if (conversacionExistente) {
        return res.json({ message: 'Conversación ya existente', conversacion: conversacionExistente });
    }

    const id = await insertarConversacion({ articulo_id, comprador_id: req.usuario.id, vendedor_id });
    const conversacion = await obtenerConversacionPorId(id);

    res.status(201).json({ message: 'Conversación iniciada correctamente', conversacion });
}

/**
 * Obtiene el historial de una conversación y marca como leídos los mensajes recibidos.
 *
 * @param {import('express').Request} req - Solicitud HTTP con el usuario autenticado y la conversación en `req.conversacion`.
 * @param {import('express').Response} res - Respuesta HTTP con el historial de mensajes.
 * @returns {Promise<void>} Finaliza la respuesta HTTP con los mensajes actualizados.
 * @throws {Error} Si ocurre un error al actualizar o consultar los mensajes.
 */
const obtenerMensajesConversacion = async (req, res) => {
    const { id } = req.conversacion;
    await marcarMensajesLeidos(id, req.usuario.id);

    // Leer el hilo no puede depender de la campanita: si el aviso falla, los mensajes se
    // devuelven igual.
    try {
        const notificacionesMarcadas = await marcarNotificacionesDeConversacionLeidas(req.usuario.id, id);

        // El cliente ya tiene la campanita cargada: si no le avisamos, el contador sigue
        // mostrando avisos que el servidor acaba de marcar como leídos.
        if (notificacionesMarcadas > 0) {
            obtenerIo().to(`usuario:${req.usuario.id}`).emit(EVENTOS.NOTIFICACIONES_LEIDAS);
        }
    } catch (error) {
        console.error(error.message);
    }

    const mensajes = await obtenerMensajes(id);
    res.json({ message: 'Mensajes obtenidos correctamente', mensajes });
}

/**
 * Envía un mensaje dentro de una conversación.
 *
 * @param {import('express').Request} req - Solicitud HTTP con el emisor autenticado en `req.usuario`, la conversación en `req.conversacion` y el texto en `req.body.mensaje`.
 * @param {import('express').Response} res - Respuesta HTTP con el mensaje creado.
 * @returns {Promise<void>} Finaliza la respuesta HTTP después de insertar el mensaje.
 * @throws {Error} Si ocurre un error al insertar o consultar el mensaje.
 */
const enviarMensaje = async (req, res) => {
    const { mensaje } = req.body;

    if (!mensaje) {
        return res.status(400).json({ message: 'El mensaje no puede estar vacío' });
    }

    const id = await insertarMensaje({ mensaje, conversacion_id: req.conversacion.id, emisor_id: req.usuario.id });
    const mensajeCreado = await obtenerMensajePorId(id);

    const { comprador_id, vendedor_id } = req.conversacion;
    const otroParticipanteId = req.usuario.id === comprador_id ? vendedor_id : comprador_id;

    // El mensaje ya está guardado: si el aviso o el socket fallan, la respuesta debe seguir siendo la misma.
    try {
        await insertarNotificacion({
            titulo: 'Nuevo mensaje',
            mensaje: `${req.usuario.username} te escribió`,
            usuario_id: otroParticipanteId,
            tipo: 'MENSAJE',
            referencia_id: req.conversacion.id
        });

        const io = obtenerIo();
        io.to(`conversacion:${req.conversacion.id}`).emit(EVENTOS.MENSAJE, mensajeCreado);
        io.to(`usuario:${otroParticipanteId}`).emit(EVENTOS.MENSAJE, mensajeCreado);
    } catch (error) {
        console.error(error.message);
    }

    res.status(201).json({ message: 'Mensaje enviado correctamente', mensaje: mensajeCreado });
}

export { obtenerConversacionesUsuario, iniciarConversacion, obtenerMensajesConversacion, enviarMensaje }
