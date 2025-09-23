const express = require("express");
const {
  fetchAllPortfolio,
} = require("../../controllers/user/portfolioController");

const router = express.Router();

router.get("/get", fetchAllPortfolio);

module.exports = router;
