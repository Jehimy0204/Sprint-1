# Proyecto Historias de Usuario — Full-stack (Ready to GitHub)

Este repositorio contiene todo lo necesario para subir a GitHub y desplegar el proyecto: **Frontend**, **Backend**, y **QA** artefactos.

## Estructura
- `/backend` — Node.js (Express) + Sequelize scaffold (migrations, endpoints, admin, auth)
- `/frontend` — Vite + React + Tailwind minimal app (formularios, validaciones y conexión a API)
- `/qa` — Casos de prueba, plantillas de bug report y plantilla de informe de pruebas

## Roles y entregables
1. **Diseñador Interfaces, mockups y validación UX**
   - En `/frontend/src/App.jsx` encontrarás componentes y comentarios con mockups y checklist UX.
   - Recomendación: mejorar con Figma o agregar assets en `/frontend/public/mockups`.

2. **Frontend — Formularios, validaciones, conexión a API**
   - Formulario de registro, login, creación de proyecto con validaciones cliente.
   - API client en `src/App.jsx` (clase Api) apuntando a `http://localhost:3000/api` por defecto o a `VITE_API_URL` en `.env`.

3. **Backend — Modelos, endpoints REST, lógica de negocio**
   - Ver `/backend` con migraciones (`migrations/schema.sql`), `scripts/run-migrations.js`, `scripts/seed-admin.js`.
   - Endpoints: `/api/auth`, `/api/projects`, `/api/admin`.

4. **QA — Casos de prueba, validaciones, informes de errores**
   - Ver `/qa` para test cases, bug report y test results template.

## Cómo ejecutar localmente (Docker)
1. Copiar `.env.example` en `/backend/.env` y en `/frontend/.env.example` si hace falta.
2. En la raíz `/backend`, ejecutar:
   ```bash
   docker compose up --build
   ```
   - Esto levantará Postgres y la app backend en el puerto 3000.
3. Crear admin (si es necesario):
   ```bash
   cd backend
   ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=Admin123! npm run seed-admin
   ```
4. Levantar frontend (en otra terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## CI (GitHub Actions)
Se incluye workflow simple en `.github/workflows/ci.yml` que ejecuta `npm test` en `/backend`.

---
Puedes subir directamente esta carpeta `project-complete` a GitHub. Si quieres, preparo el repo y creo el PR en tu cuenta (necesito un token) o puedo subirlo a un repositorio público que cree temporalmente.
