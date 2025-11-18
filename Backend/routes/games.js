const express = require('express');
const router = express.Router();

// Ruta básica para games
router.get('/', (req, res) => {
    res.json({ message: 'Games endpoint working!' });
});

module.exports = router;