const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const { connectDB } = require("./config/db");
const { errorHandler } = require("./middleware/errorMiddleware");

// Load environment variables
dotenv.config();

// Warn if JWT_SECRET is not configured
if (!process.env.JWT_SECRET) {
  console.warn(
    "⚠️  JWT_SECRET is not set in .env — using insecure default. Set JWT_SECRET in backend/.env for production.",
  );
}

// Connect to MongoDB (non-blocking — app will use fallback data if offline)
connectDB();

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:4321",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

// Serve gemstone images from the frontend public folder during development
app.use(
  "/gemstones",
  express.static(
    path.join(__dirname, "..", "frontend", "public", "gemstones"),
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
