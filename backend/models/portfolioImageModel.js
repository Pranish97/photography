import pool from "../config/db.js";

// Add portfolio image
export const addPortfolioImageModel = async (portfolioId, imageUrl) => {
  const [result] = await pool.execute(
    "INSERT INTO portfolio_images (portfolio_id, image_url) VALUES (?, ?)",
    [portfolioId, imageUrl],
  );
  return {
    id: result.insertId,
    portfolio_id: portfolioId,
    image_url: imageUrl,
  };
};

// Get all images for a portfolio
export const getPortfolioImagesModel = async (portfolioId) => {
  const [rows] = await pool.execute(
    "SELECT * FROM portfolio_images WHERE portfolio_id = ? ORDER BY created_at DESC",
    [portfolioId],
  );
  return rows;
};

// Delete portfolio image by id
export const deletePortfolioImageModel = async (id) => {
  const [result] = await pool.execute(
    "DELETE FROM portfolio_images WHERE id = ?",
    [id],
  );
  return result;
};
