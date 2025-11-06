// backend/routes/auth.routes.js (CÓDIGO FINAL Y CORREGIDO)

const { Router } = require('express');
const router = Router();

// 1. Asumo que tu controlador de autenticación está en: ../controllers/auth.controller.js
// La importación debe ser por destructuring
const { register, login } = require('../controllers/auth.controller'); 

// 2. Asumo que tu middleware de autenticación existe en: ../middlewares/auth.js
const { verifyToken } = require('../middlewares/auth'); 


// --- Rutas de Autenticación ---

// Ruta de Registro (POST /api/auth/register)
router.post('/register', register); 

// Ruta de Login (POST /api/auth/login)
router.post('/login', login); 


module.exports = router;