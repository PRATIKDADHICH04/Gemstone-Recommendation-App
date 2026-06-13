const express = require("express");
const router = express.Router();
const {
  recommendGemstone,
} = require("../controllers/recommendationController");

router.post("/", recommendGemstone);

module.exports = router;
