import express from "express";
import {
  getAllPortfolio,
  addPortfolio,
  editPortfolio,
  deletePortfolio,
  handleImageUpload,
} from "../../controllers/admin/portfolioController.js";
import { verifyToken } from "../../middleware/authMiddleware.js";

const router = express.Router();

// Only Admin can access these
router.get("/get", verifyToken(["Admin"]), getAllPortfolio);
router.post("/add", verifyToken(["Admin"]), addPortfolio);
router.put("/edit/:id", verifyToken(["Admin"]), editPortfolio);
router.delete("/delete/:id", verifyToken(["Admin"]), deletePortfolio);

// Image upload route
router.post("/upload", verifyToken(["Admin"]), handleImageUpload);

export default router;
