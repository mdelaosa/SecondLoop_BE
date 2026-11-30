import multer from 'multer';
import path from 'node:path';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images');
    },
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        const nombreUnico = `${Date.now()}-${Math.round(Math.random() * 1e6)}${extension}`;
        cb(null, nombreUnico);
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

export { uploadFotos };
