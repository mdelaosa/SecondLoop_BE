import db from '../config/db.js';

/**
 * Obtiene las conversaciones en las que participa un usuario.
 *
 * La bandeja necesita mostrar de qué prenda se habla y con quién, así que la consulta trae
 * el título del artículo y el nombre público del otro participante: sin eso la pantalla solo
 * podía escribir identificadores.
 *
 * @param {number|string} id - Identificador del usuario que consulta.
 * @returns {Promise<Object[]>} Conversaciones del usuario, de la más reciente a la más antigua.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerConversaciones = async (id) => {
    const [result] = await db.execute(
        `SELECT c.id, c.creado_en, c.articulo_id, c.comprador_id, c.vendedor_id,
            a.titulo AS articulo_titulo,
            a.estado AS articulo_estado,
            IF(c.comprador_id = ?, vendedor.username, comprador.username) AS interlocutor_username,
            MAX(m.enviado_en) AS ultimo_mensaje_en,
            (SELECT f.imagen
                FROM fotos f
                WHERE f.articulo_id = c.articulo_id
                ORDER BY f.id ASC
                LIMIT 1) AS articulo_foto,
            COALESCE((
                SELECT CASE WHEN ultimo.emisor_id <> ? AND ultimo.leido_en IS NULL THEN 1 ELSE 0 END
                FROM mensajes ultimo
                WHERE ultimo.conversacion_id = c.id
                ORDER BY ultimo.enviado_en DESC, ultimo.id DESC
                LIMIT 1
            ), 0) AS ultimo_mensaje_sin_leer
        FROM conversaciones c
        JOIN articulos a ON a.id = c.articulo_id
        JOIN usuarios vendedor ON vendedor.id = c.vendedor_id
        JOIN usuarios comprador ON comprador.id = c.comprador_id
        LEFT JOIN mensajes m ON m.conversacion_id = c.id
        WHERE c.comprador_id = ? OR c.vendedor_id = ?
        GROUP BY c.id, c.creado_en, c.articulo_id, c.comprador_id, c.vendedor_id, a.titulo, a.estado, interlocutor_username
        ORDER BY ultimo_mensaje_en DESC, c.creado_en DESC`,
        [id, id, id, id]
    );
    return result;
}

/**
 * Obtiene una conversación mediante su identificador.
 *
 * @param {number|string} id - Identificador de la conversación.
 * @returns {Promise<Object|null>} Conversación encontrada o `null` si no existe.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerConversacionPorId = async (id) => {
    const [result] = await db.execute('SELECT * FROM conversaciones WHERE id = ?', [id]);
    if (result.length === 0) return null;
    return result[0];
}

/**
 * Obtiene la conversación que un comprador ya abrió sobre un artículo.
 *
 * @param {number|string} articulo_id - Identificador del artículo.
 * @param {number|string} comprador_id - Identificador del usuario comprador.
 * @returns {Promise<Object|null>} Conversación encontrada o `null` si todavía no existe.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerConversacionPorArticuloYComprador = async (articulo_id, comprador_id) => {
    const [result] = await db.execute('SELECT * FROM conversaciones WHERE articulo_id = ? AND comprador_id = ?', [articulo_id, comprador_id]);
    if (result.length === 0) return null;
    return result[0];
}

/**
 * Obtiene el vendedor del artículo sobre el que se abre una conversación.
 *
 * La conversación se ancla al artículo, así que el vendedor sale siempre de aquí
 * y nunca del cuerpo de la petición.
 *
 * @param {number|string} id - Identificador del artículo.
 * @returns {Promise<number|null>} Identificador del vendedor o `null` si el artículo no existe.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const obtenerVendedorArticulo = async (id) => {
    const [result] = await db.execute('SELECT vendedor_id FROM articulos WHERE id = ?', [id]);
    if (result.length === 0) return null;
    return result[0].vendedor_id;
}

/**
 * Inserta una conversación entre el comprador de un artículo y su vendedor.
 *
 * @param {Object} datos - Datos de la conversación.
 * @param {number|string} datos.articulo_id - Identificador del artículo sobre el que se conversa.
 * @param {number|string} datos.comprador_id - Identificador del usuario comprador.
 * @param {number|string} datos.vendedor_id - Identificador del usuario vendedor.
 * @returns {Promise<number>} Identificador generado para la nueva conversación.
 * @throws {Error} Si ocurre un error al ejecutar la consulta.
 */
const insertarConversacion = async ({articulo_id, comprador_id, vendedor_id}) => {
    const [result] = await db.execute('INSERT INTO conversaciones (articulo_id, comprador_id, vendedor_id) VALUES (?, ?, ?)', [articulo_id, comprador_id, vendedor_id]);
    return result.insertId;
}

export { obtenerConversaciones, obtenerConversacionPorId, obtenerConversacionPorArticuloYComprador, obtenerVendedorArticulo, insertarConversacion }
