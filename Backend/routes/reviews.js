const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// GET - Obtener reseñas de un juego
router.get('/game/:gameId', async (req, res) => {
    try {
        const reviews = await Review.find({ gameId: req.params.gameId })
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Crear nueva reseña
router.post('/', async (req, res) => {
    try {
        const review = new Review({
            gameId: req.body.gameId,
            userName: req.body.userName,
            rating: req.body.rating,
            comment: req.body.comment
        });
        
        const savedReview = await review.save();
        res.status(201).json(savedReview);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET - Todas las reseñas
router.get('/', async (req, res) => {
    try {
        const reviews = await Review.find().sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;