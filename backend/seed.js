const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Usuario = require('./models/Usuario');
const Paciente = require('./models/Paciente');
const Especialidad = require('./models/Especialidad');
const Cita = require('./models/Cita');

dotenv.config();

// Eliminar la conexión aquí, la haremos dentro de las funciones

const usuarios = [
  {
    nombre: 'Admin',
    apellido: 'Sistema',
    email: 'admin@sistema.com',
    password: '123456',
    rol: 'admin'
  },
  {
    nombre: 'Usuario',
    apellido: 'Test',
    email: 'usuario@test.com',
    password: '123456',
    rol: 'usuario'
  }
];

const especialidades = [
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
  },
  {
    codigo: 'MGEN',
    nombre: 'Medicina General',
    descripcion: 'Atención médica integral para el diagnóstico y tratamiento de enfermedades comunes'
  },
  {
    codigo: 'TRAU',
    nombre: 'Traumatología',
    descripcion: 'Especialidad que trata las lesiones del aparato locomotor'
  }
];

const pacientes = [
  {
    nombre: 'Juan Carlos',
    apellido: 'Pérez González',
    cedula: '1234567890',
    fecha_nacimiento: new Date('1990-05-15'),
    genero: 'Masculino',
    ciudad: 'Quito',
    direccion: 'Av. Principal 123',
    telefono: '0998765432',
    email: 'juan.perez@email.com'
  },
  {
    nombre: 'María Elena',
    apellido: 'García Torres',
    cedula: '0987654321',
    fecha_nacimiento: new Date('1985-08-22'),
    genero: 'Femenino',
    ciudad: 'Quito',
    direccion: 'Calle Secundaria 456',
    telefono: '0987654321',
    email: 'maria.garcia@email.com'
  },
  {
    nombre: 'Pedro José',
    apellido: 'Martínez Ruiz',
    cedula: '1122334455',
    fecha_nacimiento: new Date('2000-03-10'),
    genero: 'Masculino',
    ciudad: 'Quito',
    direccion: 'Av. Los Shyris 789',
    telefono: '0991234567',
    email: 'pedro.martinez@email.com'
  }
];

const importarDatos = async () => {
  try {
    // Esperar a que MongoDB se conecte
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB conectado');

    await Usuario.deleteMany();
    await Paciente.deleteMany();
    await Especialidad.deleteMany();
    await Cita.deleteMany();

    console.log('🗑️  Datos anteriores eliminados');

    // Insertar usuarios usando create() para activar el middleware de encriptación
    for (const usuario of usuarios) {
      await Usuario.create(usuario);
    }
    console.log('✅ Usuarios creados (con contraseñas encriptadas)');

    await Especialidad.insertMany(especialidades);
    console.log('✅ Especialidades creadas');

    await Paciente.insertMany(pacientes);
    console.log('✅ Pacientes creados');

    console.log('');
    console.log('🎉 Datos de prueba importados exitosamente');
    console.log('');
    console.log('📧 Usuarios para login:');
    console.log('   Admin: admin@sistema.com / 123456');
    console.log('   Usuario: usuario@test.com / 123456');
    console.log('');

    process.exit();
  } catch (error) {
    console.error('❌ Error al importar datos:', error);
    process.exit(1);
  }
};

const eliminarDatos = async () => {
  try {
    // Esperar a que MongoDB se conecte
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB conectado');

    await Usuario.deleteMany();
    await Paciente.deleteMany();
    await Especialidad.deleteMany();
    await Cita.deleteMany();
    console.log('🗑️  Todos los datos eliminados');
    process.exit();
  } catch (error) {
    console.error('❌ Error al eliminar datos:', error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  eliminarDatos();
} else {
  importarDatos();
}
