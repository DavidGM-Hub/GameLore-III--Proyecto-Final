
// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const gamesRoutes = require('./routes/games');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/games', gamesRoutes);

mongoose.connect('TU_URI_DE_ATLAS')
  .then(() => app.listen(4000, () => console.log('Servidor backend en puerto 4000')))
  .catch(err => console.log(err));






const cors = require('cors');
app.use(cors());