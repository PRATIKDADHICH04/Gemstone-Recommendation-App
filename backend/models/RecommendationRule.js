const mongoose = require("mongoose");

const RecommendationRuleSchema = new mongoose.Schema({
  zodiacSign: {
    type: String,
    required: [true, "Please provide a zodiac sign"],
    unique: true,
    trim: true,
    enum: [
      "Aries",
      "Taurus",
      "Gemini",
      "Cancer",
      "Leo",
      "Virgo",
      "Libra",
      "Scorpio",
      "Sagittarius",
      "Capricorn",
      "Aquarius",
      "Pisces",
    ],
  },
  gemstoneId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Gemstone",
    required: [true, "Please associate a gemstone with this rule"],
  },
  explanation: {
    type: String,
    required: [true, "Please provide an explanation for the recommendation"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("RecommendationRule", RecommendationRuleSchema);
