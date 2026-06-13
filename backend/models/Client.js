const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide the client name"],
    trim: true,
  },
  dob: {
    type: Date,
    required: [true, "Please provide the client date of birth"],
  },
  tob: {
    type: String,
    required: [true, "Please provide the client time of birth"],
    trim: true,
  },
  pob: {
    type: String,
    required: [true, "Please provide the client place of birth"],
    trim: true,
  },
  zodiacSign: {
    type: String,
    trim: true,
  },
  rulingPlanet: {
    type: String,
    trim: true,
  },
  gender: {
    type: String,
    required: [true, "Please provide the client gender"],
    enum: ["Male", "Female", "Other"],
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    trim: true,
  },
  notes: {
    type: String,
    trim: true,
  },
  recommendedGemstone: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Gemstone",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Client", ClientSchema);
