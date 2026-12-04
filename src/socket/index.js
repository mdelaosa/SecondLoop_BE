import jwt from 'jsonwebtoken';
import { Server } from 'socket.io';

import { obtenerUsuarioPorId } from '../models/usuarios.model.js';
import { obtenerConversacionPorId } from '../models/conversaciones.model.js';
import { EVENTOS } from './eventos.js';

// El cliente Angular corre en su propio servidor de desarrollo, así que el handshake llega desde otro origen
const ORIGEN_CLIENTE = 'http://localhost:4200';

let servidorSocket = null;

/**
 * Comprueba el token que llega en el handshake y agrega el usuario autenticado al socket.
 *
 * Un socket no devuelve códigos de estado, así que los cuatro motivos por los que el
 * middleware HTTP rechazaría la petición se contestan con el mismo error: al cliente
 * solo le sirve saber que su sesión no vale.
 *
 * @param {import('socket.io').Socket} socket - Socket que intenta conectarse, con el token en `socket.handshake.auth.token`.
 * @param {Function} next - Función que acepta la conexión o la rechaza con un error.
 * @returns {Promise<void>} Acepta la conexión dejando el usuario en `socket.usuario` o la rechaza.
 * @throws {Error} Si ocurre un error inesperado al consultar el usuario.
 */
const autenticarSocket = async (socket, next) => {
    const { token } = socket.handshake.auth;

    if (!token) {
        return next(new Error('Token de autenticación inválido'));
    }

    let data;
    try {
        data = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return next(new Error('Token de autenticación inválido'));
    }

    const usuario = await obtenerUsuarioPorId(data.id).catch(() => null);
    if (!usuario || usuario.esta_activo === 0) {
        return next(new Error('Token de autenticación inválido'));
    }

    socket.usuario = usuario;
    next();
};

/**
 * Nombre de la sala privada de un usuario.
 *
 * @param {number|string} id - Identificador del usuario.
 * @returns {string} Nombre de la sala a la que se emiten los eventos de ese usuario.
 */
const salaUsuario = (id) => `usuario:${id}`;

/**
 * Nombre de la sala de una conversación.
 *
 * @param {number|string} id - Identificador de la conversación.
 * @returns {string} Nombre de la sala a la que se emiten los mensajes de esa conversación.
 */
const salaConversacion = (id) => `conversacion:${id}`;

/**
 * Une un socket a la sala de una conversación, solo si el usuario participa en ella.
 *
 * Solo el comprador y el vendedor del artículo conversan entre ellos, así que la sala
 * no puede quedar abierta a cualquier usuario autenticado.
 *
 * @param {import('socket.io').Socket} socket - Socket autenticado que pide entrar en la conversación.
 * @param {number|string} conversacion_id - Identificador de la conversación que quiere seguir.
 * @returns {Promise<void>} Une el socket y confirma, o contesta con un error sin unirlo.
 * @throws {Error} Si ocurre un error al consultar la conversación.
 */
const unirseAConversacion = async (socket, conversacion_id) => {
    const conversacion = await obtenerConversacionPorId(conversacion_id);

    if (!conversacion) {
        return socket.emit(EVENTOS.CONVERSACION_ERROR, { mensaje: 'Conversación no encontrada' });
    }

    const { id } = socket.usuario;
    if (id !== conversacion.comprador_id && id !== conversacion.vendedor_id) {
        return socket.emit(EVENTOS.CONVERSACION_ERROR, { mensaje: 'No participas en esta conversación' });
    }

    socket.join(salaConversacion(conversacion.id));
    socket.emit(EVENTOS.CONVERSACION_UNIDA, { conversacion_id: conversacion.id });
};

/**
 * Crea el servidor de sockets sobre el servidor HTTP que ya atiende la API.
 *
 * @param {import('node:http').Server} servidorHttp - Servidor HTTP de Express.
 * @returns {import('socket.io').Server} Servidor de sockets listo para emitir.
 * @throws {Error} Si el servidor HTTP no es válido para Socket.io.
 */
const iniciarServidorSocket = (servidorHttp) => {
    const io = new Server(servidorHttp, { cors: { origin: ORIGEN_CLIENTE } });

    io.use(autenticarSocket);

    io.on('connection', (socket) => {
        socket.join(salaUsuario(socket.usuario.id));
        socket.on(EVENTOS.CONVERSACION_UNIRSE, (conversacion_id) => unirseAConversacion(socket, conversacion_id));
    });

    servidorSocket = io;
    return io;
};

/**
 * Devuelve el servidor de sockets creado al arrancar la aplicación.
 *
 * Los controladores lo necesitan para emitir sin volver a crear el servidor ni
 * depender de `index.js`.
 *
 * @returns {import('socket.io').Server|null} Servidor de sockets, o `null` si la aplicación todavía no lo creó.
 */
const obtenerIo = () => servidorSocket;

export { iniciarServidorSocket, obtenerIo };
