# AstraGem - Gemstone Recommendation Web Application

AstraGem is a full-stack, responsive web application built using the MERN stack (MongoDB, Express, React, Node.js). It computes a user's Zodiac sign based on their Date of Birth (DOB) and recommends a gemstone using customizable rules set by an administrator.

The app features a public astrological suggestion portal and a comprehensive, JWT-authenticated administrator panel to manage gemstone registries and Zodiac mappings.

---

## 🚀 Key Features

### 1. Public Astrological Portal
* **Astrological Questionnaire**: Enter Name and DOB to calculate alignment.
* **Automated Zodiac Calculation**: Converts DOB date boundary ranges into Zodiac constellations (e.g. Leo, Gemini).
* **Detailed Suggestion Panels**: Displays gemstone image, planetary rulers, custom descriptions, pricing estimates, and key therapeutic benefits.
* **Fluid Layouts**: Built with dark cosmic backgrounds, animations, and glassmorphism elements.

### 2. Administrative Control Panels
* **Secure JWT Login**: Restricts access to administrative endpoints and state paths.
* **System Metrics Dashboard**: Shows the total count of registered gems and mapping completeness (out of 12 signs).
* **Gemstones CRUD Control**: Create, read, update, or delete gemstones. Prevents deletions if a gemstone is actively linked to a rule.
* **Constellation Mapping CRUD**: Connect Zodiac signs to gemstones and customize the astrological readings.
* **Dropdown Selection Builders**: Dropdown lists populated directly from the database for rules editing.

---

## 🛠️ Tech Stack

* **Frontend**: React (Vite), Tailwind CSS v4, Axios, React Router, Lucide React (Icons).
* **Backend**: Node.js, Express.js (REST API, Controllers/Routes pattern, CORS, Express JSON parser).
* **Database**: MongoDB, Mongoose (Schemas, Population, Validation).
* **Security**: JWT Authentication (jsonwebtoken), Password hashing (bcryptjs).

---

## 📁 Directory Structure

```
Gem Stone App/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection config
│   ├── controllers/
│   │   ├── authController.js     # Admin login & info controllers
│   │   ├── gemstoneController.js # CRUD controllers for Gemstones
│   │   ├── ruleController.js     # CRUD controllers for Zodiac rules
│   │   └── recommendationController.js # Public zodiac reading computation
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT token validation
│   │   └── errorMiddleware.js    # Global API error boundary handler
│   ├── models/
│   │   ├── Admin.js              # Admin schema & password hooks
│   │   ├── Gemstone.js           # Gemstone schema
│   │   └── RecommendationRule.js # Zodiac mapping rule schema
│   ├── routes/
│   │   ├── authRoutes.js         # /api/auth routes
│   │   ├── gemstoneRoutes.js     # /api/gemstones routes
│   │   ├── ruleRoutes.js         # /api/rules routes
│   │   └── recommendationRoutes.js # /api/recommend routes
│   ├── utils/
│   │   ├── zodiac.js             # DOB-to-Zodiac algorithm
│   │   └── seed.js               # Database seeding utility
│   ├── .env                      # Environment configurations
│   ├── package.json              # Backend packages configuration
│   └── server.js                 # API server entry point
├── frontend/
│   ├── public/
│   │   └── gemstones/            # Gemstone images assets folder
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Glassmorphism header navbar
│   │   │   ├── PrivateRoute.jsx  # Security gate for admin paths
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Global JWT state provider
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Public calculation form & results panel
│   │   │   ├── Login.jsx         # Admin credential portal
│   │   │   ├── Dashboard.jsx     # Admin landing stats panel
│   │   │   ├── ManageGemstones.jsx # Gemstone CRUD dashboard
│   │   │   └── ManageRules.jsx     # Rules CRUD mapping builder
│   │   ├── services/
│   │   │   └── api.js            # Axios client with request interceptor
│   │   ├── App.css               # Cleared file
│   │   ├── App.jsx               # Application routes & global layout shell
│   │   ├── index.css             # Tailwind v4 configuration and keyframes
│   │   └── main.jsx              # React mounting root
│   ├── tailwind.config.js        # Tailwind settings
│   ├── vite.config.js            # Vite compiler configuration with local proxy
│   └── package.json              # Frontend packages configuration
└── README.md                     # Documentation
```

---

## ⚙️ Setup & Installation

### Prerequisites
* **Node.js** (v18.0.0 or higher recommended)
* **MongoDB** (Local instance running on port 27017 or a MongoDB Atlas URI)

### Step 1: Clone and Environment Setup
Create a `.env` file inside the `backend` folder:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/gemstone-rec
JWT_SECRET=supersecretgemstonekey123
NODE_ENV=development
```
*(If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string).*

### Step 2: Install Backend Dependencies & Run Database Seed
In the root directory, navigate to the backend folder to install dependencies and seed the database:
```bash
cd backend
npm install
node utils/seed.js
```
The seeding script will:
1. Clear any old listings.
2. Register a default admin user (`admin` / `admin123`).
3. Insert 8 gemstones (Ruby, Pearl, Red Coral, Emerald, Yellow Sapphire, Opal, Blue Sapphire, Amethyst).
4. Register the 12 Zodiac rules matching gemstones to celestial constellations.

### Step 3: Install Frontend Dependencies
Open a second terminal window, navigate to the frontend folder, and install dependencies:
```bash
cd frontend
npm install
```

### Step 4: Run the Application
Start both the backend server and frontend development server.

**Start the Backend API:**
```bash
cd backend
npm run dev
```
*(Runs on [http://localhost:5000](http://localhost:5000))*

**Start the Frontend App:**
```bash
cd frontend
npm run dev
```
*(Runs on [http://localhost:5173](http://localhost:5173))*

Open [http://localhost:5173](http://localhost:5173) in your web browser.

---

## 📚 API Endpoints

### Public Endpoints
* **`POST /api/recommend`**: Compute recommendation based on name and DOB.
  * Body: `{ "name": "Pratik", "dob": "1995-07-25" }`
  * Response: Returns zodiac sign, computed gemstone recommendation, and full rule/gemstone details.
* **`GET /api/gemstones`**: Fetch all registered gemstone cards.
* **`GET /api/gemstones/:id`**: Fetch a single gemstone card.
* **`GET /api/rules`**: Fetch all active Zodiac-gemstone mapping rules.
* **`GET /api/rules/:id`**: Fetch a single zodiac mapping rule.

### Administrative Endpoints (Requires `Authorization: Bearer <JWT_TOKEN>`)
* **`POST /api/auth/login`**: Authenticate administrator credentials.
  * Body: `{ "username": "admin", "password": "admin123" }`
  * Response: Hashed user details and authentication token.
* **`GET /api/auth/me`**: Validate active token and return profile data.
* **`POST /api/gemstones`**: Add a new gemstone.
* **`PUT /api/gemstones/:id`**: Modify gemstone parameters.
* **`DELETE /api/gemstones/:id`**: Remove gemstone (blocked if linked to an active zodiac rule).
* **`POST /api/rules`**: Add a new Zodiac recommendation rule.
* **`PUT /api/rules/:id`**: Modify mapping rules and astrological explanations.
* **`DELETE /api/rules/:id`**: Delete a zodiac mapping rule.

---

## 🌠 Zodiac Mapping Reference

The seeded database applies the following traditional astrological alignments:

| Zodiac Sign | Date Range | Recommended Gemstone | Ruling Planet | Core Astrological Benefit |
| :--- | :--- | :--- | :--- | :--- |
| **Aries** | Mar 21 - Apr 19 | Red Coral | Mars | Increases physical energy & courage |
| **Taurus** | Apr 20 - May 20 | Opal | Venus | Enhances creative & relationship harmony |
| **Gemini** | May 21 - Jun 20 | Emerald | Mercury | Sharpens speech, focus & memory |
| **Cancer** | Jun 21 - Jul 22 | Pearl | Moon | Reduces anger & balances emotions |
| **Leo** | Jul 23 - Aug 22 | Ruby | Sun | Boosts self-confidence & authority |
| **Virgo** | Aug 23 - Sep 22 | Emerald | Mercury | Supports analytical precision & logic |
| **Libra** | Sep 23 - Oct 22 | Opal | Venus | Promotes luxury, charm & romantic bonds |
| **Scorpio** | Oct 23 - Nov 21 | Red Coral | Mars | Protects from negativity & builds strength |
| **Sagittarius**| Nov 22 - Dec 21 | Yellow Sapphire | Jupiter | Attracts wisdom, health & fortune |
| **Capricorn** | Dec 22 - Jan 19 | Blue Sapphire | Saturn | Instills extreme discipline & career success|
| **Aquarius** | Jan 20 - Feb 18 | Amethyst | Saturn | Fosters spiritual depth & mental calmness |
| **Pisces** | Feb 19 - Mar 20 | Yellow Sapphire | Jupiter | Grants prosperity, focus & overrides anxiety |
