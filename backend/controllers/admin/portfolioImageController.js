import {
  addPortfolioImageModel,
  deletePortfolioImageModel,
  getPortfolioImagesModel,
} from "../../models/portfolioImageModel.js";
import { getPortfolioByIdModel } from "../../models/portfolioModel.js";

export const addPortfolioImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { imageUrl } = req.body;

    const portfolio = await getPortfolioByIdModel(id);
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

    const newImage = await addPortfolioImageModel(id, imageUrl);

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

export const getPortfolioImages = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await getPortfolioByIdModel(id);
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    const images = await getPortfolioImagesModel(id);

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

export const deletePortfolioImage = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deletePortfolioImageModel(id);
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Portfolio Image not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Image Deleted Successfully!",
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
