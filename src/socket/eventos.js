// Eventos del canal de tiempo real, compartidos con el cliente Angular

export const EVENTOS = {
    CONVERSACION_UNIRSE: 'conversacion:unirse',
    CONVERSACION_UNIDA: 'conversacion:unida',
    CONVERSACION_ERROR: 'conversacion:error',
    MENSAJE: 'mensaje:nuevo',
    // Avisa que el usuario acaba de leer un hilo, para que la campanita se actualice sola.
    NOTIFICACIONES_LEIDAS: 'notificaciones:leidas',
    // Hay una notificación nueva para el usuario (p. ej. le han comprado un artículo).
    NOTIFICACION_NUEVA: 'notificacion:nueva',
};
