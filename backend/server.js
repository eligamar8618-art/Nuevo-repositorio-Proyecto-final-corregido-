// backend/server.js (VERSIÓN FINAL Y CORREGIDA CON RUTAS DE DATOS)

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// --- NUEVA IMPORTACIÓN ---
const dataRoutes = require('./routes/data.routes'); // 👈 Importa las rutas de datos

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); // Permite a Express leer JSON en el body
app.use(cors());         // Habilita CORS para permitir peticiones del frontend

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conexión exitosa a MongoDB'))
    .catch(err => console.error('Error de conexión a MongoDB:', err));

// Rutas
app.use('/api/auth', require('./routes/auth.routes')); // Rutas de autenticación
app.use('/api/data', dataRoutes);                     // 👈 RUTA DE DATOS AÑADIDA

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('API Node.js Corriendo');
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});