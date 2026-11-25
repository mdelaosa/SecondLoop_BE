import { Router } from 'express';

import { obtenerNotificacionesUsuario, marcarNotificacionLeidaUsuario, marcarNotificacionesLeidasUsuario } from '../controllers/notificaciones.controller.js';
import { authToken } from '../middlewares/auth.middleware.js';
import { checkNotificacionId, checkPropietarioNotificacion } from '../middlewares/notificaciones.middleware.js';

const router = Router();

router.get('/', authToken, obtenerNotificacionesUsuario);
// `leer-todas` va antes de `/:id/leer` para que no se interprete como un identificador.
router.patch('/leer-todas', authToken, marcarNotificacionesLeidasUsuario);
router.patch('/:id/leer', authToken, checkNotificacionId, checkPropietarioNotificacion, marcarNotificacionLeidaUsuario);

export default router;
