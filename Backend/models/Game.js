/**  (modelo de juego con Mongoose)*/

// backend/models/Game.js
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  text: String,
  date: { type: Date, default: Date.now }
});

const gameSchema = new mongoose.Schema({
  title: String,
  image: String,
  rating: { type: Number, default: 0 },
  comments: [commentSchema]
});

module.exports = mongoose.model('Game', gameSchema);