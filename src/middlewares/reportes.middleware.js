import {  obtenerReportePorId } from "../models/reportes.model.js";

const checkReporteId = async (req, res, next) => {
    const { id } = req.params;
    const reporte = await obtenerReportePorId(id);
    if (!reporte) {
        return res.status(404).json({message: 'Reporte no encontrado'});
    }
    next();
}

const checkReporteIdBody = async (req, res, next) => {
    const { reporte_id } = req.body;
    const reporte = await obtenerReportePorId(reporte_id);
    if (!reporte) {
        return res.status(404).json({message: 'Reporte no encontrado'});
    }
    next();
}

export { checkReporteId, checkReporteIdBody }