const RecommendationRule = require("../models/RecommendationRule");
const Client = require("../models/Client");
const { getZodiacSign } = require("../utils/zodiac");
const { getConnectionStatus } = require("../config/db");
const fallbackData = require("../config/fallbackData");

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

    // Calculate Zodiac sign from DOB
    let zodiacSign;
    try {
      zodiacSign = getZodiacSign(dob);
    } catch (err) {
      res.status(400);
      throw new Error("Invalid date of birth provided");
    }

    // Try database first, fall back to in-memory data
    let rule = null;

    if (getConnectionStatus()) {
      // MongoDB is available — query the database
      rule = await RecommendationRule.findOne({ zodiacSign }).populate(
        "gemstoneId",
      );
    }

    if (!rule) {
      // Use fallback in-memory data
      const fallbackRule = fallbackData.getPopulatedRule(zodiacSign);
      if (fallbackRule) {
        rule = fallbackRule;
      }
    }

    // CRM AUTO-SAVE: Register seeker as a Client in MongoDB or fallback memory
    let recommendedGemstoneId = rule ? (rule.gemstoneId?._id || rule.gemstoneId) : null;
    const ZODIAC_PLANETS = {
      Aries: "Mars", Taurus: "Venus", Gemini: "Mercury", Cancer: "Moon",
      Leo: "Sun", Virgo: "Mercury", Libra: "Venus", Scorpio: "Mars",
      Sagittarius: "Jupiter", Capricorn: "Saturn", Aquarius: "Saturn", Pisces: "Jupiter"
    };
    const rulingPlanet = ZODIAC_PLANETS[zodiacSign] || "Unknown";
    const notesStr = `Public recommendation seeker. Body weight: ${weight || 'N/A'} kg.`;

    if (getConnectionStatus()) {
      try {
        let existingClient = null;
        if (email) {
          existingClient = await Client.findOne({ email });
        }
        if (!existingClient) {
          await Client.create({
            name,
            dob,
            tob: tob || "12:00",
            pob: pob || "Unknown",
            gender: gender || "Other",
            email: email || "",
            phone: phone || "",
            notes: notesStr,
            zodiacSign,
            rulingPlanet,
            recommendedGemstone: recommendedGemstoneId,
          });
        }
      } catch (e) {
        console.error("Failed to auto-save client to database:", e);
      }
    } else {
      // Offline fallback auto-save
      let existingClient = email ? fallbackData.clients.find(c => c.email === email) : null;
      if (!existingClient) {
        fallbackData.createClient({
          name,
          dob,
          tob: tob || "12:00",
          pob: pob || "Unknown",
          gender: gender || "Other",
          email: email || "",
          phone: phone || "",
          notes: notesStr,
          zodiacSign,
          rulingPlanet,
          recommendedGemstone: recommendedGemstoneId,
        });
      }
    }

    if (!rule) {
      return res.status(200).json({
        name,
        dob,
        zodiacSign,
        recommendation: null,
        message: `No gemstone recommendation rule has been configured for the zodiac sign: ${zodiacSign}. Please contact the administrator.`,
      });
    }

    res.status(200).json({
      name,
      dob,
      zodiacSign,
      recommendation: {
        gemstone: rule.gemstoneId,
        explanation: rule.explanation,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  recommendGemstone,
};
