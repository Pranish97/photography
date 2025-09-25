const contactModel = require("../../models/contactModel");

const addContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const addNewContact = new contactModel({
      name,
      email,
      message,
    });

    await addNewContact.save();

    res.status(200).json({
      message: "Message send successfully",
      success: true,
      data: addNewContact,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || error,
      success: false,
      error: true,
    });
  }
};

module.exports = { addContact };
