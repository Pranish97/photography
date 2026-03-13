import { addContactModel } from "../../models/contactModel.js";

export const addContact = async (req, res) => {
  try {
    const { name, email, message, phone_number } = req.body;

    const newContact = await addContactModel(
      name,
      email,
      message,
      phone_number,
    );

    res.status(200).json({
      success: true,
      message: "Message sent successfully",
      data: newContact,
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
