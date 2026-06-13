const RecommendationRule = require("../models/RecommendationRule");
const Client = require("../models/Client");
const Gemstone = require("../models/Gemstone");
const { getZodiacSign } = require("../utils/zodiac");
const { getConnectionStatus } = require("../config/db");
const fallbackData = require("../config/fallbackData");

// Vedic name compatibility map of gemstones by zodiac sign
const COMPATIBLE_GEMS = {
  Aries: ["Red Coral", "Ruby", "Yellow Sapphire"],
  Taurus: ["Opal", "Blue Sapphire", "Emerald"],
  Gemini: ["Emerald", "Opal", "Blue Sapphire"],
  Cancer: ["Pearl", "Red Coral", "Yellow Sapphire"],
  Leo: ["Ruby", "Red Coral", "Yellow Sapphire"],
  Virgo: ["Emerald", "Opal", "Blue Sapphire"],
  Libra: ["Opal", "Blue Sapphire", "Emerald"],
  Scorpio: ["Red Coral", "Pearl", "Yellow Sapphire"],
  Sagittarius: ["Yellow Sapphire", "Ruby", "Red Coral"],
  Capricorn: ["Blue Sapphire", "Emerald", "Opal"],
  Aquarius: ["Amethyst", "Blue Sapphire", "Emerald"],
  Pisces: ["Yellow Sapphire", "Pearl", "Red Coral"],
};

// Simple Chaldean-influenced numerology calculation
const calculateNameNumerologyIndex = (name) => {
  if (!name) return 0;
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, "");
  let sum = 0;
  for (let i = 0; i < cleanName.length; i++) {
    sum += cleanName.charCodeAt(i) - 96; // a=1, b=2, etc.
  }
  return sum;
};

/**
 * @desc    Get gemstone recommendation based on DOB
 * @route   POST /api/recommend
 * @access  Public
 */
const recommendGemstone = async (req, res, next) => {
  try {
    const { name, dob, email, phone, gender, weight, tob, pob } = req.body;

    if (!name || !dob) {
      res.status(400);
      throw new Error("Please provide both name and date of birth");
    }

    // 1. LOOKUP PREVIOUS RESULTS BY NAME
    // "but if name comes same it should show the previous result"
    let existingClient = null;
    const searchName = name.trim();

    if (getConnectionStatus()) {
      existingClient = await Client.findOne({
        name: { $regex: new RegExp(`^${searchName}$`, "i") }
      }).populate("recommendedGemstone");
    } else {
      const fallbackMatch = fallbackData.clients.find(
        (c) => c.name.trim().toLowerCase() === searchName.toLowerCase()
      );
      if (fallbackMatch) {
        const gem = fallbackData.getGemstoneById(fallbackMatch.recommendedGemstone);
        existingClient = {
          ...fallbackMatch,
          recommendedGemstone: gem
        };
      }
    }

    if (existingClient) {
      return res.status(200).json({
        name: existingClient.name,
        dob: existingClient.dob,
        zodiacSign: existingClient.zodiacSign,
        recommendation: {
          gemstone: existingClient.recommendedGemstone,
          explanation: `Profile loaded from previous calculation record. Ruled by planet ${existingClient.recommendedGemstone?.planet || existingClient.rulingPlanet}.`,
        },
      });
    }

    // 2. COMPUTE NEW RECOMMENDATION
    // Calculate Zodiac sign from DOB
    let zodiacSign;
    try {
      zodiacSign = getZodiacSign(dob);
    } catch (err) {
      res.status(400);
      throw new Error("Invalid date of birth provided");
    }

    // Calculate name-numerology gemstone selector
    const gemOptions = COMPATIBLE_GEMS[zodiacSign] || ["Ruby"];
    const numerologySum = calculateNameNumerologyIndex(name);
    const selectedGemName = gemOptions[numerologySum % gemOptions.length];

    // Retrieve full gemstone document/details
    let selectedGemstone = null;
    if (getConnectionStatus()) {
      selectedGemstone = await Gemstone.findOne({ name: selectedGemName });
    } else {
      selectedGemstone = fallbackData.gemstones.find(g => g.name === selectedGemName);
    }

    // If no specific gemstone found, fallback to database rule
    if (!selectedGemstone) {
      if (getConnectionStatus()) {
        const rule = await RecommendationRule.findOne({ zodiacSign }).populate("gemstoneId");
        if (rule) selectedGemstone = rule.gemstoneId;
      } else {
        const fallbackRule = fallbackData.getPopulatedRule(zodiacSign);
        if (fallbackRule) selectedGemstone = fallbackRule.gemstoneId;
      }
    }

    const ZODIAC_PLANETS = {
      Aries: "Mars", Taurus: "Venus", Gemini: "Mercury", Cancer: "Moon",
      Leo: "Sun", Virgo: "Mercury", Libra: "Venus", Scorpio: "Mars",
      Sagittarius: "Jupiter", Capricorn: "Saturn", Aquarius: "Saturn", Pisces: "Jupiter"
    };
    const rulingPlanet = selectedGemstone?.planet || ZODIAC_PLANETS[zodiacSign] || "Unknown";
    const notesStr = `Public recommendation seeker. Body weight: ${weight || 'N/A'} kg.`;

    // Save calculated details to database (CRM Auto-Save)
    if (getConnectionStatus()) {
      try {
        await Client.create({
          name: searchName,
          dob,
          tob: tob || "12:00",
          pob: pob || "Unknown",
          gender: gender || "Other",
          email: email || "",
          phone: phone || "",
          notes: notesStr,
          zodiacSign,
          rulingPlanet,
          recommendedGemstone: selectedGemstone?._id,
        });
      } catch (e) {
        console.error("Failed to auto-save client to database:", e);
      }
    } else {
      // Offline fallback auto-save
      fallbackData.createClient({
        name: searchName,
        dob,
        tob: tob || "12:00",
        pob: pob || "Unknown",
        gender: gender || "Other",
        email: email || "",
        phone: phone || "",
        notes: notesStr,
        zodiacSign,
        rulingPlanet,
        recommendedGemstone: selectedGemstone?._id || selectedGemstone?.name,
      });
    }

    res.status(200).json({
      name: searchName,
      dob,
      zodiacSign,
      recommendation: {
        gemstone: selectedGemstone,
        explanation: `Based on your birth date and the cosmic name resonance of "${searchName}", the ruling planet ${rulingPlanet} recommends wearing ${selectedGemName || 'your birth gemstone'} for enhanced planetary alignment.`,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  recommendGemstone,
};
