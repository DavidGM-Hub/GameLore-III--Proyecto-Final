require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://davidmeneseskb_db_user:UcJa0KZ7gzjnzfp8@cluster0.nxb6fmu.mongodb.net/?appName=Cluster0"
    );
    console.log("🔥 Conectado a MongoDB Atlas");
  } catch (error) {
    console.error("❌ Error al conectar:", error);
  }
};

module.exports = connectDB;
