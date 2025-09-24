const express = require("express");

const {
  fetchPortfolioImage,
} = require("../../controllers/user/portfolioImageController");

const router = express.Router();

router.get("/get/:id", fetchPortfolioImage);

module.exports = router;
