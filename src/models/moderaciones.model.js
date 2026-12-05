import db from '../config/db.js';

const registrarModeracion = async ({accion, detalle, reporte_id, moderador_id}) => {
    const [result] = await db.execute('INSERT INTO moderaciones (accion, reporte_id, moderador_id, detalle) VALUES (?, ?, ?, ?)', [accion, reporte_id, moderador_id, detalle]);
    return result.insertId;
}

const obtenerHistorialDeModeracionPorId = async (reporte_id) => {
    const [result] = await db.execute('SELECT * FROM moderaciones WHERE reporte_id = ?', [reporte_id]);
    return result;
}

const obtenerModeracionPorId = async (id) => {
    const [result] = await db.execute('SELECT * FROM moderaciones WHERE id = ?', [id]);
    return result[0];
}
export { registrarModeracion, obtenerHistorialDeModeracionPorId, obtenerModeracionPorId }