import db from '../config/db.js';
import {ESTADO_ARTICULO, ESTADO_REPORTE} from '../constants/enums.js'

const selectEstadisticas = async () => {
    const [resultArticulosPublicados] = await db.execute('SELECT COUNT(*) AS total FROM articulos WHERE estado = ?', [ESTADO_ARTICULO.PUBLICADO]);
    const [resultArticulosVendidos] = await db.execute('SELECT  COUNT(*) AS total FROM articulos WHERE estado=?', [ESTADO_ARTICULO.VENDIDO]);
    const [resultUsuariosActivos] = await db.execute('SELECT  COUNT(*) AS total FROM usuarios WHERE esta_activo=1');
    const [resultReportesGestionados] = await db.execute('SELECT COUNT(*) AS total FROM reportes WHERE estado=?', [ESTADO_REPORTE.REVISADO]);

    return {
        articulos_publicados: Number(resultArticulosPublicados[0].total),
        articulos_vendidos: Number(resultArticulosVendidos[0].total),
        usuarios_activos: Number(resultUsuariosActivos[0].total),
        reportes_gestionados: Number(resultReportesGestionados[0].total)
    };
};

export {
    selectEstadisticas
};
