const express = require('express');
const router = express.Router();
const {
  obtenerCitas,
  obtenerCita,
  crearCita,
  actualizarCita,
  eliminarCita,
  obtenerCitasPorPaciente
} = require('../controllers/citaController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/').get(obtenerCitas).post(crearCita);
router.get('/paciente/:pacienteId', obtenerCitasPorPaciente);
router.route('/:id').get(obtenerCita).put(actualizarCita).delete(eliminarCita);

module.exports = router;
