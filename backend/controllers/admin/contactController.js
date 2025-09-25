const contactModel = require("../../models/contactModel");

const getAllContact = async (req, res) => {
  try {
    const contacts = await contactModel.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "All Contact",
      data: contacts,
      success: true,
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

const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await contactModel.findByIdAndDelete(id);

    if (!contact)
      return res.status(404).json({
        success: false,
        message: "Contact Details Not Found",
        error: true,
      });

    res.status(200).json({
      message: "Contact Deleted Successfully!",
      success: true,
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

module.exports = { getAllContact, deleteContact };
