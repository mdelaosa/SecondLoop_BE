import { ACCION_MODERACION } from '../constants/enums.js';

const checkAccionModeracion = (req, res, next) => {
    const { accion } = req.body;
    const validAcciones = Object.values(ACCION_MODERACION);
    if (!validAcciones.includes(accion)) {
        return res.status(400).json({ message: 'Acción de moderación no válida' });
    }
    if(req.reporte.tipo_reporte === 'Articulo' && (accion === 'BLOQUEAR_USUARIO')) {
        return res.status(400).json({ message: 'No puedes bloquear un usuario desde un reporte de artículo' });
    }
    if(req.reporte.tipo_reporte === 'Usuario' && (accion === 'RETIRAR_ARTICULO')) {
        return res.status(400).json({ message: 'No puedes retirar un artículo desde un reporte de usuario' });
    }
    next();
}

export { checkAccionModeracion };
