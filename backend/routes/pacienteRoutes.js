const express = require('express');
const router = express.Router();
const {
  obtenerPacientes,
  obtenerPaciente,
  crearPaciente,
  actualizarPaciente,
  eliminarPaciente
} = require('../controllers/pacienteController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/').get(obtenerPacientes).post(crearPaciente);
router.route('/:id').get(obtenerPaciente).put(actualizarPaciente).delete(eliminarPaciente);

module.exports = router;
