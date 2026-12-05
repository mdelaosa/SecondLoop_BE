import db from '../config/db.js';

const crearReporte = async ({motivo, detalle, usuario_reportado_id = null, emisor_id, articulo_id = null}) => {
    const [result] = await db.execute('INSERT INTO reportes (motivo, detalle, estado, usuario_reportado_id, emisor_id, articulo_id) VALUES (?, ?, "EN_REVISION", ?, ?, ?)' , [motivo, detalle, usuario_reportado_id, emisor_id, articulo_id])
    return result.insertId
}

const obtenerReportePorId = async(id) => {
    const [result] = await db.execute("SELECT *,  IF(usuario_reportado_id IS NULL, 'Articulo', 'Usuario') as tipo_reporte  FROM reportes WHERE id = ?", [id]);
    if (result.length === 0 ) return null;
    return result[0]
}
const obtenerReportePorUsuarioReportadoId = async(id) => {
    const [result] = await db.execute('SELECT * FROM reportes WHERE usuario_reportado_id = ? AND estado = "EN_REVISION"', [id]);
    if (result.length === 0 ) return [];
    return result[0]
}

const obtenerReportePorArticuloId = async(id) => {
    const [result] = await db.execute('SELECT * FROM reportes WHERE articulo_id = ? AND estado = "EN_REVISION"', [id]);
    if (result.length === 0 ) return [];
    return result[0]
}

const obtenerReportesPorEstado = async(filtros = {}) => {
    let query = "SELECT reportes.*,  usuarios.username AS emisor_username, usuario_reportado.username as usuario_reportado_username, articulos.titulo as articulo, IF(usuario_reportado_id IS NULL, 'Articulo', 'Usuario') as tipo_reporte, COALESCE(usuario_reportado.foto, fotos.imagen) as url_foto FROM reportes  JOIN usuarios ON reportes.emisor_id  = usuarios.id LEFT JOIN usuarios as  usuario_reportado ON reportes.usuario_reportado_id = usuario_reportado.id LEFT JOIN articulos ON reportes.articulo_id = articulos.id LEFT JOIN fotos ON reportes.articulo_id = fotos.articulo_id WHERE 1=1";
    const params = [];

    if (filtros.estado) {
        query += ' AND reportes.estado = ?';
        params.push(filtros.estado);
    }

    const [result] = await db.execute(query, params);
    if (result.length === 0 ) return [];
    return result
}

const cambiarEstadoReportePorId = async (id, nuevoEstado) => {
    const [result] = await db.execute('UPDATE reportes SET estado = ? WHERE id = ?', [nuevoEstado, id]);
    return result;
}

export { crearReporte, obtenerReportePorId, obtenerReportesPorEstado, cambiarEstadoReportePorId, obtenerReportePorUsuarioReportadoId, obtenerReportePorArticuloId }