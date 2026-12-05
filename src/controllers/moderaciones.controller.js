import { registrarModeracion, obtenerHistorialDeModeracionPorId, obtenerModeracionPorId } from "../models/moderaciones.model.js";
import { updateEstadoById } from "../models/articulos.model.js";
import { cambiarEstadoReportePorId, obtenerReportePorId } from "../models/reportes.model.js";
import { insertarNotificacion } from "../models/notificaciones.model.js";
import { borrarUsuario, reactivarUsuario } from "../models/usuarios.model.js";
import { selectById } from "../models/articulos.model.js";

const publicarModeracion = async (req, res) => {
    const { accion, detalle, reporte_id } = req.body;
    const moderador_id = req.usuario.id;
    const moderacionId = await registrarModeracion({ accion, detalle, reporte_id, moderador_id });
    const reporte = req.reporte;
    let reporteEstado = '';
    let mensajeNotificacion = '';
    let usuarioIdNotificacion = null;

    if (reporte.tipo_reporte === 'Articulo') {
        let articuloEstado = '';
        if (accion === 'RETIRAR_ARTICULO') {
            articuloEstado = 'RETIRADO'
            reporteEstado = 'REVISADO'
            mensajeNotificacion = 'Tu artículo ha sido retirado por el moderador';
        }
        if (accion === 'CIERRE_SIN_INFRACCION') {
            articuloEstado = 'PUBLICADO'
            reporteEstado = 'REVISADO'
            mensajeNotificacion = 'Tu artículo ha sido aprobado por el moderador';
        }
        if (accion === 'REABRIR_REPORTE') {
            articuloEstado = 'EN_REVISION'
            reporteEstado = 'EN_REVISION'
            mensajeNotificacion = 'El reporte del artículo ha sido reabierto por el moderador';
        }
        await updateEstadoById(reporte.articulo_id, { estado: articuloEstado });
        await cambiarEstadoReportePorId(reporte_id, reporteEstado);
        const articulo = await selectById(reporte.articulo_id);
        usuarioIdNotificacion = articulo.vendedor_id;
    } else if (reporte.tipo_reporte === 'Usuario') {
        if (req.usuario.rol !== 'ADMINISTRADOR') {
            return res.status(403).json({ message: 'Solo los administradores pueden moderar reportes de usuarios' });
        }
        if (req.usuario.id === reporte.usuario_reportado_id) {
            return res.status(403).json({ message: 'No puedes moderar tu propio reporte' });
        }
        if (accion === 'BLOQUEAR_USUARIO') {
            await borrarUsuario(reporte.usuario_reportado_id);
            reporteEstado = 'REVISADO'
            mensajeNotificacion = 'Tu cuenta ha sido bloqueada por el moderador';
        }
        if (accion === 'CIERRE_SIN_INFRACCION') {
            reporteEstado = 'REVISADO'
            mensajeNotificacion = 'Tu cuenta ha sido aprobada por el moderador';
        }
        if (accion === 'REABRIR_REPORTE') {
            await reactivarUsuario(reporte.usuario_reportado_id);
            reporteEstado = 'EN_REVISION'
            mensajeNotificacion = 'El reporte de tu cuenta ha sido reabierto por el moderador';
        }
        await cambiarEstadoReportePorId(reporte_id, reporteEstado);
        usuarioIdNotificacion = reporte.usuario_reportado_id;
    }
    const reporte_actualizado = await obtenerReportePorId(reporte_id);
    const moderacion = await obtenerModeracionPorId(moderacionId);
    await insertarNotificacion({
        titulo: 'Resultado de reporte',
        mensaje: mensajeNotificacion,
        usuario_id: usuarioIdNotificacion,
        tipo: 'REPORTE',
        referencia_id: reporte_id
    });

    res.status(201).json({ message: 'Moderación registrada correctamente', reporte_actualizado, moderacion });
}

const obtenerHistorialDeModeracion = async (req, res) => {
    const { id } = req.params;
    const historial = await obtenerHistorialDeModeracionPorId(id);
    res.json({ message: 'Historial de moderación obtenido correctamente', historial });
}

export { publicarModeracion, obtenerHistorialDeModeracion }