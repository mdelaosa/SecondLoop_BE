import db from '../config/db.js';
import { ESTADO_ARTICULO, ESTADO_REPORTE } from '../constants/enums.js';

const MESES_CORTOS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

const selectEstadisticas = async () => {
    // Contadores principales
    const [resultArticulosPublicados] = await db.execute(
        'SELECT COUNT(*) AS total FROM articulos WHERE estado = ?',
        [ESTADO_ARTICULO.PUBLICADO]
    );
    const [resultArticulosVendidos] = await db.execute(
        'SELECT COUNT(*) AS total FROM articulos WHERE estado = ?',
        [ESTADO_ARTICULO.VENDIDO]
    );
    const [resultUsuariosActivos] = await db.execute(
        'SELECT COUNT(*) AS total FROM usuarios WHERE esta_activo = 1'
    );
    const [resultReportesGestionados] = await db.execute(
        'SELECT COUNT(*) AS total FROM reportes WHERE estado = ?',
        [ESTADO_REPORTE.REVISADO]
    );

    // Salud de la comunidad (últimos 30 días): contenido seguro (descontando retirados) y valoración media
    const [resultArticulos30d] = await db.execute(
        'SELECT COUNT(*) AS total FROM articulos WHERE publicado_en >= DATE_SUB(NOW(), INTERVAL 30 DAY)'
    );
    const [resultArticulosRetirados30d] = await db.execute(
        'SELECT COUNT(*) AS total FROM articulos WHERE estado = ? AND publicado_en >= DATE_SUB(NOW(), INTERVAL 30 DAY)',
        [ESTADO_ARTICULO.RETIRADO]
    );
    const [resultValoraciones30d] = await db.execute(
        'SELECT AVG(puntuacion) AS media FROM valoraciones WHERE creado_en >= DATE_SUB(NOW(), INTERVAL 30 DAY)'
    );

    const totalArticulos30d = Number(resultArticulos30d[0].total);
    const articulosRetirados30d = Number(resultArticulosRetirados30d[0].total);
    const porcentajeContenidoSeguro = totalArticulos30d > 0
        ? Number(Math.max(0, 100 - (articulosRetirados30d / totalArticulos30d) * 100).toFixed(2))
        : 100;

    const valoracionMedia = Number(Number(resultValoraciones30d[0].media || 0).toFixed(2));

    // Gráfica de barras últimos 6 meses (publicados y vendidos)
    const [resultPublicados6m] = await db.execute(
        `SELECT DATE_FORMAT(publicado_en, '%Y-%m') AS mes, COUNT(*) AS total
         FROM articulos
         WHERE estado = ? AND publicado_en >= DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL 5 MONTH), '%Y-%m-01')
         GROUP BY mes`,
        [ESTADO_ARTICULO.PUBLICADO]
    );
    const [resultVendidos6m] = await db.execute(
        `SELECT DATE_FORMAT(vendido_en, '%Y-%m') AS mes, COUNT(*) AS total
         FROM articulos
         WHERE estado = ? AND vendido_en >= DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL 5 MONTH), '%Y-%m-01')
         GROUP BY mes`,
        [ESTADO_ARTICULO.VENDIDO]
    );

    const graficaUltimos6Meses = [];
    const hoy = new Date();

    for (let i = 5; i >= 0; i--) {
        const fecha = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
        const anno = fecha.getFullYear();
        const mesNumero = String(fecha.getMonth() + 1).padStart(2, '0');
        const claveMes = `${anno}-${mesNumero}`;

        const filaPublicados = resultPublicados6m.find(r => r.mes === claveMes);
        const filaVendidos = resultVendidos6m.find(r => r.mes === claveMes);

        graficaUltimos6Meses.push({
            mes: `${MESES_CORTOS[fecha.getMonth()]} ${anno}`,
            publicados: filaPublicados ? Number(filaPublicados.total) : 0,
            vendidos: filaVendidos ? Number(filaVendidos.total) : 0
        });
    }

    return {
        articulos_publicados: Number(resultArticulosPublicados[0].total),
        articulos_vendidos: Number(resultArticulosVendidos[0].total),
        usuarios_activos: Number(resultUsuariosActivos[0].total),
        reportes_gestionados: Number(resultReportesGestionados[0].total),
        porcentaje_contenido_seguro: porcentajeContenidoSeguro,
        valoracion_media: valoracionMedia,
        grafica_ultimos_6_meses: graficaUltimos6Meses
    };
};

export {
    selectEstadisticas
};