# API Second_Loop — Conversaciones, Mensajes y Notificaciones

---

## Autenticación

Todas las rutas de este documento son privadas: requieren la cabecera `Authorization` con el token
JWT **tal cual**, sin el prefijo `Bearer`.

```
Authorization: <TOKEN_JWT>
```

Si falta o no es válido, la respuesta es `401` con uno de estos mensajes:

| Situación | `message` |
|---|---|
| Sin cabecera `Authorization` | `No se proporcionó un token de autenticación` |
| Token malformado o con otra firma | `Token de autenticación inválido` |
| Token vencido | `El token de autenticación ha expirado` |

---

## Conversaciones y Mensajes

### Listar mis conversaciones
- **Method:** `GET`
- **URL:** `/api/conversaciones`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** Las conversaciones en las que participa el usuario autenticado (como comprador o vendedor), ordenadas por actividad reciente. La respuesta viene dentro de `conversaciones`.

```json
{
  "message": "Conversaciones obtenidas correctamente",
  "conversaciones": [
    {
      "id": 1,
      "creado_en": "2026-12-10T10:30:00.000Z",
      "articulo_id": 1,
      "comprador_id": 2,
      "vendedor_id": 1,
      "articulo_titulo": "Camiseta Nike Negra",
      "articulo_foto": "articulo5.jpg",
      "articulo_estado": "PUBLICADO",
      "interlocutor_username": "anam",
      "ultimo_mensaje_en": "2026-12-10T10:35:00.000Z",
      "ultimo_mensaje_sin_leer": 1
    }
  ]
}
```

`interlocutor_username` es el username del **otro** participante y `ultimo_mensaje_en` es `null`
cuando la conversación todavía no tiene mensajes.

`ultimo_mensaje_sin_leer` vale **1** solo si el último mensaje lo envió la otra persona y sigue sin
leer; en cualquier otro caso vale **0** (incluida una conversación sin mensajes). Sirve para pintar
el punto de "no leído" en la bandeja sin tener que abrir cada hilo.

`articulo_foto` es la primera foto del artículo y se devuelve **para cualquier estado** (publicado,
vendido, retirado o en revisión). Es lo que permite que la bandeja muestre la miniatura de una prenda
que ya no está publicada; pedirla al catálogo no sirve para eso, porque el catálogo solo lista
artículos publicados.

`articulo_estado` es el estado del artículo (`PUBLICADO`, `VENDIDO`, `RETIRADO`, `EN_REVISION`,
`BORRADOR`). La bandeja lo usa para avisar en la fila cuando la prenda ya no está disponible.

### Mensajes sin leer

Hay dos reglas que se mueven juntas:

1. Al consultar el historial (`GET /:id/mensajes`), los mensajes **recibidos** de ese hilo se marcan
   como leídos (`leido_en` con fecha). Los que envió el propio usuario no se tocan.
2. Marcar una **notificación** como leída **no** cambia el estado de los mensajes: son dos relojes
   distintos, aunque el aviso hable del mismo mensaje.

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

- **Response (`201 Created`):** la conversación recién creada, dentro de `conversacion`.
- **Response (`200 OK`):** si ya existía una conversación de ese comprador sobre ese artículo, se
  devuelve la existente con `message: "Conversación ya existente"`. No se duplica.

```json
{
  "message": "Conversación iniciada correctamente",
  "conversacion": {
    "id": 21,
    "creado_en": "2026-12-13T16:00:00.000Z",
    "articulo_id": 1,
    "comprador_id": 3,
    "vendedor_id": 1
  }
}
```

- **Errores:**

| Código | `message` | Cuándo |
|---|---|---|
| `400` | `El identificador del artículo es obligatorio` | falta `articulo_id` o no es numérico |
| `404` | `Artículo no encontrado` | el artículo no existe |
| `400` | `No puedes abrir una conversación sobre tu propio artículo` | el usuario es el vendedor |

La conversación es **por artículo**: la misma persona puede tener una conversación distinta por cada
prenda del mismo vendedor, y reutiliza la que ya existe si vuelve a escribir sobre la misma.

---

### Obtener historial de mensajes de una conversación
- **Method:** `GET`
- **URL:** `/api/conversaciones/:id/mensajes`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** mensajes en orden cronológico, dentro de `mensajes`. La fecha del mensaje
  es `enviado_en`, y cada uno trae el `emisor_username`.

```json
{
  "message": "Mensajes obtenidos correctamente",
  "mensajes": [
    {
      "id": 1,
      "mensaje": "Hola, ¿sigue disponible?",
      "enviado_en": "2026-12-10T10:31:00.000Z",
      "leido_en": null,
      "conversacion_id": 1,
      "emisor_id": 2,
      "emisor_username": "anam"
    }
  ]
}
```

- **Errores:** `404 Conversacion no encontrada` si el `:id` no existe, y
  `403 No participas en esta conversación` si el usuario no es comprador ni vendedor de ese hilo.

**Efecto secundario:** la consulta marca como leídos los mensajes recibidos de ese hilo
(`leido_en` con fecha), que es lo que apaga el punto de "no leído" de la bandeja. Los mensajes
propios quedan como estaban.

---

### Enviar un mensaje en una conversación
- **Method:** `POST`
- **URL:** `/api/conversaciones/:id/mensajes`
- **Headers:**
  - `Authorization: <TOKEN_JWT>`
  - `Content-Type: application/json`
- **Body:**

```json
{
  "mensaje": "¿Sigue disponible la camiseta?"
}
```

- **Response (`201 Created`):** el mensaje guardado, dentro de `mensaje`.

```json
{
  "message": "Mensaje enviado correctamente",
  "mensaje": {
    "id": 41,
    "mensaje": "¿Sigue disponible la camiseta?",
    "enviado_en": "2026-12-13T16:05:00.000Z",
    "leido_en": null,
    "conversacion_id": 1,
    "emisor_id": 2,
    "emisor_username": "anam"
  }
}
```

- **Errores:** `400 El mensaje no puede estar vacío` (campo `mensaje` ausente o en blanco),
  `404 Conversacion no encontrada` y `403 No participas en esta conversación`.

**Efecto secundario:** cada mensaje crea una notificación `MENSAJE` para el otro participante y se
emite por socket. Si el aviso o el socket fallan, el mensaje **igual queda guardado** y la respuesta
no cambia.

---

## Tiempo real (socket)

El cliente se une a la sala de la conversación y escucha los eventos:

| Evento | Dirección | Cuándo |
|---|---|---|
| `conversacion:unirse` | cliente → servidor | al abrir un hilo; recibe el id de la conversación como valor único: `socket.emit('conversacion:unirse', idConversacion)` |
| `conversacion:unida` | servidor → cliente | confirmación del ingreso a la sala |
| `conversacion:error` | servidor → cliente | no se pudo unir (sin permiso o hilo inexistente) |
| `mensaje:nuevo` | servidor → cliente | mensaje nuevo en la sala `conversacion:<id>` y en `usuario:<id>` del destinatario |
| `notificaciones:leidas` | servidor → cliente | el usuario abrió un hilo, para que la campanita baje el contador |

---

## Notificaciones

### Listar mis notificaciones
- **Method:** `GET`
- **URL:** `/api/notificaciones`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** las notificaciones del usuario, dentro de `notificaciones`. El estado de
  lectura es `leido_en`: fecha cuando se leyó, `null` cuando está pendiente.

```json
{
  "message": "Notificaciones del usuario obtenidas correctamente",
  "notificaciones": [
    {
      "id": 1,
      "titulo": "Nuevo mensaje",
      "mensaje": "anam te escribió",
      "leido_en": null,
      "usuario_id": 1,
      "tipo": "MENSAJE",
      "referencia_id": 1,
      "creado_en": "2026-12-10T10:31:00.000Z"
    }
  ]
}
```

`referencia_id` es el id del recurso al que lleva el aviso: con `tipo: "MENSAJE"` es el id de la
conversación, así el cliente puede enlazar a `/mensajes/:referencia_id`.

---

### Marcar una notificación como leída
- **Method:** `PATCH`
- **URL:** `/api/notificaciones/:id/leer`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):**

```json
{
  "message": "Notificación marcada como leída",
  "notificacion": { "id": 1, "leido_en": "2026-12-13T16:10:00.000Z" }
}
```

- **Errores:** `404 Notificación no encontrada` y
  `403 No tienes permisos para realizar esta acción` si la notificación es de otro usuario.

---

### Marcar todas las notificaciones como leídas
- **Method:** `PATCH`
- **URL:** `/api/notificaciones/leer-todas`
- **Headers:** `Authorization: <TOKEN_JWT>`
- **Body:** Ninguno
- **Response (`200 OK`):** solo las que estaban pendientes.

```json
{
  "message": "Notificaciones pendientes marcadas como leídas",
  "marcadas": 3
}
```

> La ruta `/leer-todas` está declarada **antes** que `/:id/leer`: si se invierte el orden, Express
> interpreta `leer-todas` como un id y la ruta deja de funcionar.

---

[⬅️ Volver al índice principal](./README.md)
