import { Router } from 'express';
import { obtenerReportes, publicarReporte } from '../controllers/reportes.controller.js';
import { authToken } from '../middlewares/auth.middleware.js';
import { checkRol } from '../middlewares/usuarios.middleware.js';
import { checkReporteId, checkCamposNuevoReporte, checkStatusReporte, checkStatusReporteQuery } from '../middlewares/reportes.middleware.js';
import { cambiarEstadoReporte } from '../controllers/reportes.controller.js';

const router = Router();

router.post('/', authToken, checkCamposNuevoReporte, publicarReporte)
router.get('/', authToken, checkRol(['ADMINISTRADOR', 'MODERADOR']), checkStatusReporteQuery, obtenerReportes)
router.patch('/:id/:estado', authToken, checkRol(['ADMINISTRADOR', 'MODERADOR']), checkReporteId, checkStatusReporte, cambiarEstadoReporte)

export default router