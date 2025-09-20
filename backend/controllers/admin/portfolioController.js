const portfolioModel = require("../../models/portfolioModel");

const addPortfolio = async (req, res) => {
  try {
    const { portfolioImage, title, date } = req.body;

    const addNewPortfolio = new portfolioModel({
      portfolioImage,
      title,
      date,
    });

    const savedPortfolio = await addNewPortfolio.save();

    res.status(201).json({
      message: "Portfolio added successfully",
      success: true,
      data: savedPortfolio,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

const getAllPortfolio = async (req, res) => {
  try {
    const portfolios = await portfolioModel.find({}).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: portfolios,
      error: false,
      message: "All Portfolio",
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

module.exports = { addPortfolio, getAllPortfolio };
