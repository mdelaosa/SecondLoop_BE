import { Router } from 'express';

import { authToken } from '../middlewares/auth.middleware.js';
import { checkRol } from '../middlewares/usuarios.middleware.js';
import { getEstadisticas } from '../controllers/estadisticas.controller.js';

const router = Router();

// GET /api/estadisticas (Privado - Solo ADMIN)
router.get('/', authToken, checkRol(['ADMINISTRADOR']), getEstadisticas);

export default router;