const Client = require("../models/Client");
const Consultation = require("../models/Consultation");
const RecommendationRule = require("../models/RecommendationRule");
const Gemstone = require("../models/Gemstone");
const { getZodiacSign } = require("../utils/zodiac");
const { getConnectionStatus } = require("../config/db");
const fallbackData = require("../config/fallbackData");

// Zodiac to Ruling Planet mapping
const ZODIAC_PLANETS = {
  Aries: "Mars",
  Taurus: "Venus",
  Gemini: "Mercury",
  Cancer: "Moon",
  Leo: "Sun",
  Virgo: "Mercury",
  Libra: "Venus",
  Scorpio: "Mars",
  Sagittarius: "Jupiter",
  Capricorn: "Saturn",
  Aquarius: "Saturn",
  Pisces: "Jupiter",
};

/**
 * @desc    Get all clients (supports searching by name or filtering by zodiac)
 * @route   GET /api/clients
 * @access  Private (Admin)
 */
const getClients = async (req, res, next) => {
  try {
    const { search, zodiac } = req.query;
    let clients = [];

    if (getConnectionStatus()) {
      let query = {};
      if (search) {
        query.name = { $regex: search, $options: "i" };
      }
      if (zodiac) {
        query.zodiacSign = zodiac;
      }
      clients = await Client.find(query)
        .populate("recommendedGemstone")
        .sort({ createdAt: -1 });
    } else {
      // Offline mode
      clients = fallbackData.getAllClients();
      if (search) {
        clients = clients.filter((c) =>
          c.name.toLowerCase().includes(search.toLowerCase()),
        );
      }
      if (zodiac) {
        clients = clients.filter((c) => c.zodiacSign === zodiac);
      }
      // Populate gemstones manually in offline mode
      clients = clients.map((c) => {
        const gem = fallbackData.getGemstoneById(c.recommendedGemstone);
        return { ...c, recommendedGemstone: gem };
      });
    }

    res.status(200).json(clients);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get client profile by ID (including consultations logs)
 * @route   GET /api/clients/:id
 * @access  Private (Admin)
 */
const getClientById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let client = null;
    let consultations = [];

    if (getConnectionStatus()) {
      client = await Client.findById(id).populate("recommendedGemstone");
      if (client) {
        consultations = await Consultation.find({ client: id })
          .populate("gemstoneRecommended")
          .sort({ date: -1 });
      }
    } else {
      // Offline mode
      client = fallbackData.getClientById(id);
      if (client) {
        consultations = fallbackData
          .getAllConsultations()
          .filter(
            (con) => con.client && (con.client._id === id || con.client === id),
          )
          .sort((a, b) => b.date - a.date);
      }
    }

    if (!client) {
      res.status(404);
      throw new Error("Client record not found");
    }

    res.status(200).json({
      client,
      consultations,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new client profile
 * @route   POST /api/clients
 * @access  Private (Admin)
 */
const createClient = async (req, res, next) => {
  try {
    const { name, dob, tob, pob, gender, email, phone, notes } = req.body;

    if (!name || !dob || !tob || !pob || !gender) {
      res.status(400);
      throw new Error(
        "Please provide name, date of birth, time of birth, place of birth, and gender",
      );
    }

    // Compute astrological signs
    const zodiacSign = getZodiacSign(dob);
    const rulingPlanet = ZODIAC_PLANETS[zodiacSign] || "Unknown";

    // Resolve default gemstone recommendation
    let recommendedGemstoneId = null;
    if (getConnectionStatus()) {
      const rule = await RecommendationRule.findOne({ zodiacSign });
      if (rule) {
        recommendedGemstoneId = rule.gemstoneId;
      }
    } else {
      const fallbackRule = fallbackData.rules.find(
        (r) => r.zodiacSign === zodiacSign,
      );
      if (fallbackRule) {
        recommendedGemstoneId = fallbackRule.gemstoneId;
      }
    }

    let client = null;

    if (getConnectionStatus()) {
      client = await Client.create({
        name,
        dob,
        tob,
        pob,
        gender,
        email,
        phone,
        notes,
        zodiacSign,
        rulingPlanet,
        recommendedGemstone: recommendedGemstoneId,
      });
      client = await Client.findById(client._id).populate(
        "recommendedGemstone",
      );
    } else {
      // Offline mode
      client = fallbackData.createClient({
        name,
        dob,
        tob,
        pob,
        gender,
        email,
        phone,
        notes,
        zodiacSign,
        rulingPlanet,
        recommendedGemstone: recommendedGemstoneId,
      });
      // Populate manual
      const gem = fallbackData.getGemstoneById(client.recommendedGemstone);
      client = { ...client, recommendedGemstone: gem };
    }

    res.status(201).json(client);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update client profile
 * @route   PUT /api/clients/:id
 * @access  Private (Admin)
 */
const updateClient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      name,
      dob,
      tob,
      pob,
      gender,
      email,
      phone,
      notes,
      recommendedGemstone,
    } = req.body;

    let updateData = {
      name,
      tob,
      pob,
      gender,
      email,
      phone,
      notes,
      recommendedGemstone,
    };

    // Recompute zodiac/planet if DOB changes
    if (dob) {
      updateData.dob = dob;
      updateData.zodiacSign = getZodiacSign(dob);
      updateData.rulingPlanet =
        ZODIAC_PLANETS[updateData.zodiacSign] || "Unknown";

      // Auto-update recommended gemstone if it's not custom overridden
      if (!recommendedGemstone) {
        if (getConnectionStatus()) {
          const rule = await RecommendationRule.findOne({
            zodiacSign: updateData.zodiacSign,
          });
          if (rule) {
            updateData.recommendedGemstone = rule.gemstoneId;
          }
        } else {
          const fallbackRule = fallbackData.rules.find(
            (r) => r.zodiacSign === updateData.zodiacSign,
          );
          if (fallbackRule) {
            updateData.recommendedGemstone = fallbackRule.gemstoneId;
          }
        }
      }
    }

    let client = null;

    if (getConnectionStatus()) {
      client = await Client.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      }).populate("recommendedGemstone");
    } else {
      // Offline mode
      client = fallbackData.updateClient(id, updateData);
      if (client) {
        const gem = fallbackData.getGemstoneById(client.recommendedGemstone);
        client = { ...client, recommendedGemstone: gem };
      }
    }

    if (!client) {
      res.status(404);
      throw new Error("Client record not found");
    }

    res.status(200).json(client);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete client profile & consultations
 * @route   DELETE /api/clients/:id
 * @access  Private (Admin)
 */
const deleteClient = async (req, res, next) => {
  try {
    const { id } = req.params;
    let deleted = false;

    if (getConnectionStatus()) {
      const client = await Client.findById(id);
      if (client) {
        await Client.findByIdAndDelete(id);
        await Consultation.deleteMany({ client: id });
        deleted = true;
      }
    } else {
      deleted = fallbackData.deleteClient(id);
    }

    if (!deleted) {
      res.status(404);
      throw new Error("Client record not found");
    }

    res
      .status(200)
      .json({
        success: true,
        message: "Client profile and consultation logs deleted",
      });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
};
