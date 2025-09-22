const express = require("express");
const {
  addPortfolio,
  getAllPortfolio,
  handleImageUpload,
  editPortfolio,
  deletePortfolio,
} = require("../../controllers/admin/portfolioController");
const { upload } = require("../../helpers/cloudinary");

const router = express.Router();

router.post("/add", addPortfolio);
router.get("/get", getAllPortfolio);
router.put("/update/:id", editPortfolio);
router.delete("/delete/:id", deletePortfolio);
router.post("/upload-image", upload.single("my_file"), handleImageUpload);

module.exports = router;
