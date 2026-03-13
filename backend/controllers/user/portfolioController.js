import { getAllPortfoliosModel } from "../../models/portfolioModel.js";

export const fetchAllPortfolio = async (req, res) => {
  try {
    const portfolios = await getAllPortfoliosModel();
    res.status(200).json({
      success: true,
      data: portfolios,
      error: false,
      message: "List of Portfolio",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || error,
      error: true,
    });
  }
};
