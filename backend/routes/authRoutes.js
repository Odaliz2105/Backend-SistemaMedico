const express = require('express');
const router = express.Router();
const { login, registro, obtenerPerfil } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/login', login);
router.post('/registro', registro);
router.get('/perfil', protect, obtenerPerfil);

module.exports = router;
