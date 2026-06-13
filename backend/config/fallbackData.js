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
