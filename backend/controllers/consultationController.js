const Consultation = require("../models/Consultation");
const Client = require("../models/Client");
const { getConnectionStatus } = require("../config/db");
const fallbackData = require("../config/fallbackData");

/**
 * Helper to generate a realistic mock transcript if not provided
 */
function generateMockTranscript(clientName, zodiac, topic, summary, notes) {
  return [
    `Astrologer: Namaste ${clientName}. Thank you for coming today. Let us analyze your birth chart. Being a ${zodiac}, you have strong cosmic potentials, but we need to examine the current planetary aspects for your ${topic}.`,
    `Client: Thank you, guruji. Yes, lately I have felt quite stagnant and hit several obstacles. I wanted to see how we can align my cosmic energy.`,
    `Astrologer: Looking at your alignment, here is what I see: ${summary}. To resolve this, ${notes || "we must strengthen your connection to your ruling planet."}`,
    `Client: That explains a lot of the blocks I've had. What are the rules for wearing the gemstone?`,
    `Astrologer: You should wear it during the planet's auspicious day and hour, and keep your focus clear. It will help clear the karmic filters and accelerate your growth.`,
    `Client: Understood. I will follow this advice. Thank you for your guidance.`,
    `Astrologer: You are very welcome. May the celestial energies bless your path.`,
  ].join("\n\n");
}

/**
 * @desc    Get all consultations (supports search on transcripts/summaries)
 * @route   GET /api/consultations
 * @access  Private (Admin)
 */
const getConsultations = async (req, res, next) => {
  try {
    const { search, client } = req.query;
    let list = [];

    if (getConnectionStatus()) {
      let query = {};

      if (client) {
        query.client = client;
      }

      if (search) {
        query.$or = [
          { topic: { $regex: search, $options: "i" } },
          { summary: { $regex: search, $options: "i" } },
          { notes: { $regex: search, $options: "i" } },
          { transcript: { $regex: search, $options: "i" } },
        ];
      }

      list = await Consultation.find(query)
        .populate("client")
        .populate("gemstoneRecommended")
        .sort({ date: -1 });
    } else {
      // Offline mode
      list = fallbackData.getAllConsultations();

      if (client) {
        list = list.filter(
          (c) => c.client && (c.client._id === client || c.client === client),
        );
      }

      if (search) {
        const keyword = search.toLowerCase();
        list = list.filter(
          (c) =>
            c.topic.toLowerCase().includes(keyword) ||
            c.summary.toLowerCase().includes(keyword) ||
            c.notes.toLowerCase().includes(keyword) ||
            c.transcript.toLowerCase().includes(keyword) ||
            (c.client &&
              c.client.name &&
              c.client.name.toLowerCase().includes(keyword)),
        );
      }
    }

    res.status(200).json(list);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a specific consultation session detail
 * @route   GET /api/consultations/:id
 * @access  Private (Admin)
 */
const getConsultationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let session = null;

    if (getConnectionStatus()) {
      session = await Consultation.findById(id)
        .populate("client")
        .populate("gemstoneRecommended");
    } else {
      // Offline mode
      session = fallbackData.getConsultationById(id);
    }

    if (!session) {
      res.status(404);
      throw new Error("Consultation session log not found");
    }

    res.status(200).json(session);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Record a new consultation session
 * @route   POST /api/consultations
 * @access  Private (Admin)
 */
const createConsultation = async (req, res, next) => {
  try {
    const {
      client: clientId,
      date,
      topic,
      summary,
      notes,
      gemstoneRecommended,
      transcript,
      recordingUrl,
      recordingDuration,
      recordingSize,
    } = req.body;

    if (!clientId || !topic || !summary) {
      res.status(400);
      throw new Error("Please provide client reference, topic, and summary");
    }

    // Retrieve client details to compute names and zodiac sign in the transcript
    let clientName = "Seeker";
    let clientZodiac = "your sign";

    if (getConnectionStatus()) {
      const clientObj = await Client.findById(clientId);
      if (clientObj) {
        clientName = clientObj.name;
        clientZodiac = clientObj.zodiacSign;
      }
    } else {
      const clientObj = fallbackData.clients.find((c) => c._id === clientId);
      if (clientObj) {
        clientName = clientObj.name;
        clientZodiac = clientObj.zodiacSign;
      }
    }

    // Generate dynamic simulated transcript if not provided
    const finalTranscript =
      transcript ||
      generateMockTranscript(clientName, clientZodiac, topic, summary, notes);

    // Dynamic audio details
    const finalDuration =
      recordingDuration || Math.floor(Math.random() * 240) + 120; // 2 to 6 mins
    const finalSize = recordingSize || Math.floor(finalDuration * 16000); // simulated bytes sizing
    const finalRecordingUrl =
      recordingUrl || `/recordings/session_${Date.now()}.mp3`;

    let session = null;

    if (getConnectionStatus()) {
      session = await Consultation.create({
        client: clientId,
        date: date || Date.now(),
        topic,
        summary,
        notes,
        recordingUrl: finalRecordingUrl,
        recordingDuration: finalDuration,
        recordingSize: finalSize,
        transcript: finalTranscript,
        gemstoneRecommended: gemstoneRecommended || null,
      });

      session = await Consultation.findById(session._id)
        .populate("client")
        .populate("gemstoneRecommended");
    } else {
      // Offline mode
      session = fallbackData.createConsultation({
        client: clientId,
        date: date || Date.now(),
        topic,
        summary,
        notes,
        recordingUrl: finalRecordingUrl,
        recordingDuration: finalDuration,
        recordingSize: finalSize,
        transcript: finalTranscript,
        gemstoneRecommended: gemstoneRecommended || null,
      });

      // Populate manually
      const clientObj = fallbackData.clients.find(
        (cl) => cl._id === session.client,
      );
      const gemObj = fallbackData.gemstones.find(
        (g) => g._id === session.gemstoneRecommended,
      );
      session = {
        ...session,
        client: clientObj || { _id: session.client, name: clientName },
        gemstoneRecommended: gemObj || null,
      };
    }

    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getConsultations,
  getConsultationById,
  createConsultation,
};
