const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    portfolioImage: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const portfolioModel = mongoose.model("Portfolio", portfolioSchema);

module.exports = portfolioModel;
