const portfolioImageModel = require("../../models/portfolioImageModel");
const portfolioModel = require("../../models/portfolioModel");

const addPortfolioImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { imageUrl } = req.body;

    const portfolio = await portfolioModel.findById(id);
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    if (!imageUrl) {
      return res.status(400).json({
        success: false,
        message: "Image URL is required",
      });
    }

    const newImage = await portfolioImageModel.create({
      portfolio: id,
      imageUrl,
    });

    res.status(201).json({
      success: true,
      message: "Image added successfully",
      data: newImage,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

const getPortfolioImages = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await portfolioModel.findById(id);
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    const images = await portfolioImageModel.find({ portfolio: id });

    res.status(200).json({
      success: true,
      message: "Images fetched successfully",
      data: images,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

const deletePortfolioImage = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolioImage = await portfolioImageModel.findByIdAndDelete(id);
    if (!portfolioImage) {
      return res.status(404).json({
        success: false,
        message: "Portfolio Image not found",
      });
    }

    res.status(200).json({
      message: "Image Deleted Successfully!",
      success: true,
      error: false,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

module.exports = {
  addPortfolioImage,
  getPortfolioImages,
  deletePortfolioImage,
};
