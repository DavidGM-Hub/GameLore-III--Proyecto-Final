// Backend/routes/games.js
const express = require('express');
const router = express.Router();

// Rutas básicas para games (puedes expandirlas después)
router.get('/', (req, res) => {
    res.json({ message: 'Games endpoint' });
});

module.exports = router;