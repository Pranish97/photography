const express = require("express");
const {
  getAllContact,
  deleteContact,
} = require("../../controllers/admin/contactController");

const router = express.Router();

router.get("/get", getAllContact);
router.delete("/delete/:id", deleteContact);

module.exports = router;
