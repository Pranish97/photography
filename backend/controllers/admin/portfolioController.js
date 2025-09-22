const { imageUploadUtil } = require("../../helpers/cloudinary");
const portfolioModel = require("../../models/portfolioModel");

const addPortfolio = async (req, res) => {
  try {
    const { portfolioImage, title, date } = req.body;

    const addNewPortfolio = new portfolioModel({
      portfolioImage,
      title,
      date,
    });

    await addNewPortfolio.save();

    res.status(200).json({
      message: "Portfolio added successfully",
      success: true,
      data: addNewPortfolio,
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

const editPortfolio = async (req, res) => {
  try {
    const { id } = req.params;

    const { portfolioImage, title, date } = req.body;

    const findPortfolio = await portfolioModel.findById(id);

    if (!findPortfolio)
      return res.status(404).json({
        success: false,
        message: "Portfolio Not Found",
        error: true,
      });

    findPortfolio.portfolioImage =
      portfolioImage || portfolioModel.portfolioImage;
    findPortfolio.title = title || portfolioModel.title;
    findPortfolio.date = date || portfolioModel.date;

    await findPortfolio.save();

    return res.status(200).json({
      success: true,
      message: "Portfolio Updated Successfully!",
      date: findPortfolio,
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

const deletePortfolio = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await portfolioModel.findByIdAndDelete(id);

    if (!portfolio)
      return res.status(404).json({
        success: false,
        message: "Portfolio Not Found",
        error: true,
      });

    res.status(200).json({
      success: true,
      message: "Product Deleted Successfully!",
      eror: false,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

const handleImageUpload = async (req, res) => {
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
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

module.exports = {
  addPortfolio,
  getAllPortfolio,
  editPortfolio,
  deletePortfolio,
  handleImageUpload,
};
