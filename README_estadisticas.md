# API Second_Loop — Estadísticas

---

## Estadísticas

### Obtener resumen general de estadísticas para panel de administración
- **Method:** `GET`
- **URL:** `/api/estadisticas`
- **Headers:** `Authorization: Bearer <TOKEN_JWT>` *(Solo administradores)*
- **Body:** Ninguno
- **Response (`200 OK`):** Objeto con los contadores globales, salud de la comunidad (últimos 30 días) y evolución mensual de los últimos 6 meses.

```json
{
  "articulos_publicados": 18,
  "articulos_vendidos": 9,
  "usuarios_activos": 12,
  "reportes_gestionados": 4,
  "porcentaje_contenido_seguro": 96.5,
  "valoracion_media": 4.8,
  "grafica_ultimos_6_meses": [
    { "mes": "Jul 2026", "publicados": 2, "vendidos": 1 },
    { "mes": "Ago 2026", "publicados": 3, "vendidos": 0 },
    { "mes": "Sep 2026", "publicados": 1, "vendidos": 2 },
    { "mes": "Oct 2026", "publicados": 4, "vendidos": 1 },
    { "mes": "Nov 2026", "publicados": 2, "vendidos": 1 },
    { "mes": "Dic 2026", "publicados": 6, "vendidos": 4 }
  ]
}
```

---

[⬅️ Volver al índice principal](./README.md)
