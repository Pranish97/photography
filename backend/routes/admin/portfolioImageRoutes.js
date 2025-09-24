const express = require("express");
const {
  addPortfolioImage,
  getPortfolioImages,
  deletePortfolioImage,
} = require("../../controllers/admin/portfolioImageController");

const router = express.Router();

router.post("/add/:id", addPortfolioImage);
router.get("/get/:id", getPortfolioImages);
router.get("/delete/:id", deletePortfolioImage);

module.exports = router;
