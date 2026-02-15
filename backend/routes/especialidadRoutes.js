const express = require('express');
const router = express.Router();
const {
  obtenerEspecialidades,
  obtenerEspecialidad,
  crearEspecialidad,
  actualizarEspecialidad,
  eliminarEspecialidad
} = require('../controllers/especialidadController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/').get(obtenerEspecialidades).post(crearEspecialidad);
router.route('/:id').get(obtenerEspecialidad).put(actualizarEspecialidad).delete(eliminarEspecialidad);

module.exports = router;
