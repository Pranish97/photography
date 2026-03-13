import {
  getAllPortfoliosModel,
  addPortfolioModel,
  getPortfolioByIdModel,
  updatePortfolioModel,
  deletePortfolioModel,
} from "../../models/portfolioModel.js";
import { imageUploadUtil } from "../../helpers/cloudinary.js";

export const getAllPortfolio = async (req, res) => {
  try {
    const portfolios = await getAllPortfoliosModel();
    res.status(200).json({
      success: true,
      message: "List of Portfolio",
      data: portfolios,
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

export const addPortfolio = async (req, res) => {
  try {
    const { portfolioImage, title, date } = req.body;

    const newPortfolio = await addPortfolioModel(portfolioImage, title, date);

    res.status(200).json({
      success: true,
      message: "Portfolio added successfully",
      data: newPortfolio,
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

export const editPortfolio = async (req, res) => {
  try {
    const { id } = req.params;
    const { portfolioImage, title, date } = req.body;

    const existingPortfolio = await getPortfolioByIdModel(id);
    if (!existingPortfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio Not Found",
        error: true,
      });
    }

    await updatePortfolioModel(
      id,
      portfolioImage || existingPortfolio.portfolio_image,
      title || existingPortfolio.title,
      date || existingPortfolio.date,
    );

    const updatedPortfolio = await getPortfolioByIdModel(id);

    res.status(200).json({
      success: true,
      message: "Portfolio Updated Successfully!",
      data: updatedPortfolio,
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

export const deletePortfolio = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deletePortfolioModel(id);
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Portfolio Not Found",
        error: true,
      });
    }

    res.status(200).json({
      success: true,
      message: "Portfolio Deleted Successfully!",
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

// Handle image upload (Cloudinary)
export const handleImageUpload = async (req, res) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const url = "data:" + req.file.mimetype + ";base64," + b64;
    const result = await imageUploadUtil(url);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || error,
      error: true,
    });
  }
};
