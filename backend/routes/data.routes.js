// backend/routes/data.routes.js

const { Router } = require('express');
const router = Router();

// Endpoint para obtener una lista de datos (simulado)
router.get('/products', (req, res) => {
    
    // Lista de datos de ejemplo (products)
    const products = [
        { id: 1, name: 'Laptop Pro X', price: 1200, category: 'Electronics' },
        { id: 2, name: 'Taza de Café Programador', price: 15, category: 'Home' },
        { id: 3, name: 'Monitor Curvo 4K', price: 450, category: 'Electronics' },
        { id: 4, name: 'Silla Ergonómica Gamer', price: 280, category: 'Office' },
    ];
    
    // Enviamos el array como respuesta JSON
    res.json(products);
});

module.exports = router;