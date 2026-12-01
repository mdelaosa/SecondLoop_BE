import { Router } from 'express';
import { obtenerReportes, publicarReporte } from '../controllers/reportes.controller.js';
import { authToken } from '../middlewares/auth.middleware.js';
import { checkRol } from '../middlewares/usuarios.middleware.js';
import { checkReporteId } from '../middlewares/reportes.middleware.js';
import { cambiarEstadoReporte } from '../controllers/reportes.controller.js';

const router = Router();

router.post('/', authToken, publicarReporte)
router.get('/', authToken, checkRol(['ADMINISTRADOR', 'MODERADOR']), obtenerReportes)
router.patch('/:id/:estado', authToken, checkRol(['ADMINISTRADOR', 'MODERADOR']), checkReporteId, cambiarEstadoReporte)

export default router