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
