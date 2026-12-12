import { Router } from 'express';

import { perfil, perfilPublico, actualizarPerfil, borrarPerfil, listarUsuarios, cambiarEstadoUsuario, cambiarRolUsuario, obtenerArticulosUsuario, } from '../controllers/usuarios.controller.js';
import { checkRol, checkUsuarioId } from '../middlewares/usuarios.middleware.js';
import { authToken } from '../middlewares/auth.middleware.js'
import { uploadFotoRegistro, guardarFoto } from '../middlewares/upload.middleware.js';

const router = Router();

router.get('/perfil', authToken, perfil);
router.put('/perfil', authToken, uploadFotoRegistro.single('imagenes'), guardarFoto, actualizarPerfil);
router.delete('/perfil',authToken,  borrarPerfil);
router.get('/', authToken, checkRol(['ADMINISTRADOR']), listarUsuarios);
router.patch('/:id/estado', authToken, checkRol(['ADMINISTRADOR', 'MODERADOR']), checkUsuarioId, cambiarEstadoUsuario);
router.patch('/:id/rol', authToken, checkRol(['ADMINISTRADOR']), checkUsuarioId, cambiarRolUsuario);
router.get('/:id', perfilPublico);
router.get('/:id/articulos', checkUsuarioId, obtenerArticulosUsuario);


export default router;