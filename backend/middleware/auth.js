const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.usuario = await Usuario.findById(decoded.id).select('-password');

      if (!req.usuario) {
        return res.status(401).json({ 
          success: false, 
          mensaje: 'No autorizado - Usuario no encontrado' 
        });
      }

      if (!req.usuario.activo) {
        return res.status(401).json({ 
          success: false, 
          mensaje: 'No autorizado - Usuario inactivo' 
        });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ 
        success: false, 
        mensaje: 'No autorizado - Token inválido' 
      });
    }
  }

  if (!token) {
    return res.status(401).json({ 
      success: false, 
      mensaje: 'No autorizado - No hay token' 
    });
  }
};

module.exports = { protect };
