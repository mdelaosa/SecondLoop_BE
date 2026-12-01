import db from '../config/db.js';

const crearReporte = async ({motivo, detalle, usuario_reportado_id = null, emisor_id, articulo_id = null}) => {
    const [result] = await db.execute('INSERT INTO reportes (motivo, detalle, estado, usuario_reportado_id, emisor_id, articulo_id) VALUES (?, ?, "PENDIENTE", ?, ?, ?)' , [motivo, detalle, usuario_reportado_id, emisor_id, articulo_id])
    return result.insertId
}

const obtenerReportePorId = async(id) => {
    const [result] = await db.execute('SELECT * FROM reportes WHERE id = ?', [id]);
    if (result.length === 0 ) return null;
    return result[0]
}

const obtenerReportesPorEstado = async(filtros = {}) => {
    let query = 'SELECT * FROM reportes WHERE 1=1';
    const params = [];

    if (filtros.estado) {
        query += ' AND estado = ?';
        params.push(filtros.estado);
    }

    const [result] = await db.execute(query, params);
    if (result.length === 0 ) return null;
    return result
}

const cambiarEstadoReportePorId = async (id, nuevoEstado) => {
    const [result] = await db.execute('UPDATE reportes SET estado = ? WHERE id = ?', [nuevoEstado, id]);
    return result;
}

export { crearReporte, obtenerReportePorId, obtenerReportesPorEstado, cambiarEstadoReportePorId }