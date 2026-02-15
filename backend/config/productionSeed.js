const mongoose = require('mongoose');
const Usuario = require('../models/Usuario');
const Paciente = require('../models/Paciente');
const Especialidad = require('../models/Especialidad');
const Cita = require('../models/Cita');

// Datos quemados para producción
const datosProduccion = {
  usuarios: [
    {
      nombre: 'Admin',
      apellido: 'Sistema',
      email: 'admin@sistema.com',
      password: 'admin123',
      rol: 'admin'
    },
    {
      nombre: 'Doctor',
      apellido: 'Ejemplo',
      email: 'doctor@sistema.com',
      password: 'doctor123',
      rol: 'usuario'
    }
  ],
  especialidades: [
    {
      codigo: 'CARD',
      nombre: 'Cardiología',
      descripcion: 'Especialidad médica que se encarga del estudio, diagnóstico y tratamiento de las enfermedades del corazón'
    },
    {
      codigo: 'PEDI',
      nombre: 'Pediatría',
      descripcion: 'Rama de la medicina que se especializa en la salud y las enfermedades de los niños'
    },
    {
      codigo: 'DERM',
      nombre: 'Dermatología',
      descripcion: 'Especialidad médica encargada del estudio de la piel y sus enfermedades'
    }
  ],
  pacientes: [
    {
      nombre: 'Juan',
      apellido: 'Pérez',
      cedula: '1234567890',
      fecha_nacimiento: new Date('1990-05-15'),
      genero: 'Masculino',
      ciudad: 'Quito',
      direccion: 'Av. Principal 123',
      telefono: '0998765432',
      email: 'juan.perez@email.com'
    }
  ]
};

const inicializarDatosProduccion = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Verificar si ya existen datos
    const usuariosCount = await Usuario.countDocuments();
    const especialidadesCount = await Especialidad.countDocuments();
    
    if (usuariosCount > 0 && especialidadesCount > 0) {
      console.log('✅ Datos de producción ya existen');
      return;
    }
    
    // Insertar usuarios
    for (const usuario of datosProduccion.usuarios) {
      await Usuario.create(usuario);
    }
    
    // Insertar especialidades
    await Especialidad.insertMany(datosProduccion.especialidades);
    
    // Insertar pacientes
    await Paciente.insertMany(datosProduccion.pacientes);
    
    console.log('🎉 Datos de producción inicializados');
    console.log('📧 Usuarios:');
    console.log('   Admin: admin@sistema.com / admin123');
    console.log('   Doctor: doctor@sistema.com / doctor123');
    
  } catch (error) {
    console.error('❌ Error inicializando datos:', error);
  }
};

module.exports = inicializarDatosProduccion;
