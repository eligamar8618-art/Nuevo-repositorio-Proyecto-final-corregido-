// backend/middlewares/auth.js

const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // 1. Obtener el token del header
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ msg: 'Acceso denegado. No se proporcionó token.' });
    }

    try {
        // El token viene como "Bearer <token>", solo necesitamos la parte del token
        const tokenValue = token.split(' ')[1];
        
        // 2. Verificar el token
        const verified = jwt.verify(tokenValue, process.env.JWT_SECRET || 'mi_secreto_seguro');
        
        // 3. Si es válido, adjuntar el ID de usuario a la petición
        req.user = verified;
        next(); // Continuar con la ruta
    } catch (err) {
        res.status(400).json({ msg: 'Token no válido.' });
    }
};

module.exports = { verifyToken };