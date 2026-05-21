# ⚽ FutbolStats Pro — API Node.js/Express

API REST para gestión de tablas de posiciones de fútbol, con PostgreSQL, Docker y CI/CD automatizado.

## 👥 Equipo

| Rol | Nombre |
|-----|--------|
| Desarrollador 1 | _(completar)_ |
| Desarrollador 2 | _(completar)_ |

---

## 🐛 Los 7 Errores Corregidos

| # | Archivo | Error | Corrección |
|---|---------|-------|-----------|
| 1 | `src/config/db.js` | Fallback con `localhost` falla dentro del contenedor | Cambiado a `db_futbol` (nombre del servicio Docker) |
| 2 | `tests/app.test.js` | Validación de `NODE_ENV` rompía el pipeline de CI | Eliminada del test; responsabilidad del entorno CI |
| 3 | `Dockerfile` | Imagen `node:14` obsoleta y pesada | Cambiado a `node:24-slim` |
| 4 | `Dockerfile` | `EXPOSE 8080` no coincide con el puerto de la app (3000) | Corregido a `EXPOSE 3000` |
| 5 | `docker-compose.yml` | `DATABASE_URL` usaba `localhost` (inválido entre contenedores) | Cambiado a `db_futbol` |
| 6 | `docker-compose.yml` | Volumen de Postgres apuntaba a `/data/db` (ruta de MongoDB) | Corregido a `/var/lib/postgresql/data` |
| 7 | `.github/workflows/ci.yml` | El archivo no existía | Creado con servicio Postgres, `NODE_ENV=test` y `DATABASE_URL` |

---

## 🚀 Levantar localmente con Docker

```bash
docker-compose up --build
```

La API estará disponible en: `http://localhost:3000`

## 🧪 Ejecutar tests

```bash
# Requiere Postgres local corriendo en puerto 5432
DATABASE_URL=postgresql://postgres:password123@localhost:5432/futbol_db npm test
```

## 📡 Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/health` | Estado del servidor y BD |
| GET | `/api/posiciones` | Tabla de posiciones ordenada |

## 🏗️ Arquitectura

Ver `arquitectura.png` en la raíz del repositorio.
