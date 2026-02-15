const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/database');
const inicializarDatosProduccion = require('./config/productionSeed');

dotenv.config();
connectDB();

// Inicializar datos de producción si es necesario
inicializarDatosProduccion();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/pacientes', require('./routes/pacienteRoutes'));
app.use('/api/especialidades', require('./routes/especialidadRoutes'));
app.use('/api/citas', require('./routes/citaRoutes'));

app.get('/', (req, res) => {
  res.json({
    success: true,
    mensaje: 'API Sistema de Gestión de Citas Médicas',
    version: '1.0.0',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login',
        registro: 'POST /api/auth/registro',
        perfil: 'GET /api/auth/perfil'
      },
      pacientes: {
        listar: 'GET /api/pacientes',
        obtener: 'GET /api/pacientes/:id',
        crear: 'POST /api/pacientes',
        actualizar: 'PUT /api/pacientes/:id',
        eliminar: 'DELETE /api/pacientes/:id'
      },
      especialidades: {
        listar: 'GET /api/especialidades',
        obtener: 'GET /api/especialidades/:id',
        crear: 'POST /api/especialidades',
        actualizar: 'PUT /api/especialidades/:id',
        eliminar: 'DELETE /api/especialidades/:id'
      },
      citas: {
        listar: 'GET /api/citas',
        obtener: 'GET /api/citas/:id',
        crear: 'POST /api/citas',
        actualizar: 'PUT /api/citas/:id',
        eliminar: 'DELETE /api/citas/:id',
        porPaciente: 'GET /api/citas/paciente/:pacienteId'
      }
    }
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    mensaje: 'Ruta no encontrada'
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    mensaje: 'Error en el servidor',
    error: err.message
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});
