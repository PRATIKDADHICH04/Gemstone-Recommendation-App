const RecommendationRule = require("../models/RecommendationRule");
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
    const { name, dob } = req.body;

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
