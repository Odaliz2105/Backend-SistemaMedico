const mongoose = require('mongoose');
const Cita = require('../models/Cita');
const Paciente = require('../models/Paciente');
const Especialidad = require('../models/Especialidad');

// @desc    Obtener todas las citas
// @route   GET /api/citas
// @access  Private
const obtenerCitas = async (req, res) => {
  try {
    const citas = await Cita.find()
      .populate('id_paciente', 'nombre apellido cedula telefono email')
      .populate('id_especialidad', 'codigo nombre descripcion')
      .sort({ fecha: -1, hora: -1 });

    res.status(200).json({
      success: true,
      cantidad: citas.length,
      data: citas
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener citas',
      error: error.message
    });
  }
};

// @desc    Obtener una cita por ID
// @route   GET /api/citas/:id
// @access  Private
const obtenerCita = async (req, res) => {
  try {
    const cita = await Cita.findById(req.params.id)
      .populate('id_paciente', 'nombre apellido cedula telefono email')
      .populate('id_especialidad', 'codigo nombre descripcion');

    if (!cita) {
      return res.status(404).json({
        success: false,
        mensaje: 'Cita no encontrada'
      });
    }

    res.status(200).json({
      success: true,
      data: cita
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener cita',
      error: error.message
    });
  }
};

// @desc    Crear nueva cita
// @route   POST /api/citas
// @access  Private
const crearCita = async (req, res) => {
  try {
    const { codigo, descripcion, id_paciente, id_especialidad, fecha, hora } = req.body;

    // Validar que todos los campos requeridos estén presentes
    if (!codigo || !descripcion || !id_paciente || !id_especialidad || !fecha || !hora) {
      return res.status(400).json({
        success: false,
        mensaje: 'Por favor complete todos los campos requeridos'
      });
    }

    // Verificar que el código no exista
    const codigoExiste = await Cita.findOne({ codigo: codigo.toUpperCase() });
    if (codigoExiste) {
      return res.status(400).json({
        success: false,
        mensaje: 'Ya existe una cita con ese código'
      });
    }

    // Validar que los IDs sean ObjectIds válidos
    if (!mongoose.Types.ObjectId.isValid(id_paciente)) {
      return res.status(400).json({
        success: false,
        mensaje: 'ID de paciente no válido'
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id_especialidad)) {
      return res.status(400).json({
        success: false,
        mensaje: 'ID de especialidad no válido'
      });
    }

    // Verificar que el paciente existe
    const pacienteExiste = await Paciente.findById(id_paciente);
    if (!pacienteExiste) {
      return res.status(404).json({
        success: false,
        mensaje: 'Paciente no encontrado'
      });
    }

    // Verificar que la especialidad existe
    const especialidadExiste = await Especialidad.findById(id_especialidad);
    if (!especialidadExiste) {
      return res.status(404).json({
        success: false,
        mensaje: 'Especialidad no encontrada'
      });
    }

    // Verificar si ya existe una cita en ese horario para esa especialidad
    const citaExiste = await Cita.findOne({
      id_especialidad,
      fecha,
      hora,
      estado: { $in: ['Programada', 'Confirmada'] }
    });

    if (citaExiste) {
      return res.status(400).json({
        success: false,
        mensaje: 'Ya existe una cita programada para ese horario en esta especialidad'
      });
    }

    const cita = await Cita.create({
      codigo: codigo.toUpperCase(),
      descripcion,
      id_paciente,
      id_especialidad,
      fecha,
      hora
    });

    // Obtener la cita con los datos poblados
    const citaCompleta = await Cita.findById(cita._id)
      .populate('id_paciente', 'nombre apellido cedula telefono email')
      .populate('id_especialidad', 'codigo nombre descripcion');

    res.status(201).json({
      success: true,
      mensaje: 'Cita creada exitosamente',
      data: citaCompleta
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al crear cita',
      error: error.message
    });
  }
};

// @desc    Actualizar cita
// @route   PUT /api/citas/:id
// @access  Private
const actualizarCita = async (req, res) => {
  try {
    let cita = await Cita.findById(req.params.id);

    if (!cita) {
      return res.status(404).json({
        success: false,
        mensaje: 'Cita no encontrada'
      });
    }

    // Verificar código si se está actualizando
    if (req.body.codigo) {
      if (!req.body.codigo.trim()) {
        return res.status(400).json({
          success: false,
          mensaje: 'El código no puede estar vacío'
        });
      }
      const codigoUpper = req.body.codigo.toUpperCase();
      if (codigoUpper !== cita.codigo) {
        const codigoExiste = await Cita.findOne({ codigo: codigoUpper });
        if (codigoExiste) {
          return res.status(400).json({
            success: false,
            mensaje: 'Ya existe una cita con ese código'
          });
        }
      }
      req.body.codigo = codigoUpper;
    }

    // Validar IDs si se están actualizando
    if (req.body.id_paciente) {
      if (!mongoose.Types.ObjectId.isValid(req.body.id_paciente)) {
        return res.status(400).json({
          success: false,
          mensaje: 'ID de paciente no válido'
        });
      }
      
      // Verificar que el paciente existe
      const pacienteExiste = await Paciente.findById(req.body.id_paciente);
      if (!pacienteExiste) {
        return res.status(404).json({
          success: false,
          mensaje: 'Paciente no encontrado'
        });
      }
    }

    if (req.body.id_especialidad) {
      if (!mongoose.Types.ObjectId.isValid(req.body.id_especialidad)) {
        return res.status(400).json({
          success: false,
          mensaje: 'ID de especialidad no válido'
        });
      }
      
      // Verificar que la especialidad existe
      const especialidadExiste = await Especialidad.findById(req.body.id_especialidad);
      if (!especialidadExiste) {
        return res.status(404).json({
          success: false,
          mensaje: 'Especialidad no encontrada'
        });
      }
    }

    // Si se está cambiando fecha, hora o especialidad, verificar disponibilidad
    if (req.body.fecha || req.body.hora || req.body.id_especialidad) {
      const fechaVerificar = req.body.fecha || cita.fecha;
      const horaVerificar = req.body.hora || cita.hora;
      const especialidadVerificar = req.body.id_especialidad || cita.id_especialidad;

      const citaExiste = await Cita.findOne({
        _id: { $ne: req.params.id },
        id_especialidad: especialidadVerificar,
        fecha: fechaVerificar,
        hora: horaVerificar,
        estado: { $in: ['Programada', 'Confirmada'] }
      });

      if (citaExiste) {
        return res.status(400).json({
          success: false,
          mensaje: 'Ya existe una cita programada para ese horario en esta especialidad'
        });
      }
    }

    cita = await Cita.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })
      .populate('id_paciente', 'nombre apellido cedula telefono email')
      .populate('id_especialidad', 'codigo nombre descripcion');

    res.status(200).json({
      success: true,
      mensaje: 'Cita actualizada exitosamente',
      data: cita
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al actualizar cita',
      error: error.message
    });
  }
};

// @desc    Eliminar cita (hard delete)
// @route   DELETE /api/citas/:id
// @access  Private
const eliminarCita = async (req, res) => {
  try {
    // Validar ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        mensaje: 'ID de cita no válido'
      });
    }

    console.log('🔍 Buscando cita con ID:', req.params.id);

    const cita = await Cita.findById(req.params.id);

    if (!cita) {
      console.log('❌ Cita no encontrada con ID:', req.params.id);
      
      // Mostrar todas las citas disponibles para debug
      const todasLasCitas = await Cita.find({}, { codigo: 1, descripcion: 1 });
      console.log('📋 Citas disponibles:', todasLasCitas);

      return res.status(404).json({
        success: false,
        mensaje: 'Cita no encontrada',
        debug: {
          idBuscado: req.params.id,
          citasDisponibles: todasLasCitas.map(c => ({ id: c._id, codigo: c.codigo }))
        }
      });
    }

    console.log('✅ Cita encontrada:', cita.codigo);

    // Eliminar permanentemente
    await Cita.findByIdAndDelete(req.params.id);

    console.log('🗑️ Cita eliminada exitosamente');

    res.status(200).json({
      success: true,
      mensaje: 'Cita eliminada permanentemente',
      data: {}
    });

  } catch (error) {
    console.error('❌ Error al eliminar cita:', error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al eliminar cita',
      error: error.message
    });
  }
};

// @desc    Obtener citas por paciente
// @route   GET /api/citas/paciente/:pacienteId
// @access  Private
const obtenerCitasPorPaciente = async (req, res) => {
  try {
    const citas = await Cita.find({ id_paciente: req.params.pacienteId })
      .populate('id_paciente', 'nombre apellido cedula telefono email')
      .populate('id_especialidad', 'codigo nombre descripcion')
      .sort({ fecha: -1, hora: -1 });

    res.status(200).json({
      success: true,
      cantidad: citas.length,
      data: citas
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener citas del paciente',
      error: error.message
    });
  }
};

module.exports = {
  obtenerCitas,
  obtenerCita,
  crearCita,
  actualizarCita,
  eliminarCita,
  obtenerCitasPorPaciente
};
