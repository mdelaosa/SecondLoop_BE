import { crearReporte, obtenerReportePorId, obtenerReportesPorEstado, cambiarEstadoReportePorId } from "../models/reportes.model.js";
import { updateEstadoById } from "../models/articulos.model.js";

const publicarReporte = async (req, res) => {
    const { motivo, detalle, usuario_reportado_id, articulo_id } = req.body;
    const id = await crearReporte({motivo, detalle, usuario_reportado_id, emisor_id: req.usuario.id, articulo_id})
    if(!usuario_reportado_id) {
        await updateEstadoById(articulo_id, {estado: 'EN_REVISION'})
    }
    const reporte = await obtenerReportePorId(id)
    res.status(201).json({message: 'Reporte publicado correctamente', reporte})
}

const obtenerReportes = async (req, res) => {
    const reportes = await obtenerReportesPorEstado(req.query)
    res.json({message: 'Reportes obtenidos', reportes})
}

const cambiarEstadoReporte = async (req, res) => {
    const { id, estado } = req.params;
    await cambiarEstadoReportePorId(id, estado);
    const reporte = await obtenerReportePorId(id);
    res.json({message: 'Estado del reporte actualizado correctamente', reporte});
}

export { publicarReporte, obtenerReportes, cambiarEstadoReporte }