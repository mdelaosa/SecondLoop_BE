# Second Loop - Backend API

API REST desarrollada con Node.js, Express y MySQL para el proyecto final del Máster en Full Stack Developer de la UNIR que consiste en el desarrollo de una plataforma de compra-venta de artículos de segunda mano. 

---

## 📋 Requisitos previos

Antes de empezar, asegúrate de tener instalado en tu equipo:
* **Node.js** (v22.9 o superior)
* **pnpm** 
* **MySQL Server** y **MySQL Workbench**

---

## 🚀 Instalación y configuración inicial

1. **Clona el repositorio y muévete a la rama de desarrollo (develop):**
   ```bash
   git clone https://github.com/mdelaosa/SecondLoop_BE.git second_loop_be
   cd second_loop_be
   git checkout develop
   ```

2. **Instala las dependencias del proyecto:**
   ```bash
   pnpm install
   ```

3. **Configura las variables de entorno:**
   * Duplica el archivo `.env.example` en la raíz del proyecto y renómbralo a **`.env`**.
   * Abre `.env` y rellena tu contraseña local de MySQL:
   ```env
   PORT=3000

   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=tu_contraseña_de_mysql
   DB_NAME=second_loop_db
   DB_PORT=3306
   JWT_SECRET=una_clave_secreta_muy_segura_para_el_master
   ```
4. **Estructura de carpetas del proyecto:**

  ```text
  second_loop_be/
  ├── node_modules/              <-- (Ignorado en Git) Librerías instaladas
  ├── public/
  │   ├── images/                <-- Imagenes subidas desde el front
  ├── src/
  │   ├── config/
  │   │   └── db.js              <-- Conexión a la base de datos MySQL (Pool de conexiones)
  │   ├── constants/
  │   │   └── enums.js           <-- Vuestros ENUMs en mayúsculas (Roles, Estados)
  │   ├── models/                <-- Consultas SQL (SELECT, INSERT, UPDATE, DELETE)
  │   │   └── *.model.js
  │   ├── controllers/           <-- Lógica de negocio, roles y respuestas HTTP
  │   │   └── *.controller.js
  │   ├── routes/                <-- Definición de URLs (endpoints de la API)
  │   │   ├── api.routes.js
  │   │   └── *.routes.js
  │   ├── middlewares/           <-- Seguridad JWT, validación de datos y control de roles
  │   │   └── *.middleware.js
  │   └── app.js                 <-- Configuración de Express donde se unen todas las rutas
  ├── .env                       <-- (Ignorado en Git) Contraseñas de MySQL y claves secretas
  ├── .env.example               <-- Archivo de ejemplo para el fichero de entorno
  ├── .gitignore                 <-- Archivo que oculta node_modules y .env a Git
  ├── index.js                   <-- Punto de entrada que arranca el servidor (app.listen)
  └── package.json               <-- Metadatos y lista de dependencias del proyecto

   Nota: Los archivos .gitkeep dentro de las carpetas se pueden borrar
  ```

5. **Crea la base de datos local (`second_loop_db`):**
   * Abre **MySQL Workbench** y conéctate a tu servidor local.
   * Ejecuta el script **`src/database/second_loop_schema.sql`** (`File > Run SQL Script...`) para crear automáticamente la base de datos y sus tablas.
   * Cuando cambie el esquema, vuelve a ejecutar el mismo script: las tablas se crean con `IF NOT EXISTS` y los cambios posteriores (índices y longitud de columnas) se aplican solo si faltan, así que una segunda pasada no borra ni modifica datos.
   *(Nota: El archivo `database/second_loop_db.mwb` contiene el diagrama visual EER).*

---

## ▶️ Arrancar el servidor

* **Modo desarrollo** (reinicio automático al guardar cambios):
  ```bash
  pnpm dev
  ```
* **Modo producción:**
  ```bash
  pnpm start
  ```
El servidor escuchará por el puerto definido en la variable PORT del fichero de entorno y por defecto en `http://localhost:3000`.

### Mensajes sin leer

`GET /api/conversaciones` incluye `ultimo_mensaje_sin_leer` en cada conversación: es
1 solo si el último mensaje lo envió otra persona y sigue sin leer; en caso contrario es 0.
Al consultar `GET /api/conversaciones/:id/mensajes`, los mensajes recibidos de ese hilo
se marcan como leídos, pero no los enviados por el propio usuario. Marcar una
notificación como leída no cambia el estado de los mensajes.

---

## 🌿 Flujo de trabajo en Git (Equipo)

* **`main`**: Rama de producción limpia (intocable hasta la entrega final).
* **`develop`**: Rama principal de integración y pruebas del equipo.
* **Para añadir una tarea nueva:**
  1. Actualiza tu rama `develop` local (`git checkout develop` y `git pull origin develop`).
  2. Crea una rama nueva (`git checkout -b feature/nombre-de-tu-tarea`).
  3. Sube tus cambios y abre un **Pull Request apuntando siempre hacia `develop`**.

---

## Endpoints de la API

Todas las rutas tienen como prefijo base `/api`. Haz clic en cada módulo para consultar el detalle de sus endpoints, cabeceras, parámetros y ejemplos de respuesta:

| Módulo | Descripción | Documentación |
| :--- | :--- | :--- |
| **Auth** | Registro e inicio de sesión (JWT). | [Ver endpoints](./README_auth.md) |
| **Usuarios y Valoraciones** | Gestión de perfil de usuarios y valoraciones. | [Ver endpoints](./README_usuarios.md) |
| **Categorías** | Consulta y administración del catálogo de categorías. | [Ver endpoints](./README_categorias.md) |
| **Artículos** | Publicación, filtros, estados, galería de fotos y favoritos. | [Ver endpoints](./README_articulos.md) |
| **Reportes y Moderación** | Denuncias de contenido y acciones de moderación. | [Ver endpoints](./README_reportes.md) |
| **Conversaciones y notificaciones** | Conversaciones entre usuarios y notificaciones. | [Ver endpoints](./README_conversaciones.md) |
| **Estadísticas (Admin)** | Métricas globales, salud de la comunidad y gráfica semestral. | [Ver endpoints](./README_estadisticas.md) |

---

## 🙏 Créditos y Atribución

Este proyecto ha sido inicializado utilizando la plantilla base [express-init-template](https://github.com/mariogiron/express-init-template) desarrollada por el profesor **Mario Girón** (UNIR), bajo licencia MIT.

