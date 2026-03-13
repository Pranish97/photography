import express from "express";
import { fetchAllPortfolio } from "../../controllers/user/portfolioController.js";

const router = express.Router();

// Public route for users to fetch all portfolios
router.get("/get", fetchAllPortfolio);

export default router;
