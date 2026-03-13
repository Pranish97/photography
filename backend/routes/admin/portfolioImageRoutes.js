import express from "express";
import {
  addPortfolioImage,
  deletePortfolioImage,
  getPortfolioImages,
} from "../../controllers/admin/portfolioImageController.js";
import { verifyToken } from "../../middleware/authMiddleware.js";

const router = express.Router();

// Only Admins can manage portfolio images
router.post("/add/:id", verifyToken(["Admin"]), addPortfolioImage);
router.get("/get/:id", verifyToken(["Admin"]), getPortfolioImages);
router.delete("/delete/:id", verifyToken(["Admin"]), deletePortfolioImage);

export default router;
