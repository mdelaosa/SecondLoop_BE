# API Second_Loop — Reportes

---

## Reportes

### Crear un reporte
- **Method:** `POST`
- **URL:** `/api/reportes`
- **Headers:** `Authorization: <TOKEN>` *(Cualquier rol autenticado)*
- **Body (JSON):**
  ```json
  {
    "motivo": "Contenido inapropiado",
    "detalle": "El artículo contiene información falsa.",
    "usuario_reportado_id": 2,
    "articulo_id": 15
  }
  ```
- **Campos:**
  - `motivo`: Motivo principal del reporte.
  - `detalle`: Información adicional sobre el incidente.
  - `usuario_reportado_id`: Identificador del usuario denunciado. Opcional; puede ser `null`.
  - `articulo_id`: Identificador del artículo denunciado. Opcional; puede ser `null`.
- **Comportamiento:** El identificador del usuario que realiza el reporte se obtiene automáticamente del token JWT y se guarda como `emisor_id`. El estado inicial siempre es `PENDIENTE`.
- **Response (`201 Created`):**
  ```json
  {
    "message": "Reporte publicado correctamente",
    "reporte": {
      "id": 1,
      "motivo": "Contenido inapropiado",
      "detalle": "El artículo contiene información falsa.",
      "estado": "PENDIENTE",
      "usuario_reportado_id": 2,
      "emisor_id": 3,
      "articulo_id": 15
    }
  }
  ```
- **Errores:**
  - `401 Unauthorized`: No se proporcionó un token.
  - `403 Forbidden`: El token no es válido.
  - `404 Not Found`: El usuario asociado al token no existe o está desactivado.
  - `500 Internal Server Error`: Error al crear o consultar el reporte.

### Recuperar los reportes
- **Method:** `GET`
- **URL:** `/api/reportes`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR` o `MODERADOR`)*
- **Query Param opcional:** `?estado=`
- **Estados disponibles:**
  - `PENDIENTE`
  - `EN_REVISION`
  - `REVISADO`
- **Ejemplo:** `/api/reportes?estado=PENDIENTE`
- **Body:** Ninguno
- **Response (`200 OK`):**
  ```json
  {
    "message": "Reportes obtenidos",
    "reportes": [
      {
        "id": 1,
        "motivo": "Contenido inapropiado",
        "detalle": "El artículo contiene información falsa.",
        "estado": "PENDIENTE",
        "usuario_reportado_id": 2,
        "emisor_id": 3,
        "articulo_id": 15
      }
    ]
  }
  ```
- **Nota:** Si no se proporciona el parámetro `estado`, se devuelven todos los reportes. Si no existe ningún reporte coincidente, el controlador puede devolver `reportes: null`.
- **Errores:**
  - `401 Unauthorized`: No se proporcionó un token.
  - `403 Forbidden`: El usuario autenticado no tiene rol `ADMINISTRADOR` o `MODERADOR`, o el token no es válido.

### Cambiar el estado de un reporte
- **Method:** `PATCH`
- **URL:** `/api/reportes/:id/:estado`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR` o `MODERADOR`)*
- **Parámetros de ruta:**
  - `id`: Identificador del reporte.
  - `estado`: Nuevo estado del reporte.
- **Estados disponibles:**
  - `PENDIENTE`
  - `EN_REVISION`
  - `REVISADO`
- **Ejemplo:** `/api/reportes/1/EN_REVISION`
- **Body:** Ninguno
- **Response (`200 OK`):**
  ```json
  {
    "message": "Estado del reporte actualizado correctamente",
    "reporte": {
      "id": 1,
      "motivo": "Contenido inapropiado",
      "detalle": "El artículo contiene información falsa.",
      "estado": "EN_REVISION",
      "usuario_reportado_id": 2,
      "emisor_id": 3,
      "articulo_id": 15
    }
  }
  ```
- **Errores:**
  - `401 Unauthorized`: No se proporcionó un token.
  - `403 Forbidden`: El usuario autenticado no tiene rol `ADMINISTRADOR` o `MODERADOR`, o el token no es válido.
  - `404 Not Found`: El reporte identificado por `:id` no existe.
  - `500 Internal Server Error`: Error al actualizar el estado del reporte.
  
---

[⬅️ Volver al índice principal](./README.md)
