const Gemstone = require("../models/Gemstone");
const RecommendationRule = require("../models/RecommendationRule");
const { getConnectionStatus } = require("../config/db");
const fallbackData = require("../config/fallbackData");

// Simple HTML tag stripper to prevent XSS in stored data
const stripTags = (str) =>
  typeof str === "string" ? str.replace(/<[^>]*>/g, "").trim() : str;

/**
 * @desc    Get all gemstones
 * @route   GET /api/gemstones
 * @access  Public
 */
const getGemstones = async (req, res, next) => {
  try {
    if (getConnectionStatus()) {
      const gemstones = await Gemstone.find({}).sort({ name: 1 });
      return res.json(gemstones);
    }
    // Fallback
    res.json(fallbackData.getAllGemstones());
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single gemstone by ID
 * @route   GET /api/gemstones/:id
 * @access  Public
 */
const getGemstoneById = async (req, res, next) => {
  try {
    if (getConnectionStatus()) {
      const gemstone = await Gemstone.findById(req.params.id);
      if (!gemstone) {
        res.status(404);
        throw new Error("Gemstone not found");
      }
      return res.json(gemstone);
    }
    // Fallback
    const gemstone = fallbackData.getGemstoneById(req.params.id);
    if (!gemstone) {
      res.status(404);
      throw new Error("Gemstone not found");
    }
    res.json(gemstone);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a gemstone
 * @route   POST /api/gemstones
 * @access  Private (Admin Only)
 */
const createGemstone = async (req, res, next) => {
  try {
    if (!getConnectionStatus()) {
      res.status(503);
      throw new Error(
        "Database is offline. CRUD operations require a MongoDB connection. Please configure MONGO_URI in backend/.env",
      );
    }

    const { name, planet, benefits, description, priceRange, imageUrl } =
      req.body;

    if (
      !name ||
      !planet ||
      !benefits ||
      !description ||
      !priceRange ||
      !imageUrl
    ) {
      res.status(400);
      throw new Error("Please fill in all fields");
    }

    const gemstoneExists = await Gemstone.findOne({ name });
    if (gemstoneExists) {
      res.status(400);
      throw new Error("A gemstone with this name already exists");
    }

    const gemstone = await Gemstone.create({
      name: stripTags(name),
      planet: stripTags(planet),
      benefits: (Array.isArray(benefits)
        ? benefits
        : benefits.split(",").map((b) => b.trim())
      ).filter(Boolean).map(stripTags),
      description: stripTags(description),
      priceRange: stripTags(priceRange),
      imageUrl,
    });

    res.status(201).json(gemstone);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a gemstone
 * @route   PUT /api/gemstones/:id
 * @access  Private (Admin Only)
 */
const updateGemstone = async (req, res, next) => {
  try {
    if (!getConnectionStatus()) {
      res.status(503);
      throw new Error(
        "Database is offline. CRUD operations require a MongoDB connection.",
      );
    }

    const { name, planet, benefits, description, priceRange, imageUrl } =
      req.body;
    const gemstone = await Gemstone.findById(req.params.id);

    if (!gemstone) {
      res.status(404);
      throw new Error("Gemstone not found");
    }

    if (name && name !== gemstone.name) {
      const nameExists = await Gemstone.findOne({ name });
      if (nameExists) {
        res.status(400);
        throw new Error("A gemstone with this name already exists");
      }
    }

    gemstone.name = name ? stripTags(name) : gemstone.name;
    gemstone.planet = planet ? stripTags(planet) : gemstone.planet;
    gemstone.benefits = benefits
      ? (Array.isArray(benefits)
          ? benefits
          : benefits.split(",").map((b) => b.trim())
        ).filter(Boolean).map(stripTags)
      : gemstone.benefits;
    gemstone.description = description
      ? stripTags(description)
      : gemstone.description;
    gemstone.priceRange = priceRange
      ? stripTags(priceRange)
      : gemstone.priceRange;
    gemstone.imageUrl = imageUrl || gemstone.imageUrl;

    const updatedGemstone = await gemstone.save();
    res.json(updatedGemstone);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a gemstone
 * @route   DELETE /api/gemstones/:id
 * @access  Private (Admin Only)
 */
const deleteGemstone = async (req, res, next) => {
  try {
    if (!getConnectionStatus()) {
      res.status(503);
      throw new Error(
        "Database is offline. CRUD operations require a MongoDB connection.",
      );
    }

    const gemstone = await Gemstone.findById(req.params.id);

    if (!gemstone) {
      res.status(404);
      throw new Error("Gemstone not found");
    }

    const activeRules = await RecommendationRule.find({
      gemstoneId: gemstone._id,
    });
    if (activeRules.length > 0) {
      const activeZodiacs = activeRules
        .map((rule) => rule.zodiacSign)
        .join(", ");
      res.status(400);
      throw new Error(
        `Cannot delete gemstone because it is linked to the rules of these Zodiac signs: ${activeZodiacs}. Please delete or update those rules first.`,
      );
    }

    await Gemstone.deleteOne({ _id: gemstone._id });
    res.json({ message: "Gemstone deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGemstones,
  getGemstoneById,
  createGemstone,
  updateGemstone,
  deleteGemstone,
};
