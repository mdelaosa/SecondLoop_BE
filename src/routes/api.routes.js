import { Router } from 'express';

import usuariosRoutes from './usuarios.routes.js';
import authRoutes from './auth.routes.js';
import valoracionesRoutes from './valoraciones.routes.js'
import conversacionesRoutes from './conversaciones.routes.js'
import notificacionesRoutes from './notificaciones.routes.js'
import categoriasRoutes from './categorias.routes.js';
import articulosRoutes from './articulos.routes.js';
import reportesRoutes from './reportes.routes.js';
import moderacionesRoutes from './moderaciones.routes.js';
import estadisticasRoutes from './estadisticas.routes.js';

const router = Router();

router.use('/usuarios', usuariosRoutes);
router.use('/auth', authRoutes);
router.use('/valoraciones', valoracionesRoutes)
router.use('/conversaciones', conversacionesRoutes);
router.use('/notificaciones', notificacionesRoutes);
router.use('/moderaciones', moderacionesRoutes)

router.use('/categorias', categoriasRoutes);
router.use('/articulos', articulosRoutes);
router.use('/reportes', reportesRoutes)
router.use('/estadisticas', estadisticasRoutes)

export default router;
