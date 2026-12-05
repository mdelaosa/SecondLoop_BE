import { selectEstadisticas } from "../models/estadisticas.model.js";

const getEstadisticas = async (req, res, next) => {
    try {
        const estadisticas = await selectEstadisticas();
        return res.json(estadisticas);
    } catch (error) {
        next(error);
    }
};

export {
    getEstadisticas
};
