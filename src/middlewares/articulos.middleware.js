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
 * @param {import('express').Request} req - Solicitud HTTP que contiene `req.articulo` y