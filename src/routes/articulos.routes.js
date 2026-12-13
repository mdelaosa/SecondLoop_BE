import { Router } from 'express';

import { getAll, getById, getPropios, getComprados, create, edit, updateEstado, comprar, remove, addFotos, removeFoto, getFavoritos, toggleFavorito } from '../controllers/articulos.controller.js';
import { authToken } from '../middlewares/auth.middleware.js';
import { checkId, checkPropietario, checkPropietarioAdminMod, validarArticulo, validarEstadoArticulo, validarFotos, checkPuedeComprar } from '../middlewares/articulos.middleware.js';
import { uploadFotos } from '../middlewares/upload.middleware.js';

const router = Router();

router.get('/propios', authToken, getPropios);
router.get('/favoritos', authToken, getFavoritos);
router.get('/comprados', authToken, getComprados);

router.get('/', getAll);
router.get('/:idArticulo', checkId, getById);

router.post('/', authToken, uploadFotos.array('imagenes'), validarArticulo, create);
router.put('/:idArticulo', authToken, checkId, checkPropietario, validarArticulo, edit);
router.patch('/:idArticulo/estado', authToken, checkId, checkPropietarioAdminMod, validarEstadoArticulo, updateEstado);
router.post('/:idArticulo/comprar', authToken, checkId, checkPuedeComprar, comprar);
router.delete('/:idArticulo', authToken, checkId, checkPropietarioAdminMod, remove);

router.post('/:idArticulo/favorito', authToken, checkId, toggleFavorito);

router.post('/:idArticulo/fotos', authToken, checkId, checkPropietario, uploadFotos.array('imagenes'), validarFotos, addFotos);
router.delete('/:idArticulo/fotos/:idFoto', authToken, checkId, checkPropietario, removeFoto);

export default router;
