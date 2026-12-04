import { Router } from 'express';
import { authToken } from '../middlewares/auth.middleware.js';
import { checkRol } from '../middlewares/usuarios.middleware.js';
import { publicarModeracion, obtenerHistorialDeModeracion } from '../controllers/moderaciones.controller.js';
import { checkReporteId, checkReporteIdBody } from '../middlewares/reportes.middleware.js';
import { checkAccionModeracion } from '../middlewares/moderaciones.middleware.js';

const router = Router();

router.post('/', authToken, checkRol(['ADMINISTRADOR', 'MODERADOR']), checkReporteIdBody, checkAccionModeracion, publicarModeracion);
router.get('/reporte/:id', authToken, checkRol(['ADMINISTRADOR', 'MODERADOR']), checkReporteId, obtenerHistorialDeModeracion);

export default router;