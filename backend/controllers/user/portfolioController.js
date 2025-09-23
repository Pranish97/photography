const portfolioModel = require("../../models/portfolioModel");

const fetchAllPortfolio = async (req, res) => {
  try {
    const portfolios = await portfolioModel.find({}).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: portfolios,
      error: false,
      message: "List of Portfolio",
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

module.exports = { fetchAllPortfolio };
