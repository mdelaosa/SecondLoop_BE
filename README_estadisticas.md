# API Second_Loop — Estadísticas

---

## Estadísticas

### Obtener resumen general de estadísticas para panel de administración
- **Method:** `GET`
- **URL:** `/api/estadisticas`
- **Headers:** `Authorization: Bearer <TOKEN_JWT>` *(Solo administradores)*
- **Body:** Ninguno
- **Response (`200 OK`):** Objeto con los contadores globales de artículos publicados, artículos vendidos, usuarios activos y reportes gestionados.

```json
{
  "articulos_publicados": 12,
  "articulos_vendidos": 4,
  "usuarios_activos": 8,
  "reportes_gestionados": 3
}
```
