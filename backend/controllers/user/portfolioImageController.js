import { getPortfolioImagesModel } from "../../models/portfolioImageModel.js";

import { getPortfolioByIdModel } from "../../models/portfolioModel.js";

export const fetchPortfolioImage = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await getPortfolioByIdModel(id);
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
        error: true,
      });
    }

    const images = await getPortfolioImagesModel(id);

    res.status(200).json({
      success: true,
      message: "Images fetched successfully",
      data: images,
      error: false,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || error,
      error: true,
    });
  }
};
