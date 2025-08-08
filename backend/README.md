# Backend Sprint 1 — Ready-to-upload scaffold

**Stack:** Node.js (Express) + Sequelize + Postgres (Docker Compose)

## Qué incluye
- Models: users, projects, project_media, comments, reactions, password_reset_tokens
- Basic auth (register, login), JWT middleware
- CRUD endpoints for projects, media upload (multer), comments and reactions
- OpenAPI (openapi.yaml)
- SQL migrations (simple schema file) + migration runner
- Tests (jest + supertest) templates
- `docker-compose.yml` para levantar Postgres + app

## Instrucciones rápidas
1. Copia `.env.example` a `.env` y ajusta variables.
2. Levanta con Docker Compose:
   ```
   docker compose up --build
   ```
   El servicio ejecutará migraciones y arranca en `http://localhost:3000`.

3. Endpoints principales:
   - `POST /api/auth/register` — registrar
   - `POST /api/auth/login` — login
   - `POST /api/projects` — crear proyecto (multipart)
   - `GET /api/projects` — listar
   - `GET /api/projects/:id` — detalle

4. Para ejecutar tests:
   ```
   npm install
   npm test
   ```

## Archivos importantes
- `openapi.yaml` — especificación OpenAPI
- `migrations/schema.sql` — esquema SQL
- `app.js` — punto de entrada
- `src/models` — modelos Sequelize
- `src/routes` — rutas principales
- `tests` — tests de ejemplo

Si quieres que además implemente el frontend mínimo o despliegue en Heroku/GCP, dímelo y lo agrego.


## New utilities added
- `scripts/seed-admin.js` — crea/actualiza usuario admin con password tomado de `ADMIN_PASSWORD` env var.
- `src/middleware/auth.js` — JWT authentication middleware.
- `src/routes/admin.js` — endpoints admin (list users, create user, block/unblock).

### Seed admin
Después de correr migraciones:
```
ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=Admin123! npm run seed-admin
```
