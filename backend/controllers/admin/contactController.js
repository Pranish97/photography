import {
  deleteContactModel,
  getAllContactsModel,
} from "../../models/contactModel.js";

export const getAllContact = async (req, res) => {
  try {
    const contacts = await getAllContactsModel();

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

export const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteContactModel(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Contact Details Not Found",
        error: true,
      });
    }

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
