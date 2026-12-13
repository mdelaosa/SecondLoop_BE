# API Second_Loop — Usuarios

---

## Perfil propio

### Recuperar el perfil del usuario autenticado
- **Method:** `GET`
- **URL:** `/api/usuarios/perfil`
- **Headers:** `Authorization: <TOKEN>` *(Cualquier rol autenticado)*
- **Body:** Ninguno
- **Response (`200 OK`):**
  ```json
  {
    "message": "Perfil obtenido correctamente",
    "usuario": {
      "id": 1,
      "nombre": "Marlen",
      "apellidos": "Andrade",
      "username": "marlenandrade",
      "email": "marlenandrade@mail.com",
      "foto": "https://example.com/foto.jpg",
      "localizacion": "Madrid",
      "codigo_postal": "28001",
      "rol": "USUARIO",
      "esta_activo": 1
    }
  }
  ```
- **Errores:**
  - `404 Not Found`: El usuario no existe.
  - `401 Unauthorized`: No se proporcionó un token.
  - `403 Forbidden`: El token no es válido.

### Actualizar el perfil del usuario autenticado
- **Method:** `PUT`
- **URL:** `/api/usuarios/perfil`
- **Headers:** `Authorization: <TOKEN>` *(Cualquier rol autenticado)*
- **Body (JSON):**
  ```json
  {
    "nombre": "Marlen",
    "apellidos": "Andrade",
    "username": "marlenandrade",
    "email": "marlenandrade@mail.com",
    "foto": "https://example.com/foto.jpg"
  }
  ```
- **Campos:** `nombre`, `apellidos`, `username`, `email` y `foto`.
- **Response (`200 OK`):**
  ```json
  {
    "message": "Perfil actualizado correctamente",
    "usuario": {
      "id": 1,
      "nombre": "Marlen",
      "apellidos": "Andrade",
      "username": "marlenandrade",
      "email": "marlenandrade@mail.com",
      "foto": "https://example.com/foto.jpg",
      "localizacion": "Madrid",
      "codigo_postal": "28001",
      "rol": "USUARIO",
      "esta_activo": 1
    }
  }
  ```
- **Errores:**
  - `400 Bad Request`: Puede producirse por restricciones de duplicados o datos inválidos en la base de datos.
  - `401 Unauthorized`: No se proporcionó un token.
  - `403 Forbidden`: El token no es válido.

### Desactivar el perfil del usuario autenticado
- **Method:** `DELETE`
- **URL:** `/api/usuarios/perfil`
- **Headers:** `Authorization: <TOKEN>` *(Cualquier rol autenticado)*
- **Body:** Ninguno
- **Response (`200 OK`):**
  ```json
  {
    "message": "Perfil borrado correctamente",
    "usuario": {
      "id": 1,
      "nombre": "Marlen",
      "apellidos": "Andrade",
      "username": "marlenandrade",
      "email": "marlenandrade@mail.com",
      "foto": "https://example.com/foto.jpg",
      "localizacion": "Madrid",
      "codigo_postal": "28001",
      "rol": "USUARIO",
      "esta_activo": 1
    }
  }
  ```
- **Nota:** Esta operación realiza una desactivación lógica; el usuario no se elimina físicamente. El usuario devuelto conserva su estado anterior dentro de la respuesta porque proviene de `req.usuario`.

---

## Administración de usuarios

### Listar todos los usuarios
- **Method:** `GET`
- **URL:** `/api/usuarios`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR`)*
- **Response (`200 OK`):**
  ```json
  {
    "message": "Usuarios obtenidos correctamente",
    "usuarios": [
      {
        "id": 5,
        "nombre": "Usuario",
        "apellidos": "Ejemplo",
        "username": "usuarioejemplo",
        "email": "usuario@example.com",
        "rol": "USUARIO",
        "foto": null,
        "localizacion": "Madrid",
        "codigo_postal": "28001",
        "esta_activo": 1,
        "creado_en": "2026-11-20T10:15:00.000Z"
      }
    ]
  }
  ```
- **Notas:** incluye también los usuarios desactivados (`esta_activo: 0`) y nunca devuelve la contraseña. Ordenados del alta más reciente a la más antigua.
- **Errores:**
  - `401 Unauthorized`: No se envía el token.
  - `403 Forbidden`: El token no es válido o el usuario autenticado no tiene rol `ADMINISTRADOR`.

### Cambiar el estado activo de un usuario
- **Method:** `PATCH`
- **URL:** `/api/usuarios/:id/estado`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR` o `MODERADOR`)*
- **Body (JSON):**
  ```json
  {
    "estado": 0
  }
  ```
- **Valores válidos:**
  - `1`: Usuario activo.
  - `0`: Usuario desactivado.
- **Response (`200 OK`):**
  ```json
  {
    "message": "Estado del usuario actualizado correctamente",
    "usuario": {
      "id": 5,
      "nombre": "Usuario",
      "apellidos": "Ejemplo",
      "username": "usuarioejemplo",
      "email": "usuario@example.com",
      "foto": null,
      "localizacion": "Madrid",
      "codigo_postal": "28001",
      "rol": "USUARIO",
      "esta_activo": 0
    }
  }
  ```
- **Errores:**
  - `400 Bad Request`: El estado no es `0` ni `1`.
  - `403 Forbidden`: El usuario autenticado no tiene rol `ADMINISTRADOR` o `MODERADOR`.
  - `404 Not Found`: El usuario identificado por `:id` no existe.

### Cambiar el rol de un usuario
- **Method:** `PATCH`
- **URL:** `/api/usuarios/:id/rol`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR`)*
- **Body (JSON):**
  ```json
  {
    "rol": "MODERADOR"
  }
  ```
- **Roles disponibles:**
  - `USUARIO`
  - `MODERADOR`
  - `ADMINISTRADOR`
- **Response (`200 OK`):**
  ```json
  {
    "message": "Rol del usuario actualizado correctamente",
    "usuario": {
      "id": 5,
      "nombre": "Usuario",
      "apellidos": "Ejemplo",
      "username": "usuarioejemplo",
      "email": "usuario@example.com",
      "foto": null,
      "localizacion": "Madrid",
      "codigo_postal": "28001",
      "rol": "MODERADOR",
      "esta_activo": 1
    }
  }
  ```
- **Errores:**
  - `403 Forbidden`: El usuario autenticado no tiene rol `ADMINISTRADOR`.
  - `404 Not Found`: El usuario identificado por `:id` no existe.

---

## Perfil público

### Recuperar el perfil público de un usuario
- **Method:** `GET`
- **URL:** `/api/usuarios/:id`
- **Headers:** No requiere *(Público)*
- **Body:** Ninguno
- **Response (`200 OK`):**
  ```json
  {
    "message": "Perfil obtenido correctamente",
    "usuario": {
      "id": 5,
      "username": "usuarioejemplo",
      "foto": null,
      "localizacion": "Madrid",
      "creado_en": "2026-11-20T10:15:00.000Z"
    }
  }
  ```
- **Notas:** solo devuelve datos públicos; nunca el nombre real, email, código postal, rol ni contraseña.
- **Errores:**
  - `404 Not Found`: El usuario no existe o está desactivado.

---

## Artículos de un usuario

### Recuperar los artículos publicados por un usuario
- **Method:** `GET`
- **URL:** `/api/usuarios/:id/articulos`
- **Headers:** No requiere *(Público)*
- **Body:** Ninguno
- **Response (`200 OK`):**
  ```json
  {
    "message": "Artículos del usuario obtenidos correctamente",
    "articulos": [
      {
        "id": 1,
        "titulo": "Cazadora vaquera vintage",
        "descripcion": "Cazadora vaquera azul clásico, apenas usada.",
        "precio": "25.50",
        "talla": "M",
        "genero": "UNISEX",
        "marca": "Levi's",
        "estado_conservacion": "COMO_NUEVO",
        "estado": "PUBLICADO",
        "publicado_en": "2026-11-20T10:15:00.000Z",
        "categoria_id": 1,
        "categoria_nombre": "Chaquetas",
        "vendedor_id": 5,
        "fotos": [
          { "id": 1, "imagen": "http://localhost:3000/images/cazadora.jpg" }
        ]
      }
    ]
  }
  ```
- **Notas:** solo devuelve artículos en estado `PUBLICADO`, del más reciente al más antiguo, con `categoria_nombre` y el array `fotos`. Si el usuario está desactivado, la lista llega vacía. Para ver todos los estados de los artículos propios, usa `GET /api/articulos/propios`.
- **Errores:**
  - `404 Not Found`: El usuario identificado por `:id` no existe.
  
---

[⬅️ Volver al índice principal](./README.md)
