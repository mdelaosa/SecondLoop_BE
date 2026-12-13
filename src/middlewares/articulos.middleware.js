import { selectById } from "../models/articulos.model.js";
import { ROLES, TALLAS, GENEROS, ESTADO_CONSERVACION, ESTADO_ARTICULO } from "../constants/enums.js";

const TALLAS_VALIDAS = Object.values(TALLAS);
const GENEROS_VALIDOS = Object.values(GENEROS);
const ESTADOS_CONSERVACION_VALIDOS = Object.values(ESTADO_CONSERVACION);
const ESTADOS_ARTICULO_VALIDOS = Object.values(ESTADO_ARTICULO);

/**
 * Comprueba que el parámetro `idArticulo` sea un número válido y exista en la base de datos.
 * Si existe, adjunta el artículo encontrado en `req.articulo`.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene `idArticulo` en `req.params`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver errores `400` o `404`.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {Promise<void>} Continúa la ejecución si el ID es válido o responde con un error.
 */
const checkId = async (req, res, next) => {
    const { idArticulo } = req.params;

    if (isNaN(Number(idArticulo))) {
        return res.status(400).json({
            message: 'El ID del artículo debe ser un número válido.'
        });
    }

    try {
        const articulo = await selectById(idArticulo);
        if (!articulo) {
            return res.status(404).json({
                message: 'No existe un artículo con ese ID.'
            });
        }

        req.articulo = articulo;
        next();
    } catch (error) {
        next(error);
    }
};

/**
 * Verifica que el usuario autenticado sea exclusivamente el vendedor propietario del artículo.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene `req.articulo` y `req.usuario`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para rechazar la acción (`403`) si no es el propietario.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {void} Continúa la ejecución si es el propietario o devuelve un error `403`.
 */
const checkPropietario = (req, res, next) => {
    if (req.articulo.vendedor_id !== req.usuario.id) {
        return res.status(403).json({
            message: 'Solo el vendedor propietario puede realizar esta acción.'
        });
    }
    next();
};

/**
 * Comprueba que el usuario autenticado pueda comprar el artículo: rol `USUARIO`,
 * no es el vendedor y el artículo está `PUBLICADO`.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene `req.articulo` y `req.usuario`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver `403` (rol o propietario) o `409` (no disponible).
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {void} Continúa la ejecución si puede comprar o devuelve un error.
 */
const checkPuedeComprar = (req, res, next) => {
    if (req.usuario.rol !== ROLES.USUARIO) {
        return res.status(403).json({ message: 'Solo los usuarios pueden comprar artículos.' });
    }
    if (req.articulo.vendedor_id === req.usuario.id) {
        return res.status(403).json({ message: 'No puedes comprar tu propio artículo.' });
    }
    if (req.articulo.estado !== ESTADO_ARTICULO.PUBLICADO) {
        return res.status(409).json({ message: 'Este artículo ya no está disponible.' });
    }
    next();
};

/**
 * Verifica que el usuario autenticado sea el propietario del artículo o tenga rol `MODERADOR` o `ADMINISTRADOR`.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene `req.articulo` y `req.usuario`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para denegar el acceso (`403`) si no tiene permisos.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {void} Continúa la ejecución si cumple los permisos o devuelve un error `403`.
 */
const checkPropietarioAdminMod = (req, res, next) => {
    const esPropietario = req.articulo.vendedor_id === req.usuario.id;
    const esAdminMod = [ROLES.MODERADOR, ROLES.ADMINISTRADOR].includes(req.usuario.rol);

    if (!esPropietario && !esAdminMod) {
        return res.status(403).json({
            message: 'No tienes permisos para realizar esta acción.'
        });
    }
    next();
};

/**
 * Valida y normaliza los campos del cuerpo de la solicitud al crear (`POST`) o editar (`PUT`) un artículo.
 *
 * @param {import('express').Request} req - Solicitud HTTP con los datos del artículo en `req.body`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver errores de validación (`400`).
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {void} Normaliza `req.body` y continúa la ejecución o responde con un error `400`.
 */
const validarArticulo = (req, res, next) => {
    const {
        titulo,
        descripcion,
        precio,
        talla,
        genero,
        marca = null,
        estado_conservacion,
        estado = ESTADO_ARTICULO.BORRADOR,
        categoria_id
    } = req.body || {};

    if (!titulo || !descripcion || precio === undefined || !talla || !genero || !estado_conservacion || !categoria_id) {
        return res.status(400).json({
            message: 'Todos los campos obligatorios (titulo, descripcion, precio, talla, genero, estado_conservacion, categoria_id) son requeridos.'
        });
    }

    if (Number(precio) <= 0) {
        return res.status(400).json({ message: 'El precio debe ser mayor que 0.' });
    }

    if (!TALLAS_VALIDAS.includes(talla)) {
        return res.status(400).json({ message: `Talla inválida. Valores permitidos: ${TALLAS_VALIDAS.join(', ')}` });
    }

    if (!GENEROS_VALIDOS.includes(genero)) {
        return res.status(400).json({ message: `Género inválido. Valores permitidos: ${GENEROS_VALIDOS.join(', ')}` });
    }

    if (!ESTADOS_CONSERVACION_VALIDOS.includes(estado_conservacion)) {
        return res.status(400).json({ message: `Estado de conservación inválido. Valores permitidos: ${ESTADOS_CONSERVACION_VALIDOS.join(', ')}` });
    }

    if (!ESTADOS_ARTICULO_VALIDOS.includes(estado)) {
        return res.status(400).json({ message: `Estado inválido. Valores permitidos: ${ESTADOS_ARTICULO_VALIDOS.join(', ')}` });
    }

    // Normalizamos los datos en req.body para que el controlador los use directamente
    req.body.titulo = titulo.trim();
    req.body.descripcion = descripcion.trim();
    req.body.precio = Number(precio);
    req.body.marca = marca ? marca.trim() : null;
    req.body.estado = estado;
    req.body.categoria_id = Number(categoria_id);

    next();
};

/**
 * Valida la transición de estado en `PATCH /:idArticulo/estado` según el rol o propiedad del usuario.
 * El propietario solo puede cambiar a `BORRADOR`, `PUBLICADO` o `VENDIDO`; moderadores y administradores pueden asignar cualquier estado.
 *
 * @param {import('express').Request} req - Solicitud HTTP con `estado` y opcionalmente `comprador_id` en `req.body`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver errores `400` o `403`.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {void} Ajusta `req.body.comprador_id` y continúa la ejecución o devuelve un error.
 */
const validarEstadoArticulo = (req, res, next) => {
    const { estado, comprador_id = null } = req.body || {};

    if (!estado || !ESTADOS_ARTICULO_VALIDOS.includes(estado)) {
        return res.status(400).json({
            message: `Estado inválido. Valores permitidos: ${ESTADOS_ARTICULO_VALIDOS.join(', ')}`
        });
    }

    const esAdminMod = [ROLES.MODERADOR, ROLES.ADMINISTRADOR].includes(req.usuario.rol);
    const estadosPropietario = [
        ESTADO_ARTICULO.BORRADOR,
        ESTADO_ARTICULO.PUBLICADO,
        ESTADO_ARTICULO.VENDIDO
    ];

    // Si NO es Moderador ni Administrador, se restringe a los 3 estados permitidos para el dueño
    if (!esAdminMod && !estadosPropietario.includes(estado)) {
        return res.status(403).json({
            message: `Como propietario solo puedes cambiar el estado a: ${estadosPropietario.join(', ')}.`
        });
    }

    req.body.comprador_id = estado === ESTADO_ARTICULO.VENDIDO ? comprador_id : null;
    next();
};

/**
 * Valida que se hayan adjuntado archivos físicos mediante Multer (`req.files`) o un array de URLs válidas en `req.body.imagenes`.
 * Almacena la lista resultante en `req.listaUrls`.
 *
 * @param {import('express').Request} req - Solicitud HTTP con `req.files` o `req.body.imagenes`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para rechazar peticiones sin imágenes válidas (`400`).
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {void} Asigna `req.listaUrls` y continúa la ejecución o devuelve un error `400`.
 */
const validarFotos = (req, res, next) => {
    // Si son archivos físicos procesados por Multer (FormData)
    if (req.files && req.files.length > 0) {
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        req.listaUrls = req.files.map((file) => `${baseUrl}/images/${file.filename}`);
        return next();
    }

    // Si son URLs en formato JSON
    const { imagenes } = req.body || {};

    if (!Array.isArray(imagenes)) {
        return res.status(400).json({
            message: 'Debes adjuntar al menos una imagen o enviar un array de URLs en "imagenes".'
        });
    }

    const listaUrls = imagenes.filter((url) => typeof url === 'string' && url.trim().length > 0);

    if (listaUrls.length === 0) {
        return res.status(400).json({
            message: 'Debes enviar al menos una imagen válida.'
        });
    }

    req.listaUrls = listaUrls;
    next();
};

export { checkId, checkPropietario, checkPropietarioAdminMod, validarArticulo, validarEstadoArticulo, validarFotos, checkPuedeComprar };
