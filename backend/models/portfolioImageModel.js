const mongoose = require("mongoose");

const portfolioImageSchema = new mongoose.Schema(
  {
    portfolio: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Portfolio",
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const portfolioImageModel = mongoose.model(
  "PortfolioImage",
  portfolioImageSchema
);

module.exports = portfolioImageModel;
