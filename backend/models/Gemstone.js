const mongoose = require("mongoose");

const GemstoneSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide a gemstone name"],
    unique: true,
    trim: true,
    maxlength: [100, "Name cannot exceed 100 characters"],
  },
  planet: {
    type: String,
    required: [true, "Please provide the ruling planet"],
    trim: true,
    maxlength: [50, "Planet name cannot exceed 50 characters"],
  },
  benefits: {
    type: [String],
    required: [true, "Please provide at least one benefit"],
  },
  description: {
    type: String,
    required: [true, "Please provide a description"],
    maxlength: [2000, "Description cannot exceed 2000 characters"],
  },
  priceRange: {
    type: String,
    required: [true, "Please provide a price range"],
    trim: true,
  },
  imageUrl: {
    type: String,
    required: [true, "Please provide an image URL"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Gemstone", GemstoneSchema);
