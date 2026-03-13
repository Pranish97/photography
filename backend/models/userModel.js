import pool from "../config/db.js";

// Get user by email along with role
export const findUserByEmail = async (email) => {
  const [rows] = await pool.execute(
    `SELECT u.id, u.name, u.email, u.password, r.role_name AS role
     FROM users u
     JOIN user_roles ur ON u.id = ur.user_id
     JOIN roles r ON ur.role_id = r.id
     WHERE u.email = ?`,
    [email],
  );

  return rows[0]; // undefined if not found
};

//create user
export const createUser = async (name, email, password) => {
  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password],
  );
  return result.insertId;
};

export const getRoleId = async (roleName) => {
  const [rows] = await pool.execute(
    "SELECT role_id FROM roles WHERE name = ?",
    [roleName],
  );
  return rows[0];
};

export const assignUserRole = async (userId, roleId) => {
  await pool.execute("INSERT INTO user_role (user_id, role_id) VALUES (?, ?)", [
    userId,
    roleId,
  ]);
};

export const getUserByEmail = async (email) => {
  const [rows] = await pool.execute(
    `SELECT 
        u.user_id,
        u.name,
        u.email,
        u.password,
        r.name AS role
     FROM users u
     JOIN user_role ur ON ur.user_id = u.user_id
     JOIN roles r ON r.role_id = ur.role_id
     WHERE u.email = ?`,
    [email],
  );

  return rows[0];
};
