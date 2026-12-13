# API Second_Loop — Categorías

---

## Categorías

### Recuperar todas las categorías
- **Method:** `GET`
- **URL:** `/api/categorias`
- **Headers:** No requiere *(Público)*
- **Body:** Ninguno
- **Response (`200 OK`):** Array de objetos con todas las categorías ordenadas alfabéticamente.

### Recuperar una categoría por ID
- **Method:** `GET`
- **URL:** `/api/categorias/:idCategoria`
- **Headers:** No requiere *(Público)*
- **Body:** Ninguno
- **Response (`200 OK`):** Objeto con los datos de la categoría solicitada.

### Crear una nueva categoría
- **Method:** `POST`
- **URL:** `/api/categorias`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR`)*
- **Body (JSON):**
  ```json
  {
    "nombre": "Ropa Deportiva"
  }
  ```
- **Response (`201 Created`):** Objeto con los datos de la nueva categoría.

### Actualizar los datos de una categoría
- **Method:** `PUT`
- **URL:** `/api/categorias/:idCategoria`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR`)*
- **Body (JSON):**
  ```json
  {
    "nombre": "Moda Deportiva"
  }
  ```
- **Response (`200 OK`):** Objeto con los datos de la categoría actualizada.

### Borrar una categoría
- **Method:** `DELETE`
- **URL:** `/api/categorias/:idCategoria`
- **Headers:** `Authorization: <TOKEN>` *(Rol: `ADMINISTRADOR`)*
- **Body:** Ninguno
- **Response (`200 OK`):** Mensaje de confirmación y objeto con los datos de la categoría eliminada. *(Devuelve `400 Bad Request` si tiene artículos asociados)*.

---

[⬅️ Volver al índice principal](./README.md)
