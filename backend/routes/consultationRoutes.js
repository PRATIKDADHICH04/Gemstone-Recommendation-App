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
