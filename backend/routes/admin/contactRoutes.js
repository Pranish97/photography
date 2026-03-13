import express from "express";
import {
  getAllContact,
  deleteContact,
} from "../../controllers/admin/contactController.js";
import { verifyToken } from "../../middleware/authMiddleware.js";

const router = express.Router();

// Only Admins can access these routes
router.get("/get", verifyToken(["Admin"]), getAllContact);
router.delete("/delete/:id", verifyToken(["Admin"]), deleteContact);

export default router;
