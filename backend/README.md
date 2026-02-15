# Sistema de Gestión de Citas Médicas - Backend

Backend completo con Node.js, Express y MongoDB usando tu esquema exacto de base de datos.

## 🚀 Instalación Rápida

```bash
npm install
node seed.js
npm run dev
```

## 📊 Estructura de la Base de Datos

### Usuarios
- nombre, apellido, email, password (encriptado), rol, activo

### Pacientes  
- nombre, apellido, cedula (único), fecha_nacimiento, genero, ciudad, direccion, telefono, email, activo

### Especialidades
- codigo (único, MAYÚSCULAS), nombre, descripcion, activo

### Citas
- codigo (único, MAYÚSCULAS), descripcion, id_paciente (ref), id_especialidad (ref), fecha, hora, estado

## 📧 Usuarios de Prueba

- **Admin:** admin@sistema.com / 123456
- **Usuario:** usuario@test.com / 123456

## 📡 Endpoints

### Auth (públicos)
- POST `/api/auth/login`
- POST `/api/auth/registro`
- GET `/api/auth/perfil` (requiere token)

### Pacientes (requieren token)
- GET `/api/pacientes` - Listar
- POST `/api/pacientes` - Crear
- GET `/api/pacientes/:id` - Ver uno
- PUT `/api/pacientes/:id` - Actualizar
- DELETE `/api/pacientes/:id` - Eliminar (soft)

### Especialidades (requieren token)
- GET `/api/especialidades` - Listar
- POST `/api/especialidades` - Crear
- GET `/api/especialidades/:id` - Ver una
- PUT `/api/especialidades/:id` - Actualizar  
- DELETE `/api/especialidades/:id` - Eliminar (soft)

### Citas (requieren token)
- GET `/api/citas` - Listar
- POST `/api/citas` - Crear
- GET `/api/citas/:id` - Ver una
- PUT `/api/citas/:id` - Actualizar
- DELETE `/api/citas/:id` - Eliminar
- GET `/api/citas/paciente/:pacienteId` - Por paciente

## 🧪 Probar con Postman

Ver archivo `GUIA_POSTMAN.txt` con ejemplos completos de todos los endpoints.

## ✅ Características

- ✅ Autenticación JWT
- ✅ Validación de datos únicos (cedula, email, códigos)
- ✅ Relaciones entre colecciones
- ✅ Soft delete (pacientes, especialidades)
- ✅ Conversión automática a mayúsculas (códigos)
- ✅ Encriptación de contraseñas
- ✅ Prevención de citas duplicadas

## 🔧 Tecnologías

- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- CORS habilitado
