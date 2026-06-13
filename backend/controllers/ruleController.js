const RecommendationRule = require("../models/RecommendationRule");
const Gemstone = require("../models/Gemstone");
const { getConnectionStatus } = require("../config/db");
const fallbackData = require("../config/fallbackData");

/**
 * @desc    Get all recommendation rules
 * @route   GET /api/rules
 * @access  Public
 */
const getRules = async (req, res, next) => {
  try {
    if (getConnectionStatus()) {
      const rules = await RecommendationRule.find({})
        .populate("gemstoneId")
        .sort({ zodiacSign: 1 });
      return res.json(rules);
    }
    // Fallback
    res.json(fallbackData.getAllRulesPopulated());
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single rule by ID
 * @route   GET /api/rules/:id
 * @access  Public
 */
const getRuleById = async (req, res, next) => {
  try {
    if (getConnectionStatus()) {
      const rule = await RecommendationRule.findById(req.params.id).populate(
        "gemstoneId",
      );
      if (!rule) {
        res.status(404);
        throw new Error("Recommendation rule not found");
      }
      return res.json(rule);
    }
    res.status(503);
    throw new Error("Database is offline.");
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a recommendation rule
 * @route   POST /api/rules
 * @access  Private (Admin Only)
 */
const createRule = async (req, res, next) => {
  try {
    if (!getConnectionStatus()) {
      res.status(503);
      throw new Error(
        "Database is offline. CRUD operations require a MongoDB connection. Please configure MONGO_URI in backend/.env",
      );
    }

    const { zodiacSign, gemstoneId, explanation } = req.body;

    if (!zodiacSign || !gemstoneId || !explanation) {
      res.status(400);
      throw new Error("Please fill in all fields");
    }

    const ruleExists = await RecommendationRule.findOne({ zodiacSign });
    if (ruleExists) {
      res.status(400);
      throw new Error(`A recommendation rule for ${zodiacSign} already exists`);
    }

    const gemstone = await Gemstone.findById(gemstoneId);
    if (!gemstone) {
      res.status(404);
      throw new Error("Referenced gemstone not found");
    }

    const rule = await RecommendationRule.create({
      zodiacSign,
      gemstoneId,
      explanation,
    });

    const populatedRule = await RecommendationRule.findById(rule._id).populate(
      "gemstoneId",
    );
    res.status(201).json(populatedRule);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a recommendation rule
 * @route   PUT /api/rules/:id
 * @access  Private (Admin Only)
 */
const updateRule = async (req, res, next) => {
  try {
    if (!getConnectionStatus()) {
      res.status(503);
      throw new Error(
        "Database is offline. CRUD operations require a MongoDB connection.",
      );
    }

    const { zodiacSign, gemstoneId, explanation } = req.body;
    const rule = await RecommendationRule.findById(req.params.id);

    if (!rule) {
      res.status(404);
      throw new Error("Recommendation rule not found");
    }

    if (zodiacSign && zodiacSign !== rule.zodiacSign) {
      const zodiacExists = await RecommendationRule.findOne({ zodiacSign });
      if (zodiacExists) {
        res.status(400);
        throw new Error(
          `A recommendation rule for ${zodiacSign} already exists`,
        );
      }
    }

    if (gemstoneId && gemstoneId !== rule.gemstoneId.toString()) {
      const gemstone = await Gemstone.findById(gemstoneId);
      if (!gemstone) {
        res.status(404);
        throw new Error("Referenced gemstone not found");
      }
      rule.gemstoneId = gemstoneId;
    }

    rule.zodiacSign = zodiacSign || rule.zodiacSign;
    rule.explanation = explanation || rule.explanation;

    const updatedRule = await rule.save();
    const populatedRule = await RecommendationRule.findById(
      updatedRule._id,
    ).populate("gemstoneId");
    res.json(populatedRule);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a recommendation rule
 * @route   DELETE /api/rules/:id
 * @access  Private (Admin Only)
 */
const deleteRule = async (req, res, next) => {
  try {
    if (!getConnectionStatus()) {
      res.status(503);
      throw new Error(
        "Database is offline. CRUD operations require a MongoDB connection.",
      );
    }

    const rule = await RecommendationRule.findById(req.params.id);

    if (!rule) {
      res.status(404);
      throw new Error("Recommendation rule not found");
    }

    await RecommendationRule.deleteOne({ _id: rule._id });
    res.json({ message: "Recommendation rule deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRules,
  getRuleById,
  createRule,
  updateRule,
  deleteRule,
};
