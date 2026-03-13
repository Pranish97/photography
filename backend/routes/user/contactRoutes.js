import express from "express";
import { addContact } from "../../controllers/user/contactController.js";
import { verifyToken } from "../../middleware/authMiddleware.js";

const router = express.Router();

// Only logged-in users can add a contact (any role)
router.post("/add", verifyToken(["User"]), addContact);

export default router;
