# AstraGem Project Codebase Bundle

This document contains the complete source code and directory layout of the AstraGem Gemstone Recommendation application. It is compiled for ingestion by Claude AI to analyze, locate issues, and optimize the codebase.

## 📁 Project Directory Tree

```
Gem-Stone-App-main/
├── backend
│   ├── config
│   │   ├── db.js
│   │   └── fallbackData.js
│   ├── controllers
│   │   ├── authController.js
│   │   ├── clientController.js
│   │   ├── consultationController.js
│   │   ├── gemstoneController.js
│   │   ├── recommendationController.js
│   │   └── ruleController.js
│   ├── middleware
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models
│   │   ├── Admin.js
│   │   ├── Client.js
│   │   ├── Consultation.js
│   │   ├── Gemstone.js
│   │   └── RecommendationRule.js
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── clientRoutes.js
│   │   ├── consultationRoutes.js
│   │   ├── gemstoneRoutes.js
│   │   ├── recommendationRoutes.js
│   │   └── ruleRoutes.js
│   ├── utils
│   │   ├── seed.js
│   │   └── zodiac.js
│   ├── package.json
│   └── server.js
├── frontend
│   ├── public
│   │   ├── gemstones
│   │   │   ├── amethyst.svg
│   │   │   ├── blue_sapphire.svg
│   │   │   ├── emerald.svg
│   │   │   ├── opal.svg
│   │   │   ├── pearl.svg
│   │   │   ├── red_coral.svg
│   │   │   ├── ruby.svg
│   │   │   └── yellow_sapphire.svg
│   │   ├── favicon.ico
│   │   └── favicon.svg
│   ├── src
│   │   ├── assets
│   │   │   ├── astro.svg
│   │   │   └── background.svg
│   │   ├── components
│   │   │   ├── AudioPlayer.astro
│   │   │   ├── DashboardStats.astro
│   │   │   ├── Footer.astro
│   │   │   ├── Navbar.astro
│   │   │   └── Welcome.astro
│   │   ├── config
│   │   │   └── fallbackData.js
│   │   ├── layouts
│   │   │   ├── AdminLayout.astro
│   │   │   ├── Layout.astro
│   │   │   └── PublicLayout.astro
│   │   ├── pages
│   │   │   ├── admin
│   │   │   │   ├── clients
│   │   │   │   │   ├── [id].astro
│   │   │   │   │   ├── index.astro
│   │   │   │   │   └── new.astro
│   │   │   │   ├── consultations
│   │   │   │   │   ├── [id].astro
│   │   │   │   │   ├── index.astro
│   │   │   │   │   └── new.astro
│   │   │   │   ├── gemstones
│   │   │   │   │   └── index.astro
│   │   │   │   ├── index.astro
│   │   │   │   ├── rules.astro
│   │   │   │   └── settings.astro
│   │   │   ├── catalog
│   │   │   │   └── index.astro
│   │   │   ├── about.astro
│   │   │   ├── index.astro
│   │   │   ├── login.astro
│   │   │   ├── logout.astro
│   │   │   ├── recommend.astro
│   │   │   └── rules.astro
│   │   ├── styles
│   │   │   ├── design-tokens.css
│   │   │   └── global.css
│   │   ├── utils
│   │   │   └── zodiac.js
│   │   └── middleware.js
│   ├── .gitignore
│   ├── astro.config.mjs
│   ├── package.json
│   ├── README.md
│   └── tsconfig.json
├── .gitignore
├── AGENTS.md
├── AI_USAGE.md
├── CLAUDE.md
├── DESIGN.md
├── GEMINI.md
├── package.json
└── README.md
```


---

## 📄 File: backend\config\db.js

```javascript
const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI || "mongodb://localhost:27017/gemstone-rec",
    );
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    isConnected = true;
  } catch (error) {
    console.warn(`⚠️  MongoDB not available: ${error.message}`);
    console.warn("⚠️  Running in OFFLINE mode with in-memory fallback data.");
    console.warn(
      "⚠️  To use MongoDB, install it or set MONGO_URI to a MongoDB Atlas connection string in backend/.env",
    );
    isConnected = false;
  }
};

const getConnectionStatus = () => isConnected;

module.exports = { connectDB, getConnectionStatus };

```

---

## 📄 File: backend\config\fallbackData.js

```javascript
/**
 * Fallback in-memory data used when MongoDB is unavailable.
 * This allows the core recommendation feature to work immediately.
 */

const gemstones = [
  {
    _id: "gem-ruby",
    name: "Ruby",
    planet: "Sun",
    benefits: [
      "Boosts self-confidence and authority",
      "Enhances leadership qualities",
      "Improves blood circulation and vitality",
      "Fosters love and passion",
    ],
    description:
      "Known as the king of gemstones, Ruby represents heat, power, and vitality. Ruled by the Sun, it radiates cosmic warmth and helps the wearer shine in professional and personal endeavors.",
    priceRange: "$150 - $500 per carat",
    imageUrl: "/gemstones/ruby.png",
  },
  {
    _id: "gem-pearl",
    name: "Pearl",
    planet: "Moon",
    benefits: [
      "Calms the mind and reduces anger",
      "Enhances emotional stability",
      "Promotes peace and inner harmony",
      "Improves sleep quality",
    ],
    description:
      "An organic gemstone of pure white beauty, the Pearl represents the Moon. It brings serenity, channels soothing lunar energy, and helps balance emotional swings or anxiety.",
    priceRange: "$50 - $200 per carat",
    imageUrl: "/gemstones/pearl.png",
  },
  {
    _id: "gem-red-coral",
    name: "Red Coral",
    planet: "Mars",
    benefits: [
      "Increases physical energy and courage",
      "Helps overcome fear and self-doubt",
      "Strengthens willpower",
      "Improves muscle and bone health",
    ],
    description:
      "A deep red coral harvested from oceans, representing Mars, the planet of courage and vitality. It protects the wearer from negative influences and instills bold confidence.",
    priceRange: "$40 - $150 per carat",
    imageUrl: "/gemstones/red_coral.png",
  },
  {
    _id: "gem-emerald",
    name: "Emerald",
    planet: "Mercury",
    benefits: [
      "Enhances intellectual abilities and focus",
      "Sharpens communication and speech",
      "Improves business and accounting skills",
      "Boosts memory power",
    ],
    description:
      "A glowing green gemstone linked to Mercury, the planet of intellect. It is highly valued for magnifying analytical capabilities, speech clarity, and business success.",
    priceRange: "$100 - $450 per carat",
    imageUrl: "/gemstones/emerald.png",
  },
  {
    _id: "gem-yellow-sapphire",
    name: "Yellow Sapphire",
    planet: "Jupiter",
    benefits: [
      "Attracts wealth, wisdom, and health",
      "Accelerates academic and career growth",
      "Promotes marital happiness",
      "Brings good fortune",
    ],
    description:
      "A sparkling yellow gemstone associated with Jupiter, the great teacher and planet of abundance. It is believed to bring vast wisdom, professional progress, and prosperity.",
    priceRange: "$200 - $800 per carat",
    imageUrl: "/gemstones/yellow_sapphire.png",
  },
  {
    _id: "gem-opal",
    name: "Opal",
    planet: "Venus",
    benefits: [
      "Enhances creative and artistic expression",
      "Imparts luxury, charm, and style",
      "Improves relationships and romance",
      "Brings peace of mind",
    ],
    description:
      "A gorgeous play-of-color gemstone representing Venus, the planet of love, beauty, and luxury. It helps unlock artistic talents and enriches romantic partnerships.",
    priceRange: "$60 - $250 per carat",
    imageUrl: "/gemstones/opal.png",
  },
  {
    _id: "gem-blue-sapphire",
    name: "Blue Sapphire",
    planet: "Saturn",
    benefits: [
      "Delivers rapid success and career elevation",
      "Shields against evil eye and hexes",
      "Instills extreme discipline and focus",
      "Brings mental clarity",
    ],
    description:
      "A majestic deep blue gemstone linked to Saturn, the planet of karma and discipline. Known for its quick-acting energies, it can clear obstacles and bring rapid fortunes.",
    priceRange: "$150 - $600 per carat",
    imageUrl: "/gemstones/blue_sapphire.png",
  },
  {
    _id: "gem-amethyst",
    name: "Amethyst",
    planet: "Saturn",
    benefits: [
      "Promotes spiritual awareness and intuition",
      "Aids in meditation and calmness",
      "Provides relief from stress and anxiety",
      "Helps overcome addictions",
    ],
    description:
      "A beautiful violet quartz representing Saturn as a modern, gentle alternative. It fosters deep meditation, emotional balance, intellectual freedom, and spiritual purification.",
    priceRange: "$20 - $80 per carat",
    imageUrl: "/gemstones/amethyst.png",
  },
];

const rules = [
  {
    _id: "rule-aries",
    zodiacSign: "Aries",
    gemstoneId: "gem-red-coral",
    explanation:
      "Mars rules Aries, giving you a dynamic, passionate, and energetic personality. Red Coral channels this raw energy, enhances courage, and helps you overcome doubts and obstacles.",
  },
  {
    _id: "rule-taurus",
    zodiacSign: "Taurus",
    gemstoneId: "gem-opal",
    explanation:
      "Venus rules Taurus, instilling a love for beauty, comfort, and stability. Opal enhances your artistic vision, brings luxury, and promotes harmony in your relationships.",
  },
  {
    _id: "rule-gemini",
    zodiacSign: "Gemini",
    gemstoneId: "gem-emerald",
    explanation:
      "Mercury rules Gemini, the sign of intellect and communication. Emerald boosts your concentration, sharpens your expression, and enhances memory and business acumen.",
  },
  {
    _id: "rule-cancer",
    zodiacSign: "Cancer",
    gemstoneId: "gem-pearl",
    explanation:
      "The Moon rules Cancer, making you deeply intuitive, nurturing, and emotional. Pearl has a cooling effect, providing emotional equilibrium, mental peace, and restful sleep.",
  },
  {
    _id: "rule-leo",
    zodiacSign: "Leo",
    gemstoneId: "gem-ruby",
    explanation:
      "The Sun rules Leo, imparting leadership, courage, and vitality. Ruby enhances your personal charm, self-confidence, and professional growth, enabling you to lead successfully.",
  },
  {
    _id: "rule-virgo",
    zodiacSign: "Virgo",
    gemstoneId: "gem-emerald",
    explanation:
      "Mercury rules Virgo, promoting analytical thinking, discipline, and detail-oriented behavior. Emerald supports logical precision, communication skill, and career progress.",
  },
  {
    _id: "rule-libra",
    zodiacSign: "Libra",
    gemstoneId: "gem-opal",
    explanation:
      "Venus rules Libra, making you search for balance, art, and harmony. Opal strengthens your creativity, opens emotional blocks, and helps attract love and luxury.",
  },
  {
    _id: "rule-scorpio",
    zodiacSign: "Scorpio",
    gemstoneId: "gem-red-coral",
    explanation:
      "Mars co-rules Scorpio, providing intensity, depth, and resilience. Red Coral helps you harness your deep focus, protects from negative energy, and brings vital strength.",
  },
  {
    _id: "rule-sagittarius",
    zodiacSign: "Sagittarius",
    gemstoneId: "gem-yellow-sapphire",
    explanation:
      "Jupiter rules Sagittarius, sparking optimism, wisdom, and a thirst for truth. Yellow Sapphire amplifies your good fortune, enhances spiritual growth, and draws wealth.",
  },
  {
    _id: "rule-capricorn",
    zodiacSign: "Capricorn",
    gemstoneId: "gem-blue-sapphire",
    explanation:
      "Saturn rules Capricorn, fostering discipline, ambition, and hard work. Blue Sapphire speeds up success, provides focus, and helps scale the heights of career progression.",
  },
  {
    _id: "rule-aquarius",
    zodiacSign: "Aquarius",
    gemstoneId: "gem-amethyst",
    explanation:
      "Saturn co-rules Aquarius, driving visionary ideas, intellect, and humanitarian efforts. Amethyst supports cosmic wisdom, relieves stress, and aids in deep mental calmness.",
  },
  {
    _id: "rule-pisces",
    zodiacSign: "Pisces",
    gemstoneId: "gem-yellow-sapphire",
    explanation:
      "Jupiter rules Pisces, making you highly imaginative, spiritual, and empathetic. Yellow Sapphire grants you focus, filters negative emotions, and brings wealth and wisdom.",
  },
];

// Helper: get a rule with its gemstone data populated inline
function getPopulatedRule(zodiacSign) {
  const rule = rules.find((r) => r.zodiacSign === zodiacSign);
  if (!rule) return null;

  const gemstone = gemstones.find((g) => g._id === rule.gemstoneId);
  return {
    ...rule,
    gemstoneId: gemstone || null,
  };
}

function getAllGemstones() {
  return [...gemstones];
}

function getGemstoneById(id) {
  return gemstones.find((g) => g._id === id) || null;
}

function getAllRulesPopulated() {
  return rules
    .map((rule) => ({
      ...rule,
      gemstoneId: gemstones.find((g) => g._id === rule.gemstoneId) || null,
    }))
    .sort((a, b) => a.zodiacSign.localeCompare(b.zodiacSign));
}

// In-Memory Database for Clients
let clients = [
  {
    _id: "client-1",
    name: "Pratik Sharma",
    dob: new Date("1995-07-25"),
    tob: "14:30",
    pob: "New Delhi, India",
    zodiacSign: "Leo",
    rulingPlanet: "Sun",
    gender: "Male",
    email: "pratik@example.com",
    phone: "+91 98765 43210",
    notes:
      "Experiencing career transition obstacles. Ruling planet Sun needs strengthening.",
    recommendedGemstone: "gem-ruby",
    createdAt: new Date("2026-06-01T09:00:00Z"),
  },
  {
    _id: "client-2",
    name: "Aishwarya Sen",
    dob: new Date("1998-10-12"),
    tob: "08:15",
    pob: "Kolkata, India",
    zodiacSign: "Libra",
    rulingPlanet: "Venus",
    gender: "Female",
    email: "aishwarya@example.com",
    phone: "+91 99999 88888",
    notes:
      "Aspiring artist. Wants recommendation to enhance creativity and emotional stability.",
    recommendedGemstone: "gem-opal",
    createdAt: new Date("2026-06-03T10:30:00Z"),
  },
  {
    _id: "client-3",
    name: "Vikram Singh",
    dob: new Date("1990-05-18"),
    tob: "23:45",
    pob: "Mumbai, India",
    zodiacSign: "Taurus",
    rulingPlanet: "Venus",
    gender: "Male",
    email: "vikram@example.com",
    phone: "+91 98123 45678",
    notes: "Seeking relationship harmony and luxury growth. Recommended Opal.",
    recommendedGemstone: "gem-opal",
    createdAt: new Date("2026-06-04T16:15:00Z"),
  },
  {
    _id: "client-4",
    name: "Anjali Nair",
    dob: new Date("1993-02-22"),
    tob: "04:20",
    pob: "Kochi, India",
    zodiacSign: "Pisces",
    rulingPlanet: "Jupiter",
    gender: "Female",
    email: "anjali@example.com",
    phone: "+91 97456 12309",
    notes:
      "Suffering from constant anxiety and lack of focus. Jupiter needs alignment.",
    recommendedGemstone: "gem-yellow-sapphire",
    createdAt: new Date("2026-06-05T11:00:00Z"),
  },
  {
    _id: "client-5",
    name: "Rahul Varma",
    dob: new Date("1988-12-05"),
    tob: "19:00",
    pob: "Bangalore, India",
    zodiacSign: "Sagittarius",
    rulingPlanet: "Jupiter",
    gender: "Male",
    email: "rahul@example.com",
    phone: "+91 96111 22233",
    notes:
      "Wants to improve financial growth and wisdom. Ruling planet Jupiter is strong.",
    recommendedGemstone: "gem-yellow-sapphire",
    createdAt: new Date("2026-06-06T14:45:00Z"),
  },
];

// In-Memory Database for Consultations
let consultations = [
  {
    _id: "consult-1",
    client: "client-1",
    date: new Date("2026-06-02T10:00:00Z"),
    topic: "Career Guidance & Gemstone Analysis",
    summary:
      "Analyzed birth chart and recommended Ruby to strengthen ruling planet Sun.",
    notes:
      "Client should wear a 5-carat Ruby set in a gold ring on their right ring finger on a Sunday morning.",
    recordingUrl: "/recordings/pratik_session_1.mp3",
    recordingDuration: 184, // 3:04
    recordingSize: 2944000,
    transcript:
      "Astrologer: Welcome Pratik. Looking at your horoscope, your birth chart indicates a Sun placement in the 10th house, but it is currently aspected by Saturn, which is creating these professional delays. Pratik: Yes, that matches what I am experiencing. What should I do? Astrologer: To amplify your leadership qualities and overcome this block, I recommend wearing a natural Ruby. This gemstone channels the solar warmth and helps you shine in your workspace. Pratik: How should I wear it? Astrologer: You should set it in a gold ring and wear it on your ring finger on a Sunday morning after chanting the Surya mantra.",
    gemstoneRecommended: "gem-ruby",
    createdAt: new Date("2026-06-02T10:00:00Z"),
  },
  {
    _id: "consult-2",
    client: "client-2",
    date: new Date("2026-06-03T11:00:00Z"),
    topic: "Creative Talents & Romance Reading",
    summary:
      "Discussed creative expression opportunities. Recommended Opal to boost Venus energy.",
    notes:
      "Wear Opal in a silver ring on the middle finger of the right hand on Friday evening.",
    recordingUrl: "/recordings/aishwarya_session_1.mp3",
    recordingDuration: 256, // 4:16
    recordingSize: 4096000,
    transcript:
      "Astrologer: Hello Aishwarya. Let us look at your Venus placement. It rules your 1st and 8th houses, and currently it is in Libra, which is very positive. Aishwarya: That is wonderful. I have been wanting to start painting again. Astrologer: Yes, this is the perfect time. To channel your creative energy and bring luxury into your life, Opal is your primary gemstone. It helps unlock artistic talents and enriches romantic partnerships. Aishwarya: Is there a specific finger for this? Astrologer: Yes, wear it on the middle finger on a Friday evening.",
    gemstoneRecommended: "gem-opal",
    createdAt: new Date("2026-06-03T11:00:00Z"),
  },
  {
    _id: "consult-3",
    client: "client-3",
    date: new Date("2026-06-04T17:00:00Z"),
    topic: "Relationship Harmony Consultation",
    summary:
      "Client was experiencing relationship delays. Advised wearing Opal for Venus.",
    notes:
      "Suggested Opal to strengthen emotional bonds. Silver ring recommended.",
    recordingUrl: "/recordings/vikram_session_1.mp3",
    recordingDuration: 120, // 2:00
    recordingSize: 1920000,
    transcript:
      "Astrologer: Welcome Vikram. Let us explore the Taurus alignment. Venus is your ruler, which naturally gives you a love for stability. However, right now, Mars is causing friction. Vikram: Yes, my relationships have felt very strained lately. Astrologer: To restore harmony, Opal is the ideal stone. It clears emotional blocks and attracts mutual understanding. Vikram: Thank you, I will prepare the Opal.",
    gemstoneRecommended: "gem-opal",
    createdAt: new Date("2026-06-04T17:00:00Z"),
  },
  {
    _id: "consult-4",
    client: "client-4",
    date: new Date("2026-06-05T12:00:00Z"),
    topic: "Anxiety Relief & Meditation",
    summary:
      "Analyzed Pisces water element. Recommended Yellow Sapphire to filter anxiety and attract focus.",
    notes:
      "Suggested wearing Yellow Sapphire on the index finger on a Thursday morning.",
    recordingUrl: "/recordings/anjali_session_1.mp3",
    recordingDuration: 302, // 5:02
    recordingSize: 4832000,
    transcript:
      "Astrologer: Anjali, being a Pisces, you are ruled by Jupiter. This makes you highly imaginative and empathetic, but also sensitive to external anxiety. Anjali: Yes, I often feel overwhelmed by others. Astrologer: Yellow Sapphire will provide you with strong focus, filter out negative emotions, and bring wealth and wisdom. It anchors your watery energy. Anjali: I will look for a genuine yellow sapphire.",
    gemstoneRecommended: "gem-yellow-sapphire",
    createdAt: new Date("2026-06-05T12:00:00Z"),
  },
];

// Helper functions for CRM
function getAllClients() {
  return [...clients];
}

function getClientById(id) {
  const client = clients.find((c) => c._id === id);
  if (!client) return null;
  // Populate recommended gemstone
  const gemstone = gemstones.find((g) => g._id === client.recommendedGemstone);
  return {
    ...client,
    recommendedGemstone: gemstone || null,
  };
}

function createClient(data) {
  const newClient = {
    _id: `client-${Date.now()}`,
    name: data.name,
    dob: new Date(data.dob),
    tob: data.tob,
    pob: data.pob,
    zodiacSign: data.zodiacSign,
    rulingPlanet: data.rulingPlanet,
    gender: data.gender,
    email: data.email || "",
    phone: data.phone || "",
    notes: data.notes || "",
    recommendedGemstone: data.recommendedGemstone || null,
    createdAt: new Date(),
  };
  clients.push(newClient);
  return newClient;
}

function updateClient(id, data) {
  const index = clients.findIndex((c) => c._id === id);
  if (index === -1) return null;

  clients[index] = {
    ...clients[index],
    name: data.name !== undefined ? data.name : clients[index].name,
    dob: data.dob !== undefined ? new Date(data.dob) : clients[index].dob,
    tob: data.tob !== undefined ? data.tob : clients[index].tob,
    pob: data.pob !== undefined ? data.pob : clients[index].pob,
    zodiacSign:
      data.zodiacSign !== undefined
        ? data.zodiacSign
        : clients[index].zodiacSign,
    rulingPlanet:
      data.rulingPlanet !== undefined
        ? data.rulingPlanet
        : clients[index].rulingPlanet,
    gender: data.gender !== undefined ? data.gender : clients[index].gender,
    email: data.email !== undefined ? data.email : clients[index].email,
    phone: data.phone !== undefined ? data.phone : clients[index].phone,
    notes: data.notes !== undefined ? data.notes : clients[index].notes,
    recommendedGemstone:
      data.recommendedGemstone !== undefined
        ? data.recommendedGemstone
        : clients[index].recommendedGemstone,
  };
  return clients[index];
}

function deleteClient(id) {
  const index = clients.findIndex((c) => c._id === id);
  if (index === -1) return false;
  clients.splice(index, 1);
  // Cascading delete for consultations
  consultations = consultations.filter((c) => c.client !== id);
  return true;
}

function getAllConsultations() {
  return consultations.map((c) => {
    const clientObj = clients.find((cl) => cl._id === c.client);
    const gemObj = gemstones.find((g) => g._id === c.gemstoneRecommended);
    return {
      ...c,
      client: clientObj || { _id: c.client, name: "Unknown Client" },
      gemstoneRecommended: gemObj || null,
    };
  });
}

function getConsultationById(id) {
  const c = consultations.find((con) => con._id === id);
  if (!c) return null;
  const clientObj = clients.find((cl) => cl._id === c.client);
  const gemObj = gemstones.find((g) => g._id === c.gemstoneRecommended);
  return {
    ...c,
    client: clientObj || { _id: c.client, name: "Unknown Client" },
    gemstoneRecommended: gemObj || null,
  };
}

function createConsultation(data) {
  const newConsult = {
    _id: `consult-${Date.now()}`,
    client: data.client,
    date: data.date ? new Date(data.date) : new Date(),
    topic: data.topic,
    summary: data.summary,
    notes: data.notes || "",
    recordingUrl: data.recordingUrl || `/recordings/session_${Date.now()}.mp3`,
    recordingDuration:
      data.recordingDuration || Math.floor(Math.random() * 300) + 60,
    recordingSize:
      data.recordingSize || Math.floor(Math.random() * 5000000) + 1000000,
    transcript:
      data.transcript ||
      "Astrologer: We discussed your charts and alignments. Notes have been captured.",
    gemstoneRecommended: data.gemstoneRecommended || null,
    createdAt: new Date(),
  };
  consultations.push(newConsult);
  return newConsult;
}

module.exports = {
  gemstones,
  rules,
  getPopulatedRule,
  getAllGemstones,
  getGemstoneById,
  getAllRulesPopulated,
  clients,
  consultations,
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
  getAllConsultations,
  getConsultationById,
  createConsultation,
};

```

---

## 📄 File: backend\controllers\authController.js

```javascript
const Admin = require("../models/Admin");
const jwt = require("jsonwebtoken");
const { getConnectionStatus } = require("../config/db");

// Helper to generate JWT Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || "supersecretgemstonekey123",
    {
      expiresIn: "30d",
    },
  );
};

/**
 * @desc    Auth admin & get token
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400);
      throw new Error("Please provide both username and password");
    }

    if (!getConnectionStatus()) {
      // Allow fallback login in offline mode
      if (username === "admin" && password === "admin123") {
        return res.json({
          _id: "fallback-admin-id",
          username: "admin",
          token: generateToken("fallback-admin-id"),
        });
      } else {
        res.status(401);
        throw new Error(
          "Invalid offline credentials. Please use admin / admin123",
        );
      }
    }

    const admin = await Admin.findOne({ username });

    if (admin && (await admin.matchPassword(password))) {
      res.json({
        _id: admin._id,
        username: admin.username,
        token: generateToken(admin._id),
      });
    } else {
      res.status(401);
      throw new Error("Invalid username or password");
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current admin profile
 * @route   GET /api/auth/me
 * @access  Private
 */
const getAdminProfile = async (req, res, next) => {
  try {
    res.json({
      _id: req.admin._id,
      username: req.admin.username,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginAdmin,
  getAdminProfile,
};

```

---

## 📄 File: backend\controllers\clientController.js

```javascript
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

```

---

## 📄 File: backend\controllers\consultationController.js

```javascript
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

```

---

## 📄 File: backend\controllers\gemstoneController.js

```javascript
const Gemstone = require("../models/Gemstone");
const RecommendationRule = require("../models/RecommendationRule");
const { getConnectionStatus } = require("../config/db");
const fallbackData = require("../config/fallbackData");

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
      name,
      planet,
      benefits: Array.isArray(benefits)
        ? benefits
        : benefits.split(",").map((b) => b.trim()),
      description,
      priceRange,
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

    gemstone.name = name || gemstone.name;
    gemstone.planet = planet || gemstone.planet;
    gemstone.benefits = benefits
      ? Array.isArray(benefits)
        ? benefits
        : benefits.split(",").map((b) => b.trim())
      : gemstone.benefits;
    gemstone.description = description || gemstone.description;
    gemstone.priceRange = priceRange || gemstone.priceRange;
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

```

---

## 📄 File: backend\controllers\recommendationController.js

```javascript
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

```

---

## 📄 File: backend\controllers\ruleController.js

```javascript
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

```

---

## 📄 File: backend\middleware\authMiddleware.js

```javascript
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "supersecretgemstonekey123",
      );

      // Get admin from the token
      req.admin = await Admin.findById(decoded.id).select("-password");

      if (!req.admin) {
        return res
          .status(401)
          .json({ message: "Not authorized, admin user not found" });
      }

      next();
    } catch (error) {
      console.error(error);
      res
        .status(401)
        .json({ message: "Not authorized, token validation failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

module.exports = { protect };

```

---

## 📄 File: backend\middleware\errorMiddleware.js

```javascript
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Handle Mongoose Bad ObjectId (CastError)
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Resource not found";
  }

  // Handle Mongoose Duplicate Key Error
  if (err.code === 11000) {
    statusCode = 400;
    message = `Duplicate field value entered: ${Object.keys(err.keyValue).join(", ")}`;
  }

  // Handle Mongoose Validation Error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = { errorHandler };

```

---

## 📄 File: backend\models\Admin.js

```javascript
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const AdminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Please provide a username"],
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, "Please provide a password"],
    minlength: 6,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Encrypt password using bcrypt before saving
AdminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
AdminSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("Admin", AdminSchema);

```

---

## 📄 File: backend\models\Client.js

```javascript
const mongoose = require("mongoose");

const ClientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide the client name"],
    trim: true,
  },
  dob: {
    type: Date,
    required: [true, "Please provide the client date of birth"],
  },
  tob: {
    type: String,
    required: [true, "Please provide the client time of birth"],
    trim: true,
  },
  pob: {
    type: String,
    required: [true, "Please provide the client place of birth"],
    trim: true,
  },
  zodiacSign: {
    type: String,
    trim: true,
  },
  rulingPlanet: {
    type: String,
    trim: true,
  },
  gender: {
    type: String,
    required: [true, "Please provide the client gender"],
    enum: ["Male", "Female", "Other"],
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    trim: true,
  },
  notes: {
    type: String,
    trim: true,
  },
  recommendedGemstone: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Gemstone",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Client", ClientSchema);

```

---

## 📄 File: backend\models\Consultation.js

```javascript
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

```

---

## 📄 File: backend\models\Gemstone.js

```javascript
const mongoose = require("mongoose");

const GemstoneSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide a gemstone name"],
    unique: true,
    trim: true,
  },
  planet: {
    type: String,
    required: [true, "Please provide the ruling planet"],
    trim: true,
  },
  benefits: {
    type: [String],
    required: [true, "Please provide at least one benefit"],
  },
  description: {
    type: String,
    required: [true, "Please provide a description"],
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

```

---

## 📄 File: backend\models\RecommendationRule.js

```javascript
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

```

---

## 📄 File: backend\package.json

```json
{
  "name": "gemstone-backend",
  "version": "1.0.0",
  "description": "Backend for Gemstone Recommendation Web Application",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.4.1"
  }
}

```

---

## 📄 File: backend\routes\authRoutes.js

```javascript
const express = require("express");
const router = express.Router();
const {
  loginAdmin,
  getAdminProfile,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/login", loginAdmin);
router.get("/me", protect, getAdminProfile);

module.exports = router;

```

---

## 📄 File: backend\routes\clientRoutes.js

```javascript
const express = require("express");
const router = express.Router();
const {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
} = require("../controllers/clientController");
const { protect } = require("../middleware/authMiddleware");

router.route("/").get(protect, getClients).post(protect, createClient);

router
  .route("/:id")
  .get(protect, getClientById)
  .put(protect, updateClient)
  .delete(protect, deleteClient);

module.exports = router;

```

---

## 📄 File: backend\routes\consultationRoutes.js

```javascript
const express = require("express");
const router = express.Router();
const {
  getConsultations,
  getConsultationById,
  createConsultation,
} = require("../controllers/consultationController");
const { protect } = require("../middleware/authMiddleware");

router
  .route("/")
  .get(protect, getConsultations)
  .post(protect, createConsultation);

router.route("/:id").get(protect, getConsultationById);

module.exports = router;

```

---

## 📄 File: backend\routes\gemstoneRoutes.js

```javascript
const express = require("express");
const router = express.Router();
const {
  getGemstones,
  getGemstoneById,
  createGemstone,
  updateGemstone,
  deleteGemstone,
} = require("../controllers/gemstoneController");
const { protect } = require("../middleware/authMiddleware");

router.route("/").get(getGemstones).post(protect, createGemstone);

router
  .route("/:id")
  .get(getGemstoneById)
  .put(protect, updateGemstone)
  .delete(protect, deleteGemstone);

module.exports = router;

```

---

## 📄 File: backend\routes\recommendationRoutes.js

```javascript
const express = require("express");
const router = express.Router();
const {
  recommendGemstone,
} = require("../controllers/recommendationController");

router.post("/", recommendGemstone);

module.exports = router;

```

---

## 📄 File: backend\routes\ruleRoutes.js

```javascript
const express = require("express");
const router = express.Router();
const {
  getRules,
  getRuleById,
  createRule,
  updateRule,
  deleteRule,
} = require("../controllers/ruleController");
const { protect } = require("../middleware/authMiddleware");

router.route("/").get(getRules).post(protect, createRule);

router
  .route("/:id")
  .get(getRuleById)
  .put(protect, updateRule)
  .delete(protect, deleteRule);

module.exports = router;

```

---

## 📄 File: backend\server.js

```javascript
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const { connectDB } = require("./config/db");
const { errorHandler } = require("./middleware/errorMiddleware");

// Load environment variables
dotenv.config();

// Connect to MongoDB (non-blocking — app will use fallback data if offline)
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve gemstone images from the frontend public folder during development
app.use(
  "/gemstones",
  express.static(
    path.join(__dirname, "..", "..", "apps", "web", "public", "gemstones"),
  ),
);

// Basic sanity check route
app.get("/", (req, res) => {
  res.send("AstraGem API is running...");
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/gemstones", require("./routes/gemstoneRoutes"));
app.use("/api/rules", require("./routes/ruleRoutes"));
app.use("/api/recommend", require("./routes/recommendationRoutes"));
app.use("/api/clients", require("./routes/clientRoutes"));
app.use("/api/consultations", require("./routes/consultationRoutes"));

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`,
  );
});

```

---

## 📄 File: backend\utils\seed.js

```javascript
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Admin = require("../models/Admin");
const Gemstone = require("../models/Gemstone");
const RecommendationRule = require("../models/RecommendationRule");

// Load environment variables
dotenv.config();
const gemstonesData = [
  {
    name: "Ruby",
    planet: "Sun",
    benefits: [
      "Boosts self-confidence and authority",
      "Enhances leadership qualities",
      "Improves blood circulation and vitality",
      "Fosters love and passion",
    ],
    description:
      "Known as the king of gemstones, Ruby represents heat, power, and vitality. Rule by the Sun, it radiates cosmic warmth and helps the wearer shine in professional and personal endeavors.",
    priceRange: "$150 - $500 per carat",
    imageUrl: "/gemstones/ruby.svg",
  },
  {
    name: "Pearl",
    planet: "Moon",
    benefits: [
      "Calms the mind and reduces anger",
      "Enhances emotional stability",
      "Promotes peace and inner harmony",
      "Improves sleep quality",
    ],
    description:
      "An organic gemstone of pure white beauty, the Pearl represents the Moon. It brings serenity, channels soothing lunar energy, and helps balance emotional swings or anxiety.",
    priceRange: "$50 - $200 per carat",
    imageUrl: "/gemstones/pearl.svg",
  },
  {
    name: "Red Coral",
    planet: "Mars",
    benefits: [
      "Increases physical energy and courage",
      "Helps overcome fear and self-doubt",
      "Strengthens willpower",
      "Improves muscle and bone health",
    ],
    description:
      "A deep red coral harvested from oceans, representing Mars, the planet of courage and vitality. It protects the wearer from negative influences and instills bold confidence.",
    priceRange: "$40 - $150 per carat",
    imageUrl: "/gemstones/red_coral.svg",
  },
  {
    name: "Emerald",
    planet: "Mercury",
    benefits: [
      "Enhances intellectual abilities and focus",
      "Sharpens communication and speech",
      "Improves business and accounting skills",
      "Boosts memory power",
    ],
    description:
      "A glowing green gemstone linked to Mercury, the planet of intellect. It is highly valued for magnifying analytical capabilities, speech clarity, and business success.",
    priceRange: "$100 - $450 per carat",
    imageUrl: "/gemstones/emerald.svg",
  },
  {
    name: "Yellow Sapphire",
    planet: "Jupiter",
    benefits: [
      "Attracts wealth, wisdom, and health",
      "Accelerates academic and career growth",
      "Promotes marital happiness",
      "Brings good fortune",
    ],
    description:
      "A sparkling yellow gemstone associated with Jupiter, the great teacher and planet of abundance. It is believed to bring vast wisdom, professional progress, and prosperity.",
    priceRange: "$20 - $800 per carat",
    imageUrl: "/gemstones/yellow_sapphire.svg",
  },
  {
    name: "Opal",
    planet: "Venus",
    benefits: [
      "Enhances creative and artistic expression",
      "Imparts luxury, charm, and style",
      "Improves relationships and romance",
      "Brings peace of mind",
    ],
    description:
      "A gorgeous play-of-color gemstone representing Venus, the planet of love, beauty, and luxury. It helps unlock artistic talents and enriches romantic partnerships.",
    priceRange: "$60 - $250 per carat",
    imageUrl: "/gemstones/opal.svg",
  },
  {
    name: "Blue Sapphire",
    planet: "Saturn",
    benefits: [
      "Delivers rapid success and career elevation",
      "Shields against evil eye and hexes",
      "Instills extreme discipline and focus",
      "Brings mental clarity",
    ],
    description:
      "A majestic deep blue gemstone linked to Saturn, the planet of karma and discipline. Known for its quick-acting energies, it can clear obstacles and bring rapid fortunes.",
    priceRange: "$150 - $600 per carat",
    imageUrl: "/gemstones/blue_sapphire.svg",
  },
  {
    name: "Amethyst",
    planet: "Saturn",
    benefits: [
      "Promotes spiritual awareness and intuition",
      "Aids in meditation and calmness",
      "Provides relief from stress and anxiety",
      "Helps overcome addictions",
    ],
    description:
      "A beautiful violet quartz representing Saturn as a modern, gentle alternative. It fosters deep meditation, emotional balance, intellectual freedom, and spiritual purification.",
    priceRange: "$20 - $80 per carat",
    imageUrl: "/gemstones/amethyst.svg",
  },
];

const seedDB = async () => {
  try {
    // Database connection
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/gemstone-rec",
    );
    console.log("Seed: Connected to Database...");

    // Clean existing collections
    await Admin.deleteMany({});
    await Gemstone.deleteMany({});
    await RecommendationRule.deleteMany({});
    console.log("Seed: Cleared old collections...");

    // 1. Create Default Admin
    const adminUser = new Admin({
      username: "admin",
      password: "admin123", // Will be hashed via pre-save hook
    });
    await adminUser.save();
    console.log(
      "Seed: Default Admin user created (username: admin, password: admin123)",
    );

    // 2. Create Gemstones
    const insertedGemstones = await Gemstone.insertMany(gemstonesData);
    console.log(
      `Seed: Inserted ${insertedGemstones.length} gemstones successfully.`,
    );

    // Map gemstone name to its MongoDB ObjectId for easy rule referencing
    const gemstoneMap = {};
    insertedGemstones.forEach((gem) => {
      gemstoneMap[gem.name] = gem._id;
    });

    // 3. Create Rules for the 12 Zodiac signs
    const rulesData = [
      {
        zodiacSign: "Aries",
        gemstoneId: gemstoneMap["Red Coral"],
        explanation:
          "Mars rules Aries, giving you a dynamic, passionate, and energetic personality. Red Coral channels this raw energy, enhances courage, and helps you overcome doubts and obstacles.",
      },
      {
        zodiacSign: "Taurus",
        gemstoneId: gemstoneMap["Opal"],
        explanation:
          "Venus rules Taurus, instilling a love for beauty, comfort, and stability. Opal enhances your artistic vision, brings luxury, and promotes harmony in your relationships.",
      },
      {
        zodiacSign: "Gemini",
        gemstoneId: gemstoneMap["Emerald"],
        explanation:
          "Mercury rules Gemini, the sign of intellect and communication. Emerald boosts your concentration, sharpens your expression, and enhances memory and business acumen.",
      },
      {
        zodiacSign: "Cancer",
        gemstoneId: gemstoneMap["Pearl"],
        explanation:
          "The Moon rules Cancer, making you deeply intuitive, nurturing, and emotional. Pearl has a cooling effect, providing emotional equilibrium, mental peace, and restful sleep.",
      },
      {
        zodiacSign: "Leo",
        gemstoneId: gemstoneMap["Ruby"],
        explanation:
          "The Sun rules Leo, imparting leadership, courage, and vitality. Ruby enhances your personal charm, self-confidence, and professional growth, enabling you to lead successfully.",
      },
      {
        zodiacSign: "Virgo",
        gemstoneId: gemstoneMap["Emerald"],
        explanation:
          "Mercury rules Virgo, promoting analytical thinking, discipline, and detail-oriented behavior. Emerald supports logical precision, communication skill, and career progress.",
      },
      {
        zodiacSign: "Libra",
        gemstoneId: gemstoneMap["Opal"],
        explanation:
          "Venus rules Libra, making you search for balance, art, and harmony. Opal strengthens your creativity, opens emotional blocks, and helps attract love and luxury.",
      },
      {
        zodiacSign: "Scorpio",
        gemstoneId: gemstoneMap["Red Coral"],
        explanation:
          "Mars co-rules Scorpio, providing intensity, depth, and resilience. Red Coral helps you harness your deep focus, protects from negative energy, and brings vital strength.",
      },
      {
        zodiacSign: "Sagittarius",
        gemstoneId: gemstoneMap["Yellow Sapphire"],
        explanation:
          "Jupiter rules Sagittarius, sparking optimism, wisdom, and a thirst for truth. Yellow Sapphire amplifies your good fortune, enhances spiritual growth, and draws wealth.",
      },
      {
        zodiacSign: "Capricorn",
        gemstoneId: gemstoneMap["Blue Sapphire"],
        explanation:
          "Saturn rules Capricorn, fostering discipline, ambition, and hard work. Blue Sapphire speeds up success, provides focus, and helps scale the heights of career progression.",
      },
      {
        zodiacSign: "Aquarius",
        gemstoneId: gemstoneMap["Amethyst"],
        explanation:
          "Saturn co-rules Aquarius, driving visionary ideas, intellect, and humanitarian efforts. Amethyst supports cosmic wisdom, relieves stress, and aids in deep mental calmness.",
      },
      {
        zodiacSign: "Pisces",
        gemstoneId: gemstoneMap["Yellow Sapphire"],
        explanation:
          "Jupiter rules Pisces, making you highly imaginative, spiritual, and empathetic. Yellow Sapphire grants you focus, filters negative emotions, and brings wealth and wisdom.",
      },
    ];

    await RecommendationRule.insertMany(rulesData);
    console.log("Seed: Inserted 12 Zodiac recommendation rules successfully.");

    console.log("Seed: Database seeding completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error(`Seed Error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();

```

---

## 📄 File: backend\utils\zodiac.js

```javascript
/**
 * Calculates the Zodiac sign from a given date of birth.
 * @param {Date|string} dobInput - The date of birth
 * @returns {string} The zodiac sign name
 */
function getZodiacSign(dobInput) {
  const dob = new Date(dobInput);
  if (isNaN(dob.getTime())) {
    throw new Error("Invalid date format");
  }

  const day = dob.getDate();
  const month = dob.getMonth() + 1; // Convert 0-11 to 1-12 range for easier comparison

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return "Aries";
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return "Taurus";
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    return "Gemini";
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    return "Cancer";
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return "Leo";
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return "Virgo";
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    return "Libra";
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    return "Scorpio";
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    return "Sagittarius";
  } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return "Capricorn";
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return "Aquarius";
  } else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) {
    return "Pisces";
  }

  throw new Error("Could not calculate Zodiac sign for date");
}

module.exports = { getZodiacSign };

```

---

## 📄 File: frontend\astro.config.mjs

```javascript
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  vite: {
    plugins: [tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
        }
      }
    }
  },
});

```

---

## 📄 File: frontend\package.json

```json
{
  "name": "shining-sphere",
  "type": "module",
  "version": "0.0.1",
  "engines": {
    "node": ">=22.12.0"
  },
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "@astrojs/node": "^10.1.4",
    "@tailwindcss/vite": "^4.3.0",
    "astro": "^6.4.6",
    "axios": "^1.17.0",
    "cookie": "^1.1.1",
    "jsonwebtoken": "^9.0.3",
    "lucide-react": "^1.17.0",
    "tailwindcss": "^4.3.0"
  }
}

```

---

## 📄 File: frontend\src\components\AudioPlayer.astro

```html
---
interface Props {
  recordingUrl?: string;
  duration: number; // in seconds
}

const { recordingUrl = "", duration } = Astro.props;

const formatDuration = (secs) => {
  const mins = Math.floor(secs / 60);
  const remainingSecs = secs % 60;
  return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
};

const displayDuration = formatDuration(duration);
---

<div class="audio-player bg-canvas border border-hairline rounded-lg p-5 shadow-level2 flex flex-col gap-4 w-full" data-duration={duration}>
  <!-- Top Audio Controls Row -->
  <div class="flex items-center gap-4">
    <!-- Play/Pause Button -->
    <button class="play-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white hover:bg-body transition-all focus:outline-none cursor-pointer">
      <svg class="play-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
      <svg class="pause-icon hidden" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>
    </button>
    
    <!-- Time Tracker -->
    <div class="flex flex-col">
      <span class="text-xs font-semibold text-primary player-status">Audio Consultation Recording</span>
      <span class="text-xs text-mute font-mono"><span class="current-time">00:00</span> / {displayDuration}</span>
    </div>
  </div>
  
  <!-- Waveform Animation Container -->
  <div class="waveform flex items-center justify-between h-14 bg-canvas-soft border border-hairline rounded px-4 gap-0.5 select-none relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent pointer-events-none"></div>
    <div class="waveform-bars flex items-end justify-between w-full h-10 gap-[2px]">
      {Array.from({ length: 48 }).map((_, i) => {
        // Seed some random initial heights for visual variety
        const height = Math.floor(Math.sin(i * 0.2) * 35) + 55;
        return <div class="w-1.5 bg-mute/40 rounded-t-sm transition-all duration-300 transform-gpu bar" style={`height: ${height}%`}></div>;
      })}
    </div>
  </div>
</div>

<script>
  // Dynamic player interaction script
  function initPlayers() {
    document.querySelectorAll('.audio-player').forEach(player => {
      // Prevent double initialization
      if (player.getAttribute('data-initialized') === 'true') return;
      player.setAttribute('data-initialized', 'true');

      const playBtn = player.querySelector('.play-btn');
      const playIcon = player.querySelector('.play-icon');
      const pauseIcon = player.querySelector('.pause-icon');
      const currentTimeEl = player.querySelector('.current-time');
      const playerStatusEl = player.querySelector('.player-status');
      const bars = player.querySelectorAll('.bar');
      const duration = parseInt(player.getAttribute('data-duration') || '0');
      
      let isPlaying = false;
      let timeElapsed = 0;
      let timerInterval = null;
      let animationInterval = null;
      
      const formatTime = (secs) => {
        const mins = Math.floor(secs / 60);
        const remainingSecs = secs % 60;
        return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
      };
      
      playBtn.addEventListener('click', () => {
        if (isPlaying) {
          // Pause
          isPlaying = false;
          playIcon.classList.remove('hidden');
          pauseIcon.classList.add('hidden');
          playerStatusEl.textContent = 'Audio Paused';
          
          clearInterval(timerInterval);
          clearInterval(animationInterval);
          
          // Gray out wave
          bars.forEach((bar: any) => {
            bar.classList.add('bg-mute/40');
            bar.classList.remove('bg-primary');
          });
        } else {
          // Play
          isPlaying = true;
          playIcon.classList.add('hidden');
          pauseIcon.classList.remove('hidden');
          playerStatusEl.textContent = 'Playing Recording...';
          
          // Timer increment
          timerInterval = setInterval(() => {
            timeElapsed++;
            if (timeElapsed >= duration) {
              // End of track
              timeElapsed = 0;
              isPlaying = false;
              playIcon.classList.remove('hidden');
              pauseIcon.classList.add('hidden');
              playerStatusEl.textContent = 'Audio Consultation Recording';
              clearInterval(timerInterval);
              clearInterval(animationInterval);
              bars.forEach((bar: any) => {
                bar.classList.add('bg-mute/40');
                bar.classList.remove('bg-primary');
              });
            }
            currentTimeEl.textContent = formatTime(timeElapsed);
          }, 1000);
          
          // Waveform bar bouncing
          animationInterval = setInterval(() => {
            bars.forEach((bar: any) => {
              bar.classList.remove('bg-mute/40');
              bar.classList.add('bg-primary');
              const newHeight = Math.floor(Math.random() * 85) + 15;
              bar.style.height = `${newHeight}%`;
            });
          }, 150);
        }
      });
    });
  }

  // Run on page load and swaps
  initPlayers();
  document.addEventListener('astro:page-load', initPlayers);
</script>

```

---

## 📄 File: frontend\src\components\DashboardStats.astro

```html
---
interface Props {
  totalClients: number;
  totalConsultations: number;
  totalRules: number;
  dbStatus: boolean;
}

const { totalClients, totalConsultations, totalRules, dbStatus } = Astro.props;
---

<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
  <!-- Card 1: Clients -->
  <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 hover:shadow-level3 transition-all duration-300">
    <div class="flex items-center justify-between">
      <span class="text-xs font-semibold uppercase tracking-wider text-mute">Total Clients</span>
      <div class="p-2 bg-canvas-soft-2 rounded-md text-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </div>
    </div>
    <div class="mt-4 flex items-baseline gap-2">
      <span class="text-3xl font-bold text-primary">{totalClients}</span>
      <span class="text-xs text-mute font-medium">registered seekers</span>
    </div>
  </div>

  <!-- Card 2: Consultations -->
  <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 hover:shadow-level3 transition-all duration-300">
    <div class="flex items-center justify-between">
      <span class="text-xs font-semibold uppercase tracking-wider text-mute">Consultations</span>
      <div class="p-2 bg-canvas-soft-2 rounded-md text-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m12 8-4 4 4 4"/><path d="M16 12H8"/></svg>
      </div>
    </div>
    <div class="mt-4 flex items-baseline gap-2">
      <span class="text-3xl font-bold text-primary">{totalConsultations}</span>
      <span class="text-xs text-mute font-medium">recorded sessions</span>
    </div>
  </div>

  <!-- Card 3: Zodiac Rules -->
  <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 hover:shadow-level3 transition-all duration-300">
    <div class="flex items-center justify-between">
      <span class="text-xs font-semibold uppercase tracking-wider text-mute">Zodiac Rules</span>
      <div class="p-2 bg-canvas-soft-2 rounded-md text-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
      </div>
    </div>
    <div class="mt-4 flex items-baseline gap-2">
      <span class="text-3xl font-bold text-primary">{totalRules} <span class="text-sm text-mute font-normal">/ 12</span></span>
      <span class="text-xs text-mute font-medium">active mappings</span>
    </div>
  </div>

  <!-- Card 4: Database Mode -->
  <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 hover:shadow-level3 transition-all duration-300">
    <div class="flex items-center justify-between">
      <span class="text-xs font-semibold uppercase tracking-wider text-mute">System Status</span>
      <div class="p-2 bg-canvas-soft-2 rounded-md">
        {dbStatus ? (
          <span class="flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
        ) : (
          <span class="flex h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse"></span>
        )}
      </div>
    </div>
    <div class="mt-4 flex flex-col gap-1">
      <span class="text-base font-bold text-primary">
        {dbStatus ? 'MongoDB Database' : 'Offline Mode'}
      </span>
      <span class="text-xs text-mute font-medium">
        {dbStatus ? 'Connected to local cluster' : 'Running on fallback in-memory data'}
      </span>
    </div>
  </div>
</div>

```

---

## 📄 File: frontend\src\components\Footer.astro

```html
---
const year = new Date().getFullYear();
---

<footer class="w-full border-t border-hairline bg-canvas py-8 text-center text-xs text-mute mt-auto">
  <div class="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
    <p>© {year} AstraGem CRM. Built for Vedic Consultants and Astrological Advisors.</p>
    <div class="flex items-center gap-4 text-mute">
      <a href="/rules" class="hover:text-primary transition-colors">Rules Registry</a>
      <span class="text-hairline-strong">•</span>
      <a href="/clients" class="hover:text-primary transition-colors">Client Database</a>
    </div>
  </div>
</footer>

```

---

## 📄 File: frontend\src\components\Navbar.astro

```html
---
const pathname = Astro.url.pathname;
const isActive = (path) => {
  if (path === '/') return pathname === '/' || pathname === '';
  return pathname.startsWith(path);
};
---

<header class="sticky top-0 z-50 w-full border-b border-hairline bg-canvas/80 backdrop-blur-md">
  <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
    <!-- Left Logo -->
    <a href="/" class="flex items-center gap-2 font-display text-base font-semibold text-primary">
      <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/><path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5Z"/><path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z"/></svg>
      </div>
      <span>AstraGem <span class="font-normal text-mute">CRM</span></span>
    </a>

    <!-- Center Navigation Links -->
    <nav class="hidden md:flex items-center gap-1">
      <a 
        href="/" 
        class={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${isActive('/') ? 'bg-canvas-soft-2 text-primary font-semibold' : 'text-body hover:bg-canvas-soft hover:text-primary'}`}
      >
        Dashboard
      </a>
      <a 
        href="/clients" 
        class={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${isActive('/clients') ? 'bg-canvas-soft-2 text-primary font-semibold' : 'text-body hover:bg-canvas-soft hover:text-primary'}`}
      >
        Clients
      </a>
      <a 
        href="/consultations" 
        class={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${isActive('/consultations') ? 'bg-canvas-soft-2 text-primary font-semibold' : 'text-body hover:bg-canvas-soft hover:text-primary'}`}
      >
        Recording Manager
      </a>
      <a 
        href="/rules" 
        class={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${isActive('/rules') ? 'bg-canvas-soft-2 text-primary font-semibold' : 'text-body hover:bg-canvas-soft hover:text-primary'}`}
      >
        Zodiac Rules
      </a>
    </nav>

    <!-- Right Action -->
    <div class="flex items-center gap-3">
      <a 
        href="/logout" 
        class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline hover:bg-canvas-soft text-xs font-semibold rounded-md text-body hover:text-primary transition-all"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
        Log Out
      </a>
    </div>
  </div>
</header>

```

---

## 📄 File: frontend\src\components\Welcome.astro

```html
---
import astroLogo from '../assets/astro.svg';
import background from '../assets/background.svg';
---

<div id="container">
	<img id="background" src={background.src} alt="" fetchpriority="high" />
	<main>
		<section id="hero">
			<a href="https://astro.build"
				><img src={astroLogo.src} width="115" height="48" alt="Astro Homepage" /></a
			>
			<h1>
				To get started, open the <code><pre>src/pages</pre></code> directory in your project.
			</h1>
			<section id="links">
				<a class="button" href="https://docs.astro.build">Read our docs</a>
				<a href="https://astro.build/chat"
					>Join our Discord <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 127.14 96.36"
						><path
							fill="currentColor"
							d="M107.7 8.07A105.15 105.15 0 0 0 81.47 0a72.06 72.06 0 0 0-3.36 6.83 97.68 97.68 0 0 0-29.11 0A72.37 72.37 0 0 0 45.64 0a105.89 105.89 0 0 0-26.25 8.09C2.79 32.65-1.71 56.6.54 80.21a105.73 105.73 0 0 0 32.17 16.15 77.7 77.7 0 0 0 6.89-11.11 68.42 68.42 0 0 1-10.85-5.18c.91-.66 1.8-1.34 2.66-2a75.57 75.57 0 0 0 64.32 0c.87.71 1.76 1.39 2.66 2a68.68 68.68 0 0 1-10.87 5.19 77 77 0 0 0 6.89 11.1 105.25 105.25 0 0 0 32.19-16.14c2.64-27.38-4.51-51.11-18.9-72.15ZM42.45 65.69C36.18 65.69 31 60 31 53s5-12.74 11.43-12.74S54 46 53.89 53s-5.05 12.69-11.44 12.69Zm42.24 0C78.41 65.69 73.25 60 73.25 53s5-12.74 11.44-12.74S96.23 46 96.12 53s-5.04 12.69-11.43 12.69Z"
						></path></svg
					>
				</a>
			</section>
		</section>
	</main>

	<a href="https://astro.build/blog/astro-6-beta/" id="news" class="box">
		<svg width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg"
			><path
				d="M24.667 12c1.333 1.414 2 3.192 2 5.334 0 4.62-4.934 5.7-7.334 12C18.444 28.567 18 27.456 18 26c0-4.642 6.667-7.053 6.667-14Zm-5.334-5.333c1.6 1.65 2.4 3.43 2.4 5.333 0 6.602-8.06 7.59-6.4 17.334C13.111 27.787 12 25.564 12 22.666c0-4.434 7.333-8 7.333-16Zm-6-5.333C15.111 3.555 16 5.556 16 7.333c0 8.333-11.333 10.962-5.333 22-3.488-.774-6-4-6-8 0-8.667 8.666-10 8.666-20Z"
				fill="#111827"></path></svg
		>
		<h2>What's New in Astro 6.0?</h2>
		<p>
			Redesigned dev server, fonts, live collections, built-in CSP support, and more! Click to
			explore Astro 6.0's new features.
		</p>
	</a>
</div>

<style>
	#background {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
		filter: blur(100px);
	}

	#container {
		font-family: Inter, Roboto, 'Helvetica Neue', 'Arial Nova', 'Nimbus Sans', Arial, sans-serif;
		height: 100%;
	}

	main {
		height: 100%;
		display: flex;
		justify-content: center;
	}

	#hero {
		display: flex;
		align-items: start;
		flex-direction: column;
		justify-content: center;
		padding: 16px;
	}

	h1 {
		font-size: 22px;
		margin-top: 0.25em;
	}

	#links {
		display: flex;
		gap: 16px;
	}

	#links a {
		display: flex;
		align-items: center;
		padding: 10px 12px;
		color: #111827;
		text-decoration: none;
		transition: color 0.2s;
	}

	#links a:hover {
		color: rgb(78, 80, 86);
	}

	#links a svg {
		height: 1em;
		margin-left: 8px;
	}

	#links a.button {
		color: white;
		background: linear-gradient(83.21deg, #3245ff 0%, #bc52ee 100%);
		box-shadow:
			inset 0 0 0 1px rgba(255, 255, 255, 0.12),
			inset 0 -2px 0 rgba(0, 0, 0, 0.24);
		border-radius: 10px;
	}

	#links a.button:hover {
		color: rgb(230, 230, 230);
		box-shadow: none;
	}

	pre {
		font-family:
			ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono',
			monospace;
		font-weight: normal;
		background: linear-gradient(14deg, #d83333 0%, #f041ff 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		margin: 0;
	}

	h2 {
		margin: 0 0 1em;
		font-weight: normal;
		color: #111827;
		font-size: 20px;
	}

	p {
		color: #4b5563;
		font-size: 16px;
		line-height: 24px;
		letter-spacing: -0.006em;
		margin: 0;
	}

	code {
		display: inline-block;
		background:
			linear-gradient(66.77deg, #f3cddd 0%, #f5cee7 100%) padding-box,
			linear-gradient(155deg, #d83333 0%, #f041ff 18%, #f5cee7 45%) border-box;
		border-radius: 8px;
		border: 1px solid transparent;
		padding: 6px 8px;
	}

	.box {
		padding: 16px;
		background: rgba(255, 255, 255, 1);
		border-radius: 16px;
		border: 1px solid white;
	}

	#news {
		position: absolute;
		bottom: 16px;
		right: 16px;
		max-width: 300px;
		text-decoration: none;
		transition: background 0.2s;
		backdrop-filter: blur(50px);
	}

	#news:hover {
		background: rgba(255, 255, 255, 0.55);
	}

	@media screen and (max-height: 368px) {
		#news {
			display: none;
		}
	}

	@media screen and (max-width: 768px) {
		#container {
			display: flex;
			flex-direction: column;
		}

		#hero {
			display: block;
			padding-top: 10%;
		}

		#links {
			flex-wrap: wrap;
		}

		#links a.button {
			padding: 14px 18px;
		}

		#news {
			right: 16px;
			left: 16px;
			bottom: 2.5rem;
			max-width: 100%;
		}

		h1 {
			line-height: 1.5;
		}
	}
</style>

```

---

## 📄 File: frontend\src\config\fallbackData.js

```javascript
/**
 * Fallback in-memory data used in the Astro frontend when the backend API is unavailable.
 */

export const gemstones = [
  {
    _id: "gem-ruby",
    name: "Ruby",
    planet: "Sun",
    benefits: [
      "Boosts self-confidence and authority",
      "Enhances leadership qualities",
      "Improves blood circulation and vitality",
      "Fosters love and passion",
    ],
    description:
      "Known as the king of gemstones, Ruby represents heat, power, and vitality. Ruled by the Sun, it radiates cosmic warmth and helps the wearer shine in professional and personal endeavors.",
    priceRange: "$150 - $500 per carat",
    imageUrl: "/gemstones/ruby.svg",
  },
  {
    _id: "gem-pearl",
    name: "Pearl",
    planet: "Moon",
    benefits: [
      "Calms the mind and reduces anger",
      "Enhances emotional stability",
      "Promotes peace and inner harmony",
      "Improves sleep quality",
    ],
    description:
      "An organic gemstone of pure white beauty, the Pearl represents the Moon. It brings serenity, channels soothing lunar energy, and helps balance emotional swings or anxiety.",
    priceRange: "$50 - $200 per carat",
    imageUrl: "/gemstones/pearl.svg",
  },
  {
    _id: "gem-red-coral",
    name: "Red Coral",
    planet: "Mars",
    benefits: [
      "Increases physical energy and courage",
      "Helps overcome fear and self-doubt",
      "Strengthens willpower",
      "Improves muscle and bone health",
    ],
    description:
      "A deep red coral harvested from oceans, representing Mars, the planet of courage and vitality. It protects the wearer from negative influences and instills bold confidence.",
    priceRange: "$40 - $150 per carat",
    imageUrl: "/gemstones/red_coral.svg",
  },
  {
    _id: "gem-emerald",
    name: "Emerald",
    planet: "Mercury",
    benefits: [
      "Enhances intellectual abilities and focus",
      "Sharpens communication and speech",
      "Improves business and accounting skills",
      "Boosts memory power",
    ],
    description:
      "A glowing green gemstone linked to Mercury, the planet of intellect. It is highly valued for magnifying analytical capabilities, speech clarity, and business success.",
    priceRange: "$100 - $450 per carat",
    imageUrl: "/gemstones/emerald.svg",
  },
  {
    _id: "gem-yellow-sapphire",
    name: "Yellow Sapphire",
    planet: "Jupiter",
    benefits: [
      "Attracts wealth, wisdom, and health",
      "Accelerates academic and career growth",
      "Promotes marital happiness",
      "Brings good fortune",
    ],
    description:
      "A sparkling yellow gemstone associated with Jupiter, the great teacher and planet of abundance. It is believed to bring vast wisdom, professional progress, and prosperity.",
    priceRange: "$200 - $800 per carat",
    imageUrl: "/gemstones/yellow_sapphire.svg",
  },
  {
    _id: "gem-opal",
    name: "Opal",
    planet: "Venus",
    benefits: [
      "Enhances creative and artistic expression",
      "Imparts luxury, charm, and style",
      "Improves relationships and romance",
      "Brings peace of mind",
    ],
    description:
      "A gorgeous play-of-color gemstone representing Venus, the planet of love, beauty, and luxury. It helps unlock artistic talents and enriches romantic partnerships.",
    priceRange: "$60 - $250 per carat",
    imageUrl: "/gemstones/opal.svg",
  },
  {
    _id: "gem-blue-sapphire",
    name: "Blue Sapphire",
    planet: "Saturn",
    benefits: [
      "Delivers rapid success and career elevation",
      "Shields against evil eye and hexes",
      "Instills extreme discipline and focus",
      "Brings mental clarity",
    ],
    description:
      "A majestic deep blue gemstone linked to Saturn, the planet of karma and discipline. Known for its quick-acting energies, it can clear obstacles and bring rapid fortunes.",
    priceRange: "$150 - $600 per carat",
    imageUrl: "/gemstones/blue_sapphire.svg",
  },
  {
    _id: "gem-amethyst",
    name: "Amethyst",
    planet: "Saturn",
    benefits: [
      "Promotes spiritual awareness and intuition",
      "Aids in meditation and calmness",
      "Provides relief from stress and anxiety",
      "Helps overcome addictions",
    ],
    description:
      "A beautiful violet quartz representing Saturn as a modern, gentle alternative. It fosters deep meditation, emotional balance, intellectual freedom, and spiritual purification.",
    priceRange: "$20 - $80 per carat",
    imageUrl: "/gemstones/amethyst.svg",
  },
];

export const rules = [
  {
    _id: "rule-aries",
    zodiacSign: "Aries",
    gemstoneId: "gem-red-coral",
    explanation:
      "Mars rules Aries, giving you a dynamic, passionate, and energetic personality. Red Coral channels this raw energy, enhances courage, and helps you overcome doubts and obstacles.",
  },
  {
    _id: "rule-taurus",
    zodiacSign: "Taurus",
    gemstoneId: "gem-opal",
    explanation:
      "Venus rules Taurus, instilling a love for beauty, comfort, and stability. Opal enhances your artistic vision, brings luxury, and promotes harmony in your relationships.",
  },
  {
    _id: "rule-gemini",
    zodiacSign: "Gemini",
    gemstoneId: "gem-emerald",
    explanation:
      "Mercury rules Gemini, the sign of intellect and communication. Emerald boosts your concentration, sharpens your expression, and enhances memory and business acumen.",
  },
  {
    _id: "rule-cancer",
    zodiacSign: "Cancer",
    gemstoneId: "gem-pearl",
    explanation:
      "The Moon rules Cancer, making you deeply intuitive, nurturing, and emotional. Pearl has a cooling effect, providing emotional equilibrium, mental peace, and restful sleep.",
  },
  {
    _id: "rule-leo",
    zodiacSign: "Leo",
    gemstoneId: "gem-ruby",
    explanation:
      "The Sun rules Leo, imparting leadership, courage, and vitality. Ruby enhances your personal charm, self-confidence, and professional growth, enabling you to lead successfully.",
  },
  {
    _id: "rule-virgo",
    zodiacSign: "Virgo",
    gemstoneId: "gem-emerald",
    explanation:
      "Mercury rules Virgo, promoting analytical thinking, discipline, and detail-oriented behavior. Emerald supports logical precision, communication skill, and career progress.",
  },
  {
    _id: "rule-libra",
    zodiacSign: "Libra",
    gemstoneId: "gem-opal",
    explanation:
      "Venus rules Libra, making you search for balance, art, and harmony. Opal strengthens your creativity, opens emotional blocks, and helps attract love and luxury.",
  },
  {
    _id: "rule-scorpio",
    zodiacSign: "Scorpio",
    gemstoneId: "gem-red-coral",
    explanation:
      "Mars co-rules Scorpio, providing intensity, depth, and resilience. Red Coral helps you harness your deep focus, protects from negative energy, and brings vital strength.",
  },
  {
    _id: "rule-sagittarius",
    zodiacSign: "Sagittarius",
    gemstoneId: "gem-yellow-sapphire",
    explanation:
      "Jupiter rules Sagittarius, sparking optimism, wisdom, and a thirst for truth. Yellow Sapphire amplifies your good fortune, enhances spiritual growth, and draws wealth.",
  },
  {
    _id: "rule-capricorn",
    zodiacSign: "Capricorn",
    gemstoneId: "gem-blue-sapphire",
    explanation:
      "Saturn rules Capricorn, fostering discipline, ambition, and hard work. Blue Sapphire speeds up success, provides focus, and helps scale the heights of career progression.",
  },
  {
    _id: "rule-aquarius",
    zodiacSign: "Aquarius",
    gemstoneId: "gem-amethyst",
    explanation:
      "Saturn co-rules Aquarius, driving visionary ideas, intellect, and humanitarian efforts. Amethyst supports cosmic wisdom, relieves stress, and aids in deep mental calmness.",
  },
  {
    _id: "rule-pisces",
    zodiacSign: "Pisces",
    gemstoneId: "gem-yellow-sapphire",
    explanation:
      "Jupiter rules Pisces, making you highly imaginative, spiritual, and empathetic. Yellow Sapphire grants you focus, filters negative emotions, and brings wealth and wisdom.",
  },
];

export let clients = [
  {
    _id: "client-1",
    name: "Pratik Sharma",
    dob: new Date("1995-07-25"),
    tob: "14:30",
    pob: "New Delhi, India",
    zodiacSign: "Leo",
    rulingPlanet: "Sun",
    gender: "Male",
    email: "pratik@example.com",
    phone: "+91 98765 43210",
    notes:
      "Experiencing career transition obstacles. Ruling planet Sun needs strengthening.",
    recommendedGemstone: "gem-ruby",
    createdAt: new Date("2026-06-01T09:00:00Z"),
  },
  {
    _id: "client-2",
    name: "Aishwarya Sen",
    dob: new Date("1998-10-12"),
    tob: "08:15",
    pob: "Kolkata, India",
    zodiacSign: "Libra",
    rulingPlanet: "Venus",
    gender: "Female",
    email: "aishwarya@example.com",
    phone: "+91 99999 88888",
    notes:
      "Aspiring artist. Wants recommendation to enhance creativity and emotional stability.",
    recommendedGemstone: "gem-opal",
    createdAt: new Date("2026-06-03T10:30:00Z"),
  },
  {
    _id: "client-3",
    name: "Vikram Singh",
    dob: new Date("1990-05-18"),
    tob: "23:45",
    pob: "Mumbai, India",
    zodiacSign: "Taurus",
    rulingPlanet: "Venus",
    gender: "Male",
    email: "vikram@example.com",
    phone: "+91 98123 45678",
    notes: "Seeking relationship harmony and luxury growth. Recommended Opal.",
    recommendedGemstone: "gem-opal",
    createdAt: new Date("2026-06-04T16:15:00Z"),
  },
  {
    _id: "client-4",
    name: "Anjali Nair",
    dob: new Date("1993-02-22"),
    tob: "04:20",
    pob: "Kochi, India",
    zodiacSign: "Pisces",
    rulingPlanet: "Jupiter",
    gender: "Female",
    email: "anjali@example.com",
    phone: "+91 97456 12309",
    notes:
      "Suffering from constant anxiety and lack of focus. Jupiter needs alignment.",
    recommendedGemstone: "gem-yellow-sapphire",
    createdAt: new Date("2026-06-05T11:00:00Z"),
  },
  {
    _id: "client-5",
    name: "Rahul Varma",
    dob: new Date("1988-12-05"),
    tob: "19:00",
    pob: "Bangalore, India",
    zodiacSign: "Sagittarius",
    rulingPlanet: "Jupiter",
    gender: "Male",
    email: "rahul@example.com",
    phone: "+91 96111 22233",
    notes:
      "Wants to improve financial growth and wisdom. Ruling planet Jupiter is strong.",
    recommendedGemstone: "gem-yellow-sapphire",
    createdAt: new Date("2026-06-06T14:45:00Z"),
  },
];

export let consultations = [
  {
    _id: "consult-1",
    client: "client-1",
    date: new Date("2026-06-02T10:00:00Z"),
    topic: "Career Guidance & Gemstone Analysis",
    summary:
      "Analyzed birth chart and recommended Ruby to strengthen ruling planet Sun.",
    notes:
      "Client should wear a 5-carat Ruby set in a gold ring on their right ring finger on a Sunday morning.",
    recordingUrl: "/recordings/pratik_session_1.mp3",
    recordingDuration: 184, // 3:04
    recordingSize: 2944000,
    transcript:
      "Astrologer: Welcome Pratik. Looking at your horoscope, your birth chart indicates a Sun placement in the 10th house, but it is currently aspected by Saturn, which is creating these professional delays. Pratik: Yes, that matches what I am experiencing. What should I do? Astrologer: To amplify your leadership qualities and overcome this block, I recommend wearing a natural Ruby. This gemstone channels the solar warmth and helps you shine in your workspace. Pratik: How should I wear it? Astrologer: You should set it in a gold ring and wear it on your ring finger on a Sunday morning after chanting the Surya mantra.",
    gemstoneRecommended: "gem-ruby",
    createdAt: new Date("2026-06-02T10:00:00Z"),
  },
  {
    _id: "consult-2",
    client: "client-2",
    date: new Date("2026-06-03T11:00:00Z"),
    topic: "Creative Talents & Romance Reading",
    summary:
      "Discussed creative expression opportunities. Recommended Opal to boost Venus energy.",
    notes:
      "Wear Opal in a silver ring on the middle finger of the right hand on Friday evening.",
    recordingUrl: "/recordings/aishwarya_session_1.mp3",
    recordingDuration: 256, // 4:16
    recordingSize: 4096000,
    transcript:
      "Astrologer: Hello Aishwarya. Let us look at your Venus placement. It rules your 1st and 8th houses, and currently it is in Libra, which is very positive. Aishwarya: That is wonderful. I have been wanting to start painting again. Astrologer: Yes, this is the perfect time. To channel your creative energy and bring luxury into your life, Opal is your primary gemstone. It helps unlock artistic talents and enriches romantic partnerships. Aishwarya: Is there a specific finger for this? Astrologer: Yes, wear it on the middle finger on a Friday evening.",
    gemstoneRecommended: "gem-opal",
    createdAt: new Date("2026-06-03T11:00:00Z"),
  },
  {
    _id: "consult-3",
    client: "client-3",
    date: new Date("2026-06-04T17:00:00Z"),
    topic: "Relationship Harmony Consultation",
    summary:
      "Client was experiencing relationship delays. Advised wearing Opal for Venus.",
    notes:
      "Suggested Opal to strengthen emotional bonds. Silver ring recommended.",
    recordingUrl: "/recordings/vikram_session_1.mp3",
    recordingDuration: 120, // 2:00
    recordingSize: 1920000,
    transcript:
      "Astrologer: Welcome Vikram. Let us explore the Taurus alignment. Venus is your ruler, which naturally gives you a love for stability. However, right now, Mars is causing friction. Vikram: Yes, my relationships have felt very strained lately. Astrologer: To restore harmony, Opal is the ideal stone. It clears emotional blocks and attracts mutual understanding. Vikram: Thank you, I will prepare the Opal.",
    gemstoneRecommended: "gem-opal",
    createdAt: new Date("2026-06-04T17:00:00Z"),
  },
  {
    _id: "consult-4",
    client: "client-4",
    date: new Date("2026-06-05T12:00:00Z"),
    topic: "Anxiety Relief & Meditation",
    summary:
      "Analyzed Pisces water element. Recommended Yellow Sapphire to filter anxiety and attract focus.",
    notes:
      "Suggested wearing Yellow Sapphire on the index finger on a Thursday morning.",
    recordingUrl: "/recordings/anjali_session_1.mp3",
    recordingDuration: 302, // 5:02
    recordingSize: 4832000,
    transcript:
      "Astrologer: Anjali, being a Pisces, you are ruled by Jupiter. This makes you highly imaginative and empathetic, but also sensitive to external anxiety. Anjali: Yes, I often feel overwhelmed by others. Astrologer: Yellow Sapphire will provide you with strong focus, filter out negative emotions, and bring wealth and wisdom. It anchors your watery energy. Anjali: I will look for a genuine yellow sapphire.",
    gemstoneRecommended: "gem-yellow-sapphire",
    createdAt: new Date("2026-06-05T12:00:00Z"),
  },
];

export function getPopulatedRule(zodiacSign) {
  const rule = rules.find((r) => r.zodiacSign === zodiacSign);
  if (!rule) return null;

  const gemstone = gemstones.find((g) => g._id === rule.gemstoneId);
  return {
    ...rule,
    gemstoneId: gemstone || null,
  };
}

export function getAllGemstones() {
  return [...gemstones];
}

export function getGemstoneById(id) {
  return gemstones.find((g) => g._id === id) || null;
}

export function getAllRulesPopulated() {
  return rules
    .map((rule) => ({
      ...rule,
      gemstoneId: gemstones.find((g) => g._id === rule.gemstoneId) || null,
    }))
    .sort((a, b) => a.zodiacSign.localeCompare(b.zodiacSign));
}

export function getAllClients() {
  return [...clients];
}

export function getClientById(id) {
  const client = clients.find((c) => c._id === id);
  if (!client) return null;
  const gemstone = gemstones.find((g) => g._id === client.recommendedGemstone);
  return {
    ...client,
    recommendedGemstone: gemstone || null,
  };
}

export function createClient(data) {
  const newClient = {
    _id: `client-${Date.now()}`,
    name: data.name,
    dob: new Date(data.dob),
    tob: data.tob,
    pob: data.pob,
    zodiacSign: data.zodiacSign,
    rulingPlanet: data.rulingPlanet,
    gender: data.gender,
    email: data.email || "",
    phone: data.phone || "",
    notes: data.notes || "",
    recommendedGemstone: data.recommendedGemstone || null,
    createdAt: new Date(),
  };
  clients.push(newClient);
  return newClient;
}

export function updateClient(id, data) {
  const index = clients.findIndex((c) => c._id === id);
  if (index === -1) return null;

  clients[index] = {
    ...clients[index],
    name: data.name !== undefined ? data.name : clients[index].name,
    dob: data.dob !== undefined ? new Date(data.dob) : clients[index].dob,
    tob: data.tob !== undefined ? data.tob : clients[index].tob,
    pob: data.pob !== undefined ? data.pob : clients[index].pob,
    zodiacSign:
      data.zodiacSign !== undefined
        ? data.zodiacSign
        : clients[index].zodiacSign,
    rulingPlanet:
      data.rulingPlanet !== undefined
        ? data.rulingPlanet
        : clients[index].rulingPlanet,
    gender: data.gender !== undefined ? data.gender : clients[index].gender,
    email: data.email !== undefined ? data.email : clients[index].email,
    phone: data.phone !== undefined ? data.phone : clients[index].phone,
    notes: data.notes !== undefined ? data.notes : clients[index].notes,
    recommendedGemstone:
      data.recommendedGemstone !== undefined
        ? data.recommendedGemstone
        : clients[index].recommendedGemstone,
  };
  return clients[index];
}

export function deleteClient(id) {
  const index = clients.findIndex((c) => c._id === id);
  if (index === -1) return false;
  clients.splice(index, 1);
  consultations = consultations.filter((c) => c.client !== id);
  return true;
}

export function getAllConsultations() {
  return consultations.map((c) => {
    const clientObj = clients.find((cl) => cl._id === c.client);
    const gemObj = gemstones.find((g) => g._id === c.gemstoneRecommended);
    return {
      ...c,
      client: clientObj || { _id: c.client, name: "Unknown Client" },
      gemstoneRecommended: gemObj || null,
    };
  });
}

export function getConsultationById(id) {
  const c = consultations.find((con) => con._id === id);
  if (!c) return null;
  const clientObj = clients.find((cl) => cl._id === c.client);
  const gemObj = gemstones.find((g) => g._id === c.gemstoneRecommended);
  return {
    ...c,
    client: clientObj || { _id: c.client, name: "Unknown Client" },
    gemstoneRecommended: gemObj || null,
  };
}

export function createConsultation(data) {
  const newConsult = {
    _id: `consult-${Date.now()}`,
    client: data.client,
    date: data.date ? new Date(data.date) : new Date(),
    topic: data.topic,
    summary: data.summary,
    notes: data.notes || "",
    recordingUrl: data.recordingUrl || `/recordings/session_${Date.now()}.mp3`,
    recordingDuration:
      data.recordingDuration || Math.floor(Math.random() * 300) + 60,
    recordingSize:
      data.recordingSize || Math.floor(Math.random() * 5000000) + 1000000,
    transcript:
      data.transcript ||
      "Astrologer: We discussed your charts and alignments. Notes have been captured.",
    gemstoneRecommended: data.gemstoneRecommended || null,
    createdAt: new Date(),
  };
  consultations.push(newConsult);
  return newConsult;
}

export default {
  gemstones,
  rules,
  clients,
  consultations,
  getPopulatedRule,
  getAllGemstones,
  getGemstoneById,
  getAllRulesPopulated,
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
  getAllConsultations,
  getConsultationById,
  createConsultation,
};

```

---

## 📄 File: frontend\src\layouts\AdminLayout.astro

```html
---
import Layout from './Layout.astro';

interface Props {
  title?: string;
  description?: string;
}

const { title, description } = Astro.props;
const pathname = Astro.url.pathname;

const isActive = (path: string) => {
  if (path === '/admin' && pathname === '/admin') return true;
  if (path !== '/admin') return pathname.startsWith(path);
  return false;
};

const navItems = [
  { 
    href: '/admin', 
    label: 'Dashboard', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>'
  },
  { 
    href: '/admin/clients', 
    label: 'Clients', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
  },
  { 
    href: '/admin/consultations', 
    label: 'Consultations', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>'
  },
  { 
    href: '/admin/gemstones', 
    label: 'Gemstones', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>'
  },
  { 
    href: '/admin/rules', 
    label: 'Zodiac Rules', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>'
  },
  { 
    href: '/admin/settings', 
    label: 'Settings', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>'
  },
];
---

<Layout title={title} description={description}>
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar -->
    <aside class="hidden lg:flex w-64 flex-col border-r border-hairline bg-canvas shrink-0">
      <!-- Sidebar Logo -->
      <div class="flex h-16 items-center gap-2.5 px-6 border-b border-hairline">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
        </div>
        <div class="flex flex-col">
          <span class="font-display font-semibold text-sm text-primary tracking-tight">AstraGem</span>
          <span class="text-[10px] text-mute font-mono">Admin Panel</span>
        </div>
      </div>

      <!-- Nav Items -->
      <nav class="flex-1 flex flex-col gap-0.5 px-3 py-4 overflow-y-auto">
        {navItems.map(item => (
          <a 
            href={item.href}
            class={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all relative ${
              isActive(item.href) 
                ? 'bg-canvas-soft-2 text-primary font-semibold' 
                : 'text-body hover:bg-canvas-soft hover:text-primary'
            }`}
          >
            {isActive(item.href) && (
              <div class="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-full"></div>
            )}
            <span class="shrink-0" set:html={item.icon} />
            {item.label}
          </a>
        ))}
      </nav>

      <!-- Bottom: View Site Link -->
      <div class="border-t border-hairline p-3">
        <a 
          href="/" 
          class="flex items-center gap-2 px-3 py-2 text-xs font-medium text-mute hover:text-primary rounded-md hover:bg-canvas-soft transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
          View Public Site
        </a>
        <a 
          href="/logout" 
          class="flex items-center gap-2 px-3 py-2 text-xs font-medium text-mute hover:text-error rounded-md hover:bg-error-soft/30 transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
          Log Out
        </a>
      </div>
    </aside>

    <!-- Main Area -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top Bar -->
      <header class="flex h-16 items-center justify-between border-b border-hairline bg-canvas px-6 shrink-0">
        <!-- Mobile menu button -->
        <button id="admin-mobile-toggle" class="lg:hidden p-2 text-primary" aria-label="Open sidebar">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>

        <!-- Breadcrumb -->
        <div class="hidden lg:flex items-center gap-1.5 text-sm">
          <a href="/admin" class="text-mute hover:text-primary transition-colors">Admin</a>
          {pathname !== '/admin' && (
            <>
              <span class="text-hairline-strong">/</span>
              <span class="text-primary font-medium capitalize">{pathname.split('/').filter(Boolean).slice(1).join(' / ')}</span>
            </>
          )}
        </div>

        <!-- Right: Admin Info -->
        <div class="flex items-center gap-3">
          <span class="text-xs text-mute font-mono hidden sm:block">admin</span>
          <div class="h-8 w-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-semibold">
            A
          </div>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 overflow-y-auto bg-canvas-soft">
        <div class="max-w-7xl mx-auto px-6 py-8">
          <slot />
        </div>
      </main>
    </div>
  </div>

  <!-- Mobile Sidebar Overlay -->
  <div id="admin-mobile-menu" class="hidden fixed inset-0 z-50 lg:hidden">
    <div class="absolute inset-0 bg-primary/20 backdrop-blur-sm" id="admin-mobile-backdrop"></div>
    <aside class="relative w-64 h-full bg-canvas border-r border-hairline flex flex-col shadow-level5">
      <div class="flex h-16 items-center justify-between px-6 border-b border-hairline">
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
          </div>
          <span class="font-display font-semibold text-sm text-primary">AstraGem</span>
        </div>
        <button id="admin-mobile-close" class="p-1 text-mute hover:text-primary" aria-label="Close sidebar">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <nav class="flex-1 flex flex-col gap-0.5 px-3 py-4">
        {navItems.map(item => (
          <a 
            href={item.href}
            class={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all relative ${
              isActive(item.href) 
                ? 'bg-canvas-soft-2 text-primary font-semibold' 
                : 'text-body hover:bg-canvas-soft hover:text-primary'
            }`}
          >
            {isActive(item.href) && (
              <div class="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-full"></div>
            )}
            <span class="shrink-0" set:html={item.icon} />
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  </div>

  <script>
    const toggle = document.getElementById('admin-mobile-toggle');
    const menu = document.getElementById('admin-mobile-menu');
    const close = document.getElementById('admin-mobile-close');
    const backdrop = document.getElementById('admin-mobile-backdrop');
    
    const openMenu = () => menu?.classList.remove('hidden');
    const closeMenu = () => menu?.classList.add('hidden');
    
    toggle?.addEventListener('click', openMenu);
    close?.addEventListener('click', closeMenu);
    backdrop?.addEventListener('click', closeMenu);
  </script>
</Layout>

```

---

## 📄 File: frontend\src\layouts\Layout.astro

```html
---
import '../styles/global.css';

interface Props {
  title?: string;
  description?: string;
}

const { 
  title = "AstraGem — Gemstone Recommendation Platform",
  description = "Discover your cosmic gemstone. AstraGem computes your Zodiac alignment and recommends the perfect gemstone based on Vedic astrology."
} = Astro.props;
---

<!doctype html>
<html lang="en" class="h-full">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <meta name="generator" content={Astro.generator} />
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta name="theme-color" content="#171717" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <title>{title}</title>
  </head>
  <body class="h-full bg-canvas-soft text-ink font-sans antialiased flex flex-col">
    <slot />
  </body>
</html>

```

---

## 📄 File: frontend\src\layouts\PublicLayout.astro

```html
---
import Layout from './Layout.astro';

interface Props {
  title?: string;
  description?: string;
}

const { title, description } = Astro.props;
const pathname = Astro.url.pathname;

const isActive = (path: string) => {
  if (path === '/') return pathname === '/' || pathname === '';
  return pathname.startsWith(path);
};

const year = new Date().getFullYear();
---

<Layout title={title} description={description}>
  <!-- Public Navbar -->
  <header class="sticky top-0 z-50 w-full border-b border-hairline/50 glass-panel-strong transition-all duration-300" id="public-navbar">
    <div class="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2.5 font-display text-base font-semibold text-primary group">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white group-hover:scale-105 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
        </div>
        <span class="tracking-tight">AstraGem</span>
      </a>

      <!-- Center Nav Links -->
      <nav class="hidden md:flex items-center gap-1">
        <a href="/" class={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${isActive('/') && !pathname.startsWith('/catalog') && !pathname.startsWith('/recommend') && !pathname.startsWith('/about') ? 'bg-canvas-soft-2 text-primary' : 'text-body hover:bg-canvas-soft hover:text-primary'}`}>
          Home
        </a>
        <a href="/catalog" class={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${isActive('/catalog') || isActive('/gemstone') ? 'bg-canvas-soft-2 text-primary' : 'text-body hover:bg-canvas-soft hover:text-primary'}`}>
          Gemstones
        </a>
        <a href="/recommend" class={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${isActive('/recommend') ? 'bg-canvas-soft-2 text-primary' : 'text-body hover:bg-canvas-soft hover:text-primary'}`}>
          Get Recommendation
        </a>
        <a href="/about" class={`px-4 py-1.5 text-sm font-medium rounded-full transition-all ${isActive('/about') ? 'bg-canvas-soft-2 text-primary' : 'text-body hover:bg-canvas-soft hover:text-primary'}`}>
          About
        </a>
      </nav>

      <!-- Right Actions -->
      <div class="flex items-center gap-2">
        <a 
          href="/login" 
          class="hidden sm:inline-flex items-center gap-1.5 px-3 h-7 border border-hairline text-sm font-medium rounded-md text-body hover:text-primary hover:border-hairline-strong transition-all"
        >
          Log In
        </a>
        <a 
          href="/recommend" 
          class="inline-flex items-center gap-1.5 px-4 h-7 bg-primary text-on-primary text-sm font-medium rounded-md hover:bg-body transition-colors"
        >
          Try Free
        </a>

        <!-- Mobile Menu Toggle -->
        <button id="mobile-menu-toggle" class="md:hidden p-2 text-primary" aria-label="Open menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <div id="mobile-menu" class="hidden md:hidden fixed inset-0 top-16 z-40 bg-canvas border-t border-hairline">
      <nav class="flex flex-col p-6 gap-1">
        <a href="/" class="px-4 py-3 text-sm font-medium rounded-lg text-primary hover:bg-canvas-soft transition-colors">Home</a>
        <a href="/catalog" class="px-4 py-3 text-sm font-medium rounded-lg text-body hover:bg-canvas-soft hover:text-primary transition-colors">Gemstones</a>
        <a href="/recommend" class="px-4 py-3 text-sm font-medium rounded-lg text-body hover:bg-canvas-soft hover:text-primary transition-colors">Get Recommendation</a>
        <a href="/about" class="px-4 py-3 text-sm font-medium rounded-lg text-body hover:bg-canvas-soft hover:text-primary transition-colors">About</a>
        <hr class="my-2 border-hairline" />
        <a href="/login" class="px-4 py-3 text-sm font-medium rounded-lg text-body hover:bg-canvas-soft hover:text-primary transition-colors">Admin Login</a>
      </nav>
    </div>
  </header>

  <!-- Main Content -->
  <main class="flex-1">
    <slot />
  </main>

  <!-- Public Footer -->
  <footer class="w-full border-t border-hairline bg-canvas">
    <div class="mx-auto max-w-[1400px] px-6 py-16">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <!-- Column 1 -->
        <div>
          <h3 class="font-mono text-xs font-medium text-mute uppercase tracking-wider mb-4">Platform</h3>
          <ul class="flex flex-col gap-2.5">
            <li><a href="/catalog" class="text-sm text-body hover:text-primary transition-colors">Gemstone Catalog</a></li>
            <li><a href="/recommend" class="text-sm text-body hover:text-primary transition-colors">Get Recommendation</a></li>
            <li><a href="/about" class="text-sm text-body hover:text-primary transition-colors">How It Works</a></li>
          </ul>
        </div>
        <!-- Column 2 -->
        <div>
          <h3 class="font-mono text-xs font-medium text-mute uppercase tracking-wider mb-4">Gemstones</h3>
          <ul class="flex flex-col gap-2.5">
            <li><a href="/catalog" class="text-sm text-body hover:text-primary transition-colors">Ruby</a></li>
            <li><a href="/catalog" class="text-sm text-body hover:text-primary transition-colors">Emerald</a></li>
            <li><a href="/catalog" class="text-sm text-body hover:text-primary transition-colors">Blue Sapphire</a></li>
            <li><a href="/catalog" class="text-sm text-body hover:text-primary transition-colors">View All</a></li>
          </ul>
        </div>
        <!-- Column 3 -->
        <div>
          <h3 class="font-mono text-xs font-medium text-mute uppercase tracking-wider mb-4">Resources</h3>
          <ul class="flex flex-col gap-2.5">
            <li><a href="/about" class="text-sm text-body hover:text-primary transition-colors">About Vedic Astrology</a></li>
            <li><a href="/about" class="text-sm text-body hover:text-primary transition-colors">Zodiac Guide</a></li>
          </ul>
        </div>
        <!-- Column 4 -->
        <div>
          <h3 class="font-mono text-xs font-medium text-mute uppercase tracking-wider mb-4">Legal</h3>
          <ul class="flex flex-col gap-2.5">
            <li><a href="/about" class="text-sm text-body hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="/about" class="text-sm text-body hover:text-primary transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="mt-12 pt-6 border-t border-hairline flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <div class="flex h-6 w-6 items-center justify-center rounded bg-primary text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
          </div>
          <span class="text-xs text-mute">© {year} AstraGem. Vedic gemstone recommendation platform.</span>
        </div>
        <p class="text-xs text-mute">Powered by ancient wisdom, built with modern technology.</p>
      </div>
    </div>
  </footer>

  <!-- Mobile Menu Script -->
  <script>
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    toggle?.addEventListener('click', () => {
      menu?.classList.toggle('hidden');
    });
  </script>
</Layout>

```

---

## 📄 File: frontend\src\middleware.js

```javascript
import jwt from "jsonwebtoken";
import cookie from "cookie";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretgemstonekey123";

// Public pages — accessible without login
const PUBLIC_PATHS = [
  "/",
  "/login",
  "/logout",
  "/catalog",
  "/gemstone",
  "/recommend",
  "/about",
];

function isPublicPath(pathname) {
  // Always allow static assets
  if (
    pathname.startsWith("/_astro") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/audio") ||
    pathname.startsWith("/gemstones") ||
    pathname === "/favicon.ico" ||
    pathname === "/favicon.svg" ||
    pathname === "/favicon.png"
  ) {
    return true;
  }

  // Check against public page list
  return PUBLIC_PATHS.some((pub) => {
    if (pub === "/") return pathname === "/";
    return pathname === pub || pathname.startsWith(pub + "/");
  });
}

export async function onRequest(context, next) {
  const url = new URL(context.request.url);
  const isPublic = isPublicPath(url.pathname);

  // Read cookies from header
  const cookieHeader = context.request.headers.get("cookie") || "";
  const cookies = cookie.parse(cookieHeader);
  const token = cookies.token;

  let user = null;

  if (token) {
    try {
      user = jwt.verify(token, JWT_SECRET);
      context.locals.user = user;
    } catch (err) {
      // Invalid/expired token — clear it
    }
  }

  // Admin route guard: /admin/* requires authentication
  if (!isPublic && !user) {
    return context.redirect("/login");
  }

  // If logged-in user visits /login, redirect to admin dashboard
  if (url.pathname === "/login" && user) {
    return context.redirect("/admin");
  }

  return next();
}

```

---

## 📄 File: frontend\src\pages\about.astro

```html
---
import PublicLayout from '../layouts/PublicLayout.astro';

const steps = [
  { number: '01', title: 'Enter Your Date of Birth', description: 'Provide your name and birthdate. Our system uses traditional Vedic date boundaries to determine your zodiac constellation.' },
  { number: '02', title: 'Zodiac Sign Computation', description: 'The algorithm maps your DOB to one of the 12 zodiac constellations — Aries through Pisces — using precise astronomical boundaries.' },
  { number: '03', title: 'Gemstone Recommendation', description: 'Each zodiac sign is governed by a ruling planet. The gemstone associated with that planet is your recommended stone, selected for its therapeutic and astrological properties.' },
];
---

<PublicLayout title="About — AstraGem" description="Learn how AstraGem uses Vedic astrology to recommend the perfect gemstone based on your zodiac alignment.">

  <!-- Hero -->
  <section class="bg-canvas border-b border-hairline relative overflow-hidden">
    <div class="absolute inset-0 bg-mesh-gradient pointer-events-none"></div>
    <div class="relative page-container py-16 md:py-24 text-center">
      <span class="font-mono text-xs text-mute uppercase tracking-wider">About AstraGem</span>
      <h1 class="mt-3 font-display text-4xl md:text-5xl font-semibold text-primary tracking-[-2.4px] max-w-3xl mx-auto">
        Ancient Vedic wisdom meets modern technology.
      </h1>
      <p class="mt-4 text-lg text-body max-w-xl mx-auto">
        AstraGem is a gemstone recommendation platform powered by traditional Vedic astrology. We compute your zodiac sign and match you with the ideal gemstone.
      </p>
    </div>
  </section>

  <!-- How It Works -->
  <section class="bg-canvas-soft border-b border-hairline">
    <div class="page-container py-20 md:py-24">
      <div class="text-center mb-16">
        <span class="font-mono text-xs text-mute uppercase tracking-wider">The Process</span>
        <h2 class="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary tracking-[-1.28px]">
          How it works.
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {steps.map((step, i) => (
          <div class="relative" style={`animation: slide-up 0.6s ease-out ${0.15 * i}s both`}>
            <div class="font-mono text-5xl font-semibold text-hairline mb-4">{step.number}</div>
            <h3 class="font-display text-lg font-semibold text-primary tracking-[-0.6px] mb-2">{step.title}</h3>
            <p class="text-sm text-body leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  <!-- Astrology Background -->
  <section class="bg-primary text-on-primary">
    <div class="page-container py-20 md:py-24">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span class="font-mono text-xs text-on-primary/50 uppercase tracking-wider">Vedic Tradition</span>
          <h2 class="mt-3 font-display text-3xl font-semibold text-on-primary tracking-[-1.28px]">
            Thousands of years of wisdom.
          </h2>
          <p class="mt-4 text-base text-on-primary/70 leading-relaxed">
            Vedic astrology (Jyotish Shastra) is one of the oldest astrological systems in the world, originating from ancient Indian scriptures. It maps celestial bodies to gemstones, assigning each planet a specific stone that amplifies its positive influence on the wearer.
          </p>
          <p class="mt-4 text-base text-on-primary/70 leading-relaxed">
            Each of the 12 zodiac signs is governed by a ruling planet. The gemstone associated with that planet is believed to enhance the wearer's strengths and mitigate challenges specific to their astrological profile.
          </p>
        </div>
        <div class="bg-white/5 border border-white/10 rounded-xl p-8">
          <h3 class="font-mono text-xs text-on-primary/50 uppercase tracking-wider mb-6">Planetary Rulers</h3>
          <div class="space-y-3">
            {[
              { planet: 'Sun', stone: 'Ruby', benefit: 'Authority & confidence' },
              { planet: 'Moon', stone: 'Pearl', benefit: 'Emotional balance' },
              { planet: 'Mars', stone: 'Red Coral', benefit: 'Courage & energy' },
              { planet: 'Mercury', stone: 'Emerald', benefit: 'Intellect & speech' },
              { planet: 'Jupiter', stone: 'Yellow Sapphire', benefit: 'Wisdom & fortune' },
              { planet: 'Venus', stone: 'Opal', benefit: 'Creativity & harmony' },
              { planet: 'Saturn', stone: 'Blue Sapphire', benefit: 'Discipline & focus' },
            ].map(item => (
              <div class="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
                <div class="flex items-center gap-3">
                  <span class="text-sm font-semibold text-on-primary">{item.planet}</span>
                  <span class="text-xs text-on-primary/40">→</span>
                  <span class="text-sm text-cyan font-medium">{item.stone}</span>
                </div>
                <span class="text-xs text-on-primary/50 font-mono hidden sm:block">{item.benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="bg-canvas-soft">
    <div class="page-container py-20 text-center">
      <h2 class="font-display text-3xl font-semibold text-primary tracking-[-1.28px]">Ready to discover your stone?</h2>
      <p class="mt-3 text-base text-body">It takes less than 30 seconds.</p>
      <div class="mt-6">
        <a href="/recommend" class="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-on-primary text-base font-medium rounded-[100px] hover:bg-body transition-colors">
          Get Recommendation
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  </section>

</PublicLayout>

```

---

## 📄 File: frontend\src\pages\admin\clients\[id].astro

```html
---
import AdminLayout from '../../../layouts/AdminLayout.astro';


import axios from 'axios';
import fallbackData from '../../../config/fallbackData';

const token = Astro.cookies.get('token')?.value;
const { id } = Astro.params;

let client = null;
let consultations = [];
let dbStatus = false;
let errorMessage = '';

// Load data function
const loadData = async () => {
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const response = await axios.get(`http://localhost:5000/api/clients/${id}`, { headers });
    client = response.data.client;
    consultations = response.data.consultations;
    dbStatus = true;
  } catch (err) {
    // Offline mode
    client = fallbackData.getClientById(id);
    if (client) {
      consultations = fallbackData.getAllConsultations()
        .filter(con => con.client && (con.client._id === id || con.client === id))
        .sort((a, b) => b.date - a.date);
    }
    dbStatus = false;
  }
};

await loadData();

// Handle form actions (POST)
if (Astro.request.method === 'POST') {
  try {
    const data = await Astro.request.formData();
    const action = data.get('action')?.toString();

    if (action === 'delete') {
      try {
        await axios.delete(`http://localhost:5000/api/clients/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (e) {
        fallbackData.deleteClient(id);
      }
      return Astro.redirect('/admin/clients');
    }

    if (action === 'update_notes') {
      const notes = data.get('notes')?.toString().trim() || '';
      try {
        await axios.put(`http://localhost:5000/api/clients/${id}`, { notes }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (e) {
        fallbackData.updateClient(id, { notes });
      }
      // Reload page
      return Astro.redirect(`/admin/clients/${id}`);
    }
  } catch (err) {
    errorMessage = err.message || 'Action failed.';
  }
}

if (!client) {
  return Astro.redirect('/admin/clients');
}

const zodiacEmojis = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
};

const formatDuration = (secs) => {
  const mins = Math.floor(secs / 60);
  const remaining = secs % 60;
  return `${mins}:${remaining.toString().padStart(2, '0')}`;
};
---

<AdminLayout title={`${client.name} — Client Profile`}>
  
  
  
    <!-- Breadcrumb Header -->
    <div class="flex flex-col gap-1.5 border-b border-hairline pb-4">
      <a href="/admin/clients" class="text-xs font-semibold text-mute hover:text-primary transition-colors flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
        Back to clients list
      </a>
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
        <div class="flex items-center gap-4">
          <span class="text-5xl">{zodiacEmojis[client.zodiacSign] || '✨'}</span>
          <div class="flex flex-col">
            <h1 class="text-3xl font-bold tracking-tight text-primary font-display">{client.name}</h1>
            <p class="text-sm text-mute font-mono">{client.gender} · Born {new Date(client.dob).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
          </div>
        </div>
        
        <div class="flex items-center gap-2">
          <!-- Start consultation button -->
          <a 
            href={`/admin/consultations/new?client=${client._id}`}
            class="inline-flex items-center justify-center h-10 px-4 bg-primary hover:bg-body text-white font-semibold text-sm rounded transition-colors cursor-pointer shadow-level1 gap-1.5"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
            New Consultation
          </a>

          <!-- Delete form -->
          <form method="POST" onsubmit="return confirm('Are you sure you want to delete this client profile and all associated consultations?');">
            <input type="hidden" name="action" value="delete" />
            <button 
              type="submit"
              class="inline-flex items-center justify-center h-10 px-4 border border-red-200 hover:bg-red-50 text-red-600 font-semibold text-sm rounded transition-all cursor-pointer"
            >
              Delete Profile
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Error banner -->
    {errorMessage && (
      <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-700 text-xs font-medium rounded-md">
        <p>{errorMessage}</p>
      </div>
    )}

    <!-- Two Column Grid Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left Column: Astro Profile & Recommended Gemstone -->
      <div class="flex flex-col gap-6">
        <!-- Astrological specs card -->
        <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 flex flex-col gap-4">
          <h2 class="text-sm font-semibold text-primary uppercase tracking-wider border-b border-hairline pb-2">Astrological Profile</h2>
          <div class="space-y-3">
            <div class="flex justify-between text-sm">
              <span class="text-mute">Vedic Zodiac:</span>
              <span class="text-primary font-bold">{client.zodiacSign} {zodiacEmojis[client.zodiacSign]}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-mute">Ruling Planet:</span>
              <span class="text-primary font-bold">{client.rulingPlanet}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-mute">Time of Birth:</span>
              <span class="text-primary font-mono font-medium">{client.tob}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-mute">Place of Birth:</span>
              <span class="text-primary font-medium text-right">{client.pob}</span>
            </div>
          </div>
        </div>

        <!-- Recommended Gemstone Card -->
        {client.recommendedGemstone && (
          <div class="bg-canvas border border-hairline rounded-lg shadow-level2 overflow-hidden">
            <div class="px-6 py-4 border-b border-hairline bg-canvas-soft">
              <span class="text-[10px] font-bold uppercase tracking-wider text-mute">Ruling Recommendation</span>
              <h2 class="text-base font-bold text-primary">{client.recommendedGemstone.name}</h2>
            </div>
            
            <div class="p-6 flex flex-col gap-4">
              <!-- Planet & Price -->
              <div class="flex justify-between items-center text-xs">
                <span class="px-2 py-0.5 bg-canvas-soft-2 border border-hairline text-primary rounded font-medium">
                  Planet: {client.recommendedGemstone.planet}
                </span>
                <span class="font-bold text-primary font-mono">
                  {client.recommendedGemstone.priceRange}
                </span>
              </div>
              
              <!-- Description -->
              <p class="text-xs text-body leading-relaxed">
                {client.recommendedGemstone.description}
              </p>

              <!-- Benefits -->
              <div class="flex flex-col gap-1.5 border-t border-hairline pt-3">
                <span class="text-[10px] font-bold uppercase tracking-wider text-mute">Core Benefits:</span>
                <div class="space-y-1">
                  {client.recommendedGemstone.benefits.slice(0, 3).map((benefit) => (
                    <div class="flex items-start gap-1.5 text-xs text-body">
                      <span class="text-emerald-500 font-bold">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <!-- Right 2 Columns: Chart Notes & Consultations Timeline -->
      <div class="lg:col-span-2 flex flex-col gap-6">
        <!-- Chart Notes -->
        <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2">
          <h2 class="text-sm font-semibold text-primary uppercase tracking-wider border-b border-hairline pb-2 mb-4">Advisor Chart Notes</h2>
          <form method="POST" class="flex flex-col gap-3">
            <input type="hidden" name="action" value="update_notes" />
            <textarea 
              name="notes" 
              rows="4" 
              placeholder="Record planetary house details, retrograde planets, or long-term advice..."
              class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none"
            >{client.notes}</textarea>
            <button 
              type="submit" 
              class="self-end px-4 h-9 bg-primary hover:bg-body text-white font-semibold text-xs rounded transition-colors cursor-pointer"
            >
              Save Notes
            </button>
          </form>
        </div>

        <!-- Consultations Timeline -->
        <div class="bg-canvas border border-hairline rounded-lg shadow-level2 overflow-hidden">
          <div class="border-b border-hairline px-6 py-4">
            <h2 class="text-sm font-semibold text-primary uppercase tracking-wider">Consultation History</h2>
          </div>
          
          <div class="divide-y divide-hairline">
            {consultations.length === 0 ? (
              <div class="p-8 text-center text-sm text-mute">
                No past consultations recorded for this client. Click "New Consultation" above to record one.
              </div>
            ) : (
              consultations.map((consult) => (
                <div class="p-6 flex flex-col sm:flex-row justify-between gap-4 hover:bg-canvas-soft transition-colors">
                  <div class="flex flex-col gap-1.5 max-w-lg">
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-semibold text-mute font-mono">
                        {new Date(consult.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span class="text-mute/40">•</span>
                      <span class="text-xs font-medium px-2 py-0.5 bg-canvas-soft-2 rounded text-primary border border-hairline">
                        {consult.topic}
                      </span>
                    </div>
                    <a href={`/admin/consultations/${consult._id}`} class="text-base font-bold text-primary hover:text-link transition-colors">
                      {consult.summary}
                    </a>
                    {consult.notes && (
                      <p class="text-xs text-body line-clamp-2 mt-1">
                        <strong class="text-primary">Prescription:</strong> {consult.notes}
                      </p>
                    )}
                  </div>
                  
                  <div class="flex sm:flex-col items-start sm:items-end justify-between sm:justify-start gap-2 shrink-0">
                    <span class="text-xs text-mute font-mono flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      {formatDuration(consult.recordingDuration)}
                    </span>
                    {consult.gemstoneRecommended && (
                      <span class="text-[10px] font-semibold bg-link-bg-soft text-link border border-link/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {consult.gemstoneRecommended.name || consult.gemstoneRecommended}
                      </span>
                    )}
                    <a 
                      href={`/admin/consultations/${consult._id}`}
                      class="inline-flex items-center justify-center h-8 w-8 rounded-full border border-hairline hover:bg-canvas-soft-2 text-primary transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  

  
</AdminLayout>

```

---

## 📄 File: frontend\src\pages\admin\clients\index.astro

```html
---
import AdminLayout from '../../../layouts/AdminLayout.astro';


import axios from 'axios';
import fallbackData from '../../../config/fallbackData';

const token = Astro.cookies.get('token')?.value;

// Read query filters
const url = new URL(Astro.request.url);
const search = url.searchParams.get('search') || '';
const zodiac = url.searchParams.get('zodiac') || '';

let clients = [];
let dbStatus = false;

try {
  const headers = { Authorization: `Bearer ${token}` };
  const params = {};
  if (search) params.search = search;
  if (zodiac) params.zodiac = zodiac;
  
  const response = await axios.get('http://localhost:5000/api/clients', { 
    headers,
    params
  });
  clients = response.data;
  dbStatus = true;
} catch (err) {
  // Offline fallback
  clients = fallbackData.getAllClients();
  if (search) {
    clients = clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  }
  if (zodiac) {
    clients = clients.filter(c => c.zodiacSign === zodiac);
  }
  // Populate gemstones manually in offline mode
  clients = clients.map(c => {
    const gem = fallbackData.getGemstoneById(c.recommendedGemstone);
    return { ...c, recommendedGemstone: gem };
  });
  dbStatus = false;
}

const zodiacEmojis = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
};

const zodiacSigns = Object.keys(zodiacEmojis);
---

<AdminLayout title="Clients Directory — AstraGem CRM">
  
  
  
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex flex-col gap-1">
        <h1 class="text-3xl font-bold tracking-tight text-primary font-display">Clients Database.</h1>
        <p class="text-sm text-mute">Manage client records, birth details, and review calculated horoscope parameters.</p>
      </div>
      <a 
        href="/admin/clients/new" 
        class="inline-flex items-center justify-center h-10 px-4 bg-primary hover:bg-body text-white font-semibold text-sm rounded transition-colors cursor-pointer shrink-0 shadow-level1 gap-1.5"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        Register Client
      </a>
    </div>

    <!-- Search / Filter panel -->
    <div class="bg-canvas border border-hairline rounded-lg p-4 shadow-level2">
      <form method="GET" class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <!-- Search Name Input -->
        <div class="relative sm:col-span-2">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-mute">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </span>
          <input 
            type="text" 
            name="search" 
            value={search} 
            placeholder="Search client by name..."
            class="w-full pl-9 pr-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary placeholder-mute"
          />
        </div>

        <!-- Zodiac Dropdown Filter -->
        <div class="flex gap-2">
          <select 
            name="zodiac" 
            class="flex-1 px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
          >
            <option value="">All Zodiac Signs</option>
            {zodiacSigns.map(sign => (
              <option value={sign} selected={zodiac === sign}>{zodiacEmojis[sign]} {sign}</option>
            ))}
          </select>
          <button 
            type="submit" 
            class="px-4 h-10 bg-canvas border border-hairline hover:border-hairline-strong text-primary hover:bg-canvas-soft font-semibold text-sm rounded transition-all cursor-pointer"
          >
            Filter
          </button>
        </div>
      </form>
    </div>

    <!-- Client Directory List -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {clients.length === 0 ? (
        <div class="col-span-full bg-canvas border border-hairline rounded-lg p-12 text-center text-sm text-mute">
          No clients found matching the filter criteria. Register a new seeker profile above!
        </div>
      ) : (
        clients.map(client => (
          <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 hover:shadow-level3 transition-all duration-300 flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-3">
              <!-- Top Row: Zodiac Badge & ruling element -->
              <div class="flex items-center justify-between">
                <span class="text-3xl" title={`Zodiac Sign: ${client.zodiacSign}`}>{zodiacEmojis[client.zodiacSign] || '✨'}</span>
                <div class="flex flex-col items-end">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-mute">Ruling Planet</span>
                  <span class="text-xs font-semibold text-primary">{client.rulingPlanet}</span>
                </div>
              </div>

              <!-- Name & Contact -->
              <div class="flex flex-col">
                <h3 class="text-base font-bold text-primary">{client.name}</h3>
                <span class="text-xs text-mute font-mono">{client.gender}</span>
              </div>

              <!-- Birth Details -->
              <div class="p-3 bg-canvas-soft-2 border border-hairline rounded flex flex-col gap-1">
                <div class="flex justify-between text-xs">
                  <span class="text-mute">Date:</span>
                  <span class="text-primary font-semibold font-mono">
                    {new Date(client.dob).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <div class="flex justify-between text-xs">
                  <span class="text-mute">Time / Place:</span>
                  <span class="text-primary font-medium text-right line-clamp-1">
                    {client.tob} · {client.pob}
                  </span>
                </div>
              </div>
            </div>

            <!-- Footer Card Row -->
            <div class="border-t border-hairline pt-4 flex items-center justify-between gap-2">
              <div class="flex flex-col">
                <span class="text-[9px] font-bold uppercase tracking-wider text-mute">Default Gem</span>
                <span class="text-xs font-semibold text-link">
                  {client.recommendedGemstone?.name || 'None'}
                </span>
              </div>
              <a 
                href={`/admin/clients/${client._id}`}
                class="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-link transition-colors"
              >
                View Profile
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        ))
      )}
    </div>
  

  
</AdminLayout>

```

---

## 📄 File: frontend\src\pages\admin\clients\new.astro

```html
---
import AdminLayout from '../../../layouts/AdminLayout.astro';


import axios from 'axios';
import fallbackData from '../../../config/fallbackData';
import { getZodiacSign } from '../../../utils/zodiac';

const token = Astro.cookies.get('token')?.value;

let errorMessage = '';

// Zodiac to Ruling Planet mapping for fallback mode
const ZODIAC_PLANETS = {
  Aries: 'Mars',
  Taurus: 'Venus',
  Gemini: 'Mercury',
  Cancer: 'Moon',
  Leo: 'Sun',
  Virgo: 'Mercury',
  Libra: 'Venus',
  Scorpio: 'Mars',
  Sagittarius: 'Jupiter',
  Capricorn: 'Saturn',
  Aquarius: 'Saturn',
  Pisces: 'Jupiter'
};

if (Astro.request.method === 'POST') {
  try {
    const data = await Astro.request.formData();
    const name = data.get('name')?.toString().trim();
    const dob = data.get('dob')?.toString();
    const tob = data.get('tob')?.toString().trim();
    const pob = data.get('pob')?.toString().trim();
    const gender = data.get('gender')?.toString();
    const email = data.get('email')?.toString().trim() || '';
    const phone = data.get('phone')?.toString().trim() || '';
    const notes = data.get('notes')?.toString().trim() || '';

    if (!name || !dob || !tob || !pob || !gender) {
      errorMessage = 'Please fill out all required fields (Name, Date of Birth, Time, Place of Birth, and Gender).';
    } else {
      try {
        // Try posting to Express API
        const response = await axios.post('http://localhost:5000/api/clients', {
          name, dob, tob, pob, gender, email, phone, notes
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        return Astro.redirect(`/admin/clients`);
      } catch (apiErr) {
        // Fall back to direct in-memory creation on server side if offline
        const zodiacSign = getZodiacSign(dob);
        const rulingPlanet = ZODIAC_PLANETS[zodiacSign] || 'Unknown';
        const fallbackRule = fallbackData.rules.find(r => r.zodiacSign === zodiacSign);
        const recommendedGemstone = fallbackRule ? fallbackRule.gemstoneId : null;

        fallbackData.createClient({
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
          recommendedGemstone
        });
        
        return Astro.redirect('/admin/clients');
      }
    }
  } catch (err) {
    errorMessage = err.message || 'Something went wrong. Please check your inputs.';
  }
}
---

<AdminLayout title="Register Client — AstraGem CRM">
  
  
  <main class="flex-1 w-full max-w-2xl mx-auto px-6 py-8 flex flex-col gap-6">
    <!-- Header -->
    <div class="flex flex-col gap-1.5 border-b border-hairline pb-4">
      <a href="/admin/clients" class="text-xs font-semibold text-mute hover:text-primary transition-colors flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
        Back to directory
      </a>
      <h1 class="text-3xl font-bold tracking-tight text-primary font-display mt-2">Register Seeker.</h1>
      <p class="text-sm text-mute">Create a new client profile. The system will automatically compute their Vedic zodiac alignment.</p>
    </div>

    <!-- Error Banner -->
    {errorMessage && (
      <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-700 text-xs font-medium rounded-md flex items-start gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12.01" y1="16" y2="16"/><line x1="12" x2="12" y1="8" y2="12"/></svg>
        <p>{errorMessage}</p>
      </div>
    )}

    <!-- Form Panel -->
    <div class="bg-canvas border border-hairline rounded-lg shadow-level4 p-8">
      <form method="POST" class="space-y-6">
        <!-- Personal Information Section -->
        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-mute border-b border-hairline pb-2 mb-4">Personal Details</h3>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="name" class="block text-xs font-semibold text-primary mb-2">Full Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                placeholder="e.g. John Doe"
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
              />
            </div>
            
            <div>
              <label for="gender" class="block text-xs font-semibold text-primary mb-2">Gender *</label>
              <select 
                id="gender" 
                name="gender" 
                required
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Astrological Coordinates Section -->
        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-mute border-b border-hairline pb-2 mb-4">Astrological Birth Coordinates</h3>
          
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label for="dob" class="block text-xs font-semibold text-primary mb-2">Date of Birth *</label>
              <input 
                type="date" 
                id="dob" 
                name="dob" 
                required
                max={new Date().toISOString().split('T')[0]}
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary font-mono"
              />
            </div>
            
            <div>
              <label for="tob" class="block text-xs font-semibold text-primary mb-2">Time of Birth *</label>
              <input 
                type="text" 
                id="tob" 
                name="tob" 
                required
                placeholder="e.g. 14:30 or 02:45 PM"
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary font-mono"
              />
            </div>

            <div>
              <label for="pob" class="block text-xs font-semibold text-primary mb-2">Place of Birth *</label>
              <input 
                type="text" 
                id="pob" 
                name="pob" 
                required
                placeholder="e.g. New Delhi, India"
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
              />
            </div>
          </div>
        </div>

        <!-- Contact details -->
        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-mute border-b border-hairline pb-2 mb-4">Contact Information</h3>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="email" class="block text-xs font-semibold text-primary mb-2">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="john@example.com"
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
              />
            </div>
            
            <div>
              <label for="phone" class="block text-xs font-semibold text-primary mb-2">Phone Number</label>
              <input 
                type="text" 
                id="phone" 
                name="phone" 
                placeholder="+91 98765 43210"
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
              />
            </div>
          </div>
        </div>

        <!-- Notes -->
        <div>
          <label for="notes" class="block text-xs font-semibold text-primary mb-2">Consultant Chart Overview Notes</label>
          <textarea 
            id="notes" 
            name="notes" 
            rows="3"
            placeholder="Capture notes regarding house placements, transits, or general observations..."
            class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none"
          ></textarea>
        </div>

        <!-- Submit -->
        <div class="border-t border-hairline pt-6 flex items-center justify-end gap-3">
          <a 
            href="/admin/clients" 
            class="px-4 h-10 bg-canvas border border-hairline hover:border-hairline-strong hover:bg-canvas-soft text-primary font-semibold text-sm rounded transition-all cursor-pointer flex items-center justify-center"
          >
            Cancel
          </a>
          <button 
            type="submit" 
            class="px-4 h-10 bg-primary hover:bg-body text-white font-semibold text-sm rounded transition-all cursor-pointer flex items-center justify-center"
          >
            Create Profile
          </button>
        </div>
      </form>
    </div>
  

  
</AdminLayout>

```

---

## 📄 File: frontend\src\pages\admin\consultations\[id].astro

```html
---
import AdminLayout from '../../../layouts/AdminLayout.astro';


import AudioPlayer from '../../../components/AudioPlayer.astro';
import axios from 'axios';
import fallbackData from '../../../config/fallbackData';

const token = Astro.cookies.get('token')?.value;
const { id } = Astro.params;

let session = null;
let dbStatus = false;
let errorMessage = '';

// Load data function
const loadData = async () => {
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const response = await axios.get(`http://localhost:5000/api/consultations/${id}`, { headers });
    session = response.data;
    dbStatus = true;
  } catch (err) {
    // Offline mode
    session = fallbackData.getConsultationById(id);
    dbStatus = false;
  }
};

await loadData();

// Handle form actions (POST) for updating notes
if (Astro.request.method === 'POST') {
  try {
    const data = await Astro.request.formData();
    const notes = data.get('notes')?.toString().trim() || '';
    
    try {
      // Direct REST API put or update
      await axios.put(`http://localhost:5000/api/consultations/${id}`, { notes }, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (e) {
      // Offline fallback note update
      const index = fallbackData.consultations.findIndex(c => c._id === id);
      if (index !== -1) {
        fallbackData.consultations[index].notes = notes;
      }
    }
    // Reload page
    return Astro.redirect(`/admin/consultations/${id}`);
  } catch (err) {
    errorMessage = err.message || 'Action failed.';
  }
}

if (!session) {
  return Astro.redirect('/admin/consultations');
}

// Split dialogue lines
const dialogueLines = session.transcript 
  ? session.transcript.split('\n\n').filter(Boolean) 
  : [];

// Generate dummy timestamps based on block index
const getSimulatedTimestamp = (index) => {
  const times = ['00:00', '00:15', '00:48', '01:30', '02:05', '02:40', '03:15', '03:50', '04:10'];
  return times[index % times.length];
};
---

<AdminLayout title={`Consultation Record — ${session.client?.name || 'Session Detail'}`}>
  
  
  
    <!-- Breadcrumbs -->
    <div class="flex flex-col gap-1.5 border-b border-hairline pb-4">
      <div class="flex items-center justify-between text-xs font-semibold text-mute">
        <a href="/admin/consultations" class="hover:text-primary transition-colors flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
          Back to recordings
        </a>
        {session.client && (
          <a href={`/admin/clients/${session.client._id}`} class="hover:text-primary transition-colors flex items-center gap-1">
            View Seeker Profile
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        )}
      </div>
      
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
        <div class="flex flex-col">
          <span class="text-xs font-semibold text-mute font-mono uppercase tracking-wider">
            {new Date(session.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          <h1 class="text-3xl font-bold tracking-tight text-primary font-display mt-1">
            Consultation with {session.client?.name || 'Unknown Client'}
          </h1>
        </div>
        <span class="text-xs font-semibold px-3 py-1 bg-canvas-soft-2 border border-hairline text-primary rounded-full uppercase tracking-wider self-start sm:self-center">
          {session.topic}
        </span>
      </div>
    </div>

    <!-- Error message -->
    {errorMessage && (
      <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-700 text-xs font-medium rounded-md">
        <p>{errorMessage}</p>
      </div>
    )}

    <!-- Main Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left 2 Columns: Player and Dialogue Transcript -->
      <div class="lg:col-span-2 flex flex-col gap-6">
        <!-- Interactive Audio Player -->
        <AudioPlayer duration={session.recordingDuration} recordingUrl={session.recordingUrl} />

        <!-- Dialogue Transcript bubble view -->
        <div class="bg-canvas border border-hairline rounded-lg shadow-level2 p-6 flex flex-col gap-6">
          <h2 class="text-sm font-semibold text-primary uppercase tracking-wider border-b border-hairline pb-2">Dialogue Transcription Logs</h2>
          
          <div class="space-y-6">
            {dialogueLines.length === 0 ? (
              <p class="text-sm text-mute text-center py-4">No dialogue notes captured for this session.</p>
            ) : (
              dialogueLines.map((line, idx) => {
                const match = line.match(/^([^:]+):\s*(.*)/);
                if (!match) {
                  return (
                    <div class="dialog-bubble p-4 bg-canvas-soft-2 border border-hairline rounded text-sm text-primary">
                      {line}
                    </div>
                  );
                }
                const speaker = match[1].trim();
                const text = match[2].trim();
                const isAstrologer = speaker.toLowerCase() === 'astrologer';
                const stamp = getSimulatedTimestamp(idx);

                return (
                  <div class={`flex flex-col ${isAstrologer ? 'items-start' : 'items-end'} gap-1.5`}>
                    <!-- Speaker info -->
                    <div class="flex items-center gap-2 text-[10px] text-mute font-bold uppercase tracking-wider px-1">
                      <span>{speaker}</span>
                      <button 
                        class="timestamp-btn font-mono text-[9px] text-link hover:text-link-deep cursor-pointer focus:outline-none"
                        data-time={stamp}
                        title="Jump player timeline"
                      >
                        [{stamp}]
                      </button>
                    </div>
                    
                    <!-- Message Bubble -->
                    <div 
                      class={`dialog-bubble max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed border transition-all duration-300 ${
                        isAstrologer 
                          ? 'bg-canvas border-hairline text-primary shadow-level1' 
                          : 'bg-primary border-primary text-white'
                      }`}
                    >
                      {text}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <!-- Right Column: Summaries and prescriptions -->
      <div class="flex flex-col gap-6">
        <!-- Summary Notes -->
        <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 flex flex-col gap-3">
          <h2 class="text-sm font-semibold text-primary uppercase tracking-wider border-b border-hairline pb-2">Astrological Summary</h2>
          <p class="text-sm text-body leading-relaxed">
            {session.summary}
          </p>
        </div>

        <!-- Prescribed Gemstone recommendation card -->
        {session.gemstoneRecommended && (
          <div class="bg-canvas border border-hairline rounded-lg shadow-level2 overflow-hidden">
            <div class="px-6 py-4 border-b border-hairline bg-canvas-soft flex items-center justify-between">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-mute font-mono">Prescribed Gemstone</span>
                <h2 class="text-base font-bold text-primary">{session.gemstoneRecommended.name}</h2>
              </div>
              <span class="text-2xl" title={`Planet: ${session.gemstoneRecommended.planet}`}>
                {zodiacEmojis[session.client?.zodiacSign] || '✨'}
              </span>
            </div>
            
            <div class="p-6 flex flex-col gap-3">
              <div class="flex justify-between text-xs">
                <span class="text-mute font-medium">Ruling Planet:</span>
                <span class="text-primary font-bold">{session.gemstoneRecommended.planet}</span>
              </div>
              <div class="flex justify-between text-xs">
                <span class="text-mute font-medium">Price Range:</span>
                <span class="text-primary font-bold font-mono">{session.gemstoneRecommended.priceRange}</span>
              </div>
              <p class="text-xs text-body leading-relaxed border-t border-hairline pt-3 mt-1">
                {session.gemstoneRecommended.description}
              </p>
            </div>
          </div>
        )}

        <!-- Edit Notes -->
        <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2">
          <h2 class="text-sm font-semibold text-primary uppercase tracking-wider border-b border-hairline pb-2 mb-4">Prescription & Wearing Instructions</h2>
          <form method="POST" class="flex flex-col gap-3">
            <textarea 
              name="notes" 
              rows="4" 
              placeholder="Record specific wearing rules (finger placement, mantras, timing)..."
              class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none"
            >{session.notes}</textarea>
            <button 
              type="submit" 
              class="self-end px-4 h-9 bg-primary hover:bg-body text-white font-semibold text-xs rounded transition-colors cursor-pointer"
            >
              Update Instructions
            </button>
          </form>
        </div>
      </div>
    </div>
  

  
</AdminLayout>

<script>
  // Dynamic audio timeline navigation script
  function initTimeline() {
    document.querySelectorAll('.timestamp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const timeStr = btn.getAttribute('data-time');
        const bubble = btn.closest('.flex.flex-col')?.querySelector('.dialog-bubble');
        
        // Highlight active dialogue bubble
        document.querySelectorAll('.dialog-bubble').forEach(el => {
          el.classList.remove('border-link', 'ring-2', 'ring-link/25');
        });
        
        if (bubble) {
          bubble.classList.add('border-link', 'ring-2', 'ring-link/25');
          bubble.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        
        // Seek play progress in AudioPlayer timer text
        const player = document.querySelector('.audio-player');
        if (player) {
          const currentTimeEl = player.querySelector('.current-time');
          const playerStatus = player.querySelector('.player-status');
          if (currentTimeEl) {
            currentTimeEl.textContent = timeStr;
          }
          if (playerStatus) {
            playerStatus.textContent = `Jumped to transcript timestamp [${timeStr}]`;
          }
        }
      });
    });
  }

  // Bind interactions
  initTimeline();
  document.addEventListener('astro:page-load', initTimeline);
</script>

```

---

## 📄 File: frontend\src\pages\admin\consultations\index.astro

```html
---
import AdminLayout from '../../../layouts/AdminLayout.astro';


import axios from 'axios';
import fallbackData from '../../../config/fallbackData';

const token = Astro.cookies.get('token')?.value;

const url = new URL(Astro.request.url);
const search = url.searchParams.get('search') || '';

let consultations = [];
let dbStatus = false;

try {
  const headers = { Authorization: `Bearer ${token}` };
  const params = {};
  if (search) params.search = search;
  
  const response = await axios.get('http://localhost:5000/api/consultations', { 
    headers,
    params
  });
  consultations = response.data;
  dbStatus = true;
} catch (err) {
  // Offline fallback
  consultations = fallbackData.getAllConsultations();
  if (search) {
    const keyword = search.toLowerCase();
    consultations = consultations.filter(c => 
      c.topic.toLowerCase().includes(keyword) ||
      c.summary.toLowerCase().includes(keyword) ||
      c.notes.toLowerCase().includes(keyword) ||
      c.transcript.toLowerCase().includes(keyword) ||
      (c.client && c.client.name && c.client.name.toLowerCase().includes(keyword))
    );
  }
  dbStatus = false;
}

const formatDuration = (secs) => {
  const mins = Math.floor(secs / 60);
  const remaining = secs % 60;
  return `${mins}:${remaining.toString().padStart(2, '0')}`;
};

const formatSize = (bytes) => {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(2)} MB`;
};
---

<AdminLayout title="Consultation Recordings — AstraGem CRM">
  
  
  <main class="flex-1 w-full max-w-5xl mx-auto px-6 py-8 flex flex-col gap-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex flex-col gap-1">
        <h1 class="text-3xl font-bold tracking-tight text-primary font-display">Recording Manager.</h1>
        <p class="text-sm text-mute">Search recorded consults, play audio files, and query voice transcripts for keywords.</p>
      </div>
      <a 
        href="/admin/consultations/new" 
        class="inline-flex items-center justify-center h-10 px-4 bg-primary hover:bg-body text-white font-semibold text-sm rounded transition-colors cursor-pointer shrink-0 shadow-level1 gap-1.5"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
        Record Session
      </a>
    </div>

    <!-- Central Search Box -->
    <div class="bg-canvas border border-hairline rounded-lg p-5 shadow-level2 flex flex-col gap-3">
      <form method="GET" class="relative">
        <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-mute">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </span>
        <input 
          type="text" 
          name="search" 
          value={search} 
          placeholder="Search keywords in transcripts, notes, summaries (e.g. 'Ruby', 'Saturn', 'vitality')..."
          class="w-full pl-10 pr-24 h-12 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary placeholder-mute shadow-inner"
        />
        <button 
          type="submit"
          class="absolute right-1.5 top-1.5 h-9 px-4 bg-primary hover:bg-body text-white font-semibold text-xs rounded transition-colors cursor-pointer flex items-center justify-center"
        >
          Search
        </button>
      </form>
      {search && (
        <p class="text-xs text-mute font-medium">
          Showing results containing <strong class="text-primary">"{search}"</strong>. <a href="/admin/consultations" class="text-link hover:underline ml-1">Clear filters</a>
        </p>
      )}
    </div>

    <!-- Recordings List -->
    <div class="flex flex-col gap-4">
      {consultations.length === 0 ? (
        <div class="bg-canvas border border-hairline rounded-lg p-12 text-center text-sm text-mute">
          No recording sessions found. Try searching another keyword or record a new session!
        </div>
      ) : (
        consultations.map(session => (
          <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 hover:shadow-level3 transition-all duration-300 flex flex-col md:flex-row justify-between gap-6">
            <div class="flex flex-col gap-2.5 max-w-2xl">
              <!-- Meta parameters -->
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs text-mute font-mono">
                  {new Date(session.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span class="text-mute/40">•</span>
                <span class="text-xs font-semibold text-primary">
                  {session.topic}
                </span>
                {session.gemstoneRecommended && (
                  <>
                    <span class="text-mute/40">•</span>
                    <span class="text-[10px] font-bold uppercase tracking-wider bg-link-bg-soft text-link px-2 py-0.5 rounded border border-link/10">
                      {session.gemstoneRecommended.name || session.gemstoneRecommended}
                    </span>
                  </>
                )}
              </div>

              <!-- Client name and description -->
              <div>
                <a href={`/admin/consultations/${session._id}`} class="text-base font-bold text-primary hover:text-link transition-colors">
                  {session.client?.name || 'Unknown Client'}
                </a>
                <p class="text-sm text-body leading-relaxed mt-1">
                  {session.summary}
                </p>
              </div>

              <!-- Transcript Preview snippet -->
              {session.transcript && (
                <div class="p-3 bg-canvas-soft border border-hairline rounded text-xs text-body italic relative">
                  <span class="absolute top-1.5 right-2 font-mono text-[9px] font-bold uppercase tracking-wider text-mute">Transcript Match</span>
                  <p class="line-clamp-2 pr-16">
                    "{session.transcript}"
                  </p>
                </div>
              )}
            </div>

            <!-- Side player details -->
            <div class="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 md:border-l border-hairline pt-4 md:pt-0 md:pl-6 shrink-0 min-w-[150px]">
              <div class="flex flex-col md:items-end gap-0.5">
                <span class="text-xs text-primary font-bold font-mono flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  {formatDuration(session.recordingDuration)}
                </span>
                <span class="text-[10px] text-mute font-mono">{formatSize(session.recordingSize)}</span>
              </div>

              <a 
                href={`/admin/consultations/${session._id}`}
                class="inline-flex items-center gap-1.5 px-4 h-9 bg-canvas border border-hairline hover:border-hairline-strong hover:bg-canvas-soft text-xs font-semibold rounded text-primary transition-all cursor-pointer shadow-level1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
                Listen & Read
              </a>
            </div>
          </div>
        ))
      )}
    </div>
  

  
</AdminLayout>

```

---

## 📄 File: frontend\src\pages\admin\consultations\new.astro

```html
---
import AdminLayout from '../../../layouts/AdminLayout.astro';


import axios from 'axios';
import fallbackData from '../../../config/fallbackData';

const token = Astro.cookies.get('token')?.value;

// Read query params
const url = new URL(Astro.request.url);
const autoClientId = url.searchParams.get('client') || '';

let clients = [];
let gemstones = [];
let dbStatus = false;
let errorMessage = '';

// Fetch lists for select dropdowns
try {
  const headers = { Authorization: `Bearer ${token}` };
  const clientsRes = await axios.get('http://localhost:5000/api/clients', { headers });
  const gemsRes = await axios.get('http://localhost:5000/api/gemstones');
  
  clients = clientsRes.data;
  gemstones = gemsRes.data;
  dbStatus = true;
} catch (err) {
  // Offline fallback list loading
  clients = fallbackData.getAllClients();
  gemstones = fallbackData.getAllGemstones();
  dbStatus = false;
}

if (Astro.request.method === 'POST') {
  try {
    const data = await Astro.request.formData();
    const client = data.get('client')?.toString();
    const topic = data.get('topic')?.toString().trim();
    const summary = data.get('summary')?.toString().trim();
    const notes = data.get('notes')?.toString().trim() || '';
    const gemstoneRecommended = data.get('gemstoneRecommended')?.toString() || null;

    if (!client || !topic || !summary) {
      errorMessage = 'Please provide client reference, topic, and summary notes.';
    } else {
      let session = null;
      try {
        const response = await axios.post('http://localhost:5000/api/consultations', {
          client, topic, summary, notes, gemstoneRecommended
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        session = response.data;
      } catch (e) {
        // Direct local in-memory fallback
        // Fetch client details for transcript builder
        const clientObj = fallbackData.clients.find(c => c._id === client);
        const name = clientObj ? clientObj.name : 'Seeker';
        const zodiac = clientObj ? clientObj.zodiacSign : 'your sign';
        
        // Sim transcript builder
        const transcript = [
          `Astrologer: Namaste ${name}. Let us analyze your alignment. Being a ${zodiac}, you have strong potentials, but we need to check your ${topic}.`,
          `Client: Yes, I wanted to explore gemstone configurations.`,
          `Astrologer: Looking at your charts: ${summary}. I recommend ${notes || 'standard transit mantras.'}`,
          `Client: I will follow this advice. Thank you.`
        ].join('\n\n');

        session = fallbackData.createConsultation({
          client,
          topic,
          summary,
          notes,
          gemstoneRecommended,
          transcript
        });
      }

      if (session) {
        return Astro.redirect(`/admin/consultations/${session._id}`);
      }
    }
  } catch (err) {
    errorMessage = err.message || 'Failed to record consultation.';
  }
}
---

<AdminLayout title="Record Consultation — AstraGem CRM">
  
  
  <main class="flex-1 w-full max-w-2xl mx-auto px-6 py-8 flex flex-col gap-6">
    <!-- Header -->
    <div class="flex flex-col gap-1.5 border-b border-hairline pb-4">
      <a href="/admin/consultations" class="text-xs font-semibold text-mute hover:text-primary transition-colors flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
        Back to recordings
      </a>
      <h1 class="text-3xl font-bold tracking-tight text-primary font-display mt-2">Log Session.</h1>
      <p class="text-sm text-mute">Create a new consultation log. The system will automatically compile a simulated dialogue transcript.</p>
    </div>

    <!-- Error Banner -->
    {errorMessage && (
      <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-700 text-xs font-medium rounded-md">
        <p>{errorMessage}</p>
      </div>
    )}

    <!-- Form Panel -->
    <div class="bg-canvas border border-hairline rounded-lg shadow-level4 p-8">
      <form method="POST" class="space-y-6">
        <!-- Client Selector -->
        <div>
          <label for="client" class="block text-xs font-semibold text-primary mb-2">Select Seeker Client *</label>
          <select 
            id="client" 
            name="client" 
            required
            class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
          >
            <option value="">-- Choose Client Profile --</option>
            {clients.map(c => (
              <option value={c._id} selected={autoClientId === c._id}>{c.name} ({c.zodiacSign})</option>
            ))}
          </select>
        </div>

        <!-- Topic -->
        <div>
          <label for="topic" class="block text-xs font-semibold text-primary mb-2">Consultation Topic / Focus *</label>
          <input 
            type="text" 
            id="topic" 
            name="topic" 
            required 
            placeholder="e.g. Career Growth Reading, Marriage Compatibility, Gemstone Analysis"
            class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
          />
        </div>

        <!-- Summary -->
        <div>
          <label for="summary" class="block text-xs font-semibold text-primary mb-2">Session Summary Notes *</label>
          <textarea 
            id="summary" 
            name="summary" 
            required
            rows="3"
            placeholder="Summarize the core findings and planetary placements discussed in this session..."
            class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none"
          ></textarea>
        </div>

        <!-- Notes / Prescription -->
        <div>
          <label for="notes" class="block text-xs font-semibold text-primary mb-2">Recommended Gemstone Wearing Rules & Prescriptions</label>
          <textarea 
            id="notes" 
            name="notes" 
            rows="3"
            placeholder="Provide wearing directions (e.g. 'Wear 5-carat Ruby set in a gold ring on right ring finger on Sunday morning')..."
            class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none"
          ></textarea>
        </div>

        <!-- Recommended Gemstone Selector -->
        <div>
          <label for="gemstoneRecommended" class="block text-xs font-semibold text-primary mb-2">Prescribed Gemstone Override (Optional)</label>
          <select 
            id="gemstoneRecommended" 
            name="gemstoneRecommended" 
            class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
          >
            <option value="">-- No Gemstone Prescribed --</option>
            {gemstones.map(gem => (
              <option value={gem._id}>{gem.name} (Planet: {gem.planet})</option>
            ))}
          </select>
          <p class="text-[10px] text-mute mt-1.5">
            Leave blank to maintain the client's default birth zodiac gemstone recommendation.
          </p>
        </div>

        <!-- Submit Buttons -->
        <div class="border-t border-hairline pt-6 flex items-center justify-end gap-3">
          <a 
            href="/admin/consultations" 
            class="px-4 h-10 bg-canvas border border-hairline hover:border-hairline-strong hover:bg-canvas-soft text-primary font-semibold text-sm rounded transition-all cursor-pointer flex items-center justify-center"
          >
            Cancel
          </a>
          <button 
            type="submit" 
            class="px-4 h-10 bg-primary hover:bg-body text-white font-semibold text-sm rounded transition-all cursor-pointer flex items-center justify-center"
          >
            Save Session
          </button>
        </div>
      </form>
    </div>
  

  
</AdminLayout>

```

---

## 📄 File: frontend\src\pages\admin\gemstones\index.astro

```html
---
import AdminLayout from '../../../layouts/AdminLayout.astro';
import axios from 'axios';
import fallbackData from '../../../config/fallbackData';

const token = Astro.cookies.get('token')?.value;

let gemstones = [];
let dbStatus = false;
let errorMessage = '';
let successMessage = '';

// Load gemstones
const loadGemstones = async () => {
  try {
    const response = await axios.get('http://localhost:5000/api/gemstones');
    gemstones = response.data;
    dbStatus = true;
  } catch (err) {
    gemstones = fallbackData.getAllGemstones();
    dbStatus = false;
  }
};

await loadGemstones();

// Handle form actions
if (Astro.request.method === 'POST') {
  try {
    const data = await Astro.request.formData();
    const action = data.get('action')?.toString();

    if (action === 'create') {
      const name = data.get('name')?.toString().trim();
      const planet = data.get('planet')?.toString().trim();
      const priceRange = data.get('priceRange')?.toString().trim();
      const description = data.get('description')?.toString().trim();
      const benefitsRaw = data.get('benefits')?.toString() || '';
      
      const benefits = benefitsRaw
        .split('\n')
        .map(b => b.trim())
        .filter(Boolean);

      if (!name || !planet || !priceRange || !description) {
        errorMessage = 'Please fill out all required fields.';
      } else {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const newGem = {
          name,
          planet,
          priceRange,
          description,
          benefits,
          imageUrl: `/gemstones/${slug}.svg`, // Autolink to SVG path
        };

        try {
          const headers = { Authorization: `Bearer ${token}` };
          await axios.post('http://localhost:5000/api/gemstones', newGem, { headers });
        } catch (e) {
          // Offline fallback creation
          const inMemoryGem = {
            _id: `gem-${Date.now()}`,
            ...newGem
          };
          fallbackData.gemstones.push(inMemoryGem);
        }
        successMessage = `Gemstone "${name}" added successfully.`;
        await loadGemstones();
      }
    } else if (action === 'delete') {
      const gemId = data.get('gemId')?.toString();
      try {
        const headers = { Authorization: `Bearer ${token}` };
        await axios.delete(`http://localhost:5000/api/gemstones/${gemId}`, { headers });
      } catch (e) {
        const index = fallbackData.gemstones.findIndex(g => g._id === gemId);
        if (index !== -1) fallbackData.gemstones.splice(index, 1);
      }
      successMessage = 'Gemstone deleted successfully.';
      await loadGemstones();
    }
  } catch (err) {
    errorMessage = err.message || 'Action failed.';
  }
}
---

<AdminLayout title="Gemstone Inventory — AstraGem CRM">
  
  <!-- Header -->
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
    <div class="flex flex-col gap-1">
      <h1 class="text-3xl font-bold tracking-tight text-primary font-display">Gemstone Inventory.</h1>
      <p class="text-sm text-mute">Manage the gemstone catalog, edit cosmic parameters, pricing, and astrological properties.</p>
    </div>
  </div>

  <!-- Messages -->
  {errorMessage && (
    <div class="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-700 text-xs font-medium rounded-md">
      <p>{errorMessage}</p>
    </div>
  )}
  {successMessage && (
    <div class="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-medium rounded-md">
      <p>{successMessage}</p>
    </div>
  )}

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
    <!-- List Table (2 cols) -->
    <div class="lg:col-span-2">
      <div class="bg-canvas border border-hairline rounded-lg shadow-level2 overflow-hidden">
        <div class="px-6 py-4 border-b border-hairline bg-canvas-soft">
          <h2 class="text-xs font-semibold text-primary uppercase tracking-wider font-mono">Catalog items ({gemstones.length})</h2>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-canvas-soft border-b border-hairline">
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-mute font-mono">Stone</th>
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-mute font-mono">Planet</th>
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-mute font-mono">Price Range</th>
                <th class="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-mute font-mono text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-hairline">
              {gemstones.map((gem) => (
                <tr class="hover:bg-canvas-soft transition-colors">
                  <!-- Thumbnail + Name -->
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center gap-3">
                      <div class="h-10 w-10 rounded border border-hairline bg-canvas-soft-2 overflow-hidden flex items-center justify-center shrink-0">
                        {gem.imageUrl ? (
                          <img src={gem.imageUrl} alt={gem.name} class="h-full w-full object-contain p-1.5" />
                        ) : (
                          <span class="text-xs text-mute font-mono">No Image</span>
                        )}
                      </div>
                      <div class="flex flex-col">
                        <span class="text-sm font-bold text-primary">{gem.name}</span>
                        <span class="text-[10px] text-mute line-clamp-1 max-w-[200px]" title={gem.description}>{gem.description}</span>
                      </div>
                    </div>
                  </td>
                  
                  <!-- Planet -->
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-body">
                    {gem.planet}
                  </td>
                  
                  <!-- Price Range -->
                  <td class="px-6 py-4 whitespace-nowrap text-xs text-mute font-mono">
                    {gem.priceRange}
                  </td>
                  
                  <!-- Action buttons -->
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-right">
                    <form method="POST" onsubmit="return confirm('Are you sure you want to delete this gemstone from inventory?');">
                      <input type="hidden" name="action" value="delete" />
                      <input type="hidden" name="gemId" value={gem._id} />
                      <button type="submit" class="text-xs font-semibold text-red-600 hover:text-red-800 cursor-pointer">
                        Delete
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Create Gemstone Form (1 col) -->
    <div>
      <div class="bg-canvas border border-hairline rounded-lg shadow-level4 p-6 flex flex-col gap-5">
        <h2 class="text-xs font-semibold text-primary uppercase tracking-wider font-mono border-b border-hairline pb-2">Add Gemstone</h2>
        
        <form method="POST" class="space-y-4">
          <input type="hidden" name="action" value="create" />
          
          <div>
            <label for="name" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-1.5 font-mono">Gemstone Name *</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              placeholder="e.g. Blue Sapphire"
              class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
            />
          </div>

          <div>
            <label for="planet" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-1.5 font-mono">Ruling Planet *</label>
            <select 
              id="planet" 
              name="planet" 
              required
              class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
            >
              <option value="">-- Choose Planet --</option>
              <option value="Sun">Sun</option>
              <option value="Moon">Moon</option>
              <option value="Mars">Mars</option>
              <option value="Mercury">Mercury</option>
              <option value="Jupiter">Jupiter</option>
              <option value="Venus">Venus</option>
              <option value="Saturn">Saturn</option>
            </select>
          </div>

          <div>
            <label for="priceRange" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-1.5 font-mono">Price Range *</label>
            <input 
              type="text" 
              id="priceRange" 
              name="priceRange" 
              required 
              placeholder="e.g. $150 - $400 per carat"
              class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
            />
          </div>

          <div>
            <label for="description" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-1.5 font-mono">Astrological Description *</label>
            <textarea 
              id="description" 
              name="description" 
              required 
              rows="3" 
              placeholder="Vedic properties, historical context, and spiritual parameters..."
              class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none"
            ></textarea>
          </div>

          <div>
            <label for="benefits" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-1.5 font-mono">Core Benefits (One per line)</label>
            <textarea 
              id="benefits" 
              name="benefits" 
              rows="3" 
              placeholder="e.g.&#13;Enhances focus&#13;Attracts wisdom&#13;Brings professional growth"
              class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none"
            ></textarea>
          </div>

          <button 
            type="submit" 
            class="w-full h-10 bg-primary hover:bg-body text-white font-semibold text-sm rounded cursor-pointer transition-colors shadow-level2"
          >
            Add Gemstone to Catalog
          </button>
        </form>
      </div>
    </div>
  </div>

</AdminLayout>

```

---

## 📄 File: frontend\src\pages\admin\index.astro

```html
---
import AdminLayout from '../../layouts/AdminLayout.astro';
import axios from 'axios';
import fallbackData from '../../config/fallbackData';

const token = Astro.cookies.get('token')?.value;

let totalClients = 0;
let totalConsultations = 0;
let totalRules = 0;
let totalGemstones = 0;
let recentConsultations = [];
let dbStatus = false;
let gemstoneCounts = {};

try {
  const headers = { Authorization: `Bearer ${token}` };
  
  const [clientsRes, consultationsRes, rulesRes, gemstonesRes] = await Promise.all([
    axios.get('http://localhost:5000/api/clients', { headers }),
    axios.get('http://localhost:5000/api/consultations', { headers }),
    axios.get('http://localhost:5000/api/rules'),
    axios.get('http://localhost:5000/api/gemstones'),
  ]);
  
  totalClients = clientsRes.data.length;
  totalConsultations = consultationsRes.data.length;
  totalRules = rulesRes.data.length;
  totalGemstones = gemstonesRes.data.length;
  recentConsultations = consultationsRes.data.slice(0, 5);
  dbStatus = true;
  
  clientsRes.data.forEach(c => {
    if (c.recommendedGemstone) {
      const name = typeof c.recommendedGemstone === 'object' ? c.recommendedGemstone.name : c.recommendedGemstone;
      gemstoneCounts[name] = (gemstoneCounts[name] || 0) + 1;
    }
  });
} catch {
  const clients = fallbackData.getAllClients();
  const consultations = fallbackData.getAllConsultations();
  const rules = fallbackData.rules;
  const gemstones = fallbackData.gemstones;
  
  totalClients = clients.length;
  totalConsultations = consultations.length;
  totalRules = rules.length;
  totalGemstones = gemstones.length;
  recentConsultations = consultations.slice(0, 5);
  
  clients.forEach(c => {
    const gem = fallbackData.getGemstoneById(c.recommendedGemstone);
    if (gem) gemstoneCounts[gem.name] = (gemstoneCounts[gem.name] || 0) + 1;
  });
}

const formatDuration = (secs) => {
  if (!secs) return '0:00';
  const mins = Math.floor(secs / 60);
  const remaining = secs % 60;
  return `${mins}:${remaining.toString().padStart(2, '0')}`;
};

const stats = [
  { label: 'Total Clients', value: totalClients, sublabel: 'registered seekers', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
  { label: 'Consultations', value: totalConsultations, sublabel: 'recorded sessions', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>' },
  { label: 'Gemstones', value: totalGemstones, sublabel: 'in catalog', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>' },
  { label: 'Zodiac Rules', value: `${totalRules}/12`, sublabel: 'active mappings', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>' },
];

const GEM_COLORS = {
  'Ruby': 'bg-red-500', 'Pearl': 'bg-slate-400', 'Red Coral': 'bg-rose-600',
  'Emerald': 'bg-emerald-500', 'Yellow Sapphire': 'bg-amber-400', 'Opal': 'bg-purple-400',
  'Blue Sapphire': 'bg-blue-600', 'Amethyst': 'bg-indigo-500',
};
---

<AdminLayout title="Dashboard — AstraGem Admin">
  
  <!-- Header -->
  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
    <div>
      <h1 class="text-2xl font-semibold tracking-tight text-primary font-display">Advisor Dashboard.</h1>
      <p class="text-sm text-mute mt-1">Overview of your astrological database and recent activity.</p>
    </div>
    <div class="flex items-center gap-2">
      {dbStatus ? (
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-600 text-xs font-medium rounded-full border border-emerald-200">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
          Database Connected
        </span>
      ) : (
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-warning-soft text-warning-deep text-xs font-medium rounded-full border border-warning/30">
          <span class="h-1.5 w-1.5 rounded-full bg-warning animate-pulse"></span>
          Offline Mode
        </span>
      )}
    </div>
  </div>

  <!-- Stats Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {stats.map((stat, i) => (
      <div 
        class="bg-canvas border border-hairline rounded-lg p-5 shadow-level2 hover:shadow-level3 transition-all duration-300"
        style={`animation: slide-up 0.5s ease-out ${0.08 * i}s both`}
      >
        <div class="flex items-center justify-between mb-3">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-mute font-mono">{stat.label}</span>
          <div class="p-1.5 bg-canvas-soft-2 rounded-md text-primary">
            <span set:html={stat.icon} />
          </div>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="text-2xl font-bold text-primary">{stat.value}</span>
          <span class="text-xs text-mute">{stat.sublabel}</span>
        </div>
      </div>
    ))}
  </div>

  <!-- Content Grid -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Recent Consultations (2 cols) -->
    <div class="lg:col-span-2">
      <div class="bg-canvas border border-hairline rounded-lg shadow-level2 overflow-hidden">
        <div class="border-b border-hairline px-5 py-3 flex items-center justify-between">
          <h2 class="text-xs font-semibold text-primary uppercase tracking-wider font-mono">Recent Consultations</h2>
          <a href="/admin/consultations" class="text-xs font-medium text-link hover:text-link-deep flex items-center gap-1 transition-colors">
            View all
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
        <div class="divide-y divide-hairline">
          {recentConsultations.length === 0 ? (
            <div class="p-8 text-center text-sm text-mute">
              No consultations recorded yet.
            </div>
          ) : (
            recentConsultations.map(consult => (
              <a href={`/admin/consultations/${consult._id}`} class="block p-4 hover:bg-canvas-soft transition-colors">
                <div class="flex items-center justify-between gap-4">
                  <div class="min-w-0">
                    <div class="flex items-center gap-2 mb-1">
                      <span class="text-sm font-semibold text-primary truncate">{consult.client?.name || 'Unknown'}</span>
                      <span class="text-[10px] font-medium px-2 py-0.5 bg-canvas-soft-2 rounded text-body border border-hairline shrink-0">{consult.topic}</span>
                    </div>
                    <p class="text-xs text-mute truncate">{consult.summary}</p>
                  </div>
                  <div class="flex items-center gap-3 shrink-0">
                    <span class="text-[10px] font-mono text-mute">
                      {new Date(consult.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    {consult.recordingDuration && (
                      <span class="text-[10px] font-mono text-mute">{formatDuration(consult.recordingDuration)}</span>
                    )}
                  </div>
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </div>

    <!-- Right Column -->
    <div class="flex flex-col gap-6">
      <!-- Quick Actions -->
      <div class="bg-canvas border border-hairline rounded-lg shadow-level2 p-5">
        <h2 class="text-xs font-semibold text-primary uppercase tracking-wider font-mono mb-4 pb-2 border-b border-hairline">Quick Actions</h2>
        <div class="flex flex-col gap-2">
          <a href="/admin/clients/new" class="flex items-center justify-between px-3 py-2.5 bg-canvas border border-hairline hover:border-hairline-strong hover:bg-canvas-soft text-sm font-medium rounded-md text-primary transition-all">
            <span>Register Client</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          </a>
          <a href="/admin/gemstones" class="flex items-center justify-between px-3 py-2.5 bg-canvas border border-hairline hover:border-hairline-strong hover:bg-canvas-soft text-sm font-medium rounded-md text-primary transition-all">
            <span>Manage Gemstones</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12l4 6-10 13L2 9Z"/></svg>
          </a>
          <a href="/admin/rules" class="flex items-center justify-between px-3 py-2.5 bg-canvas border border-hairline hover:border-hairline-strong hover:bg-canvas-soft text-sm font-medium rounded-md text-primary transition-all">
            <span>Zodiac Rules</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
          </a>
        </div>
      </div>

      <!-- Gemstone Analytics -->
      <div class="bg-canvas border border-hairline rounded-lg shadow-level2 p-5">
        <h2 class="text-xs font-semibold text-primary uppercase tracking-wider font-mono mb-4 pb-2 border-b border-hairline">Gemstone Analytics</h2>
        <div class="flex flex-col gap-3">
          {Object.keys(gemstoneCounts).length === 0 ? (
            <div class="text-xs text-mute text-center py-4">No recommendations recorded yet.</div>
          ) : (
            Object.entries(gemstoneCounts).map(([name, count]) => {
              const total = Object.values(gemstoneCounts).reduce((a, b) => a + b, 0);
              const pct = Math.round((count / total) * 100);
              const color = GEM_COLORS[name] || 'bg-primary';
              return (
                <div class="flex flex-col gap-1">
                  <div class="flex justify-between text-xs">
                    <span class="font-semibold text-primary">{name}</span>
                    <span class="text-mute font-mono">{count} ({pct}%)</span>
                  </div>
                  <div class="w-full h-1 bg-canvas-soft-2 rounded-full overflow-hidden">
                    <div class={`h-full ${color} rounded-full transition-all duration-500`} style={`width: ${pct}%`}></div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  </div>

</AdminLayout>

```

---

## 📄 File: frontend\src\pages\admin\rules.astro

```html
---
import AdminLayout from '../../layouts/AdminLayout.astro';


import axios from 'axios';
import fallbackData from '../../config/fallbackData';

const token = Astro.cookies.get('token')?.value;

let rules = [];
let gemstones = [];
let dbStatus = false;
let errorMessage = '';
let successMessage = '';

// Load data function
const loadData = async () => {
  try {
    const rulesRes = await axios.get('http://localhost:5000/api/rules');
    const gemsRes = await axios.get('http://localhost:5000/api/gemstones');
    
    rules = rulesRes.data;
    gemstones = gemsRes.data;
    dbStatus = true;
  } catch (err) {
    // Offline mode
    rules = fallbackData.getAllRulesPopulated();
    gemstones = fallbackData.getAllGemstones();
    dbStatus = false;
  }
};

await loadData();

// Handle form submission (POST) for rule edit
if (Astro.request.method === 'POST') {
  try {
    const data = await Astro.request.formData();
    const ruleId = data.get('ruleId')?.toString();
    const gemstoneId = data.get('gemstoneId')?.toString();
    const explanation = data.get('explanation')?.toString().trim();

    if (!ruleId || !gemstoneId || !explanation) {
      errorMessage = 'Please provide all details to update the rule.';
    } else {
      try {
        await axios.put(`http://localhost:5000/api/rules/${ruleId}`, {
          gemstoneId,
          explanation
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        successMessage = 'Zodiac rule updated successfully.';
      } catch (e) {
        // Direct local in-memory fallback update
        const index = fallbackData.rules.findIndex(r => r._id === ruleId);
        if (index !== -1) {
          fallbackData.rules[index].gemstoneId = gemstoneId;
          fallbackData.rules[index].explanation = explanation;
          successMessage = 'Zodiac rule updated in-memory (Offline Mode).';
        } else {
          errorMessage = 'Rule record not found in fallback memory.';
        }
      }
      
      // Reload lists
      await loadData();
    }
  } catch (err) {
    errorMessage = err.message || 'Failed to update mapping rule.';
  }
}

const zodiacEmojis = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
};
---

<AdminLayout title="Zodiac Rules & Gemstones — AstraGem CRM">
  
  
  
    <!-- Header -->
    <div class="flex flex-col gap-1.5 border-b border-hairline pb-4">
      <h1 class="text-3xl font-bold tracking-tight text-primary font-display">Rule Registry.</h1>
      <p class="text-sm text-mute">Manage gemstone mappings for the 12 Zodiac signs and customize descriptions.</p>
    </div>

    <!-- Alert Banners -->
    {errorMessage && (
      <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-700 text-xs font-medium rounded-md flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12.01" y1="16" y2="16"/><line x1="12" x2="12" y1="8" y2="12"/></svg>
        <p>{errorMessage}</p>
      </div>
    )}
    {successMessage && (
      <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-medium rounded-md flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0"><circle cx="12" cy="12" r="10"/><polyline points="12 8 8 12 12 16"/><line x1="16" x2="8" y1="12" y2="12"/></svg>
        <p>{successMessage}</p>
      </div>
    )}

    <!-- Tabs Layout Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Left 2 Columns: Zodiac Rules Table -->
      <div class="lg:col-span-2 flex flex-col gap-6">
        <div class="bg-canvas border border-hairline rounded-lg shadow-level2 overflow-hidden">
          <div class="px-6 py-4 border-b border-hairline flex justify-between items-center">
            <h2 class="text-sm font-semibold text-primary uppercase tracking-wider">Zodiac Mappings</h2>
            <span class="text-xs text-mute font-medium">12 active configurations</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-canvas-soft border-b border-hairline text-mute uppercase font-mono text-[10px] tracking-wider">
                  <th class="px-6 py-3.5 font-bold">Zodiac</th>
                  <th class="px-6 py-3.5 font-bold">Ruling Planet</th>
                  <th class="px-6 py-3.5 font-bold">Recommended Gem</th>
                  <th class="px-6 py-3.5 font-bold">Explanation Details</th>
                  <th class="px-6 py-3.5 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-hairline">
                {rules.map((rule) => {
                  const gemName = rule.gemstoneId?.name || (typeof rule.gemstoneId === 'object' ? rule.gemstoneId?.name : 'Unassigned');
                  const gemId = rule.gemstoneId?._id || (typeof rule.gemstoneId === 'object' ? rule.gemstoneId?._id : rule.gemstoneId);
                  
                  return (
                    <tr class="hover:bg-canvas-soft transition-colors text-sm text-body">
                      <!-- Zodiac sign -->
                      <td class="px-6 py-4 font-bold text-primary flex items-center gap-2 shrink-0">
                        <span class="text-xl">{zodiacEmojis[rule.zodiacSign] || '✨'}</span>
                        {rule.zodiacSign}
                      </td>
                      
                      <!-- Planet -->
                      <td class="px-6 py-4 font-medium">
                        {rule.gemstoneId?.planet || 'Unknown'}
                      </td>
                      
                      <!-- Gemstone name -->
                      <td class="px-6 py-4 font-semibold text-link">
                        {gemName}
                      </td>
                      
                      <!-- Explanation -->
                      <td class="px-6 py-4 text-xs max-w-xs truncate" title={rule.explanation}>
                        {rule.explanation}
                      </td>
                      
                      <!-- Action button -->
                      <td class="px-6 py-4 text-right">
                        <button 
                          class="edit-rule-btn inline-flex items-center justify-center px-3 py-1.5 border border-hairline hover:border-hairline-strong hover:bg-canvas-soft rounded text-xs font-semibold text-primary transition-all cursor-pointer"
                          data-id={rule._id}
                          data-zodiac={rule.zodiacSign}
                          data-gemstone={gemId}
                          data-explanation={rule.explanation}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Gemstone Catalog Display -->
        <div class="flex flex-col gap-4">
          <h2 class="text-sm font-semibold text-primary uppercase tracking-wider">Gemstone Registry Catalog</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gemstones.map((gem) => (
              <div class="bg-canvas border border-hairline rounded-lg overflow-hidden shadow-level2 flex flex-col justify-between">
                <!-- Info block -->
                <div class="p-6 flex flex-col gap-3">
                  <div class="flex justify-between items-start">
                    <div class="flex flex-col">
                      <span class="text-[9px] font-bold uppercase tracking-wider text-mute">Planet: {gem.planet}</span>
                      <h3 class="text-base font-bold text-primary">{gem.name}</h3>
                    </div>
                    <span class="text-xs font-bold font-mono text-primary bg-canvas-soft px-2 py-0.5 border border-hairline rounded">
                      {gem.priceRange}
                    </span>
                  </div>
                  
                  <p class="text-xs text-body leading-relaxed line-clamp-3">
                    {gem.description}
                  </p>

                  <div class="space-y-1 mt-2">
                    <span class="text-[9px] font-bold uppercase tracking-wider text-mute">Therapeutic Effects:</span>
                    {gem.benefits?.slice(0, 2).map((benefit) => (
                      <div class="flex items-start gap-1 text-[11px] text-body">
                        <span class="text-emerald-500 font-bold">✓</span>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <!-- Right Column: Mapping edit drawer panel -->
      <div class="flex flex-col gap-6">
        <div id="edit-rule-card" class="bg-canvas border border-hairline rounded-lg shadow-level4 p-6 hidden animate-fade-in sticky top-20">
          <div class="flex justify-between items-center border-b border-hairline pb-2 mb-4">
            <h2 class="text-sm font-semibold text-primary uppercase tracking-wider flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
              Edit Alignment Rule
            </h2>
            <button id="close-edit-btn" class="text-mute hover:text-primary transition-colors cursor-pointer focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <form method="POST" class="space-y-4">
            <input type="hidden" id="edit-rule-id" name="ruleId" />
            
            <div>
              <label class="block text-xs font-semibold text-mute uppercase tracking-wider mb-2">Zodiac Constellation</label>
              <div id="edit-rule-zodiac-display" class="px-3 h-10 border border-hairline bg-canvas-soft text-primary font-bold rounded text-sm flex items-center">
                Zodiac Sign
              </div>
            </div>

            <div>
              <label for="edit-rule-gemstone" class="block text-xs font-semibold text-primary mb-2">Recommended Gemstone *</label>
              <select 
                id="edit-rule-gemstone" 
                name="gemstoneId" 
                required
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
              >
                <option value="">-- Choose Gemstone --</option>
                {gemstones.map(gem => (
                  <option value={gem._id}>{gem.name} (Planet: {gem.planet})</option>
                ))}
              </select>
            </div>

            <div>
              <label for="edit-rule-explanation" class="block text-xs font-semibold text-primary mb-2">Astrological Explanation *</label>
              <textarea 
                id="edit-rule-explanation" 
                name="explanation" 
                required
                rows="5"
                placeholder="Explain why this gemstone aligns with this zodiac and planet..."
                class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none font-sans"
              ></textarea>
            </div>

            <button 
              type="submit" 
              class="w-full h-10 bg-primary hover:bg-body text-white font-semibold text-sm rounded transition-colors cursor-pointer"
            >
              Update Mapping
            </button>
          </form>
        </div>

        <!-- Help box when nothing selected -->
        <div id="edit-rule-help" class="bg-canvas border border-hairline rounded-lg shadow-level2 p-6 text-center text-xs text-mute flex flex-col items-center gap-2 py-10 sticky top-20">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
          <p>Click "Edit" on any zodiac rule row to customize its gemstone recommendation mapping and explanation.</p>
        </div>
      </div>
    </div>
  

  
</AdminLayout>

<script>
  function initRuleEditor() {
    const editCard = document.getElementById('edit-rule-card');
    const helpBox = document.getElementById('edit-rule-help');
    const ruleIdInput = document.getElementById('edit-rule-id') as HTMLInputElement;
    const zodiacDisplay = document.getElementById('edit-rule-zodiac-display');
    const gemstoneSelect = document.getElementById('edit-rule-gemstone') as HTMLSelectElement;
    const explanationText = document.getElementById('edit-rule-explanation') as HTMLTextAreaElement;
    const closeBtn = document.getElementById('close-edit-btn');

    document.querySelectorAll('.edit-rule-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const zodiac = btn.getAttribute('data-zodiac');
        const gemstone = btn.getAttribute('data-gemstone');
        const explanation = btn.getAttribute('data-explanation');

        if (editCard && helpBox && ruleIdInput && zodiacDisplay && gemstoneSelect && explanationText) {
          ruleIdInput.value = id || '';
          zodiacDisplay.textContent = zodiac || '';
          gemstoneSelect.value = gemstone || '';
          explanationText.value = explanation || '';

          editCard.classList.remove('hidden');
          helpBox.classList.add('hidden');
          
          editCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (editCard && helpBox) {
          editCard.classList.add('hidden');
          helpBox.classList.remove('hidden');
        }
      });
    }
  }

  // Load hooks
  initRuleEditor();
  document.addEventListener('astro:page-load', initRuleEditor);
</script>

```

---

## 📄 File: frontend\src\pages\admin\settings.astro

```html
---
import AdminLayout from '../../layouts/AdminLayout.astro';

// Admin settings page - placeholder
---

<AdminLayout title="Settings — AstraGem Admin">
  
  <div class="flex flex-col gap-8">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-semibold tracking-tight text-primary font-display">Settings.</h1>
      <p class="text-sm text-mute mt-1">Manage your admin profile and application configuration.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Profile Card -->
      <div class="bg-canvas border border-hairline rounded-lg shadow-level2 p-6">
        <h2 class="text-xs font-semibold text-primary uppercase tracking-wider font-mono mb-4 pb-2 border-b border-hairline">Admin Profile</h2>
        <div class="flex items-center gap-4 mb-6">
          <div class="h-14 w-14 rounded-full bg-primary text-on-primary flex items-center justify-center text-xl font-semibold">
            A
          </div>
          <div>
            <p class="font-semibold text-primary">Administrator</p>
            <p class="text-xs text-mute font-mono">admin</p>
          </div>
        </div>
        <div class="space-y-3">
          <div class="flex justify-between text-sm py-2 border-b border-hairline">
            <span class="text-mute">Role</span>
            <span class="text-primary font-medium">Super Admin</span>
          </div>
          <div class="flex justify-between text-sm py-2 border-b border-hairline">
            <span class="text-mute">Authentication</span>
            <span class="text-primary font-medium">JWT Token</span>
          </div>
          <div class="flex justify-between text-sm py-2">
            <span class="text-mute">Session</span>
            <span class="text-xs font-mono text-link">Active</span>
          </div>
        </div>
      </div>

      <!-- Application Info Card -->
      <div class="bg-canvas border border-hairline rounded-lg shadow-level2 p-6">
        <h2 class="text-xs font-semibold text-primary uppercase tracking-wider font-mono mb-4 pb-2 border-b border-hairline">Application</h2>
        <div class="space-y-3">
          <div class="flex justify-between text-sm py-2 border-b border-hairline">
            <span class="text-mute">App Name</span>
            <span class="text-primary font-medium">AstraGem</span>
          </div>
          <div class="flex justify-between text-sm py-2 border-b border-hairline">
            <span class="text-mute">Version</span>
            <span class="text-primary font-mono text-xs">1.0.0</span>
          </div>
          <div class="flex justify-between text-sm py-2 border-b border-hairline">
            <span class="text-mute">Frontend</span>
            <span class="text-primary font-mono text-xs">Astro 6 + Tailwind v4</span>
          </div>
          <div class="flex justify-between text-sm py-2 border-b border-hairline">
            <span class="text-mute">Backend</span>
            <span class="text-primary font-mono text-xs">Express + MongoDB</span>
          </div>
          <div class="flex justify-between text-sm py-2">
            <span class="text-mute">API Endpoint</span>
            <span class="text-primary font-mono text-xs">localhost:5000</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Danger Zone -->
    <div class="bg-canvas border border-error/20 rounded-lg shadow-level2 p-6">
      <h2 class="text-xs font-semibold text-error uppercase tracking-wider font-mono mb-4 pb-2 border-b border-error/10">Danger Zone</h2>
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold text-primary">Log Out of Admin Panel</p>
          <p class="text-xs text-mute mt-0.5">This will clear your authentication session.</p>
        </div>
        <a 
          href="/logout" 
          class="inline-flex items-center gap-1.5 px-4 h-9 bg-error/10 border border-error/20 text-error-deep text-sm font-medium rounded-md hover:bg-error/20 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
          Log Out
        </a>
      </div>
    </div>
  </div>

</AdminLayout>

```

---

## 📄 File: frontend\src\pages\catalog\index.astro

```html
---
import PublicLayout from '../../layouts/PublicLayout.astro';
import axios from 'axios';
import fallbackData from '../../config/fallbackData';

let gemstones = [];
let rules = [];

try {
  const [gemstonesRes, rulesRes] = await Promise.all([
    axios.get('http://localhost:5000/api/gemstones'),
    axios.get('http://localhost:5000/api/rules'),
  ]);
  gemstones = gemstonesRes.data;
  rules = rulesRes.data;
} catch {
  gemstones = fallbackData.gemstones;
  rules = fallbackData.rules;
}

// Build a map of gemstone → zodiac signs
const gemstoneZodiacMap = {};
rules.forEach(rule => {
  const gemId = typeof rule.gemstoneId === 'object' ? rule.gemstoneId._id : rule.gemstoneId;
  if (!gemstoneZodiacMap[gemId]) gemstoneZodiacMap[gemId] = [];
  gemstoneZodiacMap[gemId].push(rule.zodiacSign);
});

// Planet colors for visual accent
const planetColors = {
  'Sun': 'text-amber-500',
  'Moon': 'text-slate-400',
  'Mars': 'text-red-500',
  'Mercury': 'text-emerald-500',
  'Jupiter': 'text-yellow-500',
  'Venus': 'text-purple-400',
  'Saturn': 'text-blue-500',
};
---

<PublicLayout title="Gemstone Catalog — AstraGem" description="Browse our curated collection of Vedic gemstones. Each stone is linked to a ruling planet and zodiac constellation.">

  <!-- Page Header -->
  <section class="bg-canvas border-b border-hairline">
    <div class="page-container py-16 md:py-20">
      <span class="font-mono text-xs text-mute uppercase tracking-wider">The Collection</span>
      <h1 class="mt-3 font-display text-4xl md:text-5xl font-semibold text-primary tracking-[-2.4px]">
        Gemstone catalog.
      </h1>
      <p class="mt-3 text-lg text-body max-w-xl">
        Each gemstone is selected for its Vedic properties, planetary alignment, and therapeutic resonance.
      </p>
    </div>
  </section>

  <!-- Catalog Grid -->
  <section class="bg-canvas-soft">
    <div class="page-container py-12 md:py-16">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {gemstones.map((gem, i) => {
          const zodiacSigns = gemstoneZodiacMap[gem._id] || [];
          const colorClass = planetColors[gem.planet] || 'text-primary';
          return (
            <div 
              class="group bg-canvas border border-hairline rounded-lg overflow-hidden shadow-level2 hover:shadow-level4 transition-all duration-300 flex flex-col h-full"
              style={`animation: slide-up 0.5s ease-out ${0.08 * i}s both`}
            >
              <!-- Image Area -->
              <div class="aspect-[4/3] bg-canvas-soft-2 relative overflow-hidden flex items-center justify-center">
                {gem.imageUrl ? (
                  <img 
                    src={gem.imageUrl} 
                    alt={gem.name}
                    class="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div class="flex items-center justify-center h-full text-mute">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>
                  </div>
                )}
                <!-- Planet Badge -->
                <div class="absolute top-3 right-3 px-2 py-0.5 bg-canvas/90 backdrop-blur-sm border border-hairline rounded-full">
                  <span class={`text-[10px] font-semibold ${colorClass}`}>{gem.planet}</span>
                </div>
              </div>

              <!-- Content -->
              <div class="p-5 flex-1 flex flex-col">
                <h3 class="font-display text-lg font-semibold text-primary tracking-[-0.6px]">{gem.name}</h3>
                <p class="mt-1.5 text-sm text-body line-clamp-2 leading-relaxed">{gem.description}</p>
                
                <!-- Benefits -->
                <div class="mt-3 flex flex-wrap gap-1.5">
                  {gem.benefits?.slice(0, 2).map(benefit => (
                    <span class="text-[10px] font-medium px-2 py-0.5 bg-canvas-soft-2 text-body rounded-full border border-hairline">
                      {benefit}
                    </span>
                  ))}
                </div>

                <!-- Footer Row -->
                <div class="mt-auto pt-3 border-t border-hairline flex items-center justify-between">
                  <span class="text-xs font-mono text-mute">{gem.priceRange}</span>
                  {zodiacSigns.length > 0 && (
                    <span class="text-[10px] text-link font-medium">
                      {zodiacSigns.join(', ')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {gemstones.length === 0 && (
        <div class="text-center py-16">
          <div class="text-mute mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="mx-auto"><path d="M6 3h12l4 6-10 13L2 9Z"/></svg>
          </div>
          <h3 class="text-lg font-semibold text-primary">No gemstones found</h3>
          <p class="text-sm text-mute mt-1">The catalog is currently empty. Check back later.</p>
        </div>
      )}
    </div>
  </section>

</PublicLayout>

```

---

## 📄 File: frontend\src\pages\index.astro

```html
---
import PublicLayout from '../layouts/PublicLayout.astro';
import axios from 'axios';
import fallbackData from '../config/fallbackData';

// Fetch gemstones for showcase
let gemstones = [];
try {
  const res = await axios.get('http://localhost:5000/api/gemstones');
  gemstones = res.data.slice(0, 6);
} catch {
  gemstones = fallbackData.gemstones.slice(0, 6);
}

// Zodiac signs for the wheel
const zodiacSigns = [
  { name: 'Aries', symbol: '♈', dates: 'Mar 21 - Apr 19' },
  { name: 'Taurus', symbol: '♉', dates: 'Apr 20 - May 20' },
  { name: 'Gemini', symbol: '♊', dates: 'May 21 - Jun 20' },
  { name: 'Cancer', symbol: '♋', dates: 'Jun 21 - Jul 22' },
  { name: 'Leo', symbol: '♌', dates: 'Jul 23 - Aug 22' },
  { name: 'Virgo', symbol: '♍', dates: 'Aug 23 - Sep 22' },
  { name: 'Libra', symbol: '♎', dates: 'Sep 23 - Oct 22' },
  { name: 'Scorpio', symbol: '♏', dates: 'Oct 23 - Nov 21' },
  { name: 'Sagittarius', symbol: '♐', dates: 'Nov 22 - Dec 21' },
  { name: 'Capricorn', symbol: '♑', dates: 'Dec 22 - Jan 19' },
  { name: 'Aquarius', symbol: '♒', dates: 'Jan 20 - Feb 18' },
  { name: 'Pisces', symbol: '♓', dates: 'Feb 19 - Mar 20' },
];

const features = [
  {
    title: 'Zodiac Analysis',
    description: 'Our algorithm computes your precise zodiac alignment from your date of birth using traditional Vedic date boundaries.',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m12 2 1.09 3.26a1 1 0 0 0 .62.62L17 7l-3.26 1.09a1 1 0 0 0-.62.62L12 12l-1.09-3.26a1 1 0 0 0-.62-.62L7 7l3.26-1.09a1 1 0 0 0 .62-.62Z"/></svg>'
  },
  {
    title: 'Personalized Stones',
    description: 'Each zodiac sign maps to a specific gemstone governed by a ruling planet. Get recommendations backed by thousands of years of tradition.',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>'
  },
  {
    title: 'Expert Consultation',
    description: 'Connect with experienced Vedic astrologers who provide in-depth readings and personalized guidance for your gemstone journey.',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><line x1="8" x2="8" y1="2" y2="4"/><line x1="16" x2="16" y1="2" y2="4"/></svg>'
  },
];
---

<PublicLayout title="AstraGem — Discover Your Cosmic Gemstone" description="Discover your cosmic gemstone based on Vedic astrology. AstraGem computes your Zodiac alignment and recommends the perfect gemstone.">

  <!-- ═══ HERO BAND ═══ -->
  <section class="relative overflow-hidden bg-canvas">
    <!-- Mesh Gradient Backdrop -->
    <div class="absolute inset-0 bg-mesh-gradient-strong pointer-events-none"></div>
    
    <div class="relative page-container py-24 md:py-32 lg:py-40 flex flex-col items-center text-center">
      <!-- Eyebrow Badge -->
      <div class="inline-flex items-center gap-2 px-3 py-1 bg-canvas-soft border border-hairline rounded-full text-xs font-medium text-body mb-8 animate-[fade-in_0.5s_ease-out_both]">
        <span class="flex h-1.5 w-1.5 rounded-full bg-cyan animate-pulse"></span>
        <span class="font-mono">Vedic Gemstone Intelligence</span>
      </div>

      <!-- Hero Headline -->
      <h1 class="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-primary max-w-4xl leading-[1] tracking-[-2.4px] animate-[slide-up_0.6s_ease-out_0.1s_both]">
        Discover your cosmic
        <span class="text-gradient-cosmic">gemstone.</span>
      </h1>

      <!-- Sub copy -->
      <p class="mt-6 text-lg text-body max-w-xl leading-relaxed animate-[slide-up_0.6s_ease-out_0.2s_both]">
        AstraGem computes your Zodiac sign from your date of birth and recommends the perfect gemstone aligned with Vedic astrology traditions.
      </p>

      <!-- CTA Row -->
      <div class="flex flex-wrap items-center justify-center gap-3 mt-8 animate-[slide-up_0.6s_ease-out_0.3s_both]">
        <a href="/recommend" class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-on-primary text-base font-medium rounded-[100px] hover:bg-body transition-colors">
          Get Your Recommendation
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
        <a href="/catalog" class="inline-flex items-center gap-2 px-6 py-3 bg-canvas text-ink text-base font-medium rounded-[100px] border border-hairline hover:border-hairline-strong hover:bg-canvas-soft transition-all">
          Browse Gemstones
        </a>
      </div>
    </div>
  </section>

  <!-- ═══ FEATURE ROW (3-UP) ═══ -->
  <section class="bg-canvas-soft border-t border-hairline">
    <div class="page-container py-20 md:py-24">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <span class="font-mono text-xs text-mute uppercase tracking-wider">How it works</span>
        <h2 class="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary tracking-[-1.28px]">
          Ancient wisdom, modern precision.
        </h2>
      </div>

      <!-- 3-Up Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <div class="bg-canvas border border-hairline rounded-lg p-6 shadow-level2 hover:shadow-level3 transition-all duration-300 group" style={`animation: slide-up 0.6s ease-out ${0.1 * (i + 1)}s both`}>
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-canvas-soft-2 text-primary mb-4 group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
              <span set:html={feature.icon} />
            </div>
            <h3 class="font-display text-lg font-semibold text-primary tracking-[-0.6px] mb-2">{feature.title}</h3>
            <p class="text-sm text-body leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  <!-- ═══ ZODIAC SHOWCASE ═══ -->
  <section class="bg-canvas border-t border-hairline">
    <div class="page-container py-20 md:py-24">
      <div class="text-center mb-12">
        <span class="font-mono text-xs text-mute uppercase tracking-wider">12 constellations</span>
        <h2 class="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary tracking-[-1.28px]">
          Every sign has a stone.
        </h2>
        <p class="mt-3 text-base text-body max-w-lg mx-auto">Each zodiac constellation is governed by a celestial body, and each body resonates with a specific gemstone.</p>
      </div>

      <!-- Zodiac Grid -->
      <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {zodiacSigns.map((sign, i) => (
          <a 
            href="/recommend" 
            class="flex flex-col items-center gap-2 p-4 bg-canvas-soft border border-hairline rounded-lg hover:border-hairline-strong hover:shadow-level2 transition-all duration-300 group cursor-pointer"
            style={`animation: scale-in 0.3s ease-out ${0.05 * i}s both`}
          >
            <span class="text-3xl group-hover:scale-110 transition-transform duration-300">{sign.symbol}</span>
            <span class="text-xs font-semibold text-primary">{sign.name}</span>
            <span class="text-[10px] text-mute font-mono">{sign.dates}</span>
          </a>
        ))}
      </div>
    </div>
  </section>

  <!-- ═══ GEMSTONE SHOWCASE (DARK BAND) ═══ -->
  <section class="bg-primary text-on-primary border-t border-hairline">
    <div class="page-container py-20 md:py-24">
      <div class="text-center mb-12">
        <span class="font-mono text-xs text-on-primary/60 uppercase tracking-wider">The collection</span>
        <h2 class="mt-3 font-display text-3xl md:text-4xl font-semibold text-on-primary tracking-[-1.28px]">
          Curated gemstone catalog.
        </h2>
        <p class="mt-3 text-base text-on-primary/70 max-w-lg mx-auto">Each gemstone is selected based on traditional Vedic properties, planetary alignment, and therapeutic benefits.</p>
      </div>

      <!-- Gemstone Cards -->
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        {gemstones.map((gem, i) => (
          <div 
            class="bg-white/5 border border-white/10 rounded-lg p-5 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            style={`animation: slide-up 0.6s ease-out ${0.1 * i}s both`}
          >
            <div class="flex items-center gap-3 mb-3">
              <div class="h-8 w-8 rounded-md bg-white/10 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>
              </div>
              <div>
                <h3 class="text-sm font-semibold text-on-primary">{gem.name}</h3>
                <span class="text-[10px] font-mono text-on-primary/50">{gem.planet}</span>
              </div>
            </div>
            <p class="text-xs text-on-primary/60 line-clamp-2 leading-relaxed">{gem.description?.slice(0, 100)}...</p>
            <div class="mt-3 flex items-center justify-between">
              <span class="text-[10px] font-mono text-on-primary/40">{gem.priceRange}</span>
              <span class="text-[10px] font-semibold text-cyan">{gem.benefits?.[0] || 'Energy'}</span>
            </div>
          </div>
        ))}
      </div>

      <!-- CTA -->
      <div class="text-center mt-10">
        <a href="/catalog" class="inline-flex items-center gap-2 px-6 py-3 bg-canvas text-ink text-base font-medium rounded-[100px] hover:bg-canvas-soft transition-colors">
          Explore Full Catalog
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  </section>

  <!-- ═══ CTA BAND ═══ -->
  <section class="bg-canvas-soft border-t border-hairline">
    <div class="page-container py-20 md:py-24">
      <div class="bg-canvas border border-hairline rounded-xl shadow-level4 p-8 md:p-12 text-center relative overflow-hidden">
        <!-- Subtle mesh gradient -->
        <div class="absolute inset-0 bg-mesh-gradient pointer-events-none"></div>
        
        <div class="relative">
          <span class="font-mono text-xs text-mute uppercase tracking-wider">Free recommendation</span>
          <h2 class="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary tracking-[-1.28px]">
            Find your gemstone today.
          </h2>
          <p class="mt-3 text-base text-body max-w-md mx-auto">Enter your date of birth and discover which gemstone resonates with your cosmic signature.</p>
          <div class="mt-8">
            <a href="/recommend" class="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-on-primary text-base font-medium rounded-[100px] hover:bg-body transition-colors shadow-level3">
              Start Now — It's Free
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

</PublicLayout>

```

---

## 📄 File: frontend\src\pages\login.astro

```html
---
import Layout from '../layouts/Layout.astro';
import axios from 'axios';

let errorMessage = '';

if (Astro.request.method === 'POST') {
  try {
    const data = await Astro.request.formData();
    const username = data.get('username');
    const password = data.get('password');

    if (!username || !password) {
      errorMessage = 'Please provide both username and password.';
    } else {
      // Connect to Express Backend
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        username,
        password,
      });

      if (response.data && response.data.token) {
        // Set secure HttpOnly cookie
        Astro.cookies.set('token', response.data.token, {
          path: '/',
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          maxAge: 60 * 60 * 24 * 30, // 30 days
        });

        return Astro.redirect('/admin');
      } else {
        errorMessage = 'Authentication failed. Please try again.';
      }
    }
  } catch (error) {
    if (error.response && error.response.data && error.response.data.message) {
      errorMessage = error.response.data.message;
    } else {
      errorMessage = 'Unable to connect to database server. Please ensure the backend is running.';
    }
  }
}
---

<Layout title="Login — Astrologer CRM">
  <main class="min-h-screen flex items-center justify-center bg-canvas-soft px-4 relative overflow-hidden bg-mesh-gradient">
    <!-- Mesh glow atmospheric effect -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-mesh-gradient pointer-events-none"></div>

    <div class="w-full max-w-[420px] z-10">
      <!-- Error Message Banner -->
      {errorMessage && (
        <div class="mb-5 p-4 bg-red-500/10 border border-red-500/20 text-red-700 text-xs font-medium rounded-md flex items-start gap-2 animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
          <p>{errorMessage}</p>
        </div>
      )}

      <!-- Login Card -->
      <div class="bg-canvas border border-hairline rounded-lg shadow-level5 p-8 relative">
        <!-- Brand Indicator -->
        <div class="flex items-center gap-2 mb-6 justify-center">
          <div class="flex h-7 w-7 items-center justify-center rounded bg-primary text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
          </div>
          <span class="font-display font-bold text-lg text-primary">AstraGem CRM</span>
        </div>

        <div class="text-center mb-6">
          <h1 class="text-2xl font-semibold tracking-tight text-primary font-display">Sign in to advisor panel.</h1>
          <p class="text-xs text-mute mt-1">Enter your administrative credentials below</p>
        </div>

        <!-- Form -->
        <form method="POST" class="space-y-4">
          <div>
            <label for="username" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-2">Username</label>
            <input 
              type="text" 
              id="username" 
              name="username" 
              required 
              placeholder="e.g. admin"
              class="w-full px-3 h-10 border border-hairline hover:border-hairline-strong focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary placeholder-mute transition-colors"
            />
          </div>

          <div>
            <label for="password" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-2">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              required 
              placeholder="••••••••"
              class="w-full px-3 h-10 border border-hairline hover:border-hairline-strong focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary placeholder-mute transition-colors"
            />
          </div>

          <button 
            type="submit" 
            class="w-full h-10 bg-primary hover:bg-body text-white font-semibold text-sm rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            Continue
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </form>

        <p class="text-center text-[10px] text-mute mt-6">
          Authorized administrative access only.
        </p>
      </div>
    </div>
  </main>
</Layout>

```

---

## 📄 File: frontend\src\pages\logout.astro

```html
---
// Clear session token cookie and redirect
Astro.cookies.delete('token', { path: '/' });
return Astro.redirect('/login');
---

```

---

## 📄 File: frontend\src\pages\recommend.astro

```html
---
import PublicLayout from '../layouts/PublicLayout.astro';
import axios from 'axios';
import fallbackData from '../config/fallbackData';
import { getZodiacSign } from '../utils/zodiac';

let result = null;
let error = '';

if (Astro.request.method === 'POST') {
  const data = await Astro.request.formData();
  const name = data.get('name')?.toString().trim();
  const dob = data.get('dob')?.toString();

  if (!name || !dob) {
    error = 'Please provide both your name and date of birth.';
  } else {
    try {
      const res = await axios.post('http://localhost:5000/api/recommend', { name, dob });
      const apiData = res.data;
      if (apiData.recommendation) {
        result = {
          name: apiData.name,
          dob: apiData.dob,
          zodiacSign: apiData.zodiacSign,
          rule: {
            explanation: apiData.recommendation.explanation,
            gemstoneId: apiData.recommendation.gemstone,
          }
        };
      } else {
        result = {
          name: apiData.name,
          dob: apiData.dob,
          zodiacSign: apiData.zodiacSign,
          rule: null
        };
        error = apiData.message || `No recommendation found for ${apiData.zodiacSign}.`;
      }
    } catch (err) {
      // Offline fallback
      try {
        const zodiacSign = getZodiacSign(new Date(dob));
        const rule = fallbackData.rules.find(r => r.zodiacSign === zodiacSign);
        if (rule) {
          const gemstone = fallbackData.gemstones.find(g => g._id === (typeof rule.gemstoneId === 'object' ? rule.gemstoneId._id : rule.gemstoneId));
          result = {
            name,
            dob,
            zodiacSign,
            rule: { ...rule, gemstoneId: gemstone },
          };
        } else {
          error = `No recommendation found for ${zodiacSign}. The rule database may be incomplete.`;
        }
      } catch {
        error = 'Unable to compute recommendation. Please try again.';
      }
    }
  }
}

// Zodiac symbols map
const zodiacSymbols = {
  'Aries': '♈', 'Taurus': '♉', 'Gemini': '♊', 'Cancer': '♋',
  'Leo': '♌', 'Virgo': '♍', 'Libra': '♎', 'Scorpio': '♏',
  'Sagittarius': '♐', 'Capricorn': '♑', 'Aquarius': '♒', 'Pisces': '♓',
};
---

<PublicLayout title="Get Your Gemstone Recommendation — AstraGem" description="Enter your date of birth and discover which Vedic gemstone aligns with your zodiac constellation.">

  <!-- Hero Header -->
  <section class="bg-canvas border-b border-hairline relative overflow-hidden">
    <div class="absolute inset-0 bg-mesh-gradient pointer-events-none"></div>
    <div class="relative page-container py-16 md:py-20 text-center">
      <span class="font-mono text-xs text-mute uppercase tracking-wider">Free recommendation</span>
      <h1 class="mt-3 font-display text-4xl md:text-5xl font-semibold text-primary tracking-[-2.4px]">
        Find your gemstone.
      </h1>
      <p class="mt-3 text-lg text-body max-w-lg mx-auto">
        Enter your name and date of birth below. Our algorithm will compute your zodiac sign and recommend the ideal gemstone.
      </p>
    </div>
  </section>

  <section class="bg-canvas-soft">
    <div class="page-container py-12 md:py-16 max-w-2xl mx-auto">

      <!-- Form Card -->
      <div class="bg-canvas border border-hairline rounded-xl shadow-level4 p-8 md:p-10 relative overflow-hidden">
        
        {error && (
          <div class="mb-6 p-4 bg-error-soft/30 border border-error/20 text-error-deep text-sm font-medium rounded-lg flex items-start gap-2 animate-[fade-in_0.3s_ease-out_both]">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
            <p>{error}</p>
          </div>
        )}

        <form method="POST" class="space-y-5">
          <div>
            <label for="name" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-2 font-mono">Your Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              placeholder="e.g. Pratik Sharma"
              class="w-full px-4 h-12 border border-hairline hover:border-hairline-strong focus:border-primary focus:outline-none rounded-md text-base bg-canvas text-primary placeholder-mute transition-colors"
            />
          </div>

          <div>
            <label for="dob" class="block text-xs font-semibold text-mute uppercase tracking-wider mb-2 font-mono">Date of Birth</label>
            <input 
              type="date" 
              id="dob" 
              name="dob" 
              required
              class="w-full px-4 h-12 border border-hairline hover:border-hairline-strong focus:border-primary focus:outline-none rounded-md text-base bg-canvas text-primary transition-colors"
            />
          </div>

          <button 
            type="submit" 
            class="w-full h-12 bg-primary hover:bg-body text-on-primary font-semibold text-base rounded-[100px] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-level2"
          >
            Compute Recommendation
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
          </button>
        </form>
      </div>

      <!-- Result Panel -->
      {result && (
        <div class="mt-8 animate-[slide-up_0.6s_ease-out_both]">
          <!-- Zodiac Sign Result -->
          <div class="bg-primary text-on-primary rounded-xl p-8 md:p-10 text-center mb-6 shadow-level4">
            <span class="text-6xl md:text-7xl block mb-4">{zodiacSymbols[result.zodiacSign] || '✦'}</span>
            <div class="font-mono text-xs text-on-primary/50 uppercase tracking-wider mb-2">Your Zodiac Sign</div>
            <h2 class="font-display text-3xl md:text-4xl font-semibold tracking-[-1.28px]">{result.zodiacSign}</h2>
            <p class="mt-2 text-sm text-on-primary/70">Hello, {result.name}. Your cosmic alignment has been computed.</p>
          </div>

          <!-- Gemstone Recommendation Card -->
          {result.rule && (
            <div class="bg-canvas border border-hairline rounded-xl shadow-level4 overflow-hidden">
              <div class="p-8 md:p-10">
                <div class="font-mono text-xs text-mute uppercase tracking-wider mb-3">Recommended Gemstone</div>
                
                <div class="flex flex-col md:flex-row gap-6">
                  <!-- Gemstone Image -->
                  {result.rule.gemstoneId?.imageUrl && (
                    <div class="w-32 h-32 md:w-40 md:h-40 rounded-lg bg-canvas-soft-2 overflow-hidden shrink-0 shadow-level2 flex items-center justify-center">
                      <img 
                        src={result.rule.gemstoneId.imageUrl} 
                        alt={result.rule.gemstoneId.name}
                        class="w-full h-full object-contain p-4"
                      />
                    </div>
                  )}
                  
                  <!-- Details -->
                  <div class="flex-1">
                    <h3 class="font-display text-2xl font-semibold text-primary tracking-[-0.96px]">
                      {result.rule.gemstoneId?.name || 'Unknown Gemstone'}
                    </h3>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="text-xs font-mono text-mute">Ruling Planet:</span>
                      <span class="text-xs font-semibold text-link">{result.rule.gemstoneId?.planet}</span>
                    </div>
                    
                    <p class="mt-3 text-sm text-body leading-relaxed">{result.rule.explanation}</p>

                    <!-- Benefits -->
                    {result.rule.gemstoneId?.benefits && (
                      <div class="mt-4 flex flex-wrap gap-2">
                        {result.rule.gemstoneId.benefits.map(benefit => (
                          <span class="text-xs font-medium px-2.5 py-1 bg-link-bg-soft text-link rounded-full border border-link/10">
                            {benefit}
                          </span>
                        ))}
                      </div>
                    )}

                    <!-- Price Range -->
                    {result.rule.gemstoneId?.priceRange && (
                      <div class="mt-4 pt-3 border-t border-hairline">
                        <span class="text-xs font-mono text-mute">Estimated Price: </span>
                        <span class="text-sm font-semibold text-primary">{result.rule.gemstoneId.priceRange}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  </section>

</PublicLayout>

```

---

## 📄 File: frontend\src\pages\rules.astro

```html
---
import Layout from '../layouts/Layout.astro';
import Navbar from '../components/Navbar.astro';
import Footer from '../components/Footer.astro';
import axios from 'axios';
import fallbackData from '../config/fallbackData';

const token = Astro.cookies.get('token')?.value;

let rules = [];
let gemstones = [];
let dbStatus = false;
let errorMessage = '';
let successMessage = '';

// Load data function
const loadData = async () => {
  try {
    const rulesRes = await axios.get('http://localhost:5000/api/rules');
    const gemsRes = await axios.get('http://localhost:5000/api/gemstones');
    
    rules = rulesRes.data;
    gemstones = gemsRes.data;
    dbStatus = true;
  } catch (err) {
    // Offline mode
    rules = fallbackData.getAllRulesPopulated();
    gemstones = fallbackData.getAllGemstones();
    dbStatus = false;
  }
};

await loadData();

// Handle form submission (POST) for rule edit
if (Astro.request.method === 'POST') {
  try {
    const data = await Astro.request.formData();
    const ruleId = data.get('ruleId')?.toString();
    const gemstoneId = data.get('gemstoneId')?.toString();
    const explanation = data.get('explanation')?.toString().trim();

    if (!ruleId || !gemstoneId || !explanation) {
      errorMessage = 'Please provide all details to update the rule.';
    } else {
      try {
        await axios.put(`http://localhost:5000/api/rules/${ruleId}`, {
          gemstoneId,
          explanation
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        successMessage = 'Zodiac rule updated successfully.';
      } catch (e) {
        // Direct local in-memory fallback update
        const index = fallbackData.rules.findIndex(r => r._id === ruleId);
        if (index !== -1) {
          fallbackData.rules[index].gemstoneId = gemstoneId;
          fallbackData.rules[index].explanation = explanation;
          successMessage = 'Zodiac rule updated in-memory (Offline Mode).';
        } else {
          errorMessage = 'Rule record not found in fallback memory.';
        }
      }
      
      // Reload lists
      await loadData();
    }
  } catch (err) {
    errorMessage = err.message || 'Failed to update mapping rule.';
  }
}

const zodiacEmojis = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
};
---

<Layout title="Zodiac Rules & Gemstones — AstraGem CRM">
  <Navbar />
  
  <main class="flex-1 w-full max-w-7xl mx-auto px-6 py-8 flex flex-col gap-6">
    <!-- Header -->
    <div class="flex flex-col gap-1.5 border-b border-hairline pb-4">
      <h1 class="text-3xl font-bold tracking-tight text-primary font-display">Rule Registry.</h1>
      <p class="text-sm text-mute">Manage gemstone mappings for the 12 Zodiac signs and customize descriptions.</p>
    </div>

    <!-- Alert Banners -->
    {errorMessage && (
      <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-700 text-xs font-medium rounded-md flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12.01" y1="16" y2="16"/><line x1="12" x2="12" y1="8" y2="12"/></svg>
        <p>{errorMessage}</p>
      </div>
    )}
    {successMessage && (
      <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-medium rounded-md flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0"><circle cx="12" cy="12" r="10"/><polyline points="12 8 8 12 12 16"/><line x1="16" x2="8" y1="12" y2="12"/></svg>
        <p>{successMessage}</p>
      </div>
    )}

    <!-- Tabs Layout Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Left 2 Columns: Zodiac Rules Table -->
      <div class="lg:col-span-2 flex flex-col gap-6">
        <div class="bg-canvas border border-hairline rounded-lg shadow-level2 overflow-hidden">
          <div class="px-6 py-4 border-b border-hairline flex justify-between items-center">
            <h2 class="text-sm font-semibold text-primary uppercase tracking-wider">Zodiac Mappings</h2>
            <span class="text-xs text-mute font-medium">12 active configurations</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-canvas-soft border-b border-hairline text-mute uppercase font-mono text-[10px] tracking-wider">
                  <th class="px-6 py-3.5 font-bold">Zodiac</th>
                  <th class="px-6 py-3.5 font-bold">Ruling Planet</th>
                  <th class="px-6 py-3.5 font-bold">Recommended Gem</th>
                  <th class="px-6 py-3.5 font-bold">Explanation Details</th>
                  <th class="px-6 py-3.5 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-hairline">
                {rules.map((rule) => {
                  const gemName = rule.gemstoneId?.name || (typeof rule.gemstoneId === 'object' ? rule.gemstoneId?.name : 'Unassigned');
                  const gemId = rule.gemstoneId?._id || (typeof rule.gemstoneId === 'object' ? rule.gemstoneId?._id : rule.gemstoneId);
                  
                  return (
                    <tr class="hover:bg-canvas-soft transition-colors text-sm text-body">
                      <!-- Zodiac sign -->
                      <td class="px-6 py-4 font-bold text-primary flex items-center gap-2 shrink-0">
                        <span class="text-xl">{zodiacEmojis[rule.zodiacSign] || '✨'}</span>
                        {rule.zodiacSign}
                      </td>
                      
                      <!-- Planet -->
                      <td class="px-6 py-4 font-medium">
                        {rule.gemstoneId?.planet || 'Unknown'}
                      </td>
                      
                      <!-- Gemstone name -->
                      <td class="px-6 py-4 font-semibold text-link">
                        {gemName}
                      </td>
                      
                      <!-- Explanation -->
                      <td class="px-6 py-4 text-xs max-w-xs truncate" title={rule.explanation}>
                        {rule.explanation}
                      </td>
                      
                      <!-- Action button -->
                      <td class="px-6 py-4 text-right">
                        <button 
                          class="edit-rule-btn inline-flex items-center justify-center px-3 py-1.5 border border-hairline hover:border-hairline-strong hover:bg-canvas-soft rounded text-xs font-semibold text-primary transition-all cursor-pointer"
                          data-id={rule._id}
                          data-zodiac={rule.zodiacSign}
                          data-gemstone={gemId}
                          data-explanation={rule.explanation}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Gemstone Catalog Display -->
        <div class="flex flex-col gap-4">
          <h2 class="text-sm font-semibold text-primary uppercase tracking-wider">Gemstone Registry Catalog</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gemstones.map((gem) => (
              <div class="bg-canvas border border-hairline rounded-lg overflow-hidden shadow-level2 flex flex-col justify-between">
                <!-- Info block -->
                <div class="p-6 flex flex-col gap-3">
                  <div class="flex justify-between items-start">
                    <div class="flex flex-col">
                      <span class="text-[9px] font-bold uppercase tracking-wider text-mute">Planet: {gem.planet}</span>
                      <h3 class="text-base font-bold text-primary">{gem.name}</h3>
                    </div>
                    <span class="text-xs font-bold font-mono text-primary bg-canvas-soft px-2 py-0.5 border border-hairline rounded">
                      {gem.priceRange}
                    </span>
                  </div>
                  
                  <p class="text-xs text-body leading-relaxed line-clamp-3">
                    {gem.description}
                  </p>

                  <div class="space-y-1 mt-2">
                    <span class="text-[9px] font-bold uppercase tracking-wider text-mute">Therapeutic Effects:</span>
                    {gem.benefits?.slice(0, 2).map((benefit) => (
                      <div class="flex items-start gap-1 text-[11px] text-body">
                        <span class="text-emerald-500 font-bold">✓</span>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <!-- Right Column: Mapping edit drawer panel -->
      <div class="flex flex-col gap-6">
        <div id="edit-rule-card" class="bg-canvas border border-hairline rounded-lg shadow-level4 p-6 hidden animate-fade-in sticky top-20">
          <div class="flex justify-between items-center border-b border-hairline pb-2 mb-4">
            <h2 class="text-sm font-semibold text-primary uppercase tracking-wider flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
              Edit Alignment Rule
            </h2>
            <button id="close-edit-btn" class="text-mute hover:text-primary transition-colors cursor-pointer focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <form method="POST" class="space-y-4">
            <input type="hidden" id="edit-rule-id" name="ruleId" />
            
            <div>
              <label class="block text-xs font-semibold text-mute uppercase tracking-wider mb-2">Zodiac Constellation</label>
              <div id="edit-rule-zodiac-display" class="px-3 h-10 border border-hairline bg-canvas-soft text-primary font-bold rounded text-sm flex items-center">
                Zodiac Sign
              </div>
            </div>

            <div>
              <label for="edit-rule-gemstone" class="block text-xs font-semibold text-primary mb-2">Recommended Gemstone *</label>
              <select 
                id="edit-rule-gemstone" 
                name="gemstoneId" 
                required
                class="w-full px-3 h-10 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary"
              >
                <option value="">-- Choose Gemstone --</option>
                {gemstones.map(gem => (
                  <option value={gem._id}>{gem.name} (Planet: {gem.planet})</option>
                ))}
              </select>
            </div>

            <div>
              <label for="edit-rule-explanation" class="block text-xs font-semibold text-primary mb-2">Astrological Explanation *</label>
              <textarea 
                id="edit-rule-explanation" 
                name="explanation" 
                required
                rows="5"
                placeholder="Explain why this gemstone aligns with this zodiac and planet..."
                class="w-full p-3 border border-hairline focus:border-primary focus:outline-none rounded text-sm bg-canvas text-primary resize-none font-sans"
              ></textarea>
            </div>

            <button 
              type="submit" 
              class="w-full h-10 bg-primary hover:bg-body text-white font-semibold text-sm rounded transition-colors cursor-pointer"
            >
              Update Mapping
            </button>
          </form>
        </div>

        <!-- Help box when nothing selected -->
        <div id="edit-rule-help" class="bg-canvas border border-hairline rounded-lg shadow-level2 p-6 text-center text-xs text-mute flex flex-col items-center gap-2 py-10 sticky top-20">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>
          <p>Click "Edit" on any zodiac rule row to customize its gemstone recommendation mapping and explanation.</p>
        </div>
      </div>
    </div>
  </main>

  <Footer />
</Layout>

<script>
  function initRuleEditor() {
    const editCard = document.getElementById('edit-rule-card');
    const helpBox = document.getElementById('edit-rule-help');
    const ruleIdInput = document.getElementById('edit-rule-id') as HTMLInputElement;
    const zodiacDisplay = document.getElementById('edit-rule-zodiac-display');
    const gemstoneSelect = document.getElementById('edit-rule-gemstone') as HTMLSelectElement;
    const explanationText = document.getElementById('edit-rule-explanation') as HTMLTextAreaElement;
    const closeBtn = document.getElementById('close-edit-btn');

    document.querySelectorAll('.edit-rule-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const zodiac = btn.getAttribute('data-zodiac');
        const gemstone = btn.getAttribute('data-gemstone');
        const explanation = btn.getAttribute('data-explanation');

        if (editCard && helpBox && ruleIdInput && zodiacDisplay && gemstoneSelect && explanationText) {
          ruleIdInput.value = id || '';
          zodiacDisplay.textContent = zodiac || '';
          gemstoneSelect.value = gemstone || '';
          explanationText.value = explanation || '';

          editCard.classList.remove('hidden');
          helpBox.classList.add('hidden');
          
          editCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (editCard && helpBox) {
          editCard.classList.add('hidden');
          helpBox.classList.remove('hidden');
        }
      });
    }
  }

  // Load hooks
  initRuleEditor();
  document.addEventListener('astro:page-load', initRuleEditor);
</script>

```

---

## 📄 File: frontend\src\styles\design-tokens.css

```css
/* ═══════════════════════════════════════════════════════════════════
   AstraGem Design Tokens
   Source: DESIGN.md (Vercel-inspired design language)
   
   All tokens are registered via Tailwind v4 @theme so they
   generate utility classes automatically.
   ═══════════════════════════════════════════════════════════════════ */

@theme {
  /* ─── Brand & Accent Colors ─────────────────────────────────── */
  --color-primary: #171717;
  --color-on-primary: #ffffff;
  --color-ink: #171717;
  --color-body: #4d4d4d;
  --color-mute: #888888;

  /* ─── Surface Colors ────────────────────────────────────────── */
  --color-canvas: #ffffff;
  --color-canvas-soft: #fafafa;
  --color-canvas-soft-2: #f5f5f5;
  --color-hairline: #ebebeb;
  --color-hairline-strong: #a1a1a1;

  /* ─── Link Colors ───────────────────────────────────────────── */
  --color-link: #0070f3;
  --color-link-deep: #0761d1;
  --color-link-bg-soft: #d3e5ff;

  /* ─── Semantic Colors ───────────────────────────────────────── */
  --color-success: #0070f3;
  --color-error: #ee0000;
  --color-error-soft: #f7d4d6;
  --color-error-deep: #c50000;
  --color-warning: #f5a623;
  --color-warning-soft: #ffefcf;
  --color-warning-deep: #ab570a;

  /* ─── Accent Colors ─────────────────────────────────────────── */
  --color-violet: #7928ca;
  --color-violet-soft: #d8ccf1;
  --color-violet-deep: #4c2889;
  --color-cyan: #50e3c2;
  --color-cyan-soft: #aaffec;
  --color-cyan-deep: #29bc9b;
  --color-highlight-pink: #ff0080;
  --color-highlight-magenta: #eb367f;

  /* ─── Gradient Pairs ────────────────────────────────────────── */
  --color-gradient-develop-start: #007cf0;
  --color-gradient-develop-end: #00dfd8;
  --color-gradient-preview-start: #7928ca;
  --color-gradient-preview-end: #ff0080;
  --color-gradient-ship-start: #ff4d4d;
  --color-gradient-ship-end: #f9cb28;

  /* ─── Selection ─────────────────────────────────────────────── */
  --color-selection-bg: #171717;
  --color-selection-fg: #f2f2f2;

  /* ─── Typography ────────────────────────────────────────────── */
  --font-sans: "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  --font-display: "Inter", system-ui, -apple-system, sans-serif;

  /* ─── Border Radius Scale ───────────────────────────────────── */
  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-pill-sm: 64px;
  --radius-pill: 100px;

  /* ─── Elevation (Stacked Shadows) ───────────────────────────── */
  --shadow-level0: none;
  --shadow-level1: inset 0 0 0 1px rgba(0, 0, 0, 0.05);
  --shadow-level2: 0px 1px 1px rgba(0, 0, 0, 0.02),
                   0px 2px 2px rgba(0, 0, 0, 0.04),
                   inset 0 0 0 1px rgba(0, 0, 0, 0.06);
  --shadow-level3: 0px 2px 4px rgba(0, 0, 0, 0.02),
                   0px 8px 8px -8px rgba(0, 0, 0, 0.04),
                   inset 0 0 0 1px rgba(0, 0, 0, 0.06);
  --shadow-level4: 0px 4px 6px rgba(0, 0, 0, 0.02),
                   0px 8px 16px -4px rgba(0, 0, 0, 0.04),
                   inset 0 0 0 1px rgba(0, 0, 0, 0.06);
  --shadow-level5: 0px 1px 2px rgba(0, 0, 0, 0.02),
                   0px 8px 16px -4px rgba(0, 0, 0, 0.04),
                   0px 24px 32px -8px rgba(0, 0, 0, 0.06),
                   inset 0 0 0 1px rgba(0, 0, 0, 0.06);

}

:root {
  /* ─── Spacing Scale (4px base) ──────────────────────────────── */
  --spacing-xxs: 4px;
  --spacing-xs: 8px;
  --spacing-sm: 12px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 40px;
  --spacing-3xl: 48px;
  --spacing-4xl: 64px;
  --spacing-5xl: 96px;
  --spacing-6xl: 128px;
  --spacing-section: 192px;

  /* ─── Container & Layout ────────────────────────────────────── */
  --width-page: 1400px;
  --width-page-narrow: 1200px;
  --width-content: 768px;
}

@theme {
  /* ─── Animation Timings ─────────────────────────────────────── */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-expo: cubic-bezier(0.87, 0, 0.13, 1);

  /* ─── Breakpoints ───────────────────────────────────────────── */
  --breakpoint-sm: 600px;
  --breakpoint-md: 960px;
  --breakpoint-lg: 1200px;
  --breakpoint-xl: 1400px;

  /* ─── Keyframes ─────────────────────────────────────────────── */
  --animate-fade-in: fade-in 0.5s var(--ease-out-expo) both;
  --animate-slide-up: slide-up 0.6s var(--ease-out-expo) both;
  --animate-slide-down: slide-down 0.4s var(--ease-out-expo) both;
  --animate-scale-in: scale-in 0.3s var(--ease-out-expo) both;
  --animate-shimmer: shimmer 2s linear infinite;
  --animate-pulse-glow: pulse-glow 2s ease-in-out infinite;
  --animate-float: float 6s ease-in-out infinite;
  --animate-spin-slow: spin 8s linear infinite;
}

```

---

## 📄 File: frontend\src\styles\global.css

```css
/* ═══════════════════════════════════════════════════════════════════
   AstraGem — Global Stylesheet
   Imports design tokens, Tailwind, utilities, and base styles.
   ═══════════════════════════════════════════════════════════════════ */

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";
@import "./design-tokens.css";


/* ─── Keyframe Definitions ────────────────────────────────────────── */

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slide-down {
  from { opacity: 0; transform: translateY(-12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes scale-in {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes count-up {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}


/* ─── Custom Utilities (Tailwind v4 @utility) ─────────────────────── */

@utility text-gradient-develop {
  background: linear-gradient(to right, var(--color-gradient-develop-start), var(--color-gradient-develop-end));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@utility text-gradient-preview {
  background: linear-gradient(to right, var(--color-gradient-preview-start), var(--color-gradient-preview-end));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@utility text-gradient-ship {
  background: linear-gradient(to right, var(--color-gradient-ship-start), var(--color-gradient-ship-end));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@utility text-gradient-cosmic {
  background: linear-gradient(135deg, var(--color-gradient-develop-start), var(--color-gradient-preview-start), var(--color-gradient-preview-end));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@utility bg-mesh-gradient {
  background: 
    radial-gradient(ellipse at 20% 0%, rgba(0, 124, 240, 0.08), transparent 50%),
    radial-gradient(ellipse at 80% 0%, rgba(121, 40, 202, 0.06), transparent 50%),
    radial-gradient(ellipse at 50% 20%, rgba(255, 0, 128, 0.04), transparent 60%);
}

@utility bg-mesh-gradient-strong {
  background: 
    radial-gradient(ellipse at 20% -10%, rgba(0, 124, 240, 0.15), transparent 50%),
    radial-gradient(ellipse at 80% -10%, rgba(121, 40, 202, 0.12), transparent 50%),
    radial-gradient(ellipse at 50% 30%, rgba(255, 0, 128, 0.08), transparent 60%),
    radial-gradient(ellipse at 60% 60%, rgba(249, 203, 40, 0.04), transparent 50%);
}

@utility glass-panel {
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

@utility glass-panel-strong {
  background-color: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

@utility font-display {
  font-family: var(--font-display);
  font-feature-settings: "ss01", "ss02";
}

@utility font-technical {
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

@utility page-container {
  max-width: var(--width-page);
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--spacing-lg);
  padding-right: var(--spacing-lg);
}

@utility page-container-narrow {
  max-width: var(--width-page-narrow);
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--spacing-lg);
  padding-right: var(--spacing-lg);
}

@utility content-container {
  max-width: var(--width-content);
  margin-left: auto;
  margin-right: auto;
}

@utility tracking-display-xl {
  letter-spacing: -2.4px;
}

@utility tracking-display-lg {
  letter-spacing: -1.28px;
}

@utility tracking-display-md {
  letter-spacing: -0.96px;
}

@utility tracking-display-sm {
  letter-spacing: -0.6px;
}

@utility skeleton-loading {
  background: linear-gradient(90deg, var(--color-canvas-soft-2) 25%, var(--color-hairline) 50%, var(--color-canvas-soft-2) 75%);
  background-size: 400% 100%;
  animation: shimmer 2s linear infinite;
}


/* ─── Base Styles ─────────────────────────────────────────────────── */

html, body {
  background-color: var(--color-canvas-soft);
  color: var(--color-ink);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  scroll-behavior: smooth;
}

::selection {
  background-color: var(--color-selection-bg);
  color: var(--color-selection-fg);
}

/* Focus visible indicator — brand-consistent */
:focus-visible {
  outline: 2px solid var(--color-link);
  outline-offset: 2px;
  border-radius: var(--radius-xs);
}

/* Inline links in body text */
a:not([class]) {
  color: var(--color-link);
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: color 0.15s ease;
}
a:not([class]):hover {
  color: var(--color-link-deep);
}

/* Smooth image rendering */
img {
  max-width: 100%;
  height: auto;
  display: block;
}


/* ─── Custom Scrollbar ────────────────────────────────────────────── */

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: var(--color-canvas-soft);
}
::-webkit-scrollbar-thumb {
  background: var(--color-hairline-strong);
  border-radius: var(--radius-pill);
}
::-webkit-scrollbar-thumb:hover {
  background: var(--color-body);
}


/* ─── Responsive Container Adjustments ────────────────────────────── */

@media (max-width: 600px) {
  .page-container,
  .page-container-narrow {
    padding-left: var(--spacing-md);
    padding-right: var(--spacing-md);
  }
}

```

---

## 📄 File: frontend\src\utils\zodiac.js

```javascript
/**
 * Calculates the Zodiac sign from a given date of birth.
 * @param {Date|string} dobInput - The date of birth
 * @returns {string} The zodiac sign name
 */
export function getZodiacSign(dobInput) {
  const dob = new Date(dobInput);
  if (isNaN(dob.getTime())) {
    throw new Error("Invalid date format");
  }

  const day = dob.getDate();
  const month = dob.getMonth() + 1; // Convert 0-11 to 1-12 range for easier comparison

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return "Aries";
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return "Taurus";
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    return "Gemini";
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    return "Cancer";
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return "Leo";
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return "Virgo";
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    return "Libra";
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    return "Scorpio";
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    return "Sagittarius";
  } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return "Capricorn";
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return "Aquarius";
  } else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) {
    return "Pisces";
  }

  throw new Error("Could not calculate Zodiac sign for date");
}

```

---

## 📄 File: frontend\tsconfig.json

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}

```

---

## 📄 File: package.json

```json
{
  "name": "astragem",
  "private": true,
  "version": "1.0.0",
  "description": "AstraGem — Gemstone Recommendation Web Application",
  "workspaces": [
    "frontend",
    "backend"
  ],
  "scripts": {
    "dev": "concurrently \"npm run dev:backend\" \"npm run dev:frontend\"",
    "dev:frontend": "npm run dev -w frontend",
    "dev:backend": "npm run dev -w backend",
    "build": "npm run build -w frontend",
    "preview": "npm run preview -w frontend",
    "seed": "node backend/utils/seed.js",
    "start:backend": "npm run start -w backend"
  },
  "devDependencies": {
    "concurrently": "^9.1.0"
  }
}

```
