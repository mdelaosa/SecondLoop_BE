import { obtenerReportePorId, obtenerReportePorUsuarioReportadoId, obtenerReportePorArticuloId } from "../models/reportes.model.js";
import { selectById } from "../models/articulos.model.js";
import { ESTADO_REPORTE } from "../constants/enums.js";

const ESTATOS_REPORTE_VALIDOS = Object.values(ESTADO_REPORTE);

const checkReporteId = async (req, res, next) => {
    const { id } = req.params;
    const reporte = await obtenerReportePorId(id);
    if (!reporte) {
        return res.status(404).json({ message: 'Reporte no encontrado' });
    }
    next();
}

const checkStatusReporte = async (req, res, next) => {
    const { estado } = req.params;
    if (!ESTATOS_REPORTE_VALIDOS.includes(estado)) {
        return res.status(400).json({ message: 'Estado de reporte no válido' });
    }
    next();
}

const checkStatusReporteQuery = async (req, res, next) => {
    const { estado } = req.query;
    if (estado) {
        if (!ESTATOS_REPORTE_VALIDOS.includes(estado)) {
            return res.status(400).json({ message: 'Estado de reporte no válido' });
        }
    }
    next();
}

const checkReporteIdBody = async (req, res, next) => {
    const { reporte_id } = req.body;
    const reporte = await obtenerReportePorId(reporte_id);
    if (!reporte) {
        return res.status(404).json({ message: 'Reporte no encontrado' });
    }
    req.reporte = reporte;
    next();
}

const checkCamposNuevoReporte = async (req, res, next) => {
    const { usuario_reportado_id, articulo_id } = req.body;
    if (!usuario_reportado_id && !articulo_id) {
        return res.status(400).json({ message: 'Debe proporcionar usuario_reportado_id o articulo_id' });
    }
    if (usuario_reportado_id === req.usuario.id) {
        return res.status(400).json({ message: 'No puedes reportarte a ti mismo' });
    }
    if (!usuario_reportado_id) {
        const articulo = await selectById(articulo_id);
        if (articulo.estado !== 'PUBLICADO') {
            return res.status(400).json({ message: 'El artículo no está publicado' });
        }
        const articulo_reporte = await obtenerReportePorArticuloId(articulo_id);
        if (articulo_reporte) {
            return res.status(400).json({ message: 'Ya existe un reporte en revisión para este artículo' });
        }
    } else {
        const usuario_reporte = await obtenerReportePorUsuarioReportadoId(usuario_reportado_id);
        console.log(usuario_reporte)
        if (usuario_reporte) {
            return res.status(400).json({ message: 'Ya existe un reporte en revisión para este usuario' });
        }

    }
    next();
}

export { checkReporteId, checkReporteIdBody, checkCamposNuevoReporte, checkStatusReporte, checkStatusReporteQuery }