const express = require("express");
const {
  addPortfolio,
  getAllPortfolio,
} = require("../../controllers/admin/portfolioController");

const router = express.Router();

router.post("/add", addPortfolio);
router.get("/get", getAllPortfolio);

module.exports = router;
