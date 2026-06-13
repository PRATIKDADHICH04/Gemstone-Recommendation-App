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
