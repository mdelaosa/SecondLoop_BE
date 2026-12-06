import { Router } from 'express';

import { registro, login } from '../controllers/auth.controller.js';
import { uploadFotoRegistro, guardarFoto } from '../middlewares/upload.middleware.js';
import { checkExistenciaUsuario } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/registro', uploadFotoRegistro.single('imagenes'), checkExistenciaUsuario, guardarFoto, registro);
router.post('/login', login);

export default router;