const mongoose = require('mongoose');

const citaSchema = new mongoose.Schema({
  codigo: {
    type: String,
    required: [true, 'El código es obligatorio'],
    unique: true,
    trim: true,
    uppercase: true
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción es obligatoria'],
    trim: true
  },
  id_paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: [true, 'El paciente es obligatorio']
  },
  id_especialidad: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Especialidad',
    required: [true, 'La especialidad es obligatoria']
  },
  fecha: {
    type: Date,
    required: [true, 'La fecha es obligatoria']
  },
  hora: {
    type: String,
    required: [true, 'La hora es obligatoria'],
    trim: true
  },
  estado: {
    type: String,
    enum: ['Programada', 'Confirmada', 'Cancelada', 'Completada'],
    default: 'Programada'
  }
}, {
  timestamps: true
});

// Índice compuesto para evitar citas duplicadas
citaSchema.index({ id_especialidad: 1, fecha: 1, hora: 1 });

module.exports = mongoose.model('Cita', citaSchema);
