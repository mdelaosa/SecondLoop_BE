# API Second_Loop — Moderaciones

---

## Moderaciones

Las rutas de moderación permiten registrar las acciones realizadas sobre un reporte y consultar su historial. Todas las rutas requieren autenticación y uno de los roles `ADMINISTRADOR` o `MODERADOR`.

### Registrar una moderación
- **Method:** `POST`
- **URL:** `/api/moderaciones`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR` o `MODERADOR`)*
- **Body (JSON):**
  ```json
  {
    "accion": "Revision",
    "detalle": "Se revisó el contenido del reporte.",
    "reporte_id": 2
  }
  ```
- **Campos:**
  - `accion`: Acción realizada por el moderador. Se almacena como texto con un máximo de 100 caracteres.
  - `detalle`: Información adicional sobre la acción. Opcional y con un máximo de 255 caracteres.
  - `reporte_id`: Identificador del reporte relacionado. Debe existir en la base de datos.
- **Comportamiento:** El identificador del moderador se obtiene automáticamente del token JWT y se guarda como `moderador_id`.
- **Response (`201 Created`):**
  ```json
  {
    "message": "Moderación registrada correctamente",
    "id": 7
  }
  ```
- **Errores:**
  - `401 Unauthorized`: No se proporcionó un token.
  - `403 Forbidden`: El usuario autenticado no tiene rol `ADMINISTRADOR` o `MODERADOR`, o el token no es válido.
  - `404 Not Found`: El reporte indicado en `reporte_id` no existe.
  - `500 Internal Server Error`: Error al insertar la moderación.

### Consultar el historial de moderación de un reporte
- **Method:** `GET`
- **URL:** `/api/moderaciones/reporte/:id`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR` o `MODERADOR`)*
- **Parámetro de ruta:**
  - `id`: Identificador del reporte cuyo historial se desea consultar.
- **Ejemplo:** `/api/moderaciones/reporte/2`
- **Body:** Ninguno
- **Response (`200 OK`):**
  ```json
  {
    "message": "Historial de moderación obtenido correctamente",
    "historial": [
      {
        "id": 2,
        "accion": "Revision",
        "detalle": "Caso abierto",
        "creado_en": "2026-11-30T20:30:00.000Z",
        "reporte_id": 2,
        "moderador_id": 2,
        "responsable_nombre": "Ana García",
        "responsable_rol": "MODERADOR"
      }
    ]
  }
  ```
- **Comportamiento:** El historial contiene únicamente las moderaciones asociadas al `reporte_id` indicado. `responsable_nombre` y `responsable_rol` reflejan los datos actuales del usuario que registró cada acción.
- **Errores:**
  - `401 Unauthorized`: No se proporcionó un token.
  - `403 Forbidden`: El usuario autenticado no tiene rol `ADMINISTRADOR` o `MODERADOR`, o el token no es válido.
  - `404 Not Found`: El reporte identificado por `:id` no existe.
  - `500 Internal Server Error`: Error al consultar el historial.
  
---

[⬅️ Volver al índice principal](./README.md)
