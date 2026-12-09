import multer from 'multer';
import path from 'node:path';
import { writeFile } from 'node:fs/promises';

const generarNombreArchivo = (file) => {
    const extension = path.extname(file.originalname).toLowerCase();
    return `${Date.now()}-${Math.round(Math.random() * 1e6)}${extension}`;
};

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images');
    },
    filename: (req, file, cb) => {
        cb(null, generarNombreArchivo(file));
    }
});

const fileFilter = (req, file, cb) => {
    const tiposPermitidos = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    if (tiposPermitidos.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Formato de imagen no válido. Solo se permiten JPG, PNG o WEBP.'), false);
    }
};

const uploadFotos = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // Máximo 5 MB por archivo
    }
});

const uploadFotoRegistro = multer({
    storage: multer.memoryStorage(),
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

const guardarFoto = async (req, res, next) => {
    if (!req.file) {
        return next();
    }

    const filename = generarNombreArchivo(req.file);
    const filepath = path.join('public', 'images', filename);

    try {
        await writeFile(filepath, req.file.buffer, { flag: 'wx' });
        req.file.filename = filename;
        req.file.path = filepath;
        next();
    } catch (error) {
        next(error);
    }
};

export { uploadFotos, uploadFotoRegistro, guardarFoto };
