import { registrarModeracion, obtenerHistorialDeModeracionPorId } from "../models/moderaciones.model.js";

const publicarModeracion = async (req, res) => {
    const { accion, detalle, reporte_id } = req.body;
    const moderador_id = req.usuario.id;
    const id = await registrarModeracion({accion, detalle, reporte_id, moderador_id});
    res.status(201).json({message: 'Moderación registrada correctamente', id});
}

const obtenerHistorialDeModeracion = async (req, res) => {
    const { id } = req.params;
    const historial = await obtenerHistorialDeModeracionPorId(id);
    res.json({message: 'Historial de moderación obtenido correctamente', historial});
}

export { publicarModeracion, obtenerHistorialDeModeracion }