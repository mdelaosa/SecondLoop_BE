# API Second_Loop — Conversaciones, Mensajes y Notificaciones

---

## Conversaciones y Mensajes

### Listar mis conversaciones
- **Method:** `GET`
- **URL:** `/api/conversaciones`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** Array con las conversaciones en las que participa el usuario autenticado (como comprador o vendedor), ordenadas por actividad reciente.

```json
[
  {
    "id": 1,
    "articulo_id": 1,
    "articulo_titulo": "Camiseta Nike Negra",
    "comprador_id": 2,
    "vendedor_id": 1,
    "creado_en": "2026-12-10T10:30:00.000Z"
  }
]
```

---

### Iniciar conversación sobre un artículo
- **Method:** `POST`
- **URL:** `/api/conversaciones`
- **Headers:**
  - `Authorization: <TOKEN_JWT>`
  - `Content-Type: application/json`
- **Body:**

```json
{
  "articulo_id": 1
}
```

- **Response (`201 Created` o `200 OK`):** Objeto con los datos de la conversación creada (o la existente si ya había un chat abierto entre ese comprador y ese artículo).

```json
{
  "id": 21,
  "articulo_id": 1,
  "comprador_id": 3,
  "vendedor_id": 1,
  "creado_en": "2026-12-13T16:00:00.000Z"
}
```

---

### Obtener historial de mensajes de una conversación
- **Method:** `GET`
- **URL:** `/api/conversaciones/:idConversacion/mensajes`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** Listado cronológico de los mensajes enviados dentro de la conversación indicada.

```json
[
  {
    "id": 1,
    "mensaje": "Hola, sigue disponible?",
    "conversacion_id": 1,
    "emisor_id": 2,
    "creado_en": "2026-12-10T10:31:00.000Z"
  },
  {
    "id": 2,
    "mensaje": "Si, aun esta disponible",
    "conversacion_id": 1,
    "emisor_id": 1,
    "creado_en": "2026-12-10T10:35:00.000Z"
  }
]
```

---

### Enviar un mensaje en una conversación
- **Method:** `POST`
- **URL:** `/api/conversaciones/:idConversacion/mensajes`
- **Headers:**
  - `Authorization: <TOKEN_JWT>`
  - `Content-Type: application/json`
- **Body:**

```json
{
  "mensaje": "¿Sigue disponible la camiseta?"
}
```

- **Response (`201 Created`):** Mensaje registrado en la conversación.

```json
{
  "id": 41,
  "mensaje": "¿Sigue disponible la camiseta?",
  "conversacion_id": 1,
  "emisor_id": 2,
  "creado_en": "2026-12-13T16:05:00.000Z"
}
```

---

## Notificaciones

### Listar mis notificaciones
- **Method:** `GET`
- **URL:** `/api/notificaciones`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** Array con las notificaciones del usuario autenticado.

```json
[
  {
    "id": 1,
    "titulo": "Bienvenido",
    "mensaje": "Gracias por registrarte",
    "leida": 0,
    "usuario_id": 1,
    "creado_en": "2026-12-01T09:00:00.000Z"
  }
]
```

---

### Marcar una notificación como leída
- **Method:** `PATCH`
- **URL:** `/api/notificaciones/:idNotificacion/leer`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** Confirmación de actualización del estado de lectura.

```json
{
  "message": "Notificación marcada como leída"
}
```

---

### Marcar todas las notificaciones como leídas
- **Method:** `PATCH`
- **URL:** `/api/notificaciones/leer-todas`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** Confirmación de actualización masiva.

```json
{
  "message": "Todas las notificaciones han sido marcadas como leídas"
}
```

---

[⬅️ Volver al índice principal](./README.md)
