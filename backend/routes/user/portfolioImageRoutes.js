import express from "express";
import { fetchPortfolioImage } from "../../controllers/user/portfolioImageController.js";

const router = express.Router();

// Public route for users to fetch images for a portfolio
router.get("/get/:id", fetchPortfolioImage);

export default router;
