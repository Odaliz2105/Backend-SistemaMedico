const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true
  },
  apellido: {
    type: String,
    required: [true, 'El apellido es obligatorio'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'El email es obligatorio'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
  },
  password: {
    type: String,
    required: [true, 'La contraseña es obligatoria'],
    minlength: 6
  },
  rol: {
    type: String,
    enum: ['admin', 'usuario'],
    default: 'usuario'
  },
  activo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// IMPORTANTE: Encriptar password ANTES de guardar
usuarioSchema.pre('save', async function(next) {
  console.log('🔐 Middleware de encriptación ejecutándose para:', this.email);
  
  if (!this.isModified('password')) {
    console.log('⏭️  Password no modificado, omitiendo encriptación');
    return next();
  }

  try {
    console.log('🔒 Encriptando password...');
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    console.log('✅ Password encriptado exitosamente');
    next();
  } catch (error) {
    console.error('❌ Error encriptando password:', error);
    next(error);
  }
});

// Método para comparar contraseñas
usuarioSchema.methods.compararPassword = async function(passwordIngresada) {
  try {
    return await bcrypt.compare(passwordIngresada, this.password);
  } catch (error) {
    return false;
  }
};

module.exports = mongoose.model('Usuario', usuarioSchema);