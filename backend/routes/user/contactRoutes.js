const express = require("express");
const { addContact } = require("../../controllers/user/contactController");

const router = express.Router();

router.post("/add", addContact);

module.exports = router;
