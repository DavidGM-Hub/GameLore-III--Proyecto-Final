// ...existing code...
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const gamesRouter = require('./routes/games');
const reviewsRouter = require('./routes/reviews');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('MongoDB conectado'))
  .catch(err => console.error('MongoDB error:', err));

app.use('/api/games', gamesRouter);
app.use('/api/reviews', reviewsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('Server en puerto', PORT));
