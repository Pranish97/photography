import pool from "../config/db.js";

//get all contact by admin
export const getAllContactsModel = async () => {
  const [rows] = await pool.execute(
    "SELECT * FROM contacts ORDER BY created_at DESC",
  );
  return rows;
};

//delete contact by admin
export const deleteContactModel = async (id) => {
  const [result] = await pool.execute("DELETE FROM contacts WHERE id = ?", [
    id,
  ]);
  return result;
};

// Add a new contact by user
export const addContactModel = async (
  name,
  email,
  message,
  phone_number = null,
) => {
  const [result] = await pool.execute(
    "INSERT INTO contacts (name, email, message, phone_number) VALUES (?, ?, ?, ?)",
    [name, email, message, phone_number],
  );

  return { id: result.insertId, name, email, message, phone_number };
};
