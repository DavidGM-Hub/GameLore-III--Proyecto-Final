const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB conectado"))
    .catch((err) => console.error("❌ Error MongoDB:", err));

// Rutas
const gamesRouter = require('./routes/games');
const reviewsRouter = require('./routes/reviews');

app.use("/api/games", gamesRouter);
app.use("/api/reviews", reviewsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor listo en http://localhost:${PORT}`);
});