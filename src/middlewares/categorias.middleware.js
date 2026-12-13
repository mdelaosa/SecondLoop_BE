import { selectById, selectByNombre } from "../models/categorias.model.js";

/**
 * Comprueba que el parámetro `idCategoria` sea un número válido y exista en la base de datos.
 * Si existe, adjunta la categoría encontrada en `req.categoria`.
 *
 * @param {import('express').Request} req - Solicitud HTTP que contiene `idCategoria` en `req.params`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para devolver errores `400` o `404`.
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {Promise<void>} Continúa la ejecución si el ID es válido o responde con un error.
 */
const checkId = async (req, res, next) => {
    const { idCategoria } = req.params;

    if (isNaN(Number(idCategoria))) {
        return res.status(400).json({
            message: 'El ID de la categoría debe ser un número válido'
        });
    }

    try {
        const categoria = await selectById(idCategoria);
        if (!categoria) {
            return res.status(404).json({
                message: 'No existe una categoría con ese ID'
            });
        }

        // Incluimos el objeto categoria dentro de la petición
        req.categoria = categoria;

        next();
    } catch (error) {
        next(error);
    }
};

/**
 * Valida que el campo `nombre` de la categoría esté presente y no esté duplicado en la base de datos.
 * Limpia espacios en blanco en `req.body.nombre` antes de continuar.
 *
 * @param {import('express').Request} req - Solicitud HTTP con `nombre` en `req.body` y opcionalmente `idCategoria` en `req.params`.
 * @param {import('express').Response} res - Respuesta HTTP utilizada para rechazar nombres vacíos o duplicados (`400`).
 * @param {import('express').NextFunction} next - Función que continúa con el siguiente middleware o controlador.
 * @returns {Promise<void>} Continúa la ejecución si la validación es correcta o devuelve un error.
 */
const validarCategoria = async (req, res, next) => {
    const { nombre } = req.body || {};
    const { idCategoria } = req.params;

    if (!nombre || nombre.trim() === '') {
        return res.status(400).json({
            message: 'El nombre de la categoría es obligatorio.'
        });
    }

    const nombreLimpio = nombre.trim();

    try {
        const categoriaExistente = await selectByNombre(nombreLimpio);

        // Si existe otra categoría con ese nombre y no es la misma que estamos editando
        if (categoriaExistente && categoriaExistente.id !== Number(idCategoria)) {
            return res.status(400).json({
                message: 'Ya existe una categoría con ese nombre.'
            });
        }

        req.body.nombre = nombreLimpio;
        next();
    } catch (error) {
        next(error);
    }
};

export {
    checkId,
    validarCategoria
};
