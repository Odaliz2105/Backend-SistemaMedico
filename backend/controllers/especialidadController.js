const Especialidad = require('../models/Especialidad');

// @desc    Obtener todas las especialidades
// @route   GET /api/especialidades
// @access  Private
const obtenerEspecialidades = async (req, res) => {
  try {
    const especialidades = await Especialidad.find({ activo: true }).sort({ codigo: 1 });
    res.status(200).json({
      success: true,
      cantidad: especialidades.length,
      data: especialidades
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener especialidades',
      error: error.message
    });
  }
};

// @desc    Obtener una especialidad por ID
// @route   GET /api/especialidades/:id
// @access  Private
const obtenerEspecialidad = async (req, res) => {
  try {
    const especialidad = await Especialidad.findById(req.params.id);
    if (!especialidad) {
      return res.status(404).json({
        success: false,
        mensaje: 'Especialidad no encontrada'
      });
    }
    res.status(200).json({
      success: true,
      data: especialidad
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener especialidad',
      error: error.message
    });
  }
};

// @desc    Crear nueva especialidad
// @route   POST /api/especialidades
// @access  Private
const crearEspecialidad = async (req, res) => {
  try {
    const { codigo, nombre, descripcion } = req.body;

    // Validar que todos los campos requeridos estén presentes
    if (!codigo || !nombre || !descripcion) {
      return res.status(400).json({
        success: false,
        mensaje: 'Por favor complete todos los campos: código, nombre y descripción'
      });
    }

    const codigoExiste = await Especialidad.findOne({ codigo: codigo.toUpperCase() });
    if (codigoExiste) {
      return res.status(400).json({
        success: false,
        mensaje: 'Ya existe una especialidad con ese código'
      });
    }

    const especialidad = await Especialidad.create({
      codigo: codigo.toUpperCase(),
      nombre,
      descripcion
    });

    res.status(201).json({
      success: true,
      mensaje: 'Especialidad creada exitosamente',
      data: especialidad
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al crear especialidad',
      error: error.message
    });
  }
};

// @desc    Actualizar especialidad
// @route   PUT /api/especialidades/:id
// @access  Private
const actualizarEspecialidad = async (req, res) => {
  try {
    let especialidad = await Especialidad.findById(req.params.id);
    if (!especialidad) {
      return res.status(404).json({
        success: false,
        mensaje: 'Especialidad no encontrada'
      });
    }

    if (req.body.codigo) {
      if (!req.body.codigo.trim()) {
        return res.status(400).json({
          success: false,
          mensaje: 'El código no puede estar vacío'
        });
      }
      const codigoUpper = req.body.codigo.toUpperCase();
      if (codigoUpper !== especialidad.codigo) {
        const codigoExiste = await Especialidad.findOne({ codigo: codigoUpper });
        if (codigoExiste) {
          return res.status(400).json({
            success: false,
            mensaje: 'Ya existe una especialidad con ese código'
          });
        }
      }
      req.body.codigo = codigoUpper;
    }

    especialidad = await Especialidad.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      mensaje: 'Especialidad actualizada exitosamente',
      data: especialidad
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al actualizar especialidad',
      error: error.message
    });
  }
};

// @desc    Eliminar especialidad (hard delete)
// @route   DELETE /api/especialidades/:id
// @access  Private
const eliminarEspecialidad = async (req, res) => {
  try {
    // Validar ObjectId
    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        mensaje: 'ID de especialidad no válido'
      });
    }

    const especialidad = await Especialidad.findById(req.params.id);
    if (!especialidad) {
      return res.status(404).json({
        success: false,
        mensaje: 'Especialidad no encontrada'
      });
    }

    // Verificar si la especialidad tiene citas asociadas
    const Cita = require('../models/Cita');
    const citasAsociadas = await Cita.findOne({ id_especialidad: req.params.id });
    
    if (citasAsociadas) {
      return res.status(400).json({
        success: false,
        mensaje: 'No se puede eliminar la especialidad. Tiene citas asociadas.'
      });
    }

    // Eliminar permanentemente
    await Especialidad.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      mensaje: 'Especialidad eliminada permanentemente',
      data: {}
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al eliminar especialidad',
      error: error.message
    });
  }
};

module.exports = {
  obtenerEspecialidades,
  obtenerEspecialidad,
  crearEspecialidad,
  actualizarEspecialidad,
  eliminarEspecialidad
};
