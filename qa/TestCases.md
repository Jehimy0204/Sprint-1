# Plan de pruebas - Historias de Usuario

## Alcance
Pruebas de integración y funcionales sobre endpoints y flujo frontend ↔ backend:
- Registro/Login
- CRUD Proyectos (crear con archivos, listar, detalle)
- Comentarios y reacciones (básicos)
- Admin: gestión de usuarios (listar, crear, bloquear)

## Casos de prueba principales
1. **Registro exitoso**
   - Pasos: POST /api/auth/register con payload válido.
   - Resultado esperado: 201 Created, token en respuesta.

2. **Login con credenciales válidas**
   - Pasos: POST /api/auth/login
   - Esperado: 200 OK, token y datos de usuario.

3. **Crear proyecto con archivos válos**
   - Pasos: POST /api/projects (multipart) con token Bearer, 1-3 archivos <10MB.
   - Esperado: 201 Created, project with media array.

4. **Subir archivo >10MB (rechazo)**
   - Pasos: intentar subir archivo >10MB
   - Esperado: 400 Bad Request con mensaje de error.

5. **Admin lista usuarios**
   - Pasos: GET /api/admin/users con token admin.
   - Esperado: 200 OK con listado.

6. **Bloquear usuario (admin)**
   - Pasos: PATCH /api/admin/users/:id/block
   - Esperado: 200 OK, is_blocked toggled. Usuario bloqueado no puede loguear.

## Criterios de aceptación
- Cobertura de pruebas manuales documentada en el informe de pruebas.
- Todos los endpoints devuelven códigos de estado correctos según las historias de usuario.
