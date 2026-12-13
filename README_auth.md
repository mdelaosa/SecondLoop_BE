# API Second_Loop — Autenticación

---

## Registro

### Registrar un nuevo usuario
- **Method:** `POST`
- **URL:** `/api/auth/registro`
- **Headers:** `Content-Type: multipart/form-data` *(Público; también se acepta JSON sin archivo)*
- **Archivo opcional:** enviar la foto del perfil en el campo `imagenes`. La foto se guarda después de comprobar que el email y el username estén disponibles.
- **Body (JSON, si no se adjunta archivo):**
  ```json
  {
    "nombre": "Marlen",
    "apellidos": "Andrade",
    "username": "marlenandrade",
    "email": "marlenandrade@mail.com",
    "password": "Abc123456!",
    "foto": "https://example.com/foto.jpg",
    "localizacion": "Madrid",
    "codigo_postal": "28001"
  }
  ```
- **Campos:**
  - `nombre`: Nombre del usuario.
  - `apellidos`: Apellidos del usuario.
  - `username`: Nombre público del usuario.
  - `email`: Correo electrónico único del usuario.
  - `password`: Contraseña que se almacenará cifrada con `bcrypt`.
  - `foto`: URL o ruta de la foto del usuario. Puede ser `null`.
  - `localizacion`: Localización del usuario. Puede ser `null`.
  - `codigo_postal`: Código postal del usuario. Puede ser `null`.
- **Response (`201 Created`):**
  ```json
  {
    "message": "Usuario registrado correctamente",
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
  - `400 Bad Request`: El username/email ya está registrado.
  - `500 Internal Server Error`: Error inesperado durante el registro.

---

## Inicio de sesión

### Autenticar un usuario
- **Method:** `POST`  
- **URL:** `/api/auth/login`
- **Headers:** `Content-Type: application/json` *(Público)*
- **Body (JSON):**
  ```json
  {
    "email": "admin@secondloop.com",
    "password": "Abc123456!"
  }
  ```
- **Campos:**
  - `email`: Correo electrónico del usuario registrado.
  - `password`: Contraseña sin cifrar introducida por el usuario.
- **Response (`200 OK`):**
  ```json
  {
    "message": "Login exitoso",
    "token": "<JWT>"
  }
  ```
- **Datos del token:**
  - Contiene el identificador del usuario en el campo `id`.
  - Tiene una duración de `1h`.
  - Se firma con la variable de entorno `JWT_SECRET`.
- **Errores:**
  - `401 Unauthorized`: El email no existe o la contraseña es incorrecta.
    ```json
    {
      "message": "Email o contraseña incorrectos"
    }
    ```
  - `401 Unauthorized`: El usuario está desactivado.
    ```json
    {
      "message": "Usuario desactivado"
    }
    ```
  - `500 Internal Server Error`: Error inesperado durante el inicio de sesión.

---

## Uso del token

Las rutas protegidas requieren enviar el token JWT en el encabezado `Authorization`:

```http
Authorization: <JWT>
```

El middleware de autenticación verifica el token, recupera el usuario asociado y comprueba que exista y esté activo. Si la validación es correcta, añade los datos del usuario a `req.usuario` para que puedan utilizarlos los controladores y middlewares siguientes.

### Errores del middleware de autenticación
- `401 Unauthorized`: No se proporcionó un token.
- `403 Forbidden`: El token no es válido o ha caducado.
- `404 Not Found`: El usuario asociado al token no existe.
- `404 Not Found`: El usuario asociado al token está desactivado.

---

[⬅️ Volver al índice principal](./README.md)
