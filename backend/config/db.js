const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI || "mongodb://localhost:27017/gemstone-rec",
    );
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    isConnected = true;
  } catch (error) {
    console.warn(`⚠️  MongoDB not available: ${error.message}`);
    console.warn("⚠️  Running in OFFLINE mode with in-memory fallback data.");
    console.warn(
      "⚠️  To use MongoDB, install it or set MONGO_URI to a MongoDB Atlas connection string in backend/.env",
    );
    isConnected = false;
  }
};

const getConnectionStatus = () => isConnected;

module.exports = { connectDB, getConnectionStatus };
