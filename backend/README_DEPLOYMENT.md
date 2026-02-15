# 🚀 Guía de Despliegue - Backend Sistema de Citas Médicas

## 📋 Requisitos Previos

- Node.js 18+
- MongoDB (local o en la nube)
- Cuenta en Vercel/Render/Railway

## 🔧 Variables de Entorno

Crear archivo `.env` con:
```env
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/sistema_citas
JWT_SECRET=secreto_super_seguro_para_jwt_min_32_caracteres
JWT_EXPIRE=30d
PORT=5000
```

## 🌐 Opciones de Despliegue

### Opción 1: Vercel (Recomendado)

1. **Instalar Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login en Vercel:**
   ```bash
   vercel login
   ```

3. **Desplegar:**
   ```bash
   vercel --prod
   ```

4. **Configurar variables de entorno en Vercel Dashboard:**
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRE`

### Opción 2: Render

1. **Crear cuenta en [Render](https://render.com)**
2. **Conectar repositorio GitHub**
3. **Crear Web Service:**
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
4. **Configurar variables de entorno**

### Opción 3: Railway

1. **Instalar Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login y desplegar:**
   ```bash
   railway login
   railway up
   ```

## 📊 Endpoints Disponibles

### Autenticación
```
POST /api/auth/login
POST /api/auth/registro
GET  /api/auth/perfil
```

### Pacientes
```
GET    /api/pacientes
GET    /api/pacientes/:id
POST   /api/pacientes
PUT    /api/pacientes/:id
DELETE /api/pacientes/:id
```

### Especialidades
```
GET    /api/especialidades
GET    /api/especialidades/:id
POST   /api/especialidades
PUT    /api/especialidades/:id
DELETE /api/especialidades/:id
```

### Citas
```
GET    /api/citas
GET    /api/citas/:id
POST   /api/citas
PUT    /api/citas/:id
DELETE /api/citas/:id
GET    /api/citas/paciente/:pacienteId
```

## 🔑 Usuarios por Defecto

### Admin
- **Email:** admin@sistema.com
- **Password:** admin123

### Doctor
- **Email:** doctor@sistema.com  
- **Password:** doctor123

## ✅ Verificación Post-Despliegue

1. **Probar API base:**
   ```bash
   GET https://tu-url.vercel.app/
   ```

2. **Probar login:**
   ```bash
   POST https://tu-url.vercel.app/api/auth/login
   {
     "email": "admin@sistema.com",
     "password": "admin123"
   }
   ```

3. **Probar endpoints protegidos con token:**
   ```bash
   GET https://tu-url.vercel.app/api/pacientes
   Authorization: Bearer [token]
   ```

## 🐛 Troubleshooting

### Error 500: Conexión MongoDB
- Verificar `MONGODB_URI` correcta
- Asegurar IP whitelist en MongoDB Atlas

### Error 401: No autorizado
- Verificar `JWT_SECRET` configurado
- Revisar formato del token

### Error 404: Ruta no encontrada
- Verificar URL completa con `/api/`

## 📱 Frontend Connection

Una vez desplegado, usa la URL en tu frontend:
```javascript
const API_URL = 'https://tu-backend.vercel.app/api';
```

## 🔄 Datos Iniciales

El sistema automáticamente crea:
- 2 usuarios (admin, doctor)
- 5 especialidades médicas
- 3 pacientes de ejemplo

## 📝 Notas Importantes

- Los deletes son lógicos (cambian `activo: false`)
- Las contraseñas se encriptan automáticamente
- Todos los endpoints (excepto auth) requieren token
- El sistema incluye validación de ObjectIds
