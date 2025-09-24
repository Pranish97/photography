const portfolioImageModel = require("../../models/portfolioImageModel");
const portfolioModel = require("../../models/portfolioModel");

const fetchPortfolioImage = async (req, res) => {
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

module.exports = { fetchPortfolioImage };
