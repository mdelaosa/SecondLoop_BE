// Eventos del canal de tiempo real, compartidos con el cliente Angular

export const EVENTOS = {
    CONVERSACION_UNIRSE: 'conversacion:unirse',
    CONVERSACION_UNIDA: 'conversacion:unida',
    CONVERSACION_ERROR: 'conversacion:error',
    MENSAJE: 'mensaje:nuevo',
    // Avisa que el usuario acaba de leer un hilo, para que la campanita se actualice sola.
    NOTIFICACIONES_LEIDAS: 'notificaciones:leidas',
};
