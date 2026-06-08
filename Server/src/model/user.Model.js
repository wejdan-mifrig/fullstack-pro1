import pool from "../config/db.js";

export const getAllUsers = async () => {
  const result = await pool.query(
    "SELECT id, name, email, role, created_at FROM users",
  );
  return result.rows;
};

export const getUserById = async (userId) => {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [
    userId,
  ]);
  return result.rows[0];
};

export const getUserByEmail = async (email) => {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
};

export const deleteUser = async (id) => {
  await pool.query("DELETE FROM users WHERE id = $1", [id]);
};

export const updateUserInfo = async (userId, userInfo) => {
  const result = await pool.query(
    `UPDATE users 
         SET name = $1, email = $2 
         WHERE id = $3 
         RETURNING *`,
    [userInfo.name, userInfo.email, userId],
  );

  return result.rows[0];
};

export const saveRefreshTokens = async (id, token) => {
  await pool.query(
    `UPDATE users 
         SET refresh_tokens = $1 
         WHERE id = $2`,
    [token, id],
  );
};
