// backend/controllers/auth.controller.js

const User = require('../models/User'); // Asumo que tu modelo se llama User.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- Función de Registro ---
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 1. Verificar si el usuario ya existe
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'El usuario ya existe' });
        }

        // 2. Crear nuevo usuario
        user = new User({ name, email, password });

        // 3. Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        // 4. Guardar en la base de datos
        await user.save();

        // 5. Crear Token JWT
        const payload = { user: { id: user.id } };
        const token = jwt.sign(
            payload, 
            process.env.JWT_SECRET || 'mi_secreto_seguro',
            { expiresIn: '1h' }
        );

        res.status(201).json({ msg: 'Registro exitoso', token });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error del servidor en registro');
    }
};

// --- Función de Login ---
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Verificar si el usuario existe
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Credenciales inválidas' });
        }

        // 2. Comparar la contraseña
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Credenciales inválidas' });
        }

        // 3. Crear Token JWT
        const payload = { user: { id: user.id } };
        const token = jwt.sign(
            payload, 
            process.env.JWT_SECRET || 'mi_secreto_seguro',
            { expiresIn: '1h' }
        );

        res.json({ msg: 'Login exitoso', token });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error del servidor en login');
    }
};


module.exports = { register, login };