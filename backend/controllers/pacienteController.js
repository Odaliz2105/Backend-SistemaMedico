const Paciente = require('../models/Paciente');

// @desc    Obtener todos los pacientes
// @route   GET /api/pacientes
// @access  Private
const obtenerPacientes = async (req, res) => {
  try {
    const pacientes = await Paciente.find({ activo: true }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      cantidad: pacientes.length,
      data: pacientes
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener pacientes',
      error: error.message
    });
  }
};

// @desc    Obtener un paciente por ID
// @route   GET /api/pacientes/:id
// @access  Private
const obtenerPaciente = async (req, res) => {
  try {
    const paciente = await Paciente.findById(req.params.id);
    if (!paciente) {
      return res.status(404).json({
        success: false,
        mensaje: 'Paciente no encontrado'
      });
    }
    res.status(200).json({
      success: true,
      data: paciente
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener paciente',
      error: error.message
    });
  }
};

// @desc    Crear nuevo paciente
// @route   POST /api/pacientes
// @access  Private
const crearPaciente = async (req, res) => {
  try {
    const { nombre, apellido, cedula, fecha_nacimiento, genero, ciudad, direccion, telefono, email } = req.body;

    const pacienteExiste = await Paciente.findOne({ cedula });
    if (pacienteExiste) {
      return res.status(400).json({
        success: false,
        mensaje: 'Ya existe un paciente con esa cédula'
      });
    }

    const paciente = await Paciente.create({
      nombre,
      apellido,
      cedula,
      fecha_nacimiento,
      genero,
      ciudad,
      direccion,
      telefono,
      email
    });

    res.status(201).json({
      success: true,
      mensaje: 'Paciente creado exitosamente',
      data: paciente
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al crear paciente',
      error: error.message
    });
  }
};

// @desc    Actualizar paciente
// @route   PUT /api/pacientes/:id
// @access  Private
const actualizarPaciente = async (req, res) => {
  try {
    let paciente = await Paciente.findById(req.params.id);
    if (!paciente) {
      return res.status(404).json({
        success: false,
        mensaje: 'Paciente no encontrado'
      });
    }

    if (req.body.cedula && req.body.cedula !== paciente.cedula) {
      const cedulaExiste = await Paciente.findOne({ cedula: req.body.cedula });
      if (cedulaExiste) {
        return res.status(400).json({
          success: false,
          mensaje: 'Ya existe un paciente con esa cédula'
        });
      }
    }

    paciente = await Paciente.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      mensaje: 'Paciente actualizado exitosamente',
      data: paciente
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al actualizar paciente',
      error: error.message
    });
  }
};

// @desc    Eliminar paciente (hard delete)
// @route   DELETE /api/pacientes/:id
// @access  Private
const eliminarPaciente = async (req, res) => {
  try {
    // Validar ObjectId
    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        mensaje: 'ID de paciente no válido'
      });
    }

    const paciente = await Paciente.findById(req.params.id);
    if (!paciente) {
      return res.status(404).json({
        success: false,
        mensaje: 'Paciente no encontrado'
      });
    }

    // Verificar si el paciente tiene citas asociadas
    const Cita = require('../models/Cita');
    const citasAsociadas = await Cita.findOne({ id_paciente: req.params.id });
    
    if (citasAsociadas) {
      return res.status(400).json({
        success: false,
        mensaje: 'No se puede eliminar el paciente. Tiene citas asociadas.'
      });
    }

    // Eliminar permanentemente
    await Paciente.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      mensaje: 'Paciente eliminado permanentemente',
      data: {}
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al eliminar paciente',
      error: error.message
    });
  }
};

module.exports = {
  obtenerPacientes,
  obtenerPaciente,
  crearPaciente,
  actualizarPaciente,
  eliminarPaciente
};
