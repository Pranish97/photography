import pool from "../config/db.js";

// Get all portfolios
export const getAllPortfoliosModel = async () => {
  const [rows] = await pool.execute(
    "SELECT * FROM portfolios ORDER BY created_at DESC",
  );
  return rows;
};

// Add new portfolio
export const addPortfolioModel = async (portfolioImage, title, date) => {
  const [result] = await pool.execute(
    "INSERT INTO portfolios (portfolio_image, title, date) VALUES (?, ?, ?)",
    [portfolioImage, title, date],
  );
  return { id: result.insertId, portfolio_image: portfolioImage, title, date };
};

// Get portfolio by ID
export const getPortfolioByIdModel = async (id) => {
  const [rows] = await pool.execute("SELECT * FROM portfolios WHERE id = ?", [
    id,
  ]);
  return rows[0];
};

// Update portfolio
export const updatePortfolioModel = async (id, portfolioImage, title, date) => {
  const [result] = await pool.execute(
    `UPDATE portfolios 
     SET portfolio_image = ?, title = ?, date = ?, updated_at = NOW() 
     WHERE id = ?`,
    [portfolioImage, title, date, id],
  );
  return result;
};

// Delete portfolio
export const deletePortfolioModel = async (id) => {
  const [result] = await pool.execute("DELETE FROM portfolios WHERE id = ?", [
    id,
  ]);
  return result;
};
