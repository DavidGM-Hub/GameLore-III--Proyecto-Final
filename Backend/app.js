
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const gamesRouter = require("./routes/games.js");
const reviewsRouter = require("./routes/reviews.js");


const app = express();
app.use(cors());
app.use(express.json());


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("🔥 MongoDB conectado"))
  .catch((err) => console.error("❌ Error MongoDB:", err));


app.use("/api/games", gamesRouter);
app.use("/api/reviews", reviewsRouter);

  
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});
