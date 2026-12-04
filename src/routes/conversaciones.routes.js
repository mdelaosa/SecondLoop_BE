import { Router } from 'express';

import { obtenerConversacionesUsuario, iniciarConversacion, obtenerMensajesConversacion, enviarMensaje } from '../controllers/conversaciones.controller.js';
import { authToken } from '../middlewares/auth.middleware.js';
import { checkConversacionId, checkParticipante } from '../middlewares/conversaciones.middleware.js';

const router = Router()

router.get('/', authToken, obtenerConversacionesUsuario);
router.post('/', authToken, iniciarConversacion);
router.get('/:id/mensajes', authToken, checkConversacionId, checkParticipante, obtenerMensajesConversacion);
router.post('/:id/mensajes', authToken, checkConversacionId, checkParticipante, enviarMensaje)

export default router
