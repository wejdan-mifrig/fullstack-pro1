import pool from "../config/db.js";

export const createMenuItem = async (menuData) => {
  const result = await pool.query(
    "INSERT INTO menu (name, description, image, category_id) VALUES($1, $2, $3, $4) RETURNING *",
    [menuData.name, menuData.description, menuData.image, menuData.category_id]
  );
  return result.rows[0];
};

export const getAllMenuItems = async () => {
  const result = await pool.query("SELECT * FROM menu");
  return result.rows;
};