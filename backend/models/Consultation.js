const mongoose = require("mongoose");

const ConsultationSchema = new mongoose.Schema({
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
    required: [true, "Please provide the client reference"],
  },
  date: {
    type: Date,
    default: Date.now,
  },
  topic: {
    type: String,
    required: [true, "Please provide the consultation topic"],
    trim: true,
  },
  summary: {
    type: String,
    required: [true, "Please provide the consultation summary"],
    trim: true,
  },
  notes: {
    type: String,
    trim: true,
  },
  recordingUrl: {
    type: String,
    trim: true,
  },
  recordingDuration: {
    type: Number, // in seconds
  },
  recordingSize: {
    type: Number, // in bytes
  },
  transcript: {
    type: String,
    trim: true,
  },
  gemstoneRecommended: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Gemstone",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Consultation", ConsultationSchema);
